---
title: "CGNAT、星链与 4G/5G 无公网 IP 远程访问"
linkTitle: "CGNAT 与星链穿透"
seoTitle: "星链 Starlink CGNAT 与 4G/5G 无公网 IP 内网穿透远程访问方案 | Atoloa"
description: "无公网 IP、运营商级 NAT（CGNAT）、星链 Starlink 与 4G/5G 路由器无需端口映射、无需公网 VPS 中转。支持 Linux、Windows 原生服务、macOS 与 OpenWrt .ipk，提供 WireGuard NAT 打洞、TCP-443 加密中继、浏览器终端与 HTTPS 分享链接。"
icon: "globe"
weight: 4
eyebrow: "CGNAT 与星链穿透"
heading: '穿透 CGNAT、星链与 4G/5G。<span class="gradient-text">彻底告别公网 IP 依赖。</span>'
lead: "如今宽带运营商、星链 Starlink 住宅套餐和 4G/5G 物联网卡默认都处于运营商级 NAT（CGNAT）之后，路由器端口映射和 DDNS 完全失效。Atoloa 采用纯出站 Agent：优先通过 WireGuard NAT 打洞点对点直连，在对称 NAT 或严苛防火墙下自动切至 TCP-443 加密中继。"
heroCTA:
  secondary:
    text: "工作原理"
    url: "#how-it-works"

glance:
  title: "一眼看懂"
  rows:
    - { label: "固定公网 IP / 商业专线", text: "完全不需要——普通宽带、星链与 4G/5G 即装即通" }
    - { label: "路由器端口映射", text: "零入站端口开放" }
    - { label: "NAT 穿透机制", text: "STUN/DISCO WireGuard 打洞直连 + 全球 TCP-443 零解密 DERP 中继" }
    - { label: "支持平台", text: "Linux（x86_64/ARM/MIPS）、OpenWrt .ipk、Windows 原生服务、macOS" }
    - { label: "Web 管理页访问", text: "一键 HTTPS 分享链接，支持工作空间 SSO 或邮箱白名单" }
    - { label: "免费额度", text: "免费版 5 台设备，无需绑卡" }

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
  answer: "Atoloa Agent 仅建立出站 mTLS 与 WireGuard 隧道，出口 IP 漫游自动无缝续传，无需任何入站端口。"

pillars:
  eyebrow: "专为复杂网络环境设计"
  title: "能直连就点对点，不能直连自动走 443 加密中继"
  items:
    - icon: "globe"
      size: "wide"
      title: "自动 NAT 打洞 + 北美 / 欧洲 / 亚太全球中继"
      text: "MeshCore 综合探测 STUN、UPnP、NAT-PMP 与 PCP，即使在 CGNAT 下也能尽可能建立端到端 WireGuard 直连；若双端均位于严格对称 NAT 或禁 UDP 防火墙后，自动切至全球多区域 HTTPS（TCP 443）DERP 中继——中继仅转发 WireGuard 密文，无法窥探业务内容。"
      points:
        - "星链与 4G/5G 出口 IP 变化时自动漫游，不断线"
        - "仅开放 TCP 443 的公司/酒店防火墙同样穿透"
        - "北美、欧洲、东京多区域接入与中继节点就近调度"
    - icon: "terminal"
      size: "wide"
      title: "开箱即用的浏览器终端与 HTTPS 分享链接"
      text: "高延迟卫星或弱网环境下也能在浏览器里打开带录屏回放的交互式终端；还能一键为路由器、监控 NVR 或 Home Assistant 开放带 SSO 或邮箱白名单的 HTTPS 链接。"
      points:
        - "覆盖 Linux、OpenWrt/MIPS `.ipk`、Windows 原生服务（`install.ps1`）与 macOS"
        - "一台 OpenWrt 或 Linux 网关即可通过子网路由带出整个站点局域网"
        - "内置离线告警与断网遥测缓存，弱网不丢数据"

how:
  eyebrow: "工作原理"
  title: "60 秒让星链或 4G 现场设备上线"
  steps:
    - title: "在路由器、服务器或 Windows 上一行安装"
      text: "从 Atoloa 控制台复制认领命令：Linux/macOS 使用 `install.sh`，Windows 使用 `install.ps1`（自动注册 `AtoloaAgent` 原生服务），OpenWrt 直接安装 `.ipk` 包。"
      codeTitle: "linux / 树莓派"
      code:
        - '<span class="p">$</span> curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | <span class="nowrap">CLAIM_TOKEN=<span class="s">&lt;token&gt;</span> sh</span>'
    - title: "零配置上线并查看状态"
      text: "设备自动出现在控制台，实时上报 CPU、内存与链路延迟——路由器无需改动任何防火墙规则。"
    - title: "打开终端、SSH 或 HTTPS 分享链接"
      text: "直接点开浏览器终端、用 `atoloa-cli ssh` 接入本地客户端，或一键生成邮箱白名单 HTTPS 链接访问本地 Web UI。"

faq:
  - q: "星链住宅版（CGNAT）不用升级商业固定 IP 也能用吗？"
    a: "可以。Atoloa 从不依赖公网 IPv4 或入站端口，星链住宅版、漫游版、4G/5G 随身 Wi-Fi 与运营商 CGNAT 宽带均可直接使用。"
  - q: "如果公司或酒店防火墙封禁了全部 UDP 端口怎么办？"
    a: "当 UDP 被拦截或两端同为严格对称 NAT 时，Atoloa 会自动回退到标准 HTTPS（TCP 443）加密 DERP 中继，端到端 WireGuard 加密依然全程生效。"
  - q: "可以直接装在 OpenWrt 4G/5G 路由器上吗？"
    a: "可以。Atoloa 官方发布零依赖 OpenWrt `.ipk` 包，覆盖 `x86_64`、`aarch64`、`armv7` 与软浮点 `mips`/`mipsel`/`mips64`，内置 `procd` 服务与 UCI 配置。"
  - q: "支持在 CGNAT 后的 Windows 电脑上作为后台服务运行吗？"
    a: "支持。以管理员身份运行 PowerShell 一行安装命令（`install.ps1`），自动校验 SHA-256、部署 Wintun 驱动并注册开机自启的 `AtoloaAgent` Windows 原生服务。"
---

## 面向 CGNAT 常态化的远程架构

运营商级 NAT 早已不是少数场景，而是星链、4G/5G 移动宽带与家庭光纤的默认网络形态。Atoloa 从底层设计即假设所有设备都在多重 NAT 之后，把纯出站连接、端到端加密与自动中继兜底作为一等公民。
