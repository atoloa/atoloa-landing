---
title: "联系我们"
seoTitle: "联系 Atoloa — 交付试点、企业私有化与技术支持"
description: "预约 15 分钟集群交付试点、咨询 Enterprise 与私有化授权，或直接联系 Atoloa 工程团队获取技术支持、账单隐私与安全响应。"
lastmod: 2026-12-30
eyebrow: "联系我们"
heading: '直接联系 <span class="gradient-text">Atoloa 工程团队</span>'
lead: "无论您正在搭建出海硬件多客户门户、评估私有化商业授权，还是排查 CGNAT 弱网设备故障，均可直达工程团队。"

glance:
  title: "联系方式"
  rows:
    - { label: "官方邮箱", text: "[contact@atoloa.com](mailto:contact@atoloa.com)" }
    - { label: "支持语言", text: "中文 / English" }
    - { label: "亚太中文工程时段", text: "周一至周五 09:30–18:30（UTC+8），邮件直达工程师" }
    - { label: "产品文档", text: "[docs.atoloa.com/zh/](https://docs.atoloa.com/zh/)" }
    - { label: "安全披露", text: "通过 [contact@atoloa.com](mailto:contact@atoloa.com) 协调披露" }

pilotForm:
  emailLabel: "工作邮箱"
  emailPlaceholder: "you@company.com"
  devicesLabel: "预计活跃设备数"
  devicesOptions: ["1–10 台", "11–50 台", "51–300 台", "300+ 台"]
  goalLabel: "核心需求"
  goalOptions:
    - "B2B2X 客户门户与单机自定义域名"
    - "MCP AI 运维与零端口浏览器终端"
    - "容器发布与 CGNAT / 4G 弱网集群运维"
    - "企业 OIDC/SAML SSO、SIEM 与私有化授权"
  notesLabel: "硬件环境与需求说明（选填）"
  notesPlaceholder: "例如：40 台 ARM64 出海网关在 4G CGNAT 后，需要对接欧美客户 Okta SSO"
  submitLabel: "生成试点预约邮件"
  copyLabel: "复制需求摘要"
  copiedLabel: "已复制 ✓"
  bookingLabel: "直接选择演示时段"
  subjectPrefix: "Atoloa 15 分钟集群交付试点"
  invalidEmail: "请输入有效的工作邮箱地址。"

channelsIntro:
  eyebrow: "联系渠道"
  title: "按场景快速对接"
  lead: "可直接填写下方 4 字段交付试点表单，或按场景发送邮件至 contact@atoloa.com，系统将自动填好主题直达对应工程师。"

channels:
  - id: "pilot"
    featured: true
    icon: "bolt"
    kicker: "引导式接入 · 免费"
    title: "15 分钟集群交付演示与试点"
    text: "向欧美日或全球企业客户交付边缘盒子、机器人或工业网关？在 15 分钟实操演示中，工程师协助您接入 5 台试点设备、搭建首个 B2B2X 集群隔离客户门户（Pro 起开放），并现场验证自定义 Proxy-Edge 单机域名或 OIDC/SAML SSO 登录。"
    meta: "亚太中文工程支持：周一至周五 09:30–18:30 (UTC+8) · 1 个工作日内响应"
    subject: "Atoloa 15 分钟集群交付试点"
    cta: "预约交付试点"
    link: { label: "了解 B2B2X 客户门户", url: "/solutions/b2b2x-customer-portals/" }
  - id: "enterprise"
    icon: "server"
    kicker: "商务与私有化"
    title: "企业年度合同与私有化商业授权"
    text: "咨询 Enterprise 年度套餐（1,000+ 活跃设备、全员强制 MFA、3 年合规审计、100 个自定义域名、20 个 SIEM 目标、专属中继容量、最高 99.95% 定制 SLA）、对公账单、DPA 及私有化商业授权。"
    meta: "亚太中文工程支持时段内优先响应 · 1 个工作日内回复"
    subject: "Atoloa Enterprise 与私有化授权咨询"
    cta: "发送商务邮件"
    link: { label: "查看价格方案", url: "/pricing/" }
  - id: "support"
    icon: "terminal"
    kicker: "技术支持"
    title: "设备组网、Agent 与故障排查"
    text: "在接入 Linux、OpenWrt/MIPS、Jetson、macOS 或 Windows 设备、配置容器宿主安全策略，或通过 OAuth 2.1 对接 MCP AI 运维时遇到问题？请附带组织 ID 与 Agent 版本。"
    meta: "Pro 优先支持及 Business / Enterprise SLA 客户优先响应"
    subject: "Atoloa 技术支持请求"
    cta: "发送支持邮件"
    link: { label: "阅读产品文档", type: "docs", path: "guide/getting-started" }
  - id: "security"
    icon: "shield"
    kicker: "安全与滥用举报"
    title: "安全漏洞披露与滥用报告"
    text: "报告平台安全漏洞、证书或凭据异常，或举报针对 Atoloa 中继节点与 *.atoloa.dev / 自定义 Proxy-Edge 域名的滥用行为。"
    meta: "支持负责任披露 · 安全问题优先处理"
    subject: "[Security] Atoloa 安全与滥用报告"
    cta: "提交安全报告"
    link: { label: "查看安全架构", url: "/security/" }
  - id: "billing-privacy"
    icon: "lock"
    kicker: "账单、隐私与法务"
    title: "发票、数据权利与合规咨询"
    text: "处理 Stripe 订阅账单、重复扣费核查、税务凭证、数据处理协议（DPA）以及账户数据导出或注销删除请求。"
    meta: "隐私与数据权利请求在 30 日内完成响应"
    subject: "Atoloa 账单 / 隐私请求"
    cta: "发送账单与隐私邮件"
    link: { label: "查看隐私政策", url: "/privacy/" }

faq:
  - q: "15 分钟集群交付演示与试点包含什么？"
    a: "我们会对齐您的目标硬件与多客户隔离需求，共同接入最多 5 台试点设备、在 `console.atoloa.com` 配置 1 个 B2B2X 集群级客户门户，并现场跑通单机自定义 Proxy-Edge 域名或 OIDC/SAML SSO 登录。"
  - q: "发送技术支持邮件时建议附带哪些信息？"
    a: "请尽量附带组织 ID（控制台 **系统设置 → 通用** 可一键复制）、设备系统与架构（如 `linux/arm64`、`OpenWrt mipsle`、`windows/amd64`）、`atoloa-agent --version` 输出以及相关时间点的日志片段。"
  - q: "如何自助管理或取消 Stripe 付费订阅？"
    a: "获授权的租户管理员可直接登录 [console.atoloa.com](https://console.atoloa.com/billing)，在 **用量与账单 → 在 Stripe 中管理** 中切换套餐、更新支付方式、下载历史发票或设置到期取消续费。如需对公合同或核查误扣费，请直接发邮件给我们。"
  - q: "如何申请导出数据或彻底删除账户？"
    a: "请使用注册账号邮箱发送邮件至 [contact@atoloa.com](mailto:contact@atoloa.com) 并注明组织 ID。我们在核验身份后，将依据[隐私政策](/privacy/)在 30 日内完成数据导出或删除处理。"
  - q: "是否提供数据处理协议（DPA）或安全架构说明？"
    a: "提供。企业版客户可通过 [contact@atoloa.com](mailto:contact@atoloa.com) 申请签署 DPA 与获取安全资料；当前已落地的全部安全控制措施均公开列于[安全页面](/security/)。"
---

## 来信前的小贴士

为了帮您在首轮回复中高效解决问题，建议附上对应信息（亚太中文工程支持时段为周一至周五 09:30–18:30 UTC+8）：

- **交付试点 / 企业版与私有化**：预计活跃设备规模、独立客户门户数量、部署区域（美国、欧洲、亚太或自有基础设施私有化）、合规审计留存周期与 SSO/SIEM 需求。
- **技术支持与排障**：组织 ID（`系统设置 → 通用`）、`atoloa-agent` / `atoloa-cli` 版本、目标系统与 CPU 架构，以及预期行为与实际报错。
- **安全漏洞与滥用举报**：受影响的域名或组件、复现步骤与潜在影响；测试期间请勿访问或修改其他租户的数据。
- **账单与隐私权利请求**：账户注册邮箱、组织 ID，以及（账单类）订单号或 Stripe 发票编号。
