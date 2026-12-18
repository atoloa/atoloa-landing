---
title: "联系我们"
seoTitle: "联系 Atoloa — 企业咨询、技术支持与安全响应"
description: "联系 Atoloa 团队咨询企业版年度合同与私有化部署、获取技术支持、处理账单与隐私请求，或报告安全漏洞。"
eyebrow: "联系我们"
heading: '直接联系 <span class="gradient-text">Atoloa 团队</span>'
lead: "无论您正在评估企业版与私有化部署、排查 NAT 后设备的组网问题，还是提交账单、隐私或安全相关请求，均可通过邮件直达工程团队。"

glance:
  title: "联系方式"
  rows:
    - { label: "官方邮箱", text: "[contact@atoloa.com](mailto:contact@atoloa.com)" }
    - { label: "支持语言", text: "中文 / English" }
    - { label: "产品文档", text: "[docs.atoloa.com/zh/](https://docs.atoloa.com/zh/)" }
    - { label: "控制台", text: "[console.atoloa.com](https://console.atoloa.com/)" }
    - { label: "安全披露", text: "通过 [contact@atoloa.com](mailto:contact@atoloa.com) 协调披露" }

channelsIntro:
  eyebrow: "联系渠道"
  title: "按场景快速对接"
  lead: "所有请求统一发送至 contact@atoloa.com，点击下方按钮会自动填写邮件主题，帮助我们更快分派到对应工程师。"

channels:
  - id: "enterprise"
    icon: "server"
    kicker: "商务与企业版"
    title: "企业合同与私有化部署"
    text: "咨询 Enterprise 年度套餐（1,000+ 设备、3 年合规审计留存、专属中继容量、最高 99.95% 定制 SLA）、对公账单、数据处理协议（DPA）及私有化部署授权。"
    meta: "常规响应：1 个工作日内"
    subject: "Atoloa Enterprise 企业版咨询"
    cta: "发送商务邮件"
    link: { label: "查看价格方案", url: "/pricing/" }
  - id: "support"
    icon: "terminal"
    kicker: "技术支持"
    title: "设备组网、Agent 与故障排查"
    text: "在接入 Linux、OpenWrt/MIPS 或 macOS 设备、配置 WireGuard MeshCore 或对接 MCP AI 运维时遇到问题？请附带组织 ID 与 Agent 版本联系我们。"
    meta: "Pro 优先支持及 Business / Enterprise SLA 客户优先响应"
    subject: "Atoloa 技术支持请求"
    cta: "发送支持邮件"
    link: { label: "阅读产品文档", type: "docs", path: "guide/getting-started" }
  - id: "security"
    icon: "shield"
    kicker: "安全与滥用举报"
    title: "安全漏洞披露与滥用报告"
    text: "报告平台安全漏洞、证书或凭据异常，或举报针对 Atoloa 中继节点与 *.atoloa.dev 公网反向代理链接的滥用行为。"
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
  - q: "发送技术支持邮件时建议附带哪些信息？"
    a: "请尽量附带您的组织 ID（控制台 **设置 → 常规** 中可一键复制）、设备系统与架构（如 `linux/arm64`、`OpenWrt mipsle`）、`atoloa-agent --version` 输出以及相关时间点的日志片段。"
  - q: "如何自助管理或取消 Stripe 付费订阅？"
    a: "组织管理员可直接登录 [console.atoloa.com](https://console.atoloa.com/billing)，在 **用量与计费 → Manage in Stripe** 中切换套餐、更新支付方式、下载历史发票或设置到期取消续费。如需对公合同或核查误扣费，请直接发邮件给我们。"
  - q: "如何申请导出数据或彻底删除账户？"
    a: "请使用您注册的账号邮箱发送邮件至 [contact@atoloa.com](mailto:contact@atoloa.com) 并注明组织 ID。我们在核验身份后，将依据[隐私政策](/privacy/)在 30 日内为您完成数据导出或删除处理。"
  - q: "是否提供数据处理协议（DPA）或安全架构说明？"
    a: "提供。企业版客户可通过 [contact@atoloa.com](mailto:contact@atoloa.com) 申请签署 DPA 与获取安全资料；当前已落地的全部安全控制措施均公开列于[安全页面](/security/)。"
---

## 来信前的小贴士

为了帮您在首轮回复中高效解决问题，建议在邮件中附上对应信息：

- **企业版与私有化报价**：预计接入设备规模、部署区域（美国、欧洲、亚太或自有基础设施私有化）、合规审计留存周期与 SLA 要求。
- **技术支持与排障**：组织 ID（`设置 → 常规`）、`atoloa-agent` / `atoloa-cli` 版本、目标系统与 CPU 架构，以及预期行为与实际报错。
- **安全漏洞与滥用举报**：受影响的域名或组件、复现步骤与潜在影响；测试期间请勿访问或修改其他租户的数据。
- **账单与隐私权利请求**：账户注册邮箱、组织 ID，以及（账单类）订单号或 Stripe 发票编号。
