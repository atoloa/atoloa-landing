---
title: "Atoloa 与 ngrok、frp 对比"
linkTitle: "Atoloa 对比 ngrok / frp"
seoTitle: "ngrok 与 frp 替代方案：WireGuard 组网 + SSO Proxy-Edge 反代 | Atoloa"
description: "寻找免自建 VPS 的 ngrok 或 frp 替代方案？逐项对比 ngrok、frp 与 Atoloa：纯出站 WireGuard 组网（P2P 免费）、带 SSO 与自定义域名（Business+）的 Proxy-Edge HTTPS 入口、录制浏览器终端、38 个 MCP 工具与 B2B2X 门户。"
icon: "link"
weight: 4
aliases:
  - "/vs/frp-ngrok/"
eyebrow: "ngrok 与 frp 替代方案"
heading: 'ngrok 与 frp 替代方案：<span class="gradient-text">零开放端口，按需受控 HTTPS 入口</span>'
lead: "frp 和 ngrok 是内网穿透工具，把 NAT 后的服务映射到公网地址。Atoloa 先把机器放进纯用户态 WireGuard 加密私网（P2P 直连流量免费），需要对外开放 Web 界面时再通过内置 Proxy-Edge 签发受公开、工作区 SSO 或邮箱白名单保护的 HTTPS 链接——Business+ 支持自定义域名（ACME/自有证书），设备零入站端口，也无需自建 VPS。"
checked: 2026-12-30

glance:
  title: "一眼看懂"
  rows:
    - { label: "SSO HTTPS Proxy-Edge", verdict: "Atoloa", side: "us", text: "免费版临时 ≤24h（2 端口），Starter+ 永久，Business+ 支持 ACME/自有证书自定义域名" }
    - { label: "原始 TCP/UDP 与边缘规则", verdict: "frp、ngrok", side: "them", text: "原始公网 TCP/UDP 端口转发、自建开源 frps 与 ngrok Traffic Policy 规则" }
    - { label: "P2P 直连组网", verdict: "Atoloa", side: "us", text: "WireGuard 加密私网，P2P 直连流量免费，TCP 443 DERP 密文回退" }
    - { label: "自建服务器", verdict: "仅 frp 需要", side: "even", text: "frps 必须部署在你自己维护和打补丁的公网 IP 服务器上" }
    - { label: "集群运维与 B2B2X", verdict: "Atoloa", side: "us", text: "录制终端、容器与宿主策略、遥测与 32 MiB 缓冲、38 个 MCP 工具及 B2B2X 门户" }
    - { label: "计费方式", verdict: "各不相同", side: "even", text: "frp 免费（服务器自理）；ngrok 按套餐/用量；Atoloa 10 台活跃免费，Starter {price:starter:month}/月" }

pillars:
  eyebrow: "怎么选"
  title: "看你需要原始公网隧道，还是整套设备集群运维"
  lead: "如果公网流量需要原始 TCP/UDP 端口或可编程 HTTP 网关策略，用内网穿透；如果你在运维远程 Linux 机器、内部 Web 面板或客户交付门户，Atoloa 一套替代隧道和拼凑工具。"
  items:
    - icon: "link"
      size: "wide"
      title: "这些情况，内网穿透更合适"
      text: "公网上的任意客户端需要原始 TCP/UDP 转发或边缘 HTTP 规则。"
      points:
        - "需要原始公网 TCP/UDP 端口隧道（非 HTTP 协议）或可编程 HTTP Traffic Policy 策略"
        - "frp：你已经有一台公网服务器，想用一个完全由自己掌控的开源反向代理"
        - "ngrok：需要托管公网 API 网关，并在入口前置 OAuth、JWT 校验或 IP 限制策略"
    - icon: "shield"
      size: "wide"
      title: "这些情况，Atoloa 更合适"
      text: "你在连接并运维远程设备、内部控制台或 B2B2X 客户门户。"
      points:
        - "设备零入站端口——团队通过免费 P2P WireGuard 私网或录制浏览器终端直接访问"
        - "需要受 SSO 保护的 Proxy-Edge HTTPS 链接暴露本地 Web UI（免费版临时 ≤24h，Starter+ 永久，Business+ 支持 ACME/自有证书自定义域名）"
        - "要管理一批设备，希望单 Agent 集成带宿主安全策略的容器部署、32 MiB 断网缓冲、告警与 38 个 MCP 工具"
        - "不想为了内网穿透长期维护、续期证书并打补丁一台公网 frps 服务器"

compare:
  eyebrow: "逐项对比"
  title: "Atoloa、frp 与 ngrok 功能对比"
  lead: "frp 和 ngrok 的信息均来自它们自己的文档和价格页面，资料来源和核对日期列在本页末尾。"
  us: 1
  columns: ["", "Atoloa", "frp", "ngrok"]
  rows:
    - label: "核心定位"
      cells: ["带 WireGuard 组网与 Proxy-Edge 的边缘集群控制平面", "自己部署的开源反向代理", "托管的内网穿透与 API 网关服务"]
    - label: "服务在哪里可以被访问"
      cells: ["私有 WireGuard 网络内，或经 Proxy-Edge HTTPS 链接（支持随机链接或 Business+ 自定义域名）", "`frps` 服务器的某个端口或域名上", "ngrok 入口地址上：默认公开，也可设为内部入口"]
    - label: "需要自己运行的服务器"
      cells: ["无（全托管云；Enterprise 支持私有化部署）", "`frps`，部署在有公网 IP 的机器上", "无"]
    - label: "加密"
      cells: ["WireGuard 端到端加密（混合 X25519 + ML-KEM-768），中继仅见密文；控制面走 mTLS 1.3", "`frpc` 与 `frps` 之间默认启用 TLS；仅在配置 CA 后 `frpc` 才校验服务器证书", "Agent 通过 443 端口向 ngrok 发起出站连接"]
    - label: "访问控制与企业 SSO"
      cells: ["工作区 RBAC、Proxy-Edge 公开/SSO/邮箱白名单鉴权，以及 Business+ OIDC/SAML 2.0 SSO 与 PG 16 RLS 客户门户", "任何连上该端口的人均可访问，除非加 HTTP basic auth 或改用带共享密钥的 STCP/XTCP", "任何拿到地址的人均可访问，除非加 Traffic Policy 规则（OAuth、OIDC、IP 限制、basic auth）"]
    - label: "临时或永久 HTTPS 网页链接"
      cells: ["Proxy-Edge HTTPS 链接：免费版临时 ≤24h（2 端口），Starter+ 永久不限端口，随时一键撤销", "yes", "yes"]
    - label: "自定义 HTTPS 域名"
      cells: ["yes（Business 10 个 / Enterprise 100 个 CNAME 校验域名，支持 ACME 自动签发或自有证书）", "yes（挂在你自己的 `frps` 上）", "yes"]
    - label: "原始公网 TCP/UDP 隧道"
      cells: ["no（私网 TCP 访问请走 WireGuard 组网或 `atoloa-cli` 端口转发）", "yes", "yes（TCP / TLS）"]
    - label: "集群运维与 AI 运维"
      cells: ["录制浏览器终端、容器部署与宿主安全策略、遥测、32 MiB 缓冲、日志告警、38 个 MCP 工具与 SIEM", "各代理与流量仪表盘", "设备网关：每台设备一个入口与一套凭据"]
    - label: "计费方式"
      cells: ["按活跃设备计费：免费版 10 台（归档免费、P2P 免费）；Starter {price:starter:month}/月（30 台、永久 Proxy-Edge）；Pro {price:scale:month}/月（100 台）；Business {price:business:month}/月（300 台、10 个自定义域名）；Enterprise {price:enterprise:year}/年（1,000 台）", "免费开源（Apache-2.0），服务器费用自理", "免费版有用量限制；付费套餐部分按用量计费"]
  link:
    path: "/solutions/remote-access"
    text: "不用端口映射的远程访问"

sources:
  - { title: "frp GitHub 仓库（README）", url: "https://github.com/fatedier/frp" }
  - { title: "frp：TLS", url: "https://gofrp.org/en/docs/features/common/network/network-tls/" }
  - { title: "frp：STCP 与 SUDP", url: "https://gofrp.org/en/docs/features/stcp-sudp/" }
  - { title: "frp：XTCP", url: "https://gofrp.org/en/docs/features/xtcp/" }
  - { title: "frp：HTTP basic auth", url: "https://gofrp.org/en/docs/features/http-https/auth/" }
  - { title: "frp：frpc 与 frps 之间的认证", url: "https://gofrp.org/en/docs/features/common/authentication/" }
  - { title: "ngrok 价格", url: "https://ngrok.com/pricing" }
  - { title: "ngrok：免费版限制", url: "https://ngrok.com/docs/pricing-limits/free-plan-limits" }
  - { title: "ngrok：OAuth Traffic Policy", url: "https://ngrok.com/docs/gateway/traffic-policy/actions/oauth" }
  - { title: "ngrok：内部入口（internal endpoints）", url: "https://ngrok.com/docs/gateway/endpoints/internal-endpoints" }
  - { title: "ngrok：设备网关", url: "https://ngrok.com/use-cases/device-gateway" }

faq:
  - q: "可以用 Atoloa 替换 frp 或 ngrok 吗？"
    a: "如果你希望设备零入站端口、拥有免费 P2P WireGuard 私网、无需自建 `frps` 就能签发受 SSO 保护的 Proxy-Edge HTTPS 链接（Business+ 支持 ACME/自有证书自定义域名），并在同一个 Agent 上搞定终端、容器部署、遥测告警与 38 个 MCP 工具，完全可以替换。如果你需要原始公网 TCP/UDP 转发、开源自建 `frps` 或面向公开网站的边缘 Traffic Policy 策略，请继续使用 frp 或 ngrok。详见[不用端口映射的远程访问](/solutions/remote-access/)。"
  - q: "用 frp 把服务暴露到公网安全吗？"
    a: "取决于你的配置。`frp` 默认用 TLS 加密 `frpc` 与 `frps` 之间的连接，但仅在配置了 CA 时 `frpc` 才校验服务器证书。发布在 `frps` 上的服务默认对任何连上该端口的人开放，除非加上 basic auth（仅限 HTTP 代理）或改用带共享密钥的 STCP/XTCP。使用 Atoloa 时，设备不开放任何公网端口；Proxy-Edge 链接按需开启并可强制要求工作区 SSO 或邮箱白名单。"
  - q: "需要一台有公网 IP 的服务器吗？"
    a: "frp 需要：`frps` 必须能从公网访问。ngrok 是托管服务，不需要。Atoloa 也不需要：Agent 仅建立出站连接。"
  - q: "能用 Atoloa 暴露 Web UI、接收 Webhook 或绑定自有域名吗？"
    a: "可以。Proxy-Edge 为设备 HTTP/WebSocket 端口签发可撤销 HTTPS 链接，支持公开、工作区 SSO 或邮箱白名单：免费版含临时链接（≤24h、最多 2 个活跃端口），Starter 与 Pro 解锁永久不限端口链接，Business（10 个）与 Enterprise（100 个）支持 CNAME 校验的自定义域名（ACME 自动签发或加密自有证书）。原始公网 TCP/UDP 端口请继续用内网穿透。"
  - q: "Atoloa 和 Cloudflare Tunnel 有什么区别？"
    a: "Cloudflare Tunnel 擅长把公网 Web 应用挂在 Cloudflare DNS、CDN、WAF 与 Access 策略后面；Atoloa 面向私有设备组网与集群运维：提供免费 P2P WireGuard、录制浏览器终端、带宿主安全策略的容器部署、32 MiB 断网遥测缓冲、38 个受审批护栏约束的 MCP 工具，以及免配 DNS 起步、Business+ 支持自定义域名的 SSO Proxy-Edge。"
  - q: "价格怎么比？"
    a: "frp 免费开源（Apache-2.0），但 `frps` 服务器的费用、运维和补丁都由你负责。ngrok 有带用量限制的免费版，付费套餐部分按用量计费。Atoloa 按活跃设备计费（归档免费、P2P 直连流量免费）：免费版含 10 台活跃设备和 2 个席位（临时 ≤24h Proxy-Edge + 38 个 MCP 工具），Starter {price:starter:month}/月（30 台、5 席位、永久 Proxy-Edge），Pro {price:scale:month}/月（100 台），Business {price:business:month}/月（300 台，含 10 个自定义域名、OIDC/SAML SSO、B2B2X 客户门户与 SIEM）。"
---

## 一句话总结

frp 和 ngrok 解决的是"服务在 NAT 后面，互联网访问不到"：给服务一个公网地址。
Atoloa 解决的是"我要远程连上、运维并受控交付我的设备集群"：先把设备放进免费
P2P WireGuard 私网，只在需要时按需打开受 SSO 保护的 Proxy-Edge HTTPS 入口。

两者各有明确边界。陌生人必须访问公网 TCP/UDP 端口或需要可编程 CDN/API 网关规则时，
选隧道工具；你要运维远程 Linux 设备、内部管理面板或 B2B2X 客户门户时，选 Atoloa。

## 内网穿透是怎么工作的

- **frp** 是开源软件。你在一台有公网 IP 的服务器上运行 `frps`，服务旁边的 `frpc`
  主动连过去；之后 `frps` 在自己的端口或域名上暴露该服务。
- **ngrok** 是托管服务。它的 Agent 通过 443 端口主动连出去，由 ngrok 提供 HTTP、
  HTTPS、TCP 或 TLS 入口（除非设为内部入口，否则默认公开）。

## 发布到公网之前，先检查这几点

- **谁能访问。** 发布出去的端口或地址在加规则之前，任何发现它的人都能访问。frp 提供
  HTTP basic auth 与带共享密钥的 STCP/XTCP；ngrok 提供 OAuth、OpenID Connect、IP
  限制与 basic auth 等 Traffic Policy 规则。
- **隧道本身。** frp 默认在 `frpc` 与 `frps` 之间启用 TLS，但只有配置了 CA，`frpc`
  才会校验服务器证书。
- **背后的服务。** 只要服务可从公网访问，它自身的认证与安全补丁就必须持续维护。

## Atoloa 的做法

每台设备运行一个只建立出站 mTLS 连接的轻量 Agent，加入加密 WireGuard 私网，设备上
零入站端口暴露。在工作区内，访问按 RBAC 角色控制（设备侧支持 `ATOLOA_WG_MESHCORE_EXPORTS`
端口过滤，Business+ 支持 PostgreSQL 16 RLS 集群级客户门户）。需要用浏览器打开本地
Web 界面时，Proxy-Edge 按需签发受工作区 SSO 或邮箱白名单保护的可撤销 HTTPS 链接
（Business+ 支持 CNAME 校验自定义域名），同时内置录制浏览器终端、带宿主安全策略的
容器部署、32 MiB 断网遥测缓冲、告警与 38 个受控 MCP 工具。
