---
title: "4G CGNAT 穿透：用户态 WireGuard 与离线缓冲"
draft: true
date: 2026-12-08
lastmod: 2026-12-30
author: "Atoloa 工程团队"
tags: ["cgnat", "wireguard", "后量子加密", "遥测", "边缘设备管理"]
description: "解析 Atoloa 纯用户态 WireGuard、ML-KEM-768 后量子握手、TCP 443 DERP 中继与 32 MiB 离线磁盘缓冲架构。"
image: "/images/blog/surviving-cgnat-userspace-wireguard-offline-spool.svg"
---

把一批 Linux 边缘网关铺到 4G/5G 物联网卡、Starlink 终端或客户封闭工厂内网里，上线第一天就会连撞三堵墙：

1. **多层 NAT 与运营商级 CGNAT** 彻底抹平了公网入站可达性 —— 既没有公网 IP，也配不了端口映射。
2. **企业 OT 防火墙直接封杀 UDP**，让传统 WireGuard 隧道瞬间哑火；同时裁剪版 OpenWrt MIPS 内核与无特权容器根本不给你创建 OS TUN 网卡的权限。
3. **蜂窝链路动辄断网几十分钟甚至数小时**：普通监控 Agent 一断网就把故障前最关键的指标和日志丢进黑洞；等基站恢复、500 台网关同时重连时，又会瞬间掀起惊群风暴冲垮后端。

本文直接对照 `pkg/meshcore/`、`internal/agent/plugins/wireguard/meshcore_mode.go`、`internal/agent/localstore/offline_spool.go`、`internal/agent/connection/client.go` 与 `internal/backend/plugins/telemetry/plugin.go` 真实源码，拆解 Atoloa 如何在恶劣弱网下做到“连得上、加密稳、断网不丢数”。

## MeshCore：纯用户态 `wireguard-go` + `gVisor netstack` + `magicsock`

传统 WireGuard 守护进程通常要求 `CAP_NET_ADMIN`、`/dev/net/tun` 以及改写宿主机路由表的权限。在工业路由器、受控客户虚机或轻量容器里，这些前置条件经常导致部署失败。

Atoloa 将 **MeshCore** 完全内嵌在 `atoloa-agent` 与 `atoloa-cli` 的用户态进程中：

- **数据面加解密**：内嵌 `wireguard-go`，监听临时 UDP 端口（`ListenPort: 0`），彻底规避 root 权限与端口冲突。
- **进程内 TCP/IP 协议栈**：以 `gVisor netstack` 实现 `userspaceTUN`（`pkg/meshcore/netstack_tun.go`），在 Go 进程内部完整处理 IPv4 / IPv6、TCP（含 SACK）、UDP 与 ICMP。
- **自适应路径探测**：`magicsock` 协同 STUN、加密 DISCO 路径探测以及 UPnP / NAT-PMP / PCP 端口映射。

### 零 root 用户态子网路由与坦诚边界

因为所有覆盖网流量都在 `userspaceTUN` 内终结，Linux 网关只需宣告现场局域网网段（`AdvertisedRoutes`，如 `192.168.10.0/24`），即可用**零 root 用户态 SNAT** 将流量转发到现场 PLC 或摄像头 —— 无需写一条 `iptables` 规则，也不必动内核 `ip_forward`，同时内置并发上限保护（`maxTCPForwardInFlight = 256`、`maxUDPForwardSessions = 512`）并硬拦截云元数据地址（`169.254.169.254` 与 `fd00:ec2::254`）。

同时也要讲清无宿主 TUN 的直接因果：**设备 A 上的普通本地进程无法直接对设备 B 的 Mesh IP 发起 socket 拨号**，因为 MeshCore 刻意不创建宿主网卡也不污染系统路由表。访问流量统一经由笔记本 `atoloa-cli ssh`、`atoloa-cli network connect --forward/--socks5`、Proxy-Edge HTTPS 或浏览器终端到达设备；设备侧通过 `ATOLOA_WG_MESHCORE_EXPORTS` 控制暴露面（默认 `all` 映射至 `127.0.0.1`，生产加固可设为 `none` 或显式白名单 `22=127.0.0.1:22,8080=127.0.0.1:8080`）。

## 三层全栈后量子密码学防护

部署在电站、工厂与移动机器人里的硬件往往要服役 7–10 年，天然处于“先截获、后解密”威胁窗口内。Atoloa 在身份、控制面与数据面全部默认启用后量子算法：

| 保护层面 | 算法与标准 | 主仓库源码位置 |
| :--- | :--- | :--- |
| **设备身份与 JWT 鉴权** | 设备本地 **NIST FIPS 204 `ML-DSA-65`** 密钥 + 90 天短期 mTLS 证书（`2160h`） | `internal/agent/bootstrap/client.go`、`internal/pkg/security/keys.go`、`internal/backend/domain/jwt.go` |
| **控制面与 DERP 传输** | **TLS 1.3 `X25519MLKEM768`**（NIST FIPS 203 混合密钥交换） | `internal/pkg/security/tls_config.go`、`pkg/meshcore/derprelay/server.go` |
| **WireGuard Mesh 数据面** | 默认启用混合后量子握手 **`Noise_IKhfs+psk2_25519+MLKEM768`**（`DisablePostQuantum: false`） | `pkg/meshcore/types.go`、`pkg/meshcore/engine_test.go` |

在此基础上，节点仍支持叠加可选 32 字节静态 WireGuard `PresharedKey`，在临时 `ML-KEM-768` 握手之外再增加一层对称纵深防护。

## 100% 免费 P2P 直连 + 加密 TCP 443 DERP 中继

只要两端 NAT 允许 STUN / DISCO 打洞或端口映射，`magicsock` 就会自动将隧道升级为 **UDP 点对点直连（`PathDirect`）**。**所有 P2P 直连流量不经过 Atoloa 服务器，100% 免费且不计入月度中继配额。**

遇到对称 CGNAT、严格工厂防火墙彻底封杀 UDP，或运维显式开启 `ATOLOA_WG_MESHCORE_ONLY443=1` 时，MeshCore 会无缝切换至 Atoloa 自营的 **TCP 443 TLS DERP 中继（`PathDERP`）**。中继仅鉴权放行已登记节点的公钥，只透传端到端 WireGuard 密文，绝不持有节点私钥，无法解密或篡改任何字节。

## 熬过数小时断网：32 MiB CRC32 离线磁盘环形缓冲

在 4G / Starlink 场景里，链路不是偶尔抖一下，而是经常在设备高温报警或 OOM 崩溃前整段断开。只放内存里缓存，要么一断电就丢数据，要么内存暴涨把小网关拖死。

Atoloa 的 `OfflineSpool`（`internal/agent/localstore/offline_spool.go`）是专为闪存受限边缘设备打造的崩溃安全磁盘 FIFO 环形缓冲：

```text
<dataDir>/spool/
├── seg-0000000000000001.bin   （256 KiB 分段轮转；总容量超 32 MiB 按 FIFO 淘汰最旧分段）
├── seg-0000000000000002.bin   [ 4B 大端长度 | 4B CRC32 IEEE 校验 | Protobuf Envelope ] ...
└── cursor.json                （仅在 Send() 确认投递成功后才持久化推进游标）
```

以下每一项数值均直接核实自 `offline_spool.go` 与 `internal/agent/connection/client.go`：

- **精确 32 MiB 磁盘硬上限**：`DefaultSpoolMaxBytes = 32 MiB`，按 **`256 KiB` 分段文件**（`DefaultSpoolSegmentBytes`）切分，单条记录上限 `512 KiB`（`maxSpoolRecordBytes`）。长时间断网触达 32 MiB 上限时，`enforceCapLocked` 按 FIFO 整段淘汰最旧文件，绝不会写爆设备闪存。
- **逐条 CRC32 掉电保护**：每条记录封装 8 字节头部（4 字节长度 + 4 字节 IEEE CRC32）。即便写盘中途断电，重启后损坏记录会被干净跳过（`corruptSkipped`），不会卡死整条回放队列。
- **同时覆盖遥测、日志与健康状态**：`isSpoolableTopic` 在出站 mTLS 断开或 `Send()` 失败时，统一把**遥测上报（`TopicTelemetryReport`）、设备日志（`TopicLogsLine` / `TopicLogsBatch`）以及应用健康事件（`TopicDeviceAppHealthPrefix`）**全部落盘缓冲。
- **防惊群节流回放**：链路恢复后，`drainOfflineSpool` 按 FIFO **每批 50 条**（`spoolReplayBatchSize = 50`）、批间 **25 ms 节流间隔**（`spoolReplayPaceDelay = 25ms`）稳态补传，确认送达后再推进 `cursor.json` —— 既不怕弱网反复闪断丢数据，也能在整片基站恢复时避免 500 台设备同时洪峰打爆后端。

## 遥测采集节奏与超配额 5 分钟平滑降级

在云端接入侧（`internal/backend/plugins/telemetry/plugin.go`），Atoloa 把采集精度与防失明保护结合在一起：

- **分套餐最小采集间隔**：Free 最短 **60 秒**、Starter **30 秒**、Pro / Business / Enterprise **10 秒**（上限 600 秒），涵盖 `cpu`、`memory`、`disk`、`network`、`runtime` 指标。
- **超配额不致盲的 5 分钟保底降级**：传统监控平台一旦用完月度点数就会彻底停收，导致月底所有告警失明。当租户触发 `domain.ErrQuotaExceeded` 时，`handleOverQuotaDegraded` 只丢弃高频明细，**自动把核心健康指标（`cpu`、`memory`、`disk`、`load`、`uptime`、`online`/`heartbeat`）平滑降级为每台设备每 5 分钟保留一次**，既不产生天价超额账单，也让宕机与高负载告警始终在线。

### 全链路追踪：4G 基站中断 3 小时期间到底发生了什么

把时间线拉回一台部署在户外的 4G 边缘网关，在发生温升异常的同一时刻遭遇 3 小时蜂窝断网：

1. **链路断开转入落盘（`forwardOutgoing`）**：出站 mTLS 调用 `c.Send(env)` 失败后，只要主题命中 `isSpoolableTopic`（`TopicTelemetryReport`、`TopicLogsLine`、`TopicLogsBatch` 及 `TopicDeviceAppHealthPrefix.*`），`client.go` 立即将 Protobuf 信封序列化并送入 `c.spool.Enqueue(raw)`，不再把异常前最珍贵的上下文直接丢弃。
2. **256 KiB 分段轮转与 32 MiB 护盘（`OfflineSpool.Enqueue`）**：每条记录拼上 4 字节长度头与 4 字节 IEEE CRC32，以 `0o600` 权限追加进 `seg-0000000000000001.bin`；每满 `256 KiB` 自动切分新分段。哪怕断网持续极久触及 `32 MiB` 上限，`enforceCapLocked` 会按 FIFO 干净淘汰最旧分段并更新 `SpoolStats.EvictedSegments` / `EvictedBytes`，保证最新故障窗口完整留存且绝不撑爆闪存。
3. **重连后的防惊群节流回放（`drainOfflineSpool`）**：一旦 4G 恢复并重新建立 `ML-DSA-65` + `X25519MLKEM768` 双向 TLS 流，`drainOfflineSpool` 按每批 `50` 条、批间休眠 `25 ms` 的节奏有序补传。`cursor.json` 只在 `c.Send(&env)` 确认后推进；就算补传到一半链路再次闪断，下次重连也会从持久化偏移精准续传。

### 现场网关加固与链路实测命令

控制台与 MCP 工具 `mesh.status` 都会直接展示每个对端节点的实时 `PeerStatus` 快照（`Path: "direct" | "derp"`、`DirectAddr`、`RelayRegion`、`PostQuantum: true`、`RxBytes`、`TxBytes`、`LastHandshake`）。针对严苛企业或工控防火墙，`internal/agent/plugins/wireguard/meshcore_mode.go` 提供了无需改动内核的确定性开关：

```bash
# 在完全封锁 UDP 的防火墙内直接启用 TCP 443 DERP 密文中继
export ATOLOA_WG_MESHCORE_ONLY443=1

# 收紧本地环回映射，仅暴露 SSH 与设备本地 Web 管理端口
export ATOLOA_WG_MESHCORE_EXPORTS="22=127.0.0.1:22,8080=127.0.0.1:8080"
```

在运维工程师自己的笔记本上，无需管理员权限或常驻 VPN 网卡驱动，即可直接穿透 CGNAT 连入设备或现场子网：

```bash
atoloa-cli login --server https://api.atoloa.com
ssh -o ProxyCommand='atoloa-cli ssh %h' ops@lte-gw-04
# 或启动本地 SOCKS5 代理直接访问网关宣告的现场局域网子网
atoloa-cli network connect <network-id> --socks5 127.0.0.1:1080
```

## 弱网与 CGNAT 场景横向对比

| 能力维度 | 传统内核 WireGuard / VPN | 硬件工业 VPN 网关（Ewon / Teltonika） | Atoloa MeshCore + 离线缓冲 |
| :--- | :--- | :--- | :--- |
| **零内核模块 / 免宿主 TUN** | 否（需内核模块与 `CAP_NET_ADMIN`） | 强绑定专用硬件 | **是（用户态 `wireguard-go` + `gVisor netstack`）** |
| **UDP 封杀防火墙穿透** | 需额外套壳代理 | 私有云中继 | **自动回退 TCP 443 DERP 密文中继** |
| **P2P 直连计费** | 自管服务器 | 常按硬件积分或流量计费 | **P2P 点对点直连 100% 免费** |
| **后量子覆盖面** | 仅经典 Curve25519 | 经典 TLS / VPN | **全栈 `ML-DSA-65` + `X25519MLKEM768` + `ML-KEM-768`** |
| **断网遥测 + 日志离线缓冲** | 无（需额外搭栈） | 依赖型号本地缓存 | **内置 32 MiB CRC32 环形缓冲 · 50 条节流补传** |

## 在你最严苛的 4G 现场直接拔网线实测

检验边缘传输架构最靠谱的方法，就是直接拔掉网线或者设上 `ATOLOA_WG_MESHCORE_ONLY443=1` 实测。用 Atoloa 永久免费版接入最多 10 台设备，让设备在断网状态下运行一小时后重连，亲自验证日志与指标按序补传。

- 查看弱网实战场景：[CGNAT 与 Starlink 远程访问方案](/solutions/cgnat-starlink/)、[Mesh 组网方案](/solutions/mesh-networking/)
- 对比硬件 VPN 与组网工具：[Atoloa vs Ewon & Teltonika](/compare/ewon-teltonika/)、[Atoloa vs Tailscale](/compare/tailscale/)、[Atoloa vs ZeroTier](/compare/zerotier/)
- 查阅中继流量配额与留存周期：[套餐定价](/pricing/)，或[预约 15 分钟集群交付试点](/contact/#pilot)在你的真实 SIM / Starlink 硬件上实测。
