---
title: "异地组网：自带运维能力的 WireGuard 网络"
linkTitle: "异地组网"
seoTitle: "WireGuard 异地组网与集群运维 | Atoloa"
description: "纯用户态 WireGuard 异地组网，支持全平台与免费 P2P 直连，TCP 443 密文中继兜底，内置录制终端、容器发布与 38 个 MCP 工具。"
icon: "mesh"
weight: 4
date: 2026-09-15
lastmod: 2026-12-30
eyebrow: "异地组网"
heading: 'WireGuard 异地组网，<span class="gradient-text">自带运维能力</span>'
lead: "在比较 Tailscale、ZeroTier、NetBird 或 Headscale？Atoloa 用纯用户态 WireGuard 穿透 NAT，把你的笔记本和各地的 Linux、macOS、Windows 机器接起来，全程端到端加密——并直接自带完整的集群控制平面。"
heroCTA:
  secondary:
    text: "选组网工具前先问这五个问题"
    url: "#choosing"

glance:
  title: "一眼看懂"
  rows:
    - { label: "数据面", text: "纯用户态 WireGuard（`wireguard-go` + 用户态网络栈）：免内核模块、免宿主 TUN 网卡" }
    - { label: "路径与后量子", text: "优先 P2P 直连（100% 免费）；TCP 443 密文 DERP 兜底；混合 X25519 + ML-KEM-768" }
    - { label: "支持平台", text: "Agent 与 `atoloa-cli` 均覆盖 Linux（x86_64/ARM/MIPS）、macOS 与 Windows（`install.ps1`）" }
    - { label: "整个现场", text: "纯用户态零 root SNAT 子网路由（推荐部署在 Linux 网关）" }
    - { label: "免费版", text: "10 台活跃设备（归档免费、P2P 直连免费），自动创建 Default Mesh" }

pillars:
  eyebrow: "组网能力"
  title: "穿透 NAT 的加密网络"
  items:
    - icon: "mesh"
      size: "wide"
      title: "纯用户态 WireGuard，免内核模块与宿主 TUN"
      text: "MeshCore 让 WireGuard 完全运行在用户态（`wireguard-go` + gVisor netstack），默认协商混合后量子密钥交换 `X25519 + ML-KEM-768`（`Noise_IKhfs`），设备上无需内核模块，也不创建宿主 TUN 网卡。"
      points:
        - "通过 NAT 打洞（STUN、UPnP、NAT-PMP、PCP）建立点对点直连"
        - "加密 DERP 中继兜底，网络只放行 443 端口时自动切换纯 TCP 443 模式"
        - "每个节点都会上报当前是直连还是中继、最近一次握手时间和流量"
    - icon: "server"
      size: "wide"
      title: "不用自建中继服务器"
      text: "中继由 Atoloa 运营：不必像 Headscale 或自建 DERP 那样自己维护协调服务器和中继。中继只转发 WireGuard 密文，只放行已登记的设备与客户端密钥。"
      points:
        - "P2P 直连流量 100% 免费不限量；仅中继与 Proxy-Edge 代理流量计入月额度"
        - "Business 和 Enterprise 可为你的组织启用专属中继路由"
    - icon: "globe"
      size: "full"
      title: "机器在哪里，网络就到哪里"
      text: "法兰克福的服务器、圣保罗的网关、门店的 Windows 工控机、家里的显卡主机，各自只需一条出站连接就能加入自动预置的 `Default Mesh`。你的笔记本能直连时点对点直连，不能时经加密中继转发，所有机器都在同一个控制台里运维。"
    - icon: "link"
      title: "零 root 用户态子网路由"
      text: "基于纯用户态零 root SNAT（无需 `iptables`，推荐部署在 Linux 网关上）即可把摄像头、PLC、打印机、NAS 等整片现场局域网接入组网，在 macOS、Linux 或 Windows 上用 `atoloa-cli` 访问。"
    - icon: "terminal"
      title: "组网和运维在同一张网里"
      text: "装了 Agent 的每台设备同时也是受管设备：自动录制的 `asciicast v2` 浏览器终端、带宿主安全策略的容器部署、32 MiB 离线缓冲遥测、实时日志、告警与 38 个 MCP 工具。"
    - icon: "users"
      title: "组织、B2B2X 门户与审计"
      text: "全套餐内置角色、绑定角色的 API Key 与只可追加审计日志；Pro 起开放入门 B2B2X（3 个自定义角色与 PG 16 RLS 集群门户 + 2 个自定义域名）；Business 与 Enterprise 升级至 25 个角色、10/100 个域名、OIDC/SAML 2.0 SSO 与实时 SIEM。"

compare:
  eyebrow: "对比"
  title: "只要组网，还是组网加运维"
  lead: "如果你只需要给几台笔记本组个网，纯组网工具可能更合适；如果网络里是需要运维的机器，Atoloa 能帮你省掉第二套、第三套工具。"
  us: 1
  columns: ["", "Atoloa", "常见组网工具", "自建方案（如 Headscale）"]
  rows:
    - label: "穿透 NAT 的点对点 WireGuard（P2P 免费）"
      cells: ["yes", "yes", "yes"]
    - label: "托管 TCP 443 DERP 中继，无需自建"
      cells: ["yes", "yes", "no"]
    - label: "按角色授权的录制浏览器终端"
      cells: ["yes", "part", "no"]
    - label: "容器部署 + 宿主安全策略"
      cells: ["yes", "no", "no"]
    - label: "设备遥测、32 MiB 离线缓冲、日志与告警"
      cells: ["yes", "no", "no"]

faq:
  - q: "Atoloa 能替代 Tailscale 吗？"
    a: "如果你要的是用笔记本穿透 NAT 访问 Linux、macOS 和 Windows 机器的 WireGuard 组网，可以。区别在于组网之外的部分：Atoloa 自营 DERP 中继无需自建，并在网络之上直接集成录制浏览器终端、SSO Proxy-Edge、容器部署、遥测、日志、告警与 38 个 MCP 工具，由同一套角色与审计日志管控。目前通过浏览器控制台运维机器，并可在 macOS、Linux 与 Windows 上用 `atoloa-cli`（支持 Google/GitHub 浏览器 OAuth）连接；桌面和移动客户端正在开发中。如果你现在就需要给员工手机装 VPN，手机用纯组网工具、生产集群交给 Atoloa 即可。"
  - q: "ZeroTier 有哪些替代方案，怎么选？"
    a: "选组网工具时，重点看中继由谁运营、能不能穿透仅放行 TCP 443 的网络、除了连通之外还能做什么、机器分散在各处时能不能都连上，以及按你的设备数和人数算下来的价格。Atoloa 自营零解密中继、支持纯 TCP 443、P2P 直连流量 100% 免费，并自带录制浏览器终端、容器部署、监控和告警。"
  - q: "机器分布在不同国家能连成一张网吗？设备之间能互相调用吗？"
    a: "能。Agent 只需要出站连接，无论机器在哪朵云、哪个机房或哪条宽带后，都能加入同一张网络，你的笔记本可直连或经加密中继访问。需要注意的是：由于 `atoloa-agent` 采用纯用户态 WireGuard 运行、不在宿主机创建 OS TUN 网卡或系统路由表，一台设备上的普通进程不能直接通过 Mesh IP 拨号访问另一台设备。"
  - q: "需要像 Headscale 或自建 NetBird 那样自己维护协调服务器和中继吗？"
    a: "不需要。Atoloa 提供全托管控制平面与自营 TCP 443 DERP 中继，开箱即用（Enterprise 年度合同支持私有化部署）。"
  - q: "支持 OpenWrt 路由器、MIPS 设备和 Windows 吗？"
    a: "支持。MeshCore 完全在用户态运行 WireGuard（免内核模块、免宿主 TUN），官方提供 Linux `mipsle`、`mips`、`mips64le`、`mips64` 软浮点、`armv7`/`arm64`/`amd64`、macOS（`arm64`/`amd64`）与 Windows（通过 `install.ps1` 安装原生服务 `AtoloaAgent`）二进制包。另提供 OpenWrt 的 `.ipk` 安装包，测试不如其他 Linux 版本充分，且 OpenWrt 上暂时不能设置端口清单。详见 [OpenWrt 与 MIPS 指南](https://docs.atoloa.com/zh/guide/openwrt-mips)。"
  - q: "用的是 WireGuard 吗？"
    a: "是。MeshCore 在用户态运行 WireGuard（`wireguard-go` + gVisor netstack），默认启用混合后量子 `X25519 + ML-KEM-768`，通过 NAT 打洞建立免费 P2P 直连，打洞失败时回退到经 TLS（TCP 443）的加密 DERP 中继。"
  - q: "怎么通过网络访问设备上的服务？"
    a: "新工作区已自动启用全部 6 大插件并创建绑定 `Default` 集群的 `Default Mesh`。在 macOS、Linux 或 Windows 上执行 `atoloa-cli login --server https://api.atoloa.com`（支持 Google/GitHub 浏览器 OAuth、`--email` 与 `--api-key`）后，即可使用 `atoloa-cli ssh`、本地 SOCKS5 代理或端口转发，也可在控制台直接签发受 SSO 保护的 Proxy-Edge HTTPS 链接。在私有网络内，组织成员默认可访问设备端口（含 `127.0.0.1`），除非通过 `ATOLOA_WG_MESHCORE_EXPORTS` 限制。暂不支持自动域名解析（MagicDNS），桌面与移动客户端正在开发中。"
  - q: "中继能看到我的流量吗？"
    a: "不能。中继从不持有网络私钥，只在已登记的节点之间转发 WireGuard 密文，未登记的密钥一律拒绝。"
  - q: "异地组网怎么接入监控摄像头、NVR？"
    a: "在现场任意主机（推荐 Linux 网关）上安装 `atoloa-agent` 并开启纯用户态零 root SNAT 子网路由，即可把现场局域网接入网络；随后在 macOS、Linux 或 Windows 上用 `atoloa-cli` 经网关安全访问摄像头和 NVR，无需映射到公网。"
  - q: "手机和笔记本怎么接入？"
    a: "目前可以用任意手机或电脑浏览器登录 `console.atoloa.com` 运维设备，在 macOS、Linux 与 Windows 笔记本上还可使用支持浏览器 OAuth 登录的 `atoloa-cli`。macOS、Windows、Linux、iOS 和 Android 原生客户端正在开发中。"
  - q: "免费版能连多少台设备？"
    a: "免费版包含 10 台活跃设备（归档免费、P2P 直连免费）、2 个席位和 6 台个人机器，无需绑卡；Starter {price:starter:month}/月（30 台、5 席位），Pro {price:scale:month}/月（100 台、15 席位，含入门 B2B2X 客户门户）。详见[价格](/pricing/)。"
---

## 选组网工具前，先问这五个问题 {#choosing}

1. **中继在哪、由谁运营？** 直连失败时，流量都要经过中继。Atoloa 自营中继，中继只能看到密文。
2. **最严格的网络下还能不能通？** 看看是否有只用 TCP 443 也能工作的中继模式。
3. **除了连通，还能做什么？** 连上机器只是第一步，录制终端、重启容器、部署更新、掉线告警才是日常。
4. **机器分散在各处时，能不能都连上？** 机器分布在不同现场、不同云和家庭宽带时，网络最好只要求出站连接，在 CGNAT 和只放行 TCP 443 的防火墙后面也能工作。
5. **规模变大后要花多少钱？** 用你自己的设备数、人数来算，并确认 P2P 流量和归档设备是否免费。
