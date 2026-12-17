---
title: "Atoloa 与 ngrok、frp 对比"
linkTitle: "Atoloa 对比 ngrok / frp"
seoTitle: "ngrok 与 frp 替代方案：默认私有 WireGuard 组网 + 按需可撤销 HTTPS 反代 | Atoloa"
description: "寻找免自建 VPS 的 ngrok 或 frp 替代方案？逐项对比 ngrok、frp 与 Atoloa：设备默认留在后量子 WireGuard 私网，按需一键签发临时/自定义/永久可撤销 HTTPS 链接，并内置浏览器终端、灰度发布与监控。5 台设备永久免费。"
icon: "link"
weight: 3
eyebrow: "ngrok 与 frp 替代方案"
heading: 'ngrok 与 frp 替代方案：<span class="gradient-text">默认私有，按需公网</span>'
lead: "frp 和 ngrok 是内网穿透工具：把 NAT 后面的服务映射到一个公网地址。Atoloa 默认把服务留在后量子 WireGuard 私有加密网络里；需要对外提供 Web 服务或接收 Webhook 时，内置反向代理可为本地 HTTP/WebSocket 端口签发随机 HTTPS 链接——支持预设、最长 365 天自定义或永久有效，随时一键撤销，设备上不开放端口，也不用自建服务器。"
checked: 2026-12-17

glance:
  title: "一眼看懂"
  rows:
    - { label: "公网 HTTPS 链接", verdict: "Atoloa、ngrok", side: "even", text: "Atoloa：一键生成（预设、最长 365 天自定义或永久），含免费版可用；frp 需自建服务器" }
    - { label: "自定义域名 / 原始 TCP", verdict: "frp、ngrok", side: "them", text: "需要绑定自有域名、原始 TCP/UDP 端口转发或边缘鉴权规则" }
    - { label: "私有访问", verdict: "Atoloa", side: "us", text: "只有已登记的设备和已登录的成员" }
    - { label: "自建服务器", verdict: "仅 frp 需要", side: "even", text: "frps 要部署在有公网 IP 的机器上" }
    - { label: "运维设备", verdict: "Atoloa", side: "us", text: "终端、发布、遥测和告警" }
    - { label: "计费", verdict: "各不相同", side: "even", text: "frp 免费（服务器自理）；ngrok 按套餐和用量；Atoloa 按设备" }

pillars:
  eyebrow: "怎么选"
  title: "看谁需要访问这个服务"
  lead: "如果互联网上的人或服务必须访问它，用内网穿透；如果只有你、你的团队和你的机器需要访问，就留在私有网络里。"
  items:
    - icon: "link"
      size: "wide"
      title: "这些情况，内网穿透更合适"
      text: "互联网上有人或服务需要访问你的服务。"
      points:
        - "需要绑定自有域名、转发原始 TCP/UDP 端口，或给公开网站配置网关策略"
        - "frp：你已经有一台公网服务器，想用一个完全由自己掌控的开源工具"
        - "ngrok：想几分钟内拿到托管的公网入口，并在前面加上 OAuth、IP 限制等访问规则"
    - icon: "shield"
      size: "wide"
      title: "这些情况，Atoloa 更合适"
      text: "只有你、你的团队或你的其他机器需要访问。"
      points:
        - "陌生人完全接触不到设备，连设备的登录页也看不到"
        - "要访问的是很多台设备而不是一个服务，还需要终端、发布、遥测和告警"
        - "不想为了内网穿透再维护、打补丁一台公网服务器"
        - "想不开放端口就把设备 Web 界面或 Webhook 发布到公网：内置公网反向代理可生成随机 HTTPS 链接（支持预设、最长 365 天自定义或永久有效），随时一键撤销"

compare:
  eyebrow: "逐项对比"
  title: "Atoloa、frp 与 ngrok 功能对比"
  lead: "frp 和 ngrok 的信息均来自它们自己的文档和价格页面，资料来源和核对日期列在本页末尾。"
  us: 1
  columns: ["", "Atoloa", "frp", "ngrok"]
  rows:
    - label: "是什么"
      cells: ["带设备运维的私有网络", "自己部署的开源反向代理", "托管的内网穿透服务"]
    - label: "服务在哪里可以被访问"
      cells: ["你的私有网络里，或随机公网 HTTPS 链接（支持预设、最长 365 天自定义或永久有效）", "frps 服务器的某个端口或域名上", "ngrok 的入口地址上：默认公开，也可设为内部入口"]
    - label: "需要自己运行的服务器"
      cells: ["无", "frps，部署在有公网 IP 的机器上", "无"]
    - label: "加密"
      cells: ["WireGuard 端到端加密，中继只能看到密文", "frpc 与 frps 之间默认启用 TLS；只有配置了 CA，frpc 才会校验服务器证书", "Agent 通过 443 端口向 ngrok 发起出站连接"]
    - label: "谁能连上"
      cells: ["已登记的设备和已登录的成员，按角色授权；以及拿到你创建的临时公网链接的任何人", "任何能访问到该端口的人；除非加上 basic auth（仅 HTTP 代理）或改用带共享密钥的 STCP、XTCP", "任何拿到地址的人；除非加上 OAuth、OIDC、IP 限制或 basic auth 等 Traffic Policy 规则"]
    - label: "任何人都能打开的临时公网链接（演示、预览、调试 Webhook）"
      cells: ["内置公网反向代理：随机 HTTPS 链接（5m–30d 预设、最长 365 天自定义或永久），随时撤销", "yes", "yes"]
    - label: "长期在线的公网地址（Webhook 接收端、Web UI）"
      cells: ["支持（HTTP/WebSocket 端口支持自定义时长或永久随机 HTTPS 链接；暂不支持自有域名）", "yes", "yes"]
    - label: "面向设备集群"
      cells: ["终端、健康门控容器灰度发布、遥测、日志和告警", "显示各代理及其流量的仪表盘", "设备网关：每台设备一个入口和一套凭据，用于远程访问"]
    - label: "计费方式"
      cells: ["按设备计费：免费版 5 台；Plus 个人档 {price:plus:month}/月（15 台、2 席位）；Starter 团队档 {price:starter:month}/月（25 台、5 席位）", "免费开源（Apache-2.0），服务器费用自理", "免费版有用量限制；付费套餐，部分按用量计费"]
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
    a: "如果你希望设备默认保持私有，同时无需自建 frps 就能按需签发临时、自定义（最长 365 天）或永久 HTTPS 链接，并且一站搞定终端、灰度发布、遥测和告警，完全可以替换。如果你需要绑定自有域名、原始 TCP/UDP 转发或面向公开网站的边缘访问策略，请继续使用 frp 或 ngrok。详见[不用端口映射的远程访问](/solutions/remote-access/)。"
  - q: "用 frp 把服务暴露到公网安全吗？"
    a: "取决于你加了哪些保护。frp 默认用 TLS 加密 frpc 与 frps 之间的连接，但只有配置了 CA，frpc 才会校验服务器证书。发布在 frps 上的服务，任何能访问到该端口的人都能连；除非加上 basic auth（仅限 HTTP 代理），或改用需要访问端持有共享密钥的 STCP、XTCP。使用 Atoloa 时，设备不开放任何端口，也就没有需要你保护的公网端口。"
  - q: "需要一台有公网 IP 的服务器吗？"
    a: "frp 需要：frps 必须能从公网访问。ngrok 是托管服务，不需要。Atoloa 也不需要：Agent 只建立出站连接。"
  - q: "能用 Atoloa 接收 Webhook 或分享演示吗？"
    a: "可以。公网反向代理可为设备上的 HTTP/WebSocket 服务生成随机 HTTPS 链接，浏览器和 Webhook 发送方均可直接访问——支持 5m–30d 预设、最长 365 天自定义时长或永久有效，随时一键撤销，含免费版全套餐开放。如需绑定自有域名或原始 TCP/UDP 端口，请继续用内网穿透。"
  - q: "Atoloa 和 Cloudflare Tunnel 有什么区别？"
    a: "Cloudflare Tunnel 擅长把公网 Web 应用挂在你的自有域名和 Cloudflare CDN/Access 后面；Atoloa 面向私有设备组网与集群运维：提供浏览器终端、健康门控容器发布、遥测告警、33 个 MCP AI 运维工具，以及无需配 DNS 即可按需签发的随机 HTTPS 反代链接。"
  - q: "价格怎么比？"
    a: "frp 免费开源（Apache-2.0），但 frps 所在服务器的费用、运维和补丁都由你负责。ngrok 有带用量限制的免费版，付费套餐中部分按用量计费。Atoloa 按设备计费：免费版包含 5 台设备和 2 个成员（含公网代理链接），Plus 个人档 {price:plus:month}/月起（15 台设备、2 席位），Starter 团队档 {price:starter:month}/月（25 台设备、5 席位）。"
---

## 一句话总结

frp 和 ngrok 解决的是"服务在 NAT 后面，互联网访问不到"：给服务一个公网地址。
Atoloa 解决的是"我连不上自己的机器"：把机器和你都放进一张私有网络。

两种都有用。当陌生人或其他服务必须连进来时，内网穿透是对的工具；当只有你、你的团队
和你的机器需要访问时，私有网络是对的工具。

## 内网穿透是怎么工作的

- **frp** 是开源软件。你在一台有公网 IP 的服务器上运行 frps，服务旁边的 frpc 主动
  连过去；之后 frps 在自己的某个端口上，或者在一个域名上（HTTP 与 HTTPS）提供这个服务。
- **ngrok** 是托管服务。它的 Agent 通过 443 端口主动连出去，由 ngrok 为你提供 HTTP、
  HTTPS、TCP 或 TLS 入口；除非设为内部入口，否则入口是公开的。

## 发布到公网之前，先检查这几点

- **谁能访问。** 发布出去的端口或地址，在你加规则之前，任何找到它的人都能访问。
  frp 提供 HTTP 代理的 basic auth，以及带共享密钥的 STCP、XTCP；ngrok 提供 OAuth、
  OpenID Connect、IP 限制和 basic auth 等 Traffic Policy 规则。
- **隧道本身。** frp 默认在 frpc 与 frps 之间启用 TLS，但只有配置了 CA，frpc 才会
  校验服务器证书。
- **背后的服务。** 被发布的服务从此可以从公网访问，它自己的登录和更新就变得很重要。

## Atoloa 的做法

每台设备运行一个只建立出站连接的 Agent，加入一张 WireGuard 加密网络。只有已登记的
设备和已登录的成员能使用这张网络，访问权限按角色控制。在同一个控制台里，你可以打开
设备终端、按健康检查灰度发布容器，查看遥测、日志和告警。
