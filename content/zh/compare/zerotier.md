---
title: "Atoloa 与 ZeroTier 对比"
linkTitle: "Atoloa 对比 ZeroTier"
seoTitle: "Atoloa 和 ZeroTier 对比：WireGuard 组网 + 设备运维，还是二层虚拟网络"
description: "ZeroTier 用自有协议构建二层虚拟网络；Atoloa 用 WireGuard 组网，并为网络里的机器提供终端、灰度发布、遥测和告警。逐项对比，包括 ZeroTier 2025 年控制器许可证的变化，附资料来源。"
icon: "globe"
weight: 2
eyebrow: "Atoloa 对比 ZeroTier"
heading: 'Atoloa 与 ZeroTier：<span class="gradient-text">只要网络，还是要能运维的网络</span>'
lead: "两者都能穿透 NAT 点对点组网，直连失败时经中继转发。ZeroTier 用自有协议模拟二层以太网，几乎所有平台都有客户端。Atoloa 使用 WireGuard，并补上运维机器所需的一切：终端、发布、遥测和告警。"
checked: 2026-12-10

glance:
  title: "一眼看懂"
  rows:
    - { label: "组网方式", verdict: "不同", side: "even", text: "Atoloa：WireGuard，三层；ZeroTier：自有协议，二层" }
    - { label: "客户端", verdict: "ZeroTier", side: "them", text: "电脑、手机和路由器；Atoloa 的客户端还在开发中" }
    - { label: "网络规则", verdict: "ZeroTier", side: "them", text: "flow rules 在每台设备上执行" }
    - { label: "运维机器", verdict: "Atoloa", side: "us", text: "终端、发布、遥测、日志和告警" }
    - { label: "计费", verdict: "方式相同", side: "even", text: "都按设备；ZeroTier 免费版仅限非商业用途" }

pillars:
  eyebrow: "怎么选"
  title: "看网络要承载什么"
  lead: "如果组网就是全部需求，ZeroTier 是不错的选择；如果网络里的机器还需要运维，Atoloa 能帮你省掉额外的工具。"
  items:
    - icon: "globe"
      size: "wide"
      title: "这些情况，ZeroTier 更合适"
      text: "需要一张灵活的虚拟网络，覆盖各种各样的设备。"
      points:
        - "需要二层网络：以太网桥接、组播，或者非 IP 协议"
        - "客户端要跑在电脑、手机和路由器上，比如 MikroTik 和 OpenWrt"
        - "希望规则在每台设备上执行（flow rules）"
        - "个人非商业用途，正好适合 ZeroTier 的免费版"
    - icon: "server"
      size: "wide"
      title: "这些情况，Atoloa 更合适"
      text: "网络是给你要运维的机器用的：服务器、网关、AI 主机和现场设备。"
      points:
        - "希望网络里的机器有浏览器终端、健康门控容器灰度发布、遥测、日志和告警"
        - "WireGuard 和三层路由就够用，一台网关就能把整个现场局域网接入网络"
        - "希望同一套角色和同一份审计日志，同时覆盖网络和在网络上做的运维操作"

compare:
  eyebrow: "逐项对比"
  title: "Atoloa 与 ZeroTier 功能对比"
  lead: "ZeroTier 的信息均来自 ZeroTier 官方页面，资料来源和核对日期列在本页末尾。"
  us: 1
  columns: ["", "Atoloa", "ZeroTier"]
  rows:
    - label: "穿透 NAT 的加密点对点网络"
      cells: ["yes", "yes"]
    - label: "协议"
      cells: ["WireGuard，三层 IP 路由", "ZeroTier 自有协议，模拟二层以太网"]
    - label: "直连失败时"
      cells: ["经 Atoloa 运营的中继转发，网络只放行 TCP 443 时也能连通", "由 ZeroTier 运营的根服务器中继；UDP 被封时改用 TCP 中继"]
    - label: "笔记本和手机客户端"
      cells: ["开发中；目前可用浏览器控制台，Linux 和 macOS 上可用 `atoloa-cli`", "Windows、macOS、Linux、iOS、Android，以及 MikroTik、OpenWrt 等路由器"]
    - label: "网络规则"
      cells: ["成员按角色授权；每台设备逐个端口向网络开放（高级）", "flow rules 在每台设备上执行；自定义规则需要更高档的套餐"]
    - label: "单点登录"
      cells: ["支持 Google 与 GitHub 登录；暂不支持企业 OIDC/SAML 单点登录；管理员必须开启双因素认证", "付费套餐支持 OIDC 单点登录"]
    - label: "自建部署"
      cells: ["企业版可另行签约私有化部署", "控制器源码可见，仅限非商业用途免费使用；自建和离线（air-gapped）部署属于企业版"]
    - label: "设备的终端、发布、遥测与告警"
      cells: ["yes", "ZeroTier 文档说明其不提供监控仪表盘；网络通过 UI、CLI、API 和 Webhook 管理"]
    - label: "计费方式"
      cells: ["按设备计费：免费版 5 台；Plus 个人档 {price:plus:month}/月（15 台、2 席位）；Starter 团队档 {price:starter:month}/月（25 台、5 席位）", "按设备计费；免费版仅限个人非商业用途"]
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
    a: "如果网络里主要是你要运维的机器，而且你本来还得再装几套工具来做终端访问、发布和监控，换过来更省事。如果你需要二层网络，或者现在就要在每台笔记本、手机和路由器上装客户端，继续用 ZeroTier 更合适：Atoloa 的桌面和移动客户端还在开发中。详见 [Atoloa 异地组网](/solutions/mesh-networking/)。"
  - q: "ZeroTier 用的是 WireGuard 吗？"
    a: "不是。ZeroTier 使用自有协议，模拟的是二层以太网；Atoloa 使用 WireGuard，做的是三层 IP 路由。"
  - q: "Atoloa 支持二层网络或以太网桥接吗？"
    a: "不支持。Atoloa 通过 WireGuard 路由 IP 流量；一台 Linux 网关可以把整个现场局域网路由进网络，但不做以太网桥接，也不转发组播。需要二层网络时，ZeroTier 更合适。"
  - q: "ZeroTier 的网络控制器还开源吗？"
    a: "从 ZeroTier One 1.16.0（2025 年 8 月）起，网络控制器改为源码可见的许可证，仅限非商业用途免费使用，商业用途需要另行获得授权；ZeroTier 把自建和离线部署列在企业版里。运行在设备上的 ZeroTier One Agent 仍采用 MPL-2.0 开源许可证。"
  - q: "Atoloa 可以自建吗？"
    a: "Atoloa 以托管服务形式提供；企业版客户可另行签约私有化部署。"
  - q: "价格怎么比？"
    a: "两者都按设备计费。ZeroTier 的免费版仅限个人非商业用途，商业用途要从付费套餐起步。Atoloa 免费版包含 5 台设备和 2 个成员，无需绑卡；Plus 个人档 {price:plus:month}/月起（15 台设备、2 席位），Starter 团队档 {price:starter:month}/月（25 台设备、5 席位），并包含终端、发布、遥测和告警。"
---

## 一句话总结

ZeroTier 和 Atoloa 都能把你的机器放进同一张穿透 NAT 的加密网络，两个节点无法直连时
经中继转发。

ZeroTier 是一张通用的虚拟网络：使用自有协议，模拟以太网，能跑在电脑、手机和路由器上。

Atoloa 是为你要运维的机器而做的 WireGuard 网络。网络之外，还有任意浏览器可用的终端、
按健康检查分批的容器灰度发布、遥测、日志和告警。

## ZeroTier 领先的地方

- **二层网络。** 桥接、组播和非 IP 协议都能在 ZeroTier 网络上跑。Atoloa 只路由 IP。
- **客户端覆盖面广。** Windows、macOS、Linux、iOS、Android、Docker，以及 MikroTik、
  OpenWrt 等路由器。Atoloa 的桌面和移动客户端还在开发中。
- **每台设备上执行的规则。** flow rules 由收发双方共同执行。Atoloa 按角色给成员授权，
  每台设备逐个端口向网络开放。
- **单点登录。** 付费套餐支持。Atoloa 暂不支持企业单点登录。

## Atoloa 多出来的部分

- **任意浏览器打开终端，** 走 Agent 的出站连接。
- **应用发布。** 容器镜像分批或金丝雀发布，每一批都由设备上的健康检查把关。
- **遥测、日志与告警。** 10–60 秒可配间隔采集 CPU、内存、磁盘和网络（默认 30 秒，
  免费版最低 60 秒），journald 与文件日志，仪表盘，设备离线或磁盘快满时告警。
- **集群基础能力。** 认领令牌和集群注册令牌、设备分组、期望与上报状态，以及断网期间
  缓存遥测和日志的本地缓冲。

## 关于 ZeroTier 的许可证

2025 年 8 月发布的 ZeroTier One 1.16.0 把网络控制器改为源码可见、仅限非商业用途的
许可证，默认发布的二进制文件也不再包含控制器。运行在每台设备上的 Agent 仍以 MPL-2.0
开源。如果你打算为公司自建控制器，请先确认 ZeroTier 的授权条款。
