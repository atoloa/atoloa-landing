---
title: "Atoloa 与 Teleport 对比"
linkTitle: "Atoloa 对比 Teleport"
seoTitle: "Atoloa vs Teleport：边缘运维对比身份访问"
description: "Teleport 管云端 K8s 与数据库；Atoloa 管 NAT 后 Linux 集群，内置容器、32 MiB 缓冲、38 MCP 与客户门户。"
date: 2026-09-15
lastmod: 2026-12-30
icon: "shield"
weight: 2
aliases:
  - "/vs/teleport/"
eyebrow: "Atoloa 对比 Teleport"
heading: 'Atoloa 与 Teleport：<span class="gradient-text">边缘集群运维，还是云基础设施特权访问</span>'
lead: "Teleport 面向云服务器、Kubernetes 集群、数据库、Windows 桌面与外部 MCP 服务提供短生命周期证书与特权访问；Atoloa 面向分布在 CGNAT 后的 Linux 边缘设备集群，把免费 P2P 用户态 WireGuard、录制浏览器终端、容器发布与宿主安全策略、32 MiB 断网缓冲、38 个内置宿主机 MCP 工具，以及 Pro 起即可启用的 B2B2X 客户门户合一。"
checked: 2026-12-30

glance:
  title: "一眼看懂"
  rows:
    - { label: "适用场景", verdict: "定位互补", side: "even", text: "云端 K8s/数据库访问选 Teleport；远程 Linux 集群与 B2B2X 硬件交付选 Atoloa" }
    - { label: "K8s 与数据库", verdict: "Teleport", side: "them", text: "原生支持 Kubernetes、PostgreSQL/MySQL/MongoDB 与 Windows 桌面协议代理" }
    - { label: "边缘集群运维", verdict: "Atoloa", side: "us", text: "容器发布、宿主安全白名单、升级过程 180s 抗变砖回滚看门狗、遥测、日志与告警" }
    - { label: "弱网抗性", verdict: "Atoloa", side: "us", text: "32 MiB 断网缓冲 + 纯用户态 WireGuard + P2P 直连流量免费" }
    - { label: "B2B2X 门户与 SSO", verdict: "Atoloa", side: "us", text: "Pro（{price:scale:month}/月）含入门 B2B2X（3 角色、2 自定义域名）；Business（{price:business:month}/月）升至 25 角色、10 域名、OIDC/SAML SSO、3 SIEM 与 99.9% SLA" }
    - { label: "社区版许可", verdict: "注意边界", side: "even", text: "Teleport：源码 AGPLv3 + Teleport 16+ 商业社区许可（<100 员工且 <$10M ARR，禁止嵌入或转售）" }
    - { label: "计费方式", verdict: "设备 vs MAU+TPR", side: "even", text: "Atoloa：10 台活跃免费，Starter {price:starter:month}/月；Teleport：按月活用户（MAU）+ 受保护资源总数（TPR）计量" }

pillars:
  eyebrow: "怎么选"
  title: "看你管的是云端数据库，还是现场 Linux 边缘集群"
  lead: "两者都消除公网 22 端口并提供会话录制——真正的差异在于连通之后要做什么。"
  items:
    - icon: "shield"
      size: "wide"
      title: "这些情况，Teleport 更合适"
      text: "……你的核心诉求是云基础设施的零信任特权访问治理。"
      points:
        - "工程师需要用短生命周期证书访问 Kubernetes API、SQL 数据库和 Windows 桌面"
        - "需要统一纳管、鉴权并审计外部第三方 MCP 服务器的零信任网关"
        - "需要成熟的云端多级 Access Requests 审批流与硬件密钥 WebAuthn 策略"
        - "符合 AGPLv3 源码及 Teleport 16+ 商业社区许可条件（<100 员工且 <$10M ARR，非嵌入/转售）自行部署"
    - icon: "server"
      size: "wide"
      title: "这些情况，Atoloa 更合适"
      text: "……你在管理 NAT 后的 Linux 设备、机器人、网关或 AI 主机。"
      points:
        - "希望终端旁边自带容器发布、实时日志、遥测告警与 32 MiB 断网缓冲"
        - "设备在 4G/星链 CGNAT 后面，需要免费 P2P 直连的用户态 WireGuard 组网"
        - "需要向多家买家交付独立隔离的 B2B2X 集群门户——Pro（{price:scale:month}/月）起步含 3 角色 + 2 自定义域名，Business（{price:business:month}/月）升级至 25 角色、10 域名、OIDC/SAML SSO、3 SIEM、专属中继与 99.9% SLA"
        - "希望在永久免费版上直接用齐 38 个受人工审批队列保护的内置宿主机 MCP 工具"

compare:
  eyebrow: "逐项对比"
  title: "Atoloa 与 Teleport 功能对比"
  lead: "Teleport 的信息来自其官方文档、许可条款与定价页，核对日期列于下方。"
  us: 1
  columns: ["", "Atoloa", "Teleport"]
  rows:
    - label: "零入站端口录制浏览器终端"
      cells: ["yes", "yes"]
    - label: "Kubernetes、SQL 数据库与 Windows 桌面访问"
      cells: ["no", "yes"]
    - label: "纯用户态 WireGuard P2P 组网（直连流量免费）"
      cells: ["yes", "no"]
    - label: "按标签容器发布 + 宿主安全策略白名单"
      cells: ["yes", "no"]
    - label: "设备遥测、告警与 32 MiB 断网缓冲"
      cells: ["yes", "no"]
    - label: "Agent 升级保护"
      cells: ["升级过程配备 180 秒抗变砖自动回滚看门狗", "no"]
    - label: "MCP AI 集成"
      cells: ["内置 38 个宿主机边缘运维 MCP 工具 + 控制台人工审批队列（免费版即开放）", "通过 Application Service 纳管并鉴权外部 MCP 服务器（按工具 RBAC 与审计）"]
    - label: "OIDC 与 SAML 2.0 SSO"
      cells: ["支持（Business 及 Enterprise）", "支持（OIDC、SAML、Active Directory）"]
    - label: "实时 SIEM 审计流"
      cells: ["支持（Business 3 个 / Enterprise 20 个目标：Splunk、Datadog、Elastic、Webhook）", "支持（Event Handler / 企业集成）"]
    - label: "B2B2X 集群级客户门户（PG RLS）"
      cells: ["支持（Pro 3 自定义角色 / Business 与 Enterprise 25 角色）", "通常需多集群或复杂 RBAC 拆分"]
    - label: "自定义 Proxy-Edge HTTPS 域名（ACME/自有证书）"
      cells: ["支持（Pro 2 / Business 10 / Enterprise 100）", "基于集群域名的 Application Access"]
    - label: "私有化与开源许可"
      cells: ["Enterprise 私有化商业授权", "AGPLv3 源码 + Teleport 16+ 商业社区许可（<100 员工且 <$10M ARR，禁止嵌入或转售）；企业版商业授权"]
    - label: "计费模式"
      cells: ["按活跃设备（含席位、归档与 P2P 免费）：免费版 10 台；Starter {price:starter:month}/月（30）；Pro {price:scale:month}/月（100、3 角色、2 域名）；Business {price:business:month}/月（300、25 角色、10 域名、SSO、3 SIEM、99.9% SLA）；Enterprise {price:enterprise:year}/年（1,000）", "社区自建在许可范围内免费；云端与企业版按月活用户（MAU）+ 受保护资源总数（TPR）与身份档位计费"]
  link:
    path: "/compare"
    text: "查看全部产品对比"

sources:
  - { title: "Teleport 官方文档总览", url: "https://goteleport.com/docs/" }
  - { title: "Teleport 价格（MAU 与 TPR 计量）", url: "https://goteleport.com/pricing/" }
  - { title: "Teleport Application Access 与 MCP 接入", url: "https://goteleport.com/docs/enroll-resources/application-access/" }
  - { title: "Teleport Database Access", url: "https://goteleport.com/docs/enroll-resources/database-access/" }
  - { title: "Teleport Kubernetes Access", url: "https://goteleport.com/docs/enroll-resources/kubernetes-access/" }
  - { title: "Teleport Server Access 与会话录制", url: "https://goteleport.com/docs/enroll-resources/server-access/" }
  - { title: "Teleport SSO（OIDC / SAML）", url: "https://goteleport.com/docs/admin-guides/access-controls/sso/" }
  - { title: "Teleport 源码仓库 LICENSE（AGPLv3）", url: "https://github.com/gravitational/teleport/blob/master/LICENSE" }
  - { title: "Teleport 法律与社区版许可条款", url: "https://goteleport.com/legal/" }

how:
  id: "evaluate"
  eyebrow: "如何评估与切换"
  title: "在一个边缘站点上并行实测 Atoloa"
  lead: "Atoloa 完全运行在用户态且仅建立出站连接，无需改动现有 Teleport Agent、SSH 密钥或内核路由。"
  steps:
    - title: "接入一台 Linux 边缘节点"
      text: "使用 Google 或 GitHub OAuth 注册免费工作区（10 台活跃设备，免绑卡），用认领令牌安装单个静态二进制。"
      codeTitle: "设备 · root"
      code:
        - '<span class="p">$</span> curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | <span class="nowrap">CLAIM_TOKEN=<span class="s">&lt;token&gt;</span> sh</span>'
    - title: "体验运维与 Proxy-Edge"
      text: "打开录制浏览器终端、实时跟踪 journald 日志、按标签发布一个容器，并为设备 Web 管理页签发受 SSO 保护的 HTTPS 链接。"
    - title: "划分一个客户专属门户"
      text: "在 Pro（{price:scale:month}/月，3 自定义角色与 2 域名）或 Business（{price:business:month}/月，25 角色、10 域名与企业 SSO）中用 PostgreSQL 16 RLS 限制买家仅见自有设备。"

faq:
  - q: "需要用 Atoloa 替代 Teleport 吗？"
    a: "Kubernetes、SQL 数据库、Windows 桌面、外部 MCP 服务器纳管与云端特权访问流程请继续用 Teleport；分布在 NAT 后的 Linux 边缘设备、机器人、网关与 AI 主机若需要容器发布、遥测缓冲、P2P WireGuard、38 个内置宿主机 MCP 工具与 B2B2X 客户门户，交给 Atoloa 更省心。"
  - q: "Teleport 的 MCP 支持与 Atoloa 有何不同？"
    a: "Teleport 定位为身份感知的外部 MCP 访问网关，用于纳管、按工具过滤并审计你已有的外部 MCP 服务器。Atoloa 直接在控制平面内置 38 个宿主机边缘运维 MCP 工具（容器发布、日志、命令、影子、租户隔离 PromQL），通过 OAuth 2.1 接入并在免费版即提供控制台人工审批队列。"
  - q: "Atoloa 如何支持 B2B2X 门户、企业 SSO 与 SIEM？"
    a: "Pro（{price:scale:month}/月）现已开放入门级 B2B2X（3 个自定义 RBAC 角色、PostgreSQL 16 RLS 集群级门户与 2 个自定义 Proxy-Edge 域名）；Business（{price:business:month}/月）升级至 25 角色、10 域名、OIDC & SAML 2.0 SSO（DNS 校验域名、JIT 开通与强制 SSO）、3 个实时 SIEM 目标（Splunk HEC、Datadog、Elastic NDJSON、Webhook）、专属中继与 99.9% SLA。"
  - q: "Atoloa 如何保护设备身份与传输？"
    a: "每台 Agent 在本机生成 `ML-DSA-65`（NIST FIPS 204）后量子密钥，仅通过出站 mTLS 1.3（`X25519MLKEM768`）使用 90 天短证书连接并在每次握手时核验吊销列表 CRL，数据面走混合 `X25519 + ML-KEM-768`。"
---

## 一句话总结

Teleport 和 Atoloa 都能消除公网 22 端口、录制交互会话并提供企业 SSO 与审计流外发。区别在于它们各自解决的核心问题不同。

**Teleport** 是云原生的身份访问平面，擅长保护 Kubernetes 集群、PostgreSQL/MySQL 数据库、Windows 桌面、内部云应用及外部 MCP 服务器；其云端与企业版按月活用户（MAU）+ 受保护资源总数（TPR）计量收费。

**Atoloa** 是面向物理与远程 Linux 机器的边缘控制平面，以清晰可预测的按活跃设备定价，既帮你把 NAT 后的设备管起来，也帮你把它们交付成客户独立隔离的 B2B2X 门户。

## Teleport 领先的地方

- **云端协议覆盖广**：原生代理 Kubernetes API、SQL 数据库、Windows 桌面与 Active Directory。
- **外部 MCP 网关治理**：为自建或第三方 stdio/HTTP MCP 服务器提供短证书身份代理与按工具 RBAC 审计。
- **自建社区版**：源码采用 AGPLv3，Teleport 16+ 预编译社区版附带商业社区许可限制（仅限个人或少于 100 名员工且年收入低于 1,000 万美元的企业免费使用，禁止嵌入或转售到商业产品中）。
- **云端临时权限审批**：成熟的 SRE 多级 Access Requests 工作流。

## Atoloa 领先的地方

- **单二进制内置完整运维**：按标签容器发布、双层强制宿主安全策略、实时日志、遥测告警、PromQL 仪表盘，升级过程配备 180 秒抗变砖自动回滚看门狗。
- **弱网离线缓冲**：32 MiB 本地磁盘离线缓冲在 4G/星链断网期间暂存遥测与日志，恢复后自动补传。
- **免费 P2P WireGuard 组网**：点对点直连流量 100% 免费不限量，UDP 受阻时经 TCP 443 DERP 密文回退。
- **Pro 起开放 B2B2X 客户交付**：Pro（{price:scale:month}/月）提供 3 自定义角色、PostgreSQL 16 RLS 集群级门户与 2 个 CNAME 校验自定义 Proxy-Edge 域名（ACME / 自有证书）；Business（{price:business:month}/月）升级至 25 角色、10 域名、OIDC/SAML 2.0 SSO、3 个 SIEM 目标、专属中继与 99.9% SLA。
- **免费版开放全部 38 个宿主机 MCP 工具**：OAuth 2.1 原生接入 Claude Code 与 Cursor，写操作默认进入人工审批队列。
