---
title: "CGNAT、星链与 4G/5G 无公网 IP 远程访问"
linkTitle: "CGNAT 与星链穿透"
seoTitle: "星链与 4G/5G CGNAT 穿透方案 | Atoloa"
description: "无公网 IP 穿透星链、4G/5G 与 CGNAT：零端口映射、P2P 直连免费、443 密文中继兜底，内置 32 MiB 断网缓冲与录制终端。"
icon: "globe"
weight: 5
date: 2026-09-15
lastmod: 2026-12-30
eyebrow: "CGNAT 与星链穿透"
heading: '穿透 CGNAT、星链与 4G/5G。<span class="gradient-text">彻底告别公网 IP 依赖。</span>'
lead: "如今宽带运营商、星链 Starlink 住宅套餐和 4G/5G 物联网卡默认都处于运营商级 NAT（CGNAT）之后，路由器端口映射和 DDNS 完全失效。Atoloa 采用纯出站 Agent：优先通过用户态 WireGuard NAT 打洞点对点直连，在对称 NAT 或严苛防火墙下自动切至 TCP-443 加密中继。"
heroCTA:
  secondary:
    text: "工作原理"
    url: "#how-it-works"

glance:
  title: "一眼看懂"
  rows:
    - { label: "固定公网 IP / 商业专线", text: "完全不需要——普通宽带、星链与 4G/5G 即装即通" }
    - { label: "路由器端口映射", text: "零入站端口开放" }
    - { label: "NAT 穿透机制", text: "STUN/DISCO WireGuard 打洞直连（P2P 免费）+ 全球 TCP-443 零解密 DERP 中继" }
    - { label: "支持平台", text: "Linux（x86_64/ARM/MIPS）、macOS（`launchd`）与 Windows（`install.ps1` 注册原生服务 `AtoloaAgent`）；另提供 OpenWrt `.ipk`。" }
    - { label: "Web 管理页访问", text: "签发受 SSO 或邮箱白名单保护的 Proxy-Edge HTTPS 链接（免费版临时 ≤24h，Starter 起永久，Pro 起支持单机自定义域名），或用 `atoloa-cli` 转发端口。" }
    - { label: "断网抗性", text: "32 MiB 本地磁盘离线缓冲同时暂存遥测与日志，链路恢复自动批量补传" }

problem:
  eyebrow: "为什么传统远程方案在 CGNAT 下纷纷失效"
  title: "没有公网 IP 时，端口映射、DDNS 和反向 SSH 都不够用"
  items:
    - kicker: "共享出口"
      title: "路由器 WAN 口拿不到公网 IPv4"
      text: "在运营商 CGNAT、星链或 4G/5G 网络下，WAN 地址位于 100.64.0.0/10 保留段。路由器上映射 22 或 8123 端口外界根本无法触达。"
    - kicker: "额外成本"
      title: "买公网专线或自建 VPS 跳板机费钱费力"
      text: "为了远程连几台机器升级企业专线，或额外租一台 VPS 维护 frps / WireGuard 服务端，意味着持续的月租账单和暴露在公网上的安全维护负担。"
    - kicker: "链路切换"
      title: "4G/5G 换 IP 或星链切换节点导致隧道假死"
      text: "移动网络和卫星链路出口 IP 频繁漫游，手工拼凑的 autossh / 反向隧道经常静默挂死。"
  answer: "Atoloa Agent 仅建立出站 mTLS 1.3 与用户态 WireGuard 隧道，出口 IP 变化自动重连，断网本地缓存 32 MiB 遥测与日志，零入站端口即可打开录制终端与 Proxy-Edge 入口。"

pillars:
  eyebrow: "专为复杂网络环境设计"
  title: "能直连就点对点，不能直连自动走 443 加密中继"
  items:
    - icon: "globe"
      size: "wide"
      title: "自动 NAT 打洞 + 北美 / 欧洲 / 亚太全球中继"
      text: "MeshCore 综合探测 STUN、UPnP、NAT-PMP 与 PCP，即使在 CGNAT 下也能建立 100% 免费的端到端 WireGuard 直连；若双端均位于严格对称 NAT 或禁 UDP 防火墙后，自动切至全球多区域 HTTPS（TCP 443）DERP 中继——中继仅转发 WireGuard 密文，无法窥探业务内容。"
      points:
        - "星链与 4G/5G 出口 IP 变化后自动重连"
        - "仅开放 TCP 443 的公司/酒店防火墙同样穿透"
        - "北美、欧洲（法兰克福）与日本（东京）多区域接入与中继就近调度"
    - icon: "terminal"
      size: "wide"
      title: "录制终端、32 MiB 断网缓冲与 atoloa-cli"
      text: "高延迟卫星或弱网环境下也能在浏览器里打开带 `asciicast v2` 录制的交互式终端。设备 Web 界面可签发受 SSO 保护的 Proxy-Edge HTTPS 链接；在 macOS、Linux 或 Windows 上用 `atoloa-cli` 经浏览器 OAuth（Google/GitHub、`--email` 或 `--api-key`）即可直连 SSH 或转发端口。"
      points:
        - "安装脚本自动配置 systemd、SysV、OpenWrt procd、macOS launchd 或原生 Windows 服务 `AtoloaAgent`（无需宿主 TUN 或 Wintun）"
        - "通过纯用户态零 root SNAT 子网路由（推荐部署在 Linux 网关）带出整片现场局域网"
        - "32 MiB 本地磁盘 FIFO 离线缓冲同时覆盖遥测与日志，网络恢复后自动批量补传，配合预置离线告警不漏报"

how:
  eyebrow: "工作原理"
  title: "让星链或 4G 现场设备上线"
  steps:
    - title: "在服务器、网关或 Windows 主机上一行安装"
      text: "从 Atoloa 控制台复制认领命令，在 Linux 或 macOS 上以 root 运行（Windows 在管理员 PowerShell 运行 `install.ps1`；OpenWrt 另提供 `.ipk` 包）。"
      codeTitle: "linux / 树莓派 · root"
      code:
        - '<span class="p">$</span> curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | <span class="nowrap">CLAIM_TOKEN=<span class="s">&lt;token&gt;</span> sh</span>'
    - title: "确认设备已经上线"
      text: "新工作区已自动启用全部 6 大内置插件并创建 `Default Mesh`。设备自动出现在控制台，无需改动路由器任何防火墙规则。"
    - title: "打开录制终端，或从笔记本直连 SSH"
      text: "直接点开录制浏览器终端。想用本地 OpenSSH 客户端时，在 macOS、Linux 或 Windows 上执行 `atoloa-cli login --server https://api.atoloa.com`（Google/GitHub 浏览器 OAuth），随后运行 `ssh -o ProxyCommand='atoloa-cli ssh %h' user@<device-name>` 或经 `Default Mesh` 转发端口。"

faq:
  - q: "星链住宅版（CGNAT）不用升级商业固定 IP 也能用吗？"
    a: "可以。Atoloa 从不依赖公网 IPv4 或入站端口，星链住宅版、漫游版、4G/5G 随身 Wi-Fi 与运营商 CGNAT 宽带均可直接使用。"
  - q: "如果公司或酒店防火墙封禁了全部 UDP 端口怎么办？"
    a: "当 UDP 被拦截或两端同为严格对称 NAT 时，Atoloa 会自动回退到标准 HTTPS（TCP 443）加密 DERP 中继，端到端 WireGuard 加密依然全程生效。"
  - q: "4G 或星链断网期间，遥测指标和设备日志会丢吗？"
    a: "不会。每个 Agent 内置 `32 MiB` 本地磁盘 FIFO 离线缓冲，断网期间同时暂存遥测与日志，链路恢复后自动分批补传，同时预置默认离线告警会及时通知故障。"
  - q: "可以直接装在 OpenWrt 4G/5G 路由器上吗？"
    a: "可以，官方提供 OpenWrt `.ipk` 安装包及静态 Linux MIPS/ARM 二进制。OpenWrt `.ipk` 的测试不如 systemd Linux 充分，且 OpenWrt 上暂时不能设置端口清单（`ATOLOA_WG_MESHCORE_EXPORTS`）。"
  - q: "可以在 CGNAT 后的远程 Windows 电脑上安装 Agent 吗？"
    a: "可以。在管理员 PowerShell 中运行 `install.ps1` 即可注册原生 Windows 服务 `AtoloaAgent`（amd64/arm64），纯用户态 WireGuard 无需安装 TUN 驱动。Windows 支持核心管控、MeshCore、Proxy-Edge、遥测、文件日志与管道版 PowerShell/CMD 终端（Docker 命名管道与 ConPTY 缩放持续完善中）。"
---

## 面向 CGNAT 常态化的远程架构

运营商级 NAT 早已不是少数场景，而是星链、4G/5G 移动宽带与家庭光纤的默认网络形态。Atoloa 从底层设计即假设所有设备都在多重 NAT 之后，把纯出站连接、TCP 443 密文回退以及 32 MiB 遥测与日志离线缓冲作为默认能力内置其中。
