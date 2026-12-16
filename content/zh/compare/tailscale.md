---
title: "Atoloa 与 Tailscale 对比"
linkTitle: "Atoloa 对比 Tailscale"
seoTitle: "Atoloa 和 Tailscale 对比：同样的 WireGuard 组网，Atoloa 还能运维设备"
description: "Atoloa 和 Tailscale 都用 WireGuard 穿透 NAT 组网。Tailscale 是更完整的个人设备 VPN，笔记本和手机都有客户端；Atoloa 在组网之外，还为你运维的机器提供终端、灰度发布、遥测和告警。逐项对比，附资料来源。"
icon: "mesh"
weight: 1
eyebrow: "Atoloa 对比 Tailscale"
heading: 'Atoloa 与 Tailscale：<span class="gradient-text">同一类网络，不同的分工</span>'
lead: "两者都用 WireGuard 把你的机器穿透 NAT 连起来，直连失败时经中继转发。Tailscale 围绕人和人手里的设备：各平台都有客户端，还有 MagicDNS、访问策略与企业身份提供商登录。Atoloa 围绕你要运维的机器：网络之外，还自带终端、发布、遥测和告警。"
checked: 2026-12-10

glance:
  title: "一眼看懂"
  rows:
    - { label: "组网本身", verdict: "持平", side: "even", text: "WireGuard 穿透 NAT，直连失败时经中继" }
    - { label: "给人用的客户端", verdict: "Tailscale", side: "them", text: "各主流平台都有；Atoloa 的还在开发中" }
    - { label: "名字与访问策略", verdict: "Tailscale", side: "them", text: "MagicDNS、ACL 与 grants、身份提供商登录" }
    - { label: "运维机器", verdict: "Atoloa", side: "us", text: "终端、发布、遥测、日志和告警" }
    - { label: "计费", verdict: "方式不同", side: "even", text: "Atoloa 按设备，Tailscale 按用户" }

pillars:
  eyebrow: "怎么选"
  title: "看网络里连的是什么"
  lead: "两者在组网本身上是重合的，区别在于这张网为谁服务。"
  items:
    - icon: "laptop"
      size: "wide"
      title: "这些情况，Tailscale 更合适"
      text: "网络主要给人用，连的是大家随身的笔记本和手机。"
      points:
        - "每个人现在就要装客户端：Tailscale 支持 macOS、Windows、Linux、iOS、Android 等平台"
        - "希望按名字访问设备（MagicDNS），并用 ACL 或 grants 策略文件写访问权限"
        - "希望成员通过你的企业身份提供商登录，比如 Microsoft Entra ID、Okta、OneLogin 或自定义 OIDC"
    - icon: "server"
      size: "wide"
      title: "这些情况，Atoloa 更合适"
      text: "网络是给你要运维的机器用的：服务器、网关、AI 主机和现场设备。"
      points:
        - "希望网络旁边就有浏览器终端、健康门控容器灰度发布、遥测、日志和告警"
        - "机器用认领令牌或集群令牌无人值守接入，断网期间遥测和日志先缓存在本地"
        - "希望按机器数量计费，而不是按人数"

compare:
  eyebrow: "逐项对比"
  title: "Atoloa 与 Tailscale 功能对比"
  lead: "Tailscale 的信息均来自 Tailscale 官方页面，资料来源和核对日期列在本页末尾。"
  us: 1
  columns: ["", "Atoloa", "Tailscale"]
  rows:
    - label: "穿透 NAT 的 WireGuard 组网，直连失败时经中继转发"
      cells: ["yes", "yes"]
    - label: "中继由厂商运营，无需自建"
      cells: ["yes", "yes"]
    - label: "笔记本和手机客户端"
      cells: ["开发中；目前可用浏览器控制台，Linux 和 macOS 上可用 `atoloa-cli`", "macOS、Windows、Linux、iOS、Android 等"]
    - label: "成员如何登录"
      cells: ["Atoloa 账号或 Google / GitHub 登录；管理员必须开启双因素认证；暂不支持企业自有 IdP（OIDC/SAML）单点登录", "通过身份提供商登录（Google、Microsoft、GitHub、Apple、Okta、OneLogin 或 OIDC），Tailscale 本身不设密码"]
    - label: "自动域名解析（MagicDNS）"
      cells: ["no", "yes"]
    - label: "网络访问策略"
      cells: ["成员按角色授权；每台设备逐个端口向网络开放（高级）", "策略文件中的 ACL 与 grants，支持标签"]
    - label: "无人值守接入"
      cells: ["认领令牌与集群注册令牌", "Auth key"]
    - label: "浏览器终端"
      cells: ["任意浏览器，按角色授权，走 Agent 的出站连接", "管理后台里的 SSH 控制台，仅限管理员，且机器需配置 Tailscale SSH"]
    - label: "把本地 Web 服务放到公网地址上"
      cells: ["公网反向代理：随机 HTTPS 链接（预设、最长 365 天自定义或永久），随时撤销，含免费版可用", "Funnel 对所有人公开；Serve 只在你的 tailnet 内共享"]
    - label: "容器灰度发布，按健康检查分批推进"
      cells: ["yes", "不在 Tailscale 的功能列表中；Tailscale 客户端可以自动更新"]
    - label: "设备遥测、日志与告警"
      cells: ["10–60 秒可配间隔采集 CPU、内存、磁盘和网络（默认 30 秒，免费版最低 60 秒）；journald 与文件日志；告警推送到邮件、Slack 或 Webhook", "网络指标、流量日志和审计日志；tailnet 事件 Webhook"]
    - label: "计费方式"
      cells: ["按设备计费：免费版 5 台；Plus 个人档 {price:plus:month}/月（15 台、2 席位）；Starter 团队档 {price:starter:month}/月（25 台、5 席位）", "按用户（席位）计费：成员自己的设备不限；打了标签的服务器和设备超出包含数量后单独计费"]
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
    a: "如果网络里主要是你要运维的机器，而且你本来还得再装几套工具来做终端访问、发布和监控，换过来更省事。如果主要是给团队的笔记本和手机做 VPN，继续用 Tailscale 更合适：Atoloa 的桌面和移动客户端还在开发中。详见 [Atoloa 作为 Tailscale 替代方案](/solutions/mesh-networking/)。"
  - q: "Atoloa 用到了 Tailscale 吗？"
    a: "没有用 Tailscale 的服务：Atoloa 自己运营控制平面和中继，也不需要 Tailscale 账号。不过它的网络引擎基于 Tailscale 公开的开源组件（wireguard-go 和 NAT 穿透代码），所以两者的组网表现相近。"
  - q: "Atoloa 有 MagicDNS 或出口节点吗？"
    a: "Atoloa 在全球版 WireGuard 网络中已支持出口节点（`0.0.0.0/0` 与 `::/0`），可在控制台按网络和节点开关。系统级自动域名解析（MagicDNS）暂未提供——你目前可在控制台和 `atoloa-cli` 中直接按设备名访问。如果现在就需要在每台笔记本和手机上使用 MagicDNS，Tailscale 更合适。"
  - q: "Atoloa 支持企业单点登录吗？比如 Okta 或 Microsoft Entra ID？"
    a: "暂时不支持：Atoloa 目前支持 Google 和 GitHub 登录，暂不提供企业自有 IdP（Okta、Microsoft Entra ID、自定义 OIDC/SAML）单点登录，管理员必须开启双因素认证。Tailscale 正好相反：所有登录都经过身份提供商，它自己不保存任何密码。"
  - q: "能像 Headscale 那样自建 Atoloa 吗？"
    a: "Atoloa 以托管服务形式提供；企业版客户可另行签约私有化部署。Tailscale 自己的协调服务器是闭源的；Headscale 是社区维护的独立实现，Tailscale 在文档中有介绍，但不作为其产品提供支持。"
  - q: "价格怎么比？"
    a: "Tailscale 按用户（席位）计费：成员自己的设备不限数量，打了标签的服务器等资源超出包含数量后单独计费。Atoloa 按设备计费，每个套餐含一定数量的成员：免费版包含 5 台设备和 2 个成员，Plus 个人档 {price:plus:month}/月起（15 台设备、2 席位），Starter 团队档 {price:starter:month}/月（25 台设备、5 席位）。如果只需要组网，请按你自己的设备数和人数来算；Atoloa 的价格还包含终端、发布、遥测和告警。"
---

## 一句话总结

Tailscale 和 Atoloa 搭的是同一类网络：机器之间走 WireGuard，穿透 NAT 和
CGNAT，直连失败时经中继转发，两者都不需要你自己架服务器。

Tailscale 是更完整的"给人用"的 VPN：各主流平台都有客户端，每台设备都有名字，
有访问策略语言，还能通过你的身份提供商登录。

Atoloa 作为 VPN 目前功能更少，但它还负责运维网络里的机器：任意浏览器打开终端，
容器镜像按健康检查分批发布，遥测、日志和告警，全部在同一套角色和同一份控制平面
审计日志之下。

## Tailscale 领先的地方

- **客户端。** macOS、Windows、Linux、iOS、Android 等平台都有。Atoloa 的桌面和
  移动客户端还在开发中，目前通过浏览器控制台，以及 Linux、macOS 上的
  `atoloa-cli` 使用。
- **名字。** MagicDNS 给每台设备一个名字。Atoloa 暂不支持自动域名解析。
- **策略。** 用策略文件写 ACL 和 grants，支持标签。Atoloa 按角色给成员授权，
  每台设备逐个端口向网络开放。
- **企业身份集成。** 通过你的企业身份提供商登录。Atoloa 支持自有账号与 Google /
  GitHub 登录，管理员必须开启双因素认证，暂不支持企业自有 IdP 单点登录。
- **更多网络功能。** peer relay 可以让你自己的设备替其他设备中继流量，Serve 可在
  tailnet 内部自动签发证书共享 HTTPS 服务。

## Atoloa 多出来的部分

- **任意浏览器打开终端，** 走 Agent 的出站连接，设备上不用配置 SSH。
- **应用发布。** 容器镜像分批或金丝雀发布，每一批都由设备上的 TCP 或 HTTP
  健康检查把关。
- **遥测、日志与告警。** 10–60 秒可配间隔采集 CPU、内存、磁盘和网络（默认 30 秒，
  免费版最低 60 秒）；journald 与文件日志支持实时跟踪；仪表盘；设备离线或磁盘
  快满时，告警推送到邮件、Slack 或 Webhook。
- **集群基础能力。** 一次性认领令牌和可复用的集群令牌、设备分组、期望与上报状态、
  断网期间缓存遥测和日志的 32 MiB 本地缓冲，以及升级失败时 180 秒内恢复上一版
  Agent 的看门狗。

## 两者一起用

两者只在组网上重合，所以团队可以继续用 Tailscale 给成员的笔记本和手机组网，
再用 Atoloa 管理要运维的机器。
