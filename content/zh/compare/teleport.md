---
title: "Atoloa 与 Teleport 对比"
linkTitle: "Atoloa 对比 Teleport"
seoTitle: "Atoloa 对比 Teleport：边缘集群控制平面与云基础设施身份访问网关"
description: "Teleport 专注于 Kubernetes、数据库与云服务器的特权身份访问；Atoloa 专注于 NAT 后的 Linux 边缘集群运维、32 MiB 断网缓冲、38 个 MCP AI 工具与 B2B2X 客户门户。逐项对比并附官方资料来源。"
icon: "shield"
weight: 2
aliases:
  - "/vs/teleport/"
eyebrow: "Atoloa 对比 Teleport"
heading: 'Atoloa 与 Teleport：<span class="gradient-text">边缘集群运维，还是云基础设施特权访问</span>'
lead: "Teleport 面向云服务器、Kubernetes 集群、数据库和 Windows 桌面提供短生命周期证书与特权访问；Atoloa 面向分布在 CGNAT 后的 Linux 边缘设备集群，把用户态 WireGuard 组网、录制浏览器终端、容器发布与宿主安全策略、32 MiB 断网缓冲、38 个受控 MCP 工具及 B2B2X 客户门户合一。"
checked: 2026-12-30

glance:
  title: "一眼看懂"
  rows:
    - { label: "适用场景", verdict: "定位互补", side: "even", text: "云端 K8s/数据库访问选 Teleport；远程 Linux 集群与 B2B2X 硬件交付选 Atoloa" }
    - { label: "K8s 与数据库", verdict: "Teleport", side: "them", text: "原生支持 Kubernetes、PostgreSQL/MySQL/MongoDB 与 Windows 桌面协议代理" }
    - { label: "边缘集群运维", verdict: "Atoloa", side: "us", text: "容器发布、宿主安全白名单、180s 看门狗、遥测、日志与告警" }
    - { label: "弱网抗性", verdict: "Atoloa", side: "us", text: "32 MiB 断网缓冲 + 纯用户态 WireGuard + P2P 直连流量免费" }
    - { label: "B2B2X 门户", verdict: "Atoloa", side: "us", text: "PostgreSQL 16 RLS 集群级客户门户 + 自定义 Proxy-Edge 域名（ACME/自有证书）" }
    - { label: "企业 SSO", verdict: "均支持", side: "even", text: "Teleport 支持 SAML/OIDC/AD；Atoloa Business+ 内置 OIDC 与 SAML 2.0 SSO" }
    - { label: "计费方式", verdict: "设备 vs 席位", side: "even", text: "Atoloa：10 台活跃免费，Starter {price:starter:month}/月；Teleport：按资源/用量与企业档" }

pillars:
  eyebrow: "怎么选"
  title: "看你管的是云端数据库，还是现场 Linux 边缘集群"
  lead: "两者都消除公网 22 端口并提供会话录制——真正的差异在于连通之后要做什么。"
  items:
    - icon: "shield"
      size: "wide"
      title: "这些情况，Teleport 更合适"
      text: "……你的核心诉求是云基础设施的零信任特权访问。"
      points:
        - "工程师需要用短生命周期证书访问 Kubernetes API、SQL 数据库和 Windows 桌面"
        - "需要成熟的云端 Access Requests 审批流与硬件密钥 WebAuthn 策略"
        - "已经自建了独立的容器发布、监控、日志采集与告警系统"
        - "明确需要开源社区版自行托管特权访问网关"
    - icon: "server"
      size: "wide"
      title: "这些情况，Atoloa 更合适"
      text: "……你在管理 NAT 后的 Linux 设备、机器人、网关或 AI 主机。"
      points:
        - "希望终端旁边自带容器发布、实时日志、遥测告警与 32 MiB 断网缓冲"
        - "设备在 4G/星链 CGNAT 后面，需要免费 P2P 直连的用户态 WireGuard 组网"
        - "需要向多家企业买家交付独立隔离的 B2B2X 集群级客户门户"
        - "希望在永久免费版上直接用齐 38 个受人工审批队列保护的 MCP 工具"

compare:
  eyebrow: "逐项对比"
  title: "Atoloa 与 Teleport 功能对比"
  lead: "Teleport 的信息来自其官方文档与定价页，核对日期列于下方。"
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
    - label: "180 秒 Agent 升级回滚看门狗"
      cells: ["yes", "no"]
    - label: "MCP AI 运维与人工审批队列"
      cells: ["支持（免费版开放全部 38 工具）", "Teleport MCP Server（侧重访问管控）"]
    - label: "OIDC 与 SAML 2.0 SSO"
      cells: ["支持（Business 及 Enterprise）", "支持（OIDC、SAML、Active Directory）"]
    - label: "实时 SIEM 审计流"
      cells: ["支持（Business+：Splunk、Datadog、Elastic、Webhook）", "支持（Event Handler / 企业集成）"]
    - label: "B2B2X 集群级客户门户（PG RLS）"
      cells: ["支持（Business 及 Enterprise）", "通常需多集群或复杂 RBAC 拆分"]
    - label: "自定义 Proxy-Edge HTTPS 域名（ACME/自有证书）"
      cells: ["支持（Business 10 / Enterprise 100）", "基于集群域名的 Application Access"]
    - label: "私有化部署"
      cells: ["Enterprise 私有化商业授权", "社区开源版与企业版"]
    - label: "计费模式"
      cells: ["10 台活跃免费（归档免费、P2P 免费）；Starter {price:starter:month}/月（30）；Pro {price:scale:month}/月（100）；Business {price:business:month}/月（300）；Enterprise {price:enterprise:year}/年（1,000）", "社区自建免费；云端与企业版按资源用量与身份能力报价"]
  link:
    path: "/compare"
    text: "查看全部产品对比"

sources:
  - { title: "Teleport 官方文档总览", url: "https://goteleport.com/docs/" }
  - { title: "Teleport 价格", url: "https://goteleport.com/pricing/" }
  - { title: "Teleport Application Access", url: "https://goteleport.com/docs/enroll-resources/application-access/" }
  - { title: "Teleport Database Access", url: "https://goteleport.com/docs/enroll-resources/database-access/" }
  - { title: "Teleport Kubernetes Access", url: "https://goteleport.com/docs/enroll-resources/kubernetes-access/" }
  - { title: "Teleport Server Access 与会话录制", url: "https://goteleport.com/docs/enroll-resources/server-access/" }
  - { title: "Teleport SSO（OIDC / SAML）", url: "https://goteleport.com/docs/admin-guides/access-controls/sso/" }

how:
  id: "evaluate"
  eyebrow: "如何验证"
  title: "在一个边缘站点上并行实测 Atoloa"
  lead: "Atoloa 完全运行在用户态且仅建立出站连接，无需改动现有 Teleport Agent、SSH 密钥或内核路由。"
  steps:
    - title: "接入一台 Linux 边缘节点"
      text: "注册免费工作区（10 台活跃设备，免绑卡），用认领令牌安装单个静态二进制。"
      codeTitle: "设备 · root"
      code:
        - '<span class="p">$</span> curl -fsSL {console}<wbr>/api/v1/<wbr>agent/install.sh | <span class="nowrap">CLAIM_TOKEN=<span class="s">&lt;token&gt;</span> sh</span>'
    - title: "体验运维与 Proxy-Edge"
      text: "打开录制浏览器终端、实时跟踪 journald 日志、按标签发布一个容器，并为设备 Web 管理页签发受 SSO 保护的 HTTPS 链接。"
    - title: "划分一个客户专属门户"
      text: "在 Business+ 中将客户账号限制到单一集群范围（PostgreSQL 16 RLS），验证对方仅能通过自有域名操作自己名下的设备。"

faq:
  - q: "需要用 Atoloa 替代 Teleport 吗？"
    a: "Kubernetes、SQL 数据库、Windows 桌面和云端特权访问流程请继续用 Teleport；分布在 NAT 后的 Linux 边缘设备、机器人、网关与 AI 主机若需要容器发布、遥测缓冲、P2P WireGuard 与 B2B2X 客户门户，交给 Atoloa 更省心。"
  - q: "Atoloa 也像 Teleport 一样支持企业 SSO 和 SIEM 吗？"
    a: "支持。Business 与 Enterprise 内置 OIDC & SAML 2.0 SSO（DNS 校验邮箱域名、JIT 开通与可选强制 SSO），并支持向 Splunk HEC、Datadog、Elastic NDJSON 与 HMAC 签名 Webhook 实时推送审计流。"
  - q: "Atoloa 的设备身份如何保护？"
    a: "每台 Agent 在设备本机生成 ML-DSA-65（NIST FIPS 204）后量子密钥，仅通过出站 mTLS 1.3 使用 90 天短证书连接，并在每次握手时核验吊销列表 CRL。"
---

## 一句话总结

Teleport 和 Atoloa 都能消除公网 22 端口、录制交互会话并提供企业 SSO 与审计流外发。区别在于它们各自解决的核心问题不同。

**Teleport** 是云原生的身份访问平面，擅长保护 Kubernetes 集群、PostgreSQL/MySQL 数据库、Windows 桌面和内部云应用。

**Atoloa** 是面向物理与远程 Linux 机器的边缘控制平面，既帮你把 NAT 后的设备管起来，也帮你把它们交付成客户独立隔离的 B2B2X 门户。

## Teleport 领先的地方

- **云端协议覆盖广**：原生代理 Kubernetes API、SQL 数据库、Windows 桌面与 Active Directory。
- **开源社区版**：适合希望自行维护特权访问网关的团队。
- **云端临时权限审批**：成熟的 SRE 多级 Access Requests 工作流。

## Atoloa 领先的地方

- **单二进制内置完整运维**：按标签容器发布、双层强制宿主安全策略、实时日志、遥测告警、PromQL 仪表盘与 180 秒 Agent 升级看门狗。
- **弱网离线缓冲**：32 MiB 本地磁盘离线缓冲在 4G/星链断网期间暂存遥测与日志，恢复后自动补传。
- **免费 P2P WireGuard 组网**：点对点直连流量 100% 免费不限量，UDP 受阻时经 TCP 443 DERP 密文回退。
- **B2B2X 客户交付**：PostgreSQL 16 RLS 集群级客户门户 + CNAME 校验自定义 Proxy-Edge 域名（ACME / 自有证书）。
- **免费版开放全部 38 个 MCP 工具**：OAuth 2.1 原生接入 Claude Code 与 Cursor，写操作默认进入人工审批队列。
