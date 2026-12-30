---
title: "Atoloa 与 ZeroTier 对比"
linkTitle: "Atoloa 对比 ZeroTier"
seoTitle: "Atoloa 和 ZeroTier 对比：WireGuard 组网 + 集群运维，还是二层虚拟网络"
description: "ZeroTier 用自有协议构建二层虚拟网络；Atoloa 用 P2P 免费 WireGuard 组网，并提供录制浏览器终端、带宿主安全策略的容器部署、38 个 MCP 工具、OIDC/SAML SSO 与 B2B2X 客户门户。含 ZeroTier 2025 年控制器许可证变更说明。"
icon: "globe"
weight: 7
aliases:
  - "/vs/zerotier/"
eyebrow: "Atoloa 对比 ZeroTier"
heading: 'Atoloa 与 ZeroTier：<span class="gradient-text">只要网络，还是要能运维的网络</span>'
lead: "两者都能穿透 NAT 点对点组网，直连失败时经中继转发。ZeroTier 用自有协议模拟二层以太网，几乎所有平台都有客户端。Atoloa 采用用户态 WireGuard（P2P 直连流量免费），并补齐运维和客户交付所需的能力：录制浏览器终端、带宿主安全策略的容器部署、32 MiB 断网遥测缓冲、38 个 MCP 工具、OIDC/SAML 2.0 SSO 与 B2B2X 客户门户。"
checked: 2026-12-30

glance:
  title: "一眼看懂"
  rows:
    - { label: "组网方式", verdict: "不同", side: "even", text: "Atoloa：用户态 WireGuard（三层，P2P 免费）；ZeroTier：自有协议（二层）" }
    - { label: "客户端", verdict: "ZeroTier", side: "them", text: "覆盖电脑、手机与路由器；Atoloa 桌面与移动客户端仍在开发中" }
    - { label: "包级网络规则", verdict: "ZeroTier", side: "them", text: "flow rules 在每台设备上执行" }
    - { label: "集群运维与 MCP AI", verdict: "Atoloa", side: "us", text: "录制终端、容器与宿主策略、32 MiB 缓冲、遥测日志告警与 38 个 MCP 工具" }
    - { label: "SSO 与 B2B2X 门户", verdict: "Atoloa", side: "us", text: "Business+ 含 OIDC/SAML 2.0 SSO、PG 16 RLS 客户门户、自定义 Proxy-Edge 域名与 SIEM" }
    - { label: "计费方式", verdict: "方式相同", side: "even", text: "均按设备；ZeroTier 免费版限非商业；Atoloa 10 台活跃免费（归档免费），Starter {price:starter:month}/月" }

pillars:
  eyebrow: "怎么选"
  title: "看网络要承载什么"
  lead: "如果虚拟以太网组网就是全部需求，ZeroTier 是强有力的选择；如果网络里的 Linux 机器需要长期运维与客户交付，Atoloa 能帮你省掉一整套额外工具。"
  items:
    - icon: "globe"
      size: "wide"
      title: "这些情况，ZeroTier 更合适"
      text: "需要一张灵活的二层虚拟网络，覆盖各种各样的设备。"
      points:
        - "需要二层网络：以太网桥接、组播或非 IP 协议"
        - "现在就要在电脑、手机和 MikroTik 等路由器上装原生客户端"
        - "希望包级规则在每台设备上执行（flow rules）"
        - "个人非商业用途，正好适合 ZeroTier 的免费版"
    - icon: "server"
      size: "wide"
      title: "这些情况，Atoloa 更合适"
      text: "网络是给你要运维的机器用的：服务器、网关、AI 主机、机器人与现场 Linux 设备。"
      points:
        - "希望网络旁边自带录制浏览器终端、带宿主安全策略的容器部署、32 MiB 断网缓冲、日志告警与 38 个 MCP 工具"
        - "纯用户态 WireGuard（P2P 直连流量免费、TCP 443 DERP 回退）和三层路由就够用，一台网关即可子网路由整个现场局域网"
        - "需要受 SSO 保护的 Proxy-Edge HTTPS 入口，以及 Business+ 的 OIDC/SAML 2.0 SSO、B2B2X 客户门户（PG 16 RLS）、自定义域名与 SIEM 审计流"

compare:
  eyebrow: "逐项对比"
  title: "Atoloa 与 ZeroTier 功能对比"
  lead: "ZeroTier 的信息均来自 ZeroTier 官方页面，资料来源和核对日期列在本页末尾。"
  us: 1
  columns: ["", "Atoloa", "ZeroTier"]
  rows:
    - label: "穿透 NAT 的加密点对点网络"
      cells: ["yes（P2P 直连流量免费不限量）", "yes"]
    - label: "协议"
      cells: ["纯用户态 WireGuard，三层 IP 路由", "ZeroTier 自有协议，模拟二层以太网"]
    - label: "直连失败时"
      cells: ["经 Atoloa 自营 TCP 443 DERP 中继转发（仅透传密文）", "由 ZeroTier 根服务器中继；UDP 受阻时改用 TCP 中继"]
    - label: "笔记本和手机客户端"
      cells: ["开发中；目前可用浏览器控制台与 `atoloa-cli`（Linux、macOS、Windows）", "Windows、macOS、Linux、iOS、Android，以及 MikroTik、OpenWrt 等路由器"]
    - label: "访问策略与客户隔离"
      cells: ["Business+ 支持自定义 RBAC（最多 25 个角色）与 B2B2X 集群级门户（PG 16 RLS）；设备侧支持 `ATOLOA_WG_MESHCORE_EXPORTS` 端口过滤", "flow rules 在每台设备上执行；自定义规则需更高档套餐"]
    - label: "企业单点登录（SSO）"
      cells: ["自助套餐支持 Google、GitHub 与邮箱密码（密码管理员须启两步验证）；Business 与 Enterprise 内置 OIDC & SAML 2.0 SSO（JIT 与强制 SSO）", "付费套餐支持 OIDC 单点登录"]
    - label: "Proxy-Edge HTTPS 入口与自定义域名"
      cells: ["yes（SSO/邮箱白名单 HTTPS 链接：免费版临时 ≤24h / 2 端口，Starter+ 永久；Business 10 / Enterprise 100 个 ACME/自有证书自定义域名）", "no"]
    - label: "终端、容器与宿主策略、遥测、32 MiB 缓冲与 38 MCP 工具"
      cells: ["yes（全部内置于单个出站 Agent + 180s 看门狗 + Business+ 实时 SIEM 审计流）", "ZeroTier 文档说明其不提供监控仪表盘；网络通过 UI、CLI、API 与 Webhook 管理"]
    - label: "自建部署"
      cells: ["Enterprise 私有化商业授权", "控制器源码可见，仅限非商业用途免费；自建与离线部署属于企业版"]
    - label: "计费方式"
      cells: ["按活跃设备计费：免费版 10 台（归档免费、P2P 免费）；Starter {price:starter:month}/月（30 台、5 席位）；Pro {price:scale:month}/月（100 台、15 席位）；Business {price:business:month}/月（300 台、40 席位）；Enterprise {price:enterprise:year}/年（1,000 台）", "按设备计费；免费版仅限个人非商业用途"]
  link:
    path: "/solutions/mesh-networking"
    text: "详细了解 Atoloa 异地组网"

sources:
  - { title: "ZeroTier 价格", url: "https://www.zerotier.com/pricing/" }
  - { title: "ZeroTier：协议", url: "https://docs.zerotier.com/protocol/" }
  - { title: "ZeroTier：中继", url: "https://docs.zerotier.com/relay/" }
  - { title: "ZeroTier：什么是控制器", url: "https://docs.zerotier.com/what-is-a-controller/" }
  - { title: "ZeroTier One 发布说明（1.16.0 许可证变化）", url: "https://github.com/zerotier/ZeroTierOne/blob/main/RELEASE-NOTES.md" }
  - { title: "ZeroTier：平台兼容性", url: "https://docs.zerotier.com/compatibility/" }
  - { title: "ZeroTier：flow rules", url: "https://docs.zerotier.com/rules/" }
  - { title: "ZeroTier：指标与监控", url: "https://docs.zerotier.com/metrics-monitoring/" }

faq:
  - q: "要不要从 ZeroTier 换到 Atoloa？"
    a: "如果网络里主要是你要运维的机器，而且你本来还得拼凑终端访问、容器部署、遥测告警、客户门户和 AI 运维工具，换过来更省事。如果你需要二层以太网桥接，或者现在就要在每台笔记本、手机和路由器上装原生客户端，继续用 ZeroTier 更合适：Atoloa 的桌面和移动客户端仍在开发中。详见 [Atoloa 异地组网](/solutions/mesh-networking/)。"
  - q: "ZeroTier 用的是 WireGuard 吗？"
    a: "不是。ZeroTier 使用自有协议，模拟二层以太网；Atoloa 使用纯用户态 WireGuard（混合 `X25519 + ML-KEM-768` 密钥交换）并做三层 IP 路由。"
  - q: "Atoloa 支持二层网络或以太网桥接吗？"
    a: "不支持。Atoloa 通过 WireGuard 路由 IP 流量；一台 Linux 或 OpenWrt 网关可以把整个现场局域网子网路由进网络，但不做以太网桥接，也不转发组播。需要二层网络时，ZeroTier 更合适。"
  - q: "ZeroTier 的网络控制器还开源吗？"
    a: "从 ZeroTier One 1.16.0（2025 年 8 月）起，网络控制器改为源码可见许可证，仅限非商业用途免费使用，商业用途需要另行授权；ZeroTier 把自建和离线部署列在企业版里。运行在设备上的 ZeroTier One Agent 仍采用 MPL-2.0 开源许可证。"
  - q: "Atoloa 可以自建吗？"
    a: "Atoloa 以托管云服务提供；Enterprise 年度合同支持私有化商业授权部署。"
  - q: "价格怎么比？"
    a: "两者都按设备计费。ZeroTier 免费版仅限个人非商业用途，商业用途从付费套餐起步。Atoloa 免费版永久包含 10 台活跃设备（归档免费、P2P 直连流量免费）和 2 个席位，无需绑卡；Starter {price:starter:month}/月（30 台、5 席位），Pro {price:scale:month}/月（100 台、15 席位），Business {price:business:month}/月（300 台、40 席位，含 OIDC/SAML SSO、B2B2X 门户、10 个自定义 Proxy-Edge 域名与 3 个 SIEM 目标），Enterprise {price:enterprise:year}/年（1,000 台）——包含录制终端、容器、遥测告警与全部 38 个 MCP 工具。"
---

## 一句话总结

ZeroTier 和 Atoloa 都能把你的机器放进同一张穿透 NAT 的加密网络，两个节点无法直连时
经中继转发。

ZeroTier 是一张通用的虚拟网络：使用自有协议，模拟二层以太网，能跑在电脑、手机和
路由器上。

Atoloa 是为你要运维的机器而做的纯用户态 WireGuard 控制平面。组网之外（P2P 直连
流量免费），还提供录制浏览器终端、带双层强制宿主安全策略的容器部署、32 MiB 断网
遥测缓冲、告警、SSO Proxy-Edge、全部 38 个 MCP AI 运维工具，以及 Business+ 的
OIDC/SAML 2.0 SSO、B2B2X 客户门户与实时 SIEM 审计流。

## ZeroTier 领先的地方

- **二层网络。** 以太网桥接、组播和非 IP 协议都能在 ZeroTier 网络上跑。Atoloa 只做三层 IP 路由。
- **客户端覆盖面广。** Windows、macOS、Linux、iOS、Android、Docker 以及 MikroTik、
  OpenWrt 等路由器均有原生客户端。Atoloa 桌面和移动客户端仍在开发中。
- **包级 flow rules。** 规则在收发两端每台设备上执行。Atoloa 侧重工作区 RBAC、B2B2X
  集群级客户门户（PostgreSQL 16 RLS），以及设备侧 `ATOLOA_WG_MESHCORE_EXPORTS` 端口过滤。

## Atoloa 多出来的部分

- **录制浏览器终端。** 走 Agent 出站 mTLS 连接，按角色授予浏览器终端权限并自动以
  `asciicast v2` 格式录制。
- **容器部署与宿主安全策略。** 按标签部署容器镜像（先拉新镜像再停旧容器、启动失败
  重启旧容器），并由租户与应用双层白名单精细控制 host 网络、绑定挂载与 `/dev` 路径。
- **遥测、日志、32 MiB 缓冲与 180 秒看门狗。** 可配采集间隔的 CPU、内存、磁盘与网络
  遥测（最短间隔：免费版 60s、Starter 30s、Pro+ 10s）、PromQL 仪表盘、journald/文件日志、
  邮件/Slack/Webhook 告警、32 MiB 断网缓冲与 180 秒 Agent 升级回滚看门狗。
- **MCP AI 运维、SSO Proxy-Edge 与 B2B2X 门户。** 免费版经 OAuth 2.1 开放全部 38 个
  受人工审批的 MCP 工具；内置 SSO Proxy-Edge 链接；Business+ 解锁 OIDC/SAML 2.0 SSO、
  自定义 Proxy-Edge 域名（ACME/自有证书）、PostgreSQL 16 RLS 客户门户与实时 SIEM 审计流。

## 关于 ZeroTier 的许可证

2025 年 8 月发布的 ZeroTier One 1.16.0 把网络控制器改为源码可见、仅限非商业用途的
许可证，默认发布的二进制文件也不再包含控制器。运行在每台设备上的 Agent 仍以 MPL-2.0
开源。如果你打算为公司自建控制器，请先确认 ZeroTier 的授权条款。
