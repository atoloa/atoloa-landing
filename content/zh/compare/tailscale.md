---
title: "Atoloa 与 Tailscale 对比"
linkTitle: "Atoloa 对比 Tailscale"
seoTitle: "Atoloa 和 Tailscale 对比：同样的 WireGuard 组网，Atoloa 还能运维设备"
description: "Atoloa 和 Tailscale 都用 WireGuard 穿透 NAT 组网。Tailscale 是更完整的个人与办公 VPN，笔记本和手机都有客户端；Atoloa 在组网之外，提供录制浏览器终端、带宿主安全策略的容器部署、38 个 MCP 工具、B2B2X 客户门户与 Business+ 企业 OIDC/SAML SSO。"
icon: "mesh"
weight: 1
aliases:
  - "/vs/tailscale/"
eyebrow: "Atoloa 对比 Tailscale"
heading: 'Atoloa 与 Tailscale：<span class="gradient-text">同一类网络，不同的分工</span>'
lead: "两者都用 WireGuard 把机器穿透 NAT 连起来，直连失败时经中继转发。Tailscale 围绕人和随身设备：全平台客户端、MagicDNS、包级 ACL 与全档位纯 IdP 登录。Atoloa 围绕你要运维的机器：用户态 WireGuard（P2P 直连流量免费）叠加录制终端、带宿主安全策略的容器部署、38 个受控 MCP 工具、Proxy-Edge 与 B2B2X 客户门户。"
checked: 2026-12-30

glance:
  title: "一眼看懂"
  rows:
    - { label: "组网底座", verdict: "同类底层", side: "even", text: "WireGuard 穿透 NAT，直连失败经托管中继；Atoloa P2P 直连流量 100% 免费" }
    - { label: "给人用的客户端", verdict: "Tailscale", side: "them", text: "覆盖各主流系统；Atoloa 桌面与移动客户端仍在开发中" }
    - { label: "域名与包级 ACL", verdict: "Tailscale", side: "them", text: "MagicDNS、包级 ACL/grants 与 peer relay" }
    - { label: "集群运维与 AI", verdict: "Atoloa", side: "us", text: "录制终端、容器与宿主策略、32 MiB 断网缓冲、遥测日志告警与 38 个 MCP 工具" }
    - { label: "B2B2X 与企业 SSO", verdict: "Atoloa", side: "us", text: "Business+ 内置 OIDC/SAML 2.0 SSO、PG 16 RLS 客户门户、自定义 Proxy-Edge 域名与 SIEM" }
    - { label: "计费方式", verdict: "设备 vs 席位", side: "even", text: "Atoloa：10 台活跃免费（归档免费），Starter {price:starter:month}/月；Tailscale：按用户计费" }

pillars:
  eyebrow: "怎么选"
  title: "看网络里连的是什么"
  lead: "两者在 WireGuard 组网本身上是重合的，分歧在于你是在给员工连办公设备，还是在端到端运维 Linux 集群。"
  items:
    - icon: "laptop"
      size: "wide"
      title: "这些情况，Tailscale 更合适"
      text: "网络主要给人用，连的是大家随身的笔记本和手机。"
      points:
        - "每个人现在就要装原生客户端：Tailscale 支持 macOS、Windows、Linux、iOS、Android 等平台"
        - "需要系统级 MagicDNS 自动域名解析，以及策略文件里的包级 ACL 或 grants"
        - "希望入门档位就强制走企业 IdP 登录（Entra ID、Okta、OneLogin、自定义 OIDC）——Atoloa 在 Business 与 Enterprise 提供 OIDC & SAML 2.0 SSO"
        - "需要 peer relay 或任意云主机之间的服务器互通"
    - icon: "server"
      size: "wide"
      title: "这些情况，Atoloa 更合适"
      text: "网络是给你要运维的机器用的：边缘网关、服务器、AI 主机、机器人和现场 Linux 设备。"
      points:
        - "希望单个出站 Agent 同时带来录制浏览器终端、带宿主安全策略的容器部署、实时日志、遥测、32 MiB 断网缓冲与告警"
        - "希望永久免费版就开放全部 38 个经 OAuth 2.1 接入且受人工审批队列保护的 MCP 工具"
        - "需要向付费买家交付独立隔离的 B2B2X 集群级客户门户（PostgreSQL 16 RLS）、自定义 Proxy-Edge 域名、OIDC/SAML SSO 与 SIEM"
        - "希望按活跃设备计费（10 台永久免费、归档免费、P2P 直连流量免费），而不是按人头付费"

compare:
  eyebrow: "逐项对比"
  title: "Atoloa 与 Tailscale 功能对比"
  lead: "Tailscale 的信息均来自 Tailscale 官方页面，资料来源和核对日期列在本页末尾。"
  us: 1
  columns: ["", "Atoloa", "Tailscale"]
  rows:
    - label: "穿透 NAT 的 WireGuard 组网与托管中继回退"
      cells: ["yes（用户态 MeshCore；P2P 直连流量免费不限量；TCP 443 DERP 回退）", "yes（全球 Tailscale DERP 网络）"]
    - label: "笔记本和手机客户端"
      cells: ["开发中；目前可用浏览器控制台，以及 Linux、macOS 与 Windows 上的 `atoloa-cli`", "macOS、Windows、Linux、iOS、Android 等"]
    - label: "成员如何登录"
      cells: ["Google、GitHub 或邮箱密码（密码管理员须启两步验证）；Business 与 Enterprise 内置企业 OIDC & SAML 2.0 SSO（含 JIT 与强制 SSO）", "全部通过身份提供商登录（Google、Microsoft、GitHub、Apple、Okta、OneLogin 或 OIDC）；Tailscale 本身不设密码"]
    - label: "系统级自动域名解析（MagicDNS）"
      cells: ["no（目前可在控制台和 `atoloa-cli` 中按设备名访问）", "yes"]
    - label: "网络与集群访问策略"
      cells: ["Business+ 支持自定义 RBAC（最多 25 个角色）与 B2B2X 集群级客户门户（PG 16 RLS）；设备侧可通过 `ATOLOA_WG_MESHCORE_EXPORTS` 过滤导出端口", "策略文件中的 ACL 与 grants，支持标签"]
    - label: "无人值守接入"
      cells: ["一次性认领令牌与可复用集群注册令牌（新组织自动创建 Default Mesh）", "Auth key"]
    - label: "浏览器终端"
      cells: ["走 Agent 出站 mTLS 连接的按角色录制浏览器终端（`asciicast v2`），设备无需配置 SSH", "管理后台里的 SSH 控制台，仅限管理员，且机器需配置 Tailscale SSH"]
    - label: "把本地 Web 服务放到 HTTPS 地址上"
      cells: ["Proxy-Edge HTTPS 链接（公开、工作区 SSO 或邮箱白名单）：免费版临时 ≤24h（2 端口），Starter+ 永久，Business+ 自定义域名（ACME/自有证书：10 / Enterprise 100）", "Funnel 对所有人公开；Serve 只在你的 tailnet 内共享"]
    - label: "容器部署与宿主安全策略"
      cells: ["yes（按标签部署、先拉新镜像再停旧容器、启动失败恢复旧容器；租户+应用双层 `/dev`、绑定挂载与 host 网络白名单）", "不在 Tailscale 的功能列表中；Tailscale 客户端可自动更新"]
    - label: "设备遥测、日志、离线缓冲与告警"
      cells: ["CPU、内存、磁盘与网络（最短间隔：免费版 60s、Starter 30s、Pro+ 10s）；32 MiB 断网缓冲；journald/文件日志；PromQL 仪表盘；邮件/Slack/Webhook 告警", "网络指标、流量日志与审计日志；tailnet 事件 Webhook"]
    - label: "带人工审批队列的 MCP AI 运维"
      cells: ["yes（免费版经 OAuth 2.1 开放全部 38 个工具，写操作进人工审批队列；Starter+ 支持自动策略）", "无内置集群 MCP 运维控制平面"]
    - label: "实时 SIEM 审计流"
      cells: ["yes（Business+ 支持 Splunk HEC、Datadog、Elastic NDJSON、HMAC 签名 Webhook）", "企业版支持审计日志流"]
    - label: "Agent 升级保护"
      cells: ["180 秒 Agent 升级回滚看门狗", "客户端自动更新"]
    - label: "计费方式"
      cells: ["按活跃设备计费：免费版 10 台（归档免费、P2P 免费）；Starter {price:starter:month}/月（30 台、5 席位，加购 {addon:starter}）；Pro {price:scale:month}/月（100 台、15 席位，加购 {addon:scale}）；Business {price:business:month}/月（300 台、40 席位，加购 {addon:business}）；Enterprise {price:enterprise:year}/年（1,000 台）", "按用户（席位）计费：成员自己的设备不限；打了标签的服务器和设备超出包含额度后单独计费"]
  link:
    path: "/solutions/mesh-networking"
    text: "详细了解 Atoloa 异地组网"

sources:
  - { title: "Tailscale 价格", url: "https://tailscale.com/pricing" }
  - { title: "Tailscale：各平台安装说明", url: "https://tailscale.com/docs/install" }
  - { title: "Tailscale：支持的身份提供商", url: "https://tailscale.com/docs/integrations/identity" }
  - { title: "Tailscale：MagicDNS", url: "https://tailscale.com/docs/features/magicdns" }
  - { title: "Tailscale：ACL 访问控制", url: "https://tailscale.com/docs/features/access-control/acls" }
  - { title: "Tailscale：grants", url: "https://tailscale.com/docs/features/access-control/grants" }
  - { title: "Tailscale：auth key", url: "https://tailscale.com/docs/features/access-control/auth-keys" }
  - { title: "Tailscale SSH 控制台", url: "https://tailscale.com/docs/features/tailscale-ssh/tailscale-ssh-console" }
  - { title: "Tailscale：客户端指标", url: "https://tailscale.com/docs/reference/tailscale-client-metrics" }
  - { title: "Tailscale：网络流量日志", url: "https://tailscale.com/docs/features/logging/network-flow-logs" }
  - { title: "Tailscale：配置审计日志", url: "https://tailscale.com/docs/features/logging/audit-logging" }
  - { title: "Tailscale：Webhook", url: "https://tailscale.com/docs/features/webhooks" }
  - { title: "Tailscale：DERP 中继服务器", url: "https://tailscale.com/docs/reference/derp-servers" }
  - { title: "Tailscale：peer relay", url: "https://tailscale.com/docs/features/peer-relay" }
  - { title: "Tailscale Funnel", url: "https://tailscale.com/docs/features/tailscale-funnel" }
  - { title: "Tailscale：自定义协调服务器（Headscale）", url: "https://tailscale.com/docs/how-to/set-up-custom-coordination-server" }
  - { title: "Tailscale：出口节点", url: "https://tailscale.com/docs/features/exit-nodes" }

faq:
  - q: "要不要从 Tailscale 换到 Atoloa？"
    a: "如果网络里主要是你要运维的机器，而且你本来还得拼凑终端访问、容器部署、监控告警、客户门户和 AI 运维工具，换过来更省事。如果主要是给团队的笔记本和手机做 VPN，继续用 Tailscale 更合适：Atoloa 的桌面和移动客户端仍在开发中。详见 [Atoloa 作为 Tailscale 替代方案](/solutions/mesh-networking/)。"
  - q: "Atoloa 用到了 Tailscale 吗？"
    a: "没有用 Tailscale 的服务：Atoloa 自己运营控制平面和中继，也不需要 Tailscale 账号。它的网络引擎基于 Tailscale 公开的开源组件（`wireguard-go` 与 NAT 穿透代码），所以两者穿透 NAT 的表现相近。"
  - q: "Atoloa 有 MagicDNS 或出口节点吗？"
    a: "Atoloa 在 WireGuard 组网中支持出口节点（`0.0.0.0/0` 与 `::/0`），可在控制台按网络和节点开关。系统级自动域名解析（MagicDNS）暂未提供——你目前可在控制台和 `atoloa-cli` 中直接按设备名访问。如果现在就需要在每台笔记本和手机上使用 MagicDNS，Tailscale 更合适。"
  - q: "Atoloa 支持企业单点登录吗？比如 Okta 或 Microsoft Entra ID？"
    a: "支持。Business 与 Enterprise 内置 OIDC & SAML 2.0 SSO，支持 DNS 验证企业邮箱域名、JIT 自动开通与可选强制 SSO 模式；自助套餐支持 Google、GitHub 与邮箱密码（用密码登录的管理员必须启用两步验证）。"
  - q: "能像 Headscale 那样自建 Atoloa 吗？"
    a: "Atoloa 以托管云服务提供，Enterprise 年度合同支持私有化部署商业授权。Tailscale 自己的协调服务器是闭源的；Headscale 是社区维护的独立实现。"
  - q: "价格怎么比？"
    a: "Tailscale 按用户（席位）计费：成员自己的设备不限数量，打了标签的服务器超出包含额度后单独计费。Atoloa 按活跃设备计费（归档设备免费、P2P 直连流量免费）且自带席位：免费版含 10 台活跃设备和 2 个席位（6 大插件 + 38 个 MCP 工具），Starter {price:starter:month}/月（30 台、5 席位，加购 {addon:starter}/台），Pro {price:scale:month}/月（100 台、15 席位，加购 {addon:scale}/台），Business {price:business:month}/月（300 台、40 席位，含 OIDC/SAML SSO、B2B2X 客户门户、10 个自定义 Proxy-Edge 域名与 3 个 SIEM 目标），Enterprise {price:enterprise:year}/年（1,000 台）。"
---

## 一句话总结

Tailscale 和 Atoloa 搭的是同一类网络：机器之间走 WireGuard，穿透 NAT 和
CGNAT，直连失败时经托管中继转发，两者都不需要你自己架服务器。

Tailscale 是更完整的"给人用"的 VPN：各主流平台都有客户端，每台设备有 MagicDNS
名字，有包级访问策略语言，且从入门档位起就全部走身份提供商登录。

Atoloa 作为员工办公 VPN 目前功能更克制，但它端到端接管网络里机器的运维：录制浏览器
终端、带宿主安全策略的容器部署、38 个受控 MCP AI 运维工具、带自定义域名的 Proxy-Edge、
B2B2X 客户门户、遥测、日志与告警——全部在同一套角色与只可追加审计日志之下。

## Tailscale 领先的地方

- **客户端。** macOS、Windows、Linux、iOS、Android 等平台均有成熟客户端。Atoloa 的
  桌面和移动客户端仍在开发中，目前通过浏览器控制台与 `atoloa-cli` 使用。
- **名字。** MagicDNS 给每台设备分配系统级主机名。Atoloa 暂不支持自动域名解析。
- **包级策略。** 用策略文件写 ACL 和 grants，支持标签。Atoloa 侧重组织级 RBAC、
  B2B2X 集群级客户门户（PostgreSQL 16 RLS），以及设备侧 `ATOLOA_WG_MESHCORE_EXPORTS`
  端口过滤。
- **入门档即纯 IdP 登录。** Tailscale 所有档位均完全委托外部身份提供商登录。Atoloa
  自助套餐支持 Google、GitHub 与邮箱密码，Business 与 Enterprise 内置完整的企业级
  OIDC & SAML 2.0 SSO（含 DNS 域名校验、JIT 自动开户与强制 SSO 模式）。
- **更多偏 VPN 的网络特性。** peer relay 可以让你自己的设备替其他设备中继流量，
  Serve 可在 tailnet 内部自动签发证书共享 HTTPS 服务。

## Atoloa 多出来的部分

- **录制浏览器终端。** 走 Agent 出站 mTLS 连接，按角色授予浏览器终端权限，自动以
  `asciicast v2` 格式录制，设备上无需配置 SSH。
- **容器部署与宿主安全策略。** 按标签部署容器镜像——Agent 先拉取新镜像再停掉旧容器，
  新容器启动失败时自动重启旧容器。租户与应用双层强制的宿主安全策略允许管理员精细放行
  host 网络、绑定挂载与 `/dev` 设备路径，同时守住集群安全边界。
- **免费版开放全部 38 个 MCP AI 运维工具。** 通过 OAuth 2.1（RFC 9728）接入 Claude Code
  或 Cursor。包括免费版在内的所有套餐均解锁全部 38 个工具；免费版写操作进入控制台人工
  审批队列，Starter 及以上支持可配置自动策略。
- **Proxy-Edge 与 B2B2X 客户门户。** 按需签发受工作区 SSO 或邮箱白名单保护的可撤销
  HTTPS 链接（免费版临时 ≤24h / 2 端口，Starter+ 永久）。Business 与 Enterprise 解锁
  CNAME 校验自定义 Proxy-Edge 域名（ACME 或自有证书）、PostgreSQL 16 RLS 集群级客户门户、
  OIDC/SAML 2.0 SSO 与实时 SIEM 审计流。
- **遥测、日志、32 MiB 缓冲与 180 秒看门狗。** 可配采集间隔的 CPU、内存、磁盘与网络遥测
  （最短间隔：免费版 60s、Starter 30s、Pro+ 10s）、PromQL 仪表盘、实时 journald/文件日志、
  邮件/Slack/Webhook 告警、32 MiB 本地磁盘离线缓冲，以及 180 秒 Agent 升级回滚看门狗。

## 两者一起用

两者只在组网上重合，所以很多团队继续用 Tailscale 给成员的笔记本和手机组网，同时用
Atoloa 统一运维并向客户交付 Linux 服务器、网关、机器人与 AI 主机。
