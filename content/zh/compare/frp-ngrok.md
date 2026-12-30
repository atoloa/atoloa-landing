---
title: "Atoloa 与 ngrok、frp 对比"
linkTitle: "Atoloa 对比 ngrok / frp"
seoTitle: "Atoloa vs ngrok/frp：免自建组网与反代"
description: "免自建 VPS 的 ngrok/frp 替代：对比 Atoloa 免费 P2P 组网、SSO Proxy-Edge、录制终端、容器与 38 MCP 工具。"
date: 2026-09-15
lastmod: 2026-12-30
icon: "link"
weight: 4
aliases:
  - "/vs/frp-ngrok/"
eyebrow: "ngrok 与 frp 替代方案"
heading: 'ngrok 与 frp 替代方案：<span class="gradient-text">零开放端口，按需受控 HTTPS 入口</span>'
lead: "frp 和 ngrok 是内网穿透工具，把 NAT 后的服务映射到公网地址（frp 也支持依赖 frps 信令的 XTCP P2P 打洞）。Atoloa 先把机器放进纯用户态 WireGuard 加密私网（P2P 直连流量 100% 免费），按需通过 Proxy-Edge 签发受 SSO 保护的 HTTPS 链接（Pro 起支持自定义域名），并内置录制终端、容器、遥测与 38 个 MCP 工具——彻底免去自建 VPS 运维。"
checked: 2026-12-30

glance:
  title: "一眼看懂"
  rows:
    - { label: "SSO HTTPS Proxy-Edge", verdict: "Atoloa", side: "us", text: "免费版临时 ≤24h（2 端口），Starter+ 永久，自定义 ACME/自有证书域名：Pro 2 / Business 10 / Enterprise 100" }
    - { label: "原始 TCP/UDP 与边缘规则", verdict: "frp、ngrok", side: "them", text: "原始公网 TCP/UDP 端口转发、自建开源 frps（含 XTCP 打洞）与 ngrok Traffic Policy 规则" }
    - { label: "P2P 直连组网", verdict: "Atoloa", side: "us", text: "托管纯用户态 WireGuard（P2P 免费 + TCP 443 DERP 回退），无需自建 frps 协调节点" }
    - { label: "自建服务器", verdict: "仅 frp 需要", side: "even", text: "frps 必须部署在你自己维护、加固和打补丁的公网 IP 服务器上" }
    - { label: "集群运维与 B2B2X", verdict: "Atoloa", side: "us", text: "录制终端、容器与宿主策略、32 MiB 缓冲、38 MCP；Pro（{price:scale:month}/月）含 3 角色 + 2 域名，Business（{price:business:month}/月）含 25 角色、10 域名、SSO、3 SIEM 与 99.9% SLA" }
    - { label: "计费方式", verdict: "各不相同", side: "even", text: "frp 免费（VPS 自理）；ngrok：Free（3 端点/1 GB/月/插页警告）、Hobbyist $10/月、PAYG $20/月+；Atoloa：10 台活跃免费，Starter {price:starter:month}/月" }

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
        - "frp：你已经有一台公网服务器，想掌控开源反向代理（含 STCP/XTCP P2P 打洞与插件扩展）"
        - "ngrok：需要托管公网 API 网关，并在入口前置 OAuth、JWT 校验或 IP 限制策略"
    - icon: "shield"
      size: "wide"
      title: "这些情况，Atoloa 更合适"
      text: "你在连接并运维远程设备、内部控制台或 B2B2X 客户门户。"
      points:
        - "设备零入站端口——团队通过免费 P2P WireGuard 私网或录制浏览器终端直接访问"
        - "需要受 SSO 保护的 Proxy-Edge HTTPS 链接暴露本地 Web UI（免费版临时 ≤24h，Starter+ 永久，自定义 ACME/自有证书域名：Pro 2 / Business 10 / Enterprise 100）"
        - "要管理一批设备，希望单 Agent 集成带宿主安全策略的容器部署、32 MiB 断网缓冲、升级过程 180 秒抗变砖自动回滚看门狗、告警与 38 个 MCP 工具"
        - "不想长期维护公网 frps 服务器，也不想受限于 ngrok 免费版 1 GB 流量上限与浏览器插页警告"

compare:
  eyebrow: "逐项对比"
  title: "Atoloa、frp 与 ngrok 功能对比"
  lead: "frp 和 ngrok 的信息均来自它们自己的文档和价格页面，资料来源和核对日期列在本页末尾。"
  us: 1
  columns: ["", "Atoloa", "frp", "ngrok"]
  rows:
    - label: "核心定位"
      cells: ["带 WireGuard 组网与 Proxy-Edge 的边缘集群控制平面", "自己部署的开源反向代理与穿透套件", "托管的内网穿透与 API 网关服务"]
    - label: "服务在哪里可以被访问"
      cells: ["私有 WireGuard 网络内，或经 Proxy-Edge HTTPS 链接（随机链接或 Pro+ 自定义域名）", "`frps` 服务器的端口/域名上，或经 `XTCP` P2P 直连（需两端 `frpc` 访客 + `frps` 信令）", "ngrok 入口地址上：默认公开，也可设为内部入口"]
    - label: "需要自己运行的服务器"
      cells: ["无（全托管云；Enterprise 支持私有化部署）", "`frps`，部署在有公网 IP 的机器上（XTCP 仍需其协调与兜底）", "无"]
    - label: "加密"
      cells: ["全栈后量子：设备端 `ML-DSA-65`、控制面 TLS 1.3 `X25519MLKEM768`、WireGuard 混合 `X25519 + ML-KEM-768`；中继仅见密文", "`frpc` 与 `frps` 之间默认启用 TLS；仅在配置 CA 后 `frpc` 才校验服务器证书", "Agent 通过 443 端口向 ngrok 发起出站连接"]
    - label: "访问控制与企业 SSO"
      cells: ["工作区 RBAC、Proxy-Edge 公开/SSO/邮箱白名单鉴权，Pro+ PG 16 RLS 集群门户（Pro 3 角色 / Business+ 25 角色）及 Business+ OIDC/SAML 2.0 SSO", "任何连上该端口的人均可访问，除非加 HTTP basic auth、STCP/XTCP 共享密钥或自定义服务端插件", "任何拿到地址的人均可访问，除非加 Traffic Policy 规则（OAuth、OIDC、IP 限制、basic auth）"]
    - label: "临时或永久 HTTPS 网页链接"
      cells: ["Proxy-Edge HTTPS 链接：免费版临时 ≤24h（2 端口），Starter+ 永久不限端口，随时一键撤销，无插页警告", "yes", "支持（免费版 HTTP 入口会弹出浏览器插页警告页）"]
    - label: "自定义 HTTPS 域名"
      cells: ["支持（Pro 2 / Business 10 / Enterprise 100 个 CNAME 校验域名，支持 ACME 自动签发或自有证书）", "支持（挂在你自己的 `frps` 上）", "支持（付费套餐）"]
    - label: "原始公网 TCP/UDP 隧道与 P2P"
      cells: ["私网 TCP/UDP 请走 WireGuard 组网或 `atoloa-cli` 端口转发（不提供无鉴权原始公网 TCP/UDP 隧道）", "支持（TCP、UDP、STCP，以及 XTCP P2P 打洞与虚拟网络特性）", "支持（TCP / TLS）"]
    - label: "集群运维与 AI 运维"
      cells: ["录制浏览器终端、容器部署与宿主安全策略、升级过程 180s 抗变砖回滚看门狗、遥测、32 MiB 缓冲、日志告警、38 个 MCP 工具与 Business+ SIEM", "各代理与流量仪表盘（无设备运维平面）", "设备网关：每台设备一个入口与一套凭据（无容器与宿主机遥测运维）"]
    - label: "计费方式"
      cells: ["按活跃设备（归档与 P2P 免费）：免费版 10 台；Starter {price:starter:month}/月（30 台、永久 Proxy-Edge）；Pro {price:scale:month}/月（100 台、3 角色、2 域名）；Business {price:business:month}/月（300 台、25 角色、10 域名、SSO、3 SIEM、99.9% SLA）；Enterprise {price:enterprise:year}/年（1,000 台）", "免费开源（Apache-2.0），但需自理 `frps` 服务器费用与安全维护", "Free（3 端点、1 GB/月流量、插页警告）；Hobbyist $10/月；Pay-as-you-go（PAYG）$20/月 + 按量计费"]
  link:
    path: "/solutions/remote-access"
    text: "不用端口映射的远程访问"

sources:
  - { title: "frp GitHub 仓库（README）", url: "https://github.com/fatedier/frp" }
  - { title: "frp：TLS", url: "https://gofrp.org/en/docs/features/common/network/network-tls/" }
  - { title: "frp：STCP 与 SUDP", url: "https://gofrp.org/en/docs/features/stcp-sudp/" }
  - { title: "frp：XTCP（P2P 打洞）", url: "https://gofrp.org/en/docs/features/xtcp/" }
  - { title: "frp：HTTP basic auth", url: "https://gofrp.org/en/docs/features/http-https/auth/" }
  - { title: "frp：frpc 与 frps 之间的认证", url: "https://gofrp.org/en/docs/features/common/authentication/" }
  - { title: "ngrok 价格（Free / Hobbyist $10/月 / PAYG $20/月）", url: "https://ngrok.com/pricing" }
  - { title: "ngrok：免费版限制（3 端点 / 1 GB/月）", url: "https://ngrok.com/docs/pricing-limits/free-plan-limits" }
  - { title: "ngrok：OAuth Traffic Policy", url: "https://ngrok.com/docs/gateway/traffic-policy/actions/oauth" }
  - { title: "ngrok：内部入口（internal endpoints）", url: "https://ngrok.com/docs/gateway/endpoints/internal-endpoints" }
  - { title: "ngrok：设备网关", url: "https://ngrok.com/use-cases/device-gateway" }

how:
  id: "evaluate"
  eyebrow: "如何评估与切换"
  title: "3 分钟在一台测试设备上替代 frpc 或 ngrok"
  lead: "无需租公网 VPS、无需端口映射，也没有浏览器插页警告——直接与现有穿透工具并行实测 Proxy-Edge 与免费 P2P 组网。"
  steps:
    - title: "免 VPS 接入一台设备"
      text: "使用 Google 或 GitHub OAuth 注册免费工作区（10 台活跃永久免费、免绑卡），运行单行认领命令安装静态二进制。"
      codeTitle: "设备 · root"
      code:
        - '<span class="p">$</span> curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | <span class="nowrap">CLAIM_TOKEN=<span class="s">&lt;token&gt;</span> sh</span>'
    - title: "签发无插页的 SSO Proxy-Edge 链接"
      text: "将本地 HTTP/WebSocket 面板放在公开、工作区 SSO 或邮箱白名单后（免费版临时 ≤24h，Starter+ 永久），同时体验录制浏览器终端。"
    - title: "接入自定义域名与客户门户"
      text: "在 Pro（{price:scale:month}/月）解锁 2 个 CNAME 自定义 Proxy-Edge 域名与 3 个自定义 RBAC 角色（PG 16 RLS），或在 Business（{price:business:month}/月）升级至 10 域名、企业 SSO 与 SIEM。"

faq:
  - q: "可以用 Atoloa 替换 frp 或 ngrok 吗？"
    a: "如果你希望设备零入站端口、拥有免费 P2P WireGuard 私网、无需自建 `frps` 就能签发无插页警告的 SSO Proxy-Edge HTTPS 链接（Pro 起支持自定义域名），并在同一个 Agent 上搞定终端、容器部署、遥测告警与 38 个 MCP 工具，完全可以替换。如果你需要原始公网 TCP/UDP 转发、开源自建 `frps` 或面向公开网站的边缘 Traffic Policy 策略，请继续使用 frp 或 ngrok。详见[不用端口映射的远程访问](/solutions/remote-access/)。"
  - q: "frp 不是也支持 XTCP 点对点打洞吗？"
    a: "是的，`frp` 支持 `XTCP` NAT 打洞（以及新版本加入的虚拟网络特性），但仍需你自行架设并维护 `frps` 承担信令协调与回退，两端也需分别配置 `frpc` 访客；同时它依然是纯隧道层，不包含 RBAC 控制台、录制终端、容器发布、遥测缓冲或 B2B2X 客户门户。"
  - q: "用 frp 把服务暴露到公网安全吗？"
    a: "取决于你的配置。`frp` 默认用 TLS 加密 `frpc` 与 `frps` 之间的连接，但仅在配置了 CA 时 `frpc` 才校验服务器证书。发布在 `frps` 上的服务默认对任何连上该端口的人开放，除非加上 basic auth（仅限 HTTP 代理）或改用带共享密钥的 STCP/XTCP。使用 Atoloa 时，设备不开放任何公网端口；Proxy-Edge 链接按需开启并可强制要求工作区 SSO 或邮箱白名单。"
  - q: "能用 Atoloa 暴露 Web UI、接收 Webhook 或绑定自有域名吗？"
    a: "可以。Proxy-Edge 为设备 HTTP/WebSocket 端口签发可撤销 HTTPS 链接，支持公开、工作区 SSO 或邮箱白名单且无免费版插页警告：免费版含临时链接（≤24h、2 端口），Starter 解锁永久不限端口链接，Pro（2 个）、Business（10 个）与 Enterprise（100 个）支持 CNAME 校验的自定义域名（ACME 自动签发或加密自有证书）。原始公网 TCP/UDP 端口请继续用内网穿透。"
  - q: "价格怎么比？"
    a: "frp 免费开源（Apache-2.0），但 `frps` 服务器的费用与运维由你负责。ngrok 免费版限 3 个端点、1 GB/月流量并带 HTTP 插页警告，付费档为 Hobbyist（$10/月）与 Pay-as-you-go（$20/月 + 按量计费）。Atoloa 按活跃设备计费（归档与 P2P 免费）：免费版 10 台活跃 + 2 席位（临时 Proxy-Edge + 38 MCP），Starter {price:starter:month}/月（30 台、永久 Proxy-Edge），Pro {price:scale:month}/月（100 台、3 角色、2 自定义域名），Business {price:business:month}/月（300 台、25 角色、10 域名、OIDC/SAML SSO、3 SIEM、专属中继与 99.9% SLA）。"
---

## 一句话总结

frp 和 ngrok 解决的是"服务在 NAT 后面，互联网访问不到"：给服务一个公网地址。Atoloa 解决的是"我要远程连上、运维并受控交付我的设备集群"：先把设备放进免费 P2P WireGuard 私网，只在需要时按需打开受 SSO 保护的 Proxy-Edge HTTPS 入口。

两者各有明确边界。陌生人必须访问公网 TCP/UDP 端口或需要可编程 CDN/API 网关规则时，选隧道工具；你要运维远程 Linux 设备、内部管理面板或 B2B2X 客户门户时，选 Atoloa。

## 内网穿透的机制与边界

- **frp** 是开源软件（Apache-2.0）。你在一台公网服务器上运行 `frps`，由 `frpc` 主动连出；新版本也支持 `XTCP` P2P 打洞、虚拟网络与插件扩展，但 `frps` 信令/回退节点仍需自行托管，且不包含集群运维平面。
- **ngrok** 是托管服务。其 Free 档限 3 个端点与 1 GB/月流量，且 HTTP 入口带浏览器插页警告；付费档为 Hobbyist（$10/月）与 Pay-as-you-go（$20/月起叠加按量计费）。

## 发布到公网之前，先检查这几点

- **谁能访问。** 发布出去的端口或地址在加规则之前，任何发现它的人都能访问。frp 提供 HTTP basic auth 与带共享密钥的 STCP/XTCP；ngrok 提供 OAuth、OIDC、IP 限制与 basic auth 等 Traffic Policy 规则。
- **隧道本身。** frp 默认在 `frpc` 与 `frps` 之间启用 TLS，但只有配置了 CA，`frpc` 才会校验服务器证书。
- **背后的服务。** 只要服务可从公网访问，它自身的认证与安全补丁就必须持续维护。

## Atoloa 的做法

每台设备运行一个只建立出站 mTLS 连接的轻量 Agent，加入加密 WireGuard 私网，设备上零入站端口暴露。在工作区内，访问按 RBAC 角色控制（设备侧支持 `ATOLOA_WG_MESHCORE_EXPORTS` 端口过滤，Pro 起开放 PG 16 RLS 集群级客户门户，Business+ 升级至 25 角色、OIDC/SAML SSO 与 3 个 SIEM 目标）。需要用浏览器打开本地 Web 界面时，Proxy-Edge 按需签发无插页警告的受控 HTTPS 链接（自定义域名：Pro 2 / Business 10 / Enterprise 100），同时内置录制浏览器终端、带宿主安全策略的容器部署、32 MiB 断网缓冲、升级过程 180 秒抗变砖自动回滚看门狗、告警与 38 个受控 MCP 工具。
