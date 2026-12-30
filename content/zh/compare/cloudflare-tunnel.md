---
title: "Atoloa 与 Cloudflare Tunnel 对比"
linkTitle: "Atoloa 对比 Cloudflare Tunnel"
seoTitle: "Atoloa vs Cloudflare Tunnel 对比"
description: "对比 Atoloa 与 Cloudflare Tunnel：CDN 代理 vs 免费 P2P 组网、录制终端、容器策略、38 MCP 与零 DNS 代理。"
date: 2026-09-15
lastmod: 2026-12-30
icon: "shield"
weight: 5
aliases:
  - "/vs/cloudflare-tunnel/"
eyebrow: "Cloudflare Tunnel 替代方案"
heading: 'Atoloa 与 Cloudflare Tunnel：<span class="gradient-text">CDN 入口代理，还是私密组网 + 集群运维</span>'
lead: "Cloudflare Tunnel（cloudflared）把源站接入 Cloudflare 边缘，提供 CDN、WAF、Access SSH 命令审计与 Access MCP 服务器门户。Atoloa 在机器间建立 P2P 免费的 WireGuard 私网并直接管起整套集群：免 SSH 录制浏览器终端、容器宿主安全策略、32 MiB 断网缓冲、38 个内置宿主机 MCP 工具（带人工审批），以及零 DNS 起步、Pro 起支持自定义域名与 B2B2X 门户的 SSO Proxy-Edge。"
checked: 2026-12-30

glance:
  title: "一眼看懂"
  rows:
    - { label: "公网 CDN、WAF 与 DDoS", verdict: "Cloudflare Tunnel", side: "them", text: "基于 Cloudflare DNS 的全球 CDN 缓存、WAF、Access MCP 门户与 DDoS 防护" }
    - { label: "P2P 直连 WireGuard 组网", verdict: "Atoloa", side: "us", text: "NAT 打洞直连（流量 100% 免费）；TCP 443 DERP 中继仅透传密文" }
    - { label: "集群运维与 38 宿主机 MCP", verdict: "Atoloa", side: "us", text: "免 SSH 录制终端、容器与宿主策略、32 MiB 缓冲、遥测日志告警与 38 个带审批队列的宿主机 MCP 工具" }
    - { label: "零 DNS 与 B2B2X 门户", verdict: "Atoloa", side: "us", text: "免费版/Starter 零 DNS 即用 SSO Proxy-Edge；Pro（{price:scale:month}/月）含 3 角色 + 2 域名；Business（{price:business:month}/月）含 25 角色、10 域名、SSO、3 SIEM 与 99.9% SLA" }
    - { label: "企业 SSO", verdict: "均支持", side: "even", text: "Cloudflare Access 覆盖企业 SaaS/Web 应用；Atoloa Business+ 内置 OIDC/SAML 2.0 SSO 与 PG 16 RLS 门户" }
    - { label: "计费方式", verdict: "各不相同", side: "even", text: "Atoloa：10 台活跃免费（归档免费），Starter {price:starter:month}/月；Cloudflare：隧道免费，Zero Trust 50 人内免费，Standard $7/用户/月" }

pillars:
  eyebrow: "怎么选"
  title: "看你是在发布公网网站，还是在运维边缘机器"
  lead: "Cloudflare Tunnel 在 Cloudflare 边缘终结自有 DNS 域名的 HTTP 流量；Atoloa 用 WireGuard 把设备直连起来，并在一个控制平面完成全套运维。"
  items:
    - icon: "globe"
      size: "wide"
      title: "这些情况，Cloudflare Tunnel 更合适"
      text: "你要把面向公网的网站、API 或企业 SaaS 访问网关部署在全球 CDN 与 WAF 后面。"
      points:
        - "域名托管在 Cloudflare DNS，需要全球 CDN 缓存、WAF 规则与 DDoS 吸收能力"
        - "需要用 Cloudflare Access 统一保护企业 SaaS 应用、启用 Access SSH 命令日志，或用 Access MCP Server Portals 汇聚外部 MCP 服务器"
        - "不需要点对点 WireGuard 直连组网、容器部署或宿主机遥测与断网日志缓冲"
    - icon: "server"
      size: "wide"
      title: "这些情况，Atoloa 更合适"
      text: "你要连接并运维位于 NAT 后的 Linux 服务器、家庭实验室、路由器、AI 主机或工业集群。"
      points:
        - "希望设备间走 WireGuard P2P 直连带宽（100% 免费不限量，大文件传输或视频串流不绕行 HTTP 代理）"
        - "需要单 Agent 集成免 SSH 录制浏览器终端（`asciicast v2`）、带宿主安全策略的容器部署、32 MiB 断网缓冲、日志告警与 38 个带人工审批的内置宿主机 MCP 工具"
        - "希望零 DNS 起步即享 SSO Proxy-Edge，并在 Pro（{price:scale:month}/月，3 角色 + 2 域名）起步、Business（{price:business:month}/月，25 角色、10 域名、OIDC/SAML SSO、3 SIEM、专属中继、99.9% SLA）扩展至完整 B2B2X 门户"
        - "需要在一个控制平面纳管完整 6 插件能力的 Linux（`amd64`/`arm64`/`armv7`/`mips*` 软浮点 + OpenWrt `.ipk`）及原生 macOS 与 Windows Agent（Windows 暂不支持 Docker 容器与 ConPTY 缩放）"

compare:
  eyebrow: "逐项对比"
  title: "Atoloa 与 Cloudflare Tunnel 功能对比"
  lead: "Cloudflare Tunnel 与 Access 的能力摘自 Cloudflare 官方文档，资料来源与核对日期列于下方。"
  us: 1
  columns: ["", "Atoloa", "Cloudflare Tunnel (cloudflared)"]
  rows:
    - label: "支持 CGNAT、星链与纯出站防火墙"
      cells: ["yes", "yes"]
    - label: "首次连接前是否必须准备域名与 DNS 托管"
      cells: ["不需要——零 DNS 配置即可使用", "命名隧道需要托管域名（Quick Tunnel 临时且无鉴权）"]
    - label: "点对点 WireGuard 直连（不经代理折返）"
      cells: ["支持（P2P 直连流量免费；TCP 443 DERP 回退）", "不支持（流量经 Cloudflare 边缘中转；私网需配合 WARP 客户端）"]
    - label: "端到端加密且中继不可见业务明文"
      cells: ["支持（WireGuard 端到端加密，中继仅透传密文）", "HTTP 代理模式在 Cloudflare 边缘终结 TLS"]
    - label: "自定义 HTTPS 域名"
      cells: ["支持（Pro 2 个 / Business 10 个 / Enterprise 100 个 CNAME 校验域名，支持 ACME 或自有证书；全套餐含零 DNS 链接）", "支持（需将域名托管于 Cloudflare DNS）"]
    - label: "全球 CDN 缓存、WAF 与 DDoS 防护"
      cells: ["不支持（面向设备门户与内部 Web 界面，而非公网网站托管）", "yes"]
    - label: "链接身份门控与企业 SSO"
      cells: ["支持（Proxy-Edge 支持公开、工作区 SSO 或邮箱白名单；免费版临时 ≤24h / 2 端口，Starter+ 永久；Business+ 含 OIDC/SAML 2.0 SSO）", "支持（通过 Cloudflare Access 对接 Okta、Entra ID、SAML、OIDC）"]
    - label: "浏览器终端与 SSH 会话审计"
      cells: ["支持（出站 mTLS `xterm.js` + `asciicast v2` 回放，免配置 `sshd`）", "Access 浏览器渲染 SSH + Cloudflare Access SSH 命令日志（HPKE 加密日志；需配置 `sshd` 与 Access 证书）"]
    - label: "容器部署与宿主安全策略"
      cells: ["支持（Linux 按标签部署、先拉后停、双层 `/dev`/挂载/host 网络白名单；升级过程配备 180s 抗变砖回滚看门狗）", "no"]
    - label: "设备遥测、实时日志、32 MiB 离线缓冲与告警"
      cells: ["支持（CPU/内存/磁盘/网络、32 MiB 离线缓冲、PromQL 仪表盘、journald/文件日志、邮件/Slack/Webhook 告警）", "仅隧道健康指标，无宿主机监控与断网日志缓冲"]
    - label: "MCP AI 集成"
      cells: ["内置 38 个宿主机边缘运维 MCP 工具 + 控制台人工审批队列（免费版即开放）", "Cloudflare Access MCP Server Portals（面向外部/自托管 MCP 服务器的鉴权、聚合与日志，不含宿主机运维引擎）"]
    - label: "B2B2X 客户门户与 SIEM"
      cells: ["支持（Pro 3 自定义角色 + PG 16 RLS 集群门户；Business 25 角色、3 SIEM 目标、专属中继与 99.9% SLA）", "企业 Zero Trust 策略与 Logpush，无内置集群级设备客户门户"]
    - label: "Linux MIPS/OpenWrt 与多平台支持"
      cells: ["支持（Linux `amd64`/`arm64`/`armv7`/`mips*` 软浮点 + OpenWrt `.ipk` 完整 6 插件；原生 macOS 与 Windows Agent，Windows 暂不支持 Docker 容器与 ConPTY 缩放）", "Linux、macOS、Windows、Docker（MIPS 路由器支持有限）"]
    - label: "计费方式"
      cells: ["按活跃设备：免费版 10 台（归档与 P2P 免费）；Starter {price:starter:month}/月（30）；Pro {price:scale:month}/月（100、3 角色、2 域名）；Business {price:business:month}/月（300、25 角色、10 域名、SSO、3 SIEM、99.9% SLA）；Enterprise {price:enterprise:year}/年（1,000）", "Tunnel 在 Cloudflare DNS 下免费；Zero Trust 50 用户内免费，Standard $7/用户/月，Enterprise 定制"]
  link:
    path: "/solutions/remote-access"
    text: "无需端口映射的远程访问方案"

sources:
  - { title: "Cloudflare Tunnel 官方文档", url: "https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/" }
  - { title: "Cloudflare One 文档（Access MCP 门户与 SSH 命令日志）", url: "https://developers.cloudflare.com/cloudflare-one/" }
  - { title: "Cloudflare Quick Tunnels", url: "https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/do-more-with-tunnels/trycloudflare/" }
  - { title: "Cloudflare Zero Trust 定价（Standard $7/用户/月）", url: "https://www.cloudflare.com/plans/zero-trust-services/" }
  - { title: "Cloudflare Access 浏览器 SSH", url: "https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/use-cases/ssh/ssh-browser-rendering/" }
  - { title: "Cloudflare 自助服务订阅条款（Section 2.8）", url: "https://www.cloudflare.com/terms/" }

how:
  id: "evaluate"
  eyebrow: "如何评估与切换"
  title: "免改 DNS，与 cloudflared 并行实测 Atoloa"
  lead: "继续用 Cloudflare Tunnel 承载公网站点，同时在一台 Linux 主机上安装 Atoloa——免迁 NS、零开放端口、无宿主 TUN 路由冲突。"
  steps:
    - title: "零 DNS 接入一台主机"
      text: "使用 Google 或 GitHub OAuth 注册免费工作区（10 台活跃永久免费、免绑卡），运行单行认领命令安装静态二进制。"
      codeTitle: "设备 · root"
      code:
        - '<span class="p">$</span> curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | <span class="nowrap">CLAIM_TOKEN=<span class="s">&lt;token&gt;</span> sh</span>'
    - title: "实测 P2P 组网、录制终端与 38 宿主机 MCP"
      text: "免配 SSH 直接打开录制浏览器终端、按标签部署容器、验证 32 MiB 断网缓冲，并将 Claude Code 或 Cursor 接入 38 个带审批护栏的宿主机 MCP 工具。"
    - title: "免迁移 DNS 绑定自定义域名"
      text: "在免费版/Starter 生成即时 SSO Proxy-Edge 链接，或在 Pro（{price:scale:month}/月，2 域名、3 角色）用 CNAME 绑定自定义域名与 PG 16 RLS 客户门户。"

faq:
  - q: "我应该用 Atoloa 替代 Cloudflare Tunnel 吗？"
    a: "如果你要发布公网网站、API，或用 Access MCP Server Portals 统一代理外部 MCP 服务并享受 Cloudflare 全球 CDN、WAF 与 DDoS 防护，继续用 Cloudflare Tunnel。如果你的目标是私密连接并运维 NAT 后的边缘机器——需要 P2P 免费 WireGuard、免 SSH 录制终端、带宿主安全策略的容器部署、32 MiB 断网缓冲、38 个内置宿主机 MCP 工具，以及免迁 DNS 起步、Pro（{price:scale:month}/月）起支持自定义域名与 PG 16 RLS 客户门户的 SSO Proxy-Edge——选 Atoloa 更合适。"
  - q: "Cloudflare Access MCP Server Portals 与 Atoloa MCP 有何区别？"
    a: "Cloudflare Access MCP Server Portals 是面向外部或自建 MCP 服务器的身份访问与聚合网关；Atoloa 则直接在边缘集群控制平面内置 38 个宿主机运维 MCP 工具（容器发布、实时日志、命令、影子、租户隔离 PromQL），免费版即提供控制台人工审批队列。"
  - q: "不迁移 DNS 也能用吗？以后能绑定自定义域名吗？"
    a: "可以。设备通过一条认领命令即可上线，无需任何 DNS 配置：免费版含临时 SSO Proxy-Edge 链接（≤24h、2 端口），Starter 解锁永久不限端口链接。需要用自有品牌交付客户门户时，Pro（2 域名、3 角色）、Business（10 域名、25 角色、OIDC/SAML SSO、3 SIEM）与 Enterprise（100 域名）均支持 CNAME 校验的自定义 Proxy-Edge 域名（ACME 自动签发或加密自有证书），无需迁移整个域名 NS。"
  - q: "传输大体积媒体流或大文件有什么区别？"
    a: "Cloudflare 自助服务条款（Section 2.8）限制通过标准 CDN HTTP 代理大比例分发非 HTML 视频/媒体内容（除非搭配 Cloudflare Stream、R2 或付费附加服务）。Atoloa 通过 WireGuard 打洞点对点直连，媒体串流与 SSH/SCP 大文件传输直走两端带宽——100% 免费不限量——不经 HTTP 代理瓶颈。"
---

## 简短结论

Cloudflare Tunnel 是面向自有 DNS 域名的**边缘入口代理**，核心优势在于全球 CDN、WAF、Access SSH 命令日志与 Access MCP Server Portals（Zero Trust 50 用户内免费，Standard 为 $7/用户/月）；Atoloa 是面向机器运维与多客户交付的**边缘集群控制平面与 WireGuard 私网**。

如果你的主要目标是在 `app.yourdomain.com` 上对外发布公开网站并获得缓存与 DDoS 防护，Cloudflare Tunnel 非常出色；如果你的目标是接入并运维 CGNAT 后的机器——打开免 SSH 录制终端、按宿主安全策略部署容器、断网期间用 32 MiB 缓冲暂存遥测与日志、运行 38 个带审批护栏的内置宿主机 MCP 工具，或在免迁移 DNS 的前提下交付带自定义域名的 SSO 门户——一个 Atoloa Agent 即可覆盖整套链路。

## 核心架构差异：边缘代理 vs 点对点组网

- **Cloudflare Tunnel** 将所有流量路由至 Cloudflare 边缘节点并在边缘终结 HTTP，以便执行 WAF、缓存、Access SSH 审计与 Access MCP 门户策略。
- **Atoloa** 通过纯用户态 WireGuard 让设备直接点对点互通（P2P 直连流量 100% 免费，仅在 NAT 阻断 UDP 时经只透传密文的 TCP 443 DERP 中继回退）。对于需要浏览器访问的本地 Web 界面，Atoloa 提供按需开启的 Proxy-Edge HTTPS 链接（公开、工作区 SSO 或邮箱白名单），在 Pro（{price:scale:month}/月，2 域名、3 自定义角色）即可开启 CNAME 自定义域名与 PostgreSQL 16 RLS 客户门户，并在 Business（{price:business:month}/月）升级至 10 域名、25 角色、OIDC/SAML 2.0 SSO、3 个 SIEM 目标、专属中继与 99.9% SLA。
