---
title: "B2B2X 硬件与出海设备多客户门户"
linkTitle: "B2B2X 客户门户"
seoTitle: "B2B2X 客户门户：多客户隔离与SSO | Atoloa"
description: "面向出海硬件、机器人与边缘盒厂商的 B2B2X 客户门户：PG 16 RLS 隔离集群，1 天完成欧美日客户 SSO、自定义域名与 SIEM 合规交付。"
icon: "users"
weight: 1
date: 2026-12-30
lastmod: 2026-12-30
eyebrow: "B2B2X 出海硬件与多客户交付"
heading: '1 天交付欧美日客户隔离门户，<span class="gradient-text">不用从零自研控制平面。</span>'
lead: "面向出海硬件、机器人、AI 盒子与工业网关厂商：在 console.atoloa.com 用 PostgreSQL 16 RLS 隔离每位买家的设备集群，为单台设备面板绑定自有域名，一站式通过欧美日大客户的 SSO、审计与 SIEM 合规验收。"
heroCTA:
  secondary:
    text: "预约 15 分钟交付试点"
    url: "/contact/#pilot"

glance:
  title: "一眼看懂"
  rows:
    - { label: "多设备客户门户", text: "运行于 `console.atoloa.com`，由非属主角色经 PostgreSQL 16 RLS 强制隔离集群" }
    - { label: "单机自定义域名", text: "CNAME 校验的 Proxy-Edge 域名，绑定单台设备本地 Web 端口（`device_port`，ACME 或自有证书）" }
    - { label: "入门 B2B2X（Pro）", text: "{price:scale:month}/月 — 含 100 台设备、最多 3 个自定义 RBAC 角色与集群门户 + 2 个自定义域名" }
    - { label: "企业合规交付（Business）", text: "{price:business:month}/月 — 最多 25 角色、10 域名、OIDC/SAML 2.0 SSO、3 个 SIEM 目标、99.9% SLA" }
    - { label: "Enterprise / 私有化", text: "{price:enterprise:year}/年 — 1,000 台设备、100 域名、20 SIEM、全员强制 MFA、支持私有化商业授权" }

problem:
  eyebrow: "出海硬件与 OEM 交付的真实卡点"
  title: "产品做出来了，签大单却卡在海外买家的安全合规问卷"
  lead: "你的研发团队擅长做机器人、视觉盒子或工业网关，不该抽调 3 名后端花半年自研多租户 SaaS 门户。但只要卖给欧美日企业客户，绕不开这三道门槛。"
  items:
    - kicker: "越权风险"
      title: "共享后台容易把客户设备串台"
      text: "发 VPN 账号或只在应用层写 WHERE 过滤，一次配置失误就可能让 A 客户看到 B 客户的现场监控、PLC 或运行日志。"
    - kicker: "合规周期长"
      title: "SSO、SIEM 和自有域名拖慢交付数月"
      text: "欧美日买家普遍要求对接 Okta / Microsoft Entra ID 单点登录、实时推送 Splunk / Datadog 审计流，并给设备界面挂上规范的 HTTPS 域名。"
    - kicker: "现场零入站"
      title: "工厂与门店禁入站、不让改路由器"
      text: "客户现场多为 4G CGNAT 或仅放行 TCP 443 的内网，既不能开端口映射，也不可能为了运维平台重刷整套底层操作系统。"
  answer: "Atoloa 将 PostgreSQL 16 RLS 集群级客户门户、单机自定义 Proxy-Edge 域名、OIDC/SAML 2.0 SSO 与实时 SIEM 装进同一个只出不进的 Agent 控制平面，1 天即可落地交付。"

pillars:
  eyebrow: "生产代码已落地的交付能力"
  title: "从数据库行级到单机端口，边界透明、经得起客户审计"
  lead: "不夸大、不画饼——以下是已经跑在生产代码中、可直接放进你客户安全架构白皮书的真实机制。"
  items:
    - icon: "lock"
      size: "wide"
      title: "PostgreSQL 16 RLS 集群级客户门户"
      text: "多设备客户门户运行在 `console.atoloa.com`。每次请求由非属主应用角色（`atoloa_app`）设置会话级变量 `app.tenant_id`、`app.fleet_scoped` 与 `app.allowed_fleet_ids`，在 PostgreSQL 16 数据库层强制执行行级隔离。"
      points:
        - "Pro（$119/月）起开放最多 3 个自定义 RBAC 角色，Business+ 升级至最多 25 个（权限上限严格锁死在 `tenant_admin`）"
        - "集群受限客户在设备列表、影子状态、录制终端、PromQL 指标、日志与告警中均仅能看到被授权的设备"
        - "默认拒绝（Fail-Closed）机制：即便业务层出错也无法跨集群读取其他买家数据"
    - icon: "globe"
      size: "wide"
      title: "单机自定义 Proxy-Edge 域名（ACME / 自有证书）"
      text: "需要把某台机器人控制台、Grafana 看板或工控 HMI 以规范域名交付给客户？完成 CNAME + TXT 验证后，可将自定义域名直接绑定到单台设备的本地 Web 端口（`device_port`，如 `robot07.acme-robots.com -> 127.0.0.1:8080`）。"
      points:
        - "支持 ACME 自动按需签发 TLS（TLS-ALPN-01 / HTTP-01），也支持上传经 AEAD 加密存储的自有（BYO）证书"
        - "每个链接支持三种门控：公开、工作区成员 SSO 或指定邮箱白名单（最多 50 个邮箱）"
        - "Pro 含 2 个自定义域名，Business 含 10 个，Enterprise 含 100 个，全程零入站端口"
    - icon: "key"
      title: "企业级 OIDC & SAML 2.0 SSO（Business+）"
      text: "原生对接 Okta、Microsoft Entra ID、Google Workspace 等海外主流身份源。支持 DNS 验证企业邮箱域名、SAML 2.0 断言验签、AEAD 加密 OIDC 密钥、JIT 自动分配角色与集群，以及可选的强制 SSO 登录模式。"
    - icon: "eye"
      title: "只可追加审计与实时 SIEM 流"
      text: "数据库触发器禁止修改或删除审计记录，覆盖控制面变更、`asciicast v2` 终端会话录制、Proxy-Edge 授权与 MCP 工具调用。Business（3 个目标）与 Enterprise（20 个目标）支持实时外发 Splunk HEC、Datadog、Elastic NDJSON 与 HMAC 签名 Webhook。"
    - icon: "box"
      title: "沿用现有 Linux + 双层容器宿主安全策略"
      text: "直接在出货的 Debian、Ubuntu、Jetson 或树莓派上按集群发布容器，免刷专有系统。租户+应用双层白名单默认封禁特权容器与宿主机越界，同时允许精准放行工业所需的 `/dev` 设备与目录挂载。"

how:
  eyebrow: "一天完成合规上线"
  title: "四步为首个海外企业买家搭好隔离交付门户"
  steps:
    - title: "按客户划分集群并批量注册出货设备"
      text: "为每位企业买家建立独立集群（如 `acme-eu-west`），在产线或现场通过可复用的集群注册令牌一行接入 Agent——不改客户路由器、不开任何入站端口。"
      codeTitle: "出货边缘盒 · root"
      code:
        - '<span class="p">$</span> curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | <span class="nowrap">ENROLL_TOKEN=<span class="s">&lt;fleet-token&gt;</span> sh</span>'
    - title: "配置自定义 RBAC 角色与集群隔离门户"
      text: "在 Pro（最多 3 个自定义角色）或 Business+（最多 25 个）中创建最小权限角色（如只读监控 + 浏览器终端 + 重启容器），并将客户账号绑定到 `acme-eu-west`。PostgreSQL 16 RLS 会在 `console.atoloa.com` 将其锁死在专属设备范围内。"
    - title: "为重点设备 Web 面板挂上自定义域名"
      text: "完成 CNAME + TXT 验证后，将单台设备的本地面板（如 `robot07.acme-robots.com -> 127.0.0.1:8080`）挂载自有域名与 ACME/BYO 证书，前面套上 SSO 或邮箱白名单。"
    - title: "随大单升级对接买家 SSO、SIEM 或私有化"
      text: "当欧美日大客户要求接入 Okta/Entra SSO 与 Splunk/Datadog SIEM 时，直接升至 Business（$349/月）解锁全套企业治理与 99.9% SLA；若客户要求部署在其自有 VPC 或本地机房，可采用 Enterprise 私有化商业授权。"

checklist:
  eyebrow: "清晰坦诚的架构边界"
  title: "在客户安全评审前，先对齐这两个边界"
  items:
    - icon: "shield"
      title: "多设备门户地址 vs. 单机自定义域名"
      text: "多设备集群级客户门户统一运行在 `console.atoloa.com`（由 PG 16 RLS 隔离）。自定义 Proxy-Edge 域名在 v1 中面向单台设备的本地 Web 端口（`device_port`，如 `robot07.acme-robots.com -> 127.0.0.1:8080`），并非替换整个控制台主域名。"
    - icon: "users"
      title: "Pro 低门槛起步，Business 全面放量"
      text: "15–100 台规模的种子硬件团队无需一上来就背企业高额起订费：Pro（$119/月）即可先跑通 3 个自定义角色/门户 + 2 个自定义域名；进入大客户批量交付后再升 Business（$349/月）。"
    - icon: "server"
      title: "全球托管云或 Enterprise 私有化授权"
      text: "开箱使用美元结算的全球托管云（美/欧/日多区域接入节点）；客户强制数据不出自有环境时，可签 Enterprise 年度合同（$11,988/年起）获取私有化商业授权、1,000 台设备、100 域名、20 SIEM 与全员强制 MFA。"
  link:
    path: "/security"
    text: "查看完整安全与加密架构"

compare:
  eyebrow: "自研 vs. 开箱即用"
  title: "交付 B2B2X 硬件客户门户的三种路径对比"
  us: 1
  columns: ["核心能力", "Atoloa（Pro → Enterprise）", "抽调团队自研后台 + VPN", "纯组网工具（如 Tailscale）"]
  rows:
    - label: "PostgreSQL 16 RLS 数据库层多客户集群隔离"
      cells: ["yes", "part", "no"]
    - label: "单机自定义域名 HTTPS（ACME / 自有证书）"
      cells: ["yes", "part", "no"]
    - label: "录制浏览器终端（客户免装任何客户端）"
      cells: ["yes", "no", "part"]
    - label: "OIDC & SAML 2.0 SSO + 实时 SIEM 审计流"
      cells: ["yes", "part", "part"]
    - label: "容器发布、宿主安全策略与 32 MiB 断网缓冲"
      cells: ["yes", "part", "no"]
    - label: "首个客户门户上线周期"
      cells: ["1 天内", "3–6 个月", "仅手工维护 ACL"]
  link:
    path: "/compare/balena"
    text: "对比 Atoloa 与 balena 硬件运维方案"

faq:
  - q: "B2B2X 集群级客户门户和自定义 Proxy-Edge 域名有什么区别？"
    a: "**集群级客户门户**运行在 `console.atoloa.com`，让企业买家在一个工作台内查看和运维归属自己的多台设备（在线状态、监控、日志、告警、容器与录制终端），由 PostgreSQL 16 RLS 在数据库层严格隔离。**自定义 Proxy-Edge 域名**（v1 `device_port`）则把类似 `robot07.acme-robots.com` 的自有 HTTPS 域名直接映射到某一台设备的本地 Web 端口（`127.0.0.1:8080`），并受 SSO 或邮箱白名单保护。"
  - q: "种子期客户不多，必须一上来买 Business 才能用客户门户吗？"
    a: "不需要。**Pro**（{price:scale:month}/月）现已开放入门级 B2B2X：含 100 台活跃设备、最多 **3 个自定义 RBAC 角色与集群级客户门户**以及 **2 个单机自定义 Proxy-Edge 域名**。当欧美日大客户要求接入 OIDC/SAML 2.0 SSO、实时 SIEM 外发、专属中继、99.9% SLA 或更多角色/域名时，再一键升级到 **Business**（{price:business:month}/月）。"
  - q: "自定义角色会不会出现越权、绕过集群隔离的情况？"
    a: "不会。数据库触发器同时强制执行角色数量上限（Pro 3 个 / Business 与 Enterprise 25 个）以及权限上限（严格不超过 `tenant_admin`）。集群受限成员在 REST、ConnectRPC、PromQL 查询及 MCP 工具调用中均受 PostgreSQL 16 RLS 的 `app.allowed_fleet_ids` 硬性约束。"
  - q: "海外客户的现场运维人员需要在电脑上安装 VPN 客户端吗？"
    a: "不需要。客户直接用浏览器登录 `console.atoloa.com` 即可使用集群门户与录制终端，或直接点击自定义 HTTPS 域名打开单机面板，全程零客户端安装。熟悉命令行的工程师也可选用支持浏览器 OAuth 登录的 `atoloa-cli`。"
  - q: "如果海外客户要求完全私有化部署在他们自己的 VPC 或机房怎么办？"
    a: "Enterprise 年度合同（{price:enterprise:year}/年起）提供私有化商业授权，包含 1,000 台活跃设备、100 个自定义域名、20 个 SIEM 目标、3 年合规审计与全员强制 TOTP MFA。欢迎[预约 15 分钟交付试点](/contact/#pilot)，在亚太中文工程支持时段与我们的工程师直接对齐交付架构。"

cta:
  title: "这一周就为你的首个海外客户交付隔离门户。"
  lead: "今天就能用 10 台永久免费设备验证接入，在 Pro（$119/月）低成本启动 B2B2X 交付，或预约免费的 15 分钟交付试点。"
---

## 专为出海硬件、机器人与边缘 AI 盒子厂商打造的 B2B2X 交付底座

硬件出海做到第十个客户时，几乎所有团队都会遇到同一堵墙：前几台试点设备还能靠 SSH 救火，但欧美日企业大客户签单前，信息安全部门会直接甩来一份清单——必须把不同客户的数据做数据库级硬隔离、必须接客户自己的 Okta 或 Entra ID SSO、操作审计必须能进他们的 Splunk/Datadog SIEM，而且现场严禁开放任何入站端口。

如果自己从零写这套多租户控制平面，至少要搭进 3 名工程师和 4–6 个月交付窗口。Atoloa 把这套生产级能力直接打包进一个轻量 Agent 里，装在你出货的 Debian、Ubuntu、Jetson、树莓派、OpenWrt、macOS 或 Windows 设备上即可上线：

- **验证期（10–100 台设备）**：用 **Free**（10 台永久免费）验证 4G/星链 CGNAT 弱网连通，再在 **Pro**（$119/月）开启最多 3 个自定义角色与集群隔离门户 + 2 个单机自定义域名，快速拿下前几个付费大客户。
- **批量出海交付（100–300+ 台设备）**：升级 **Business**（$349/月），一次性满足欧美日大客户的 OIDC/SAML 2.0 SSO、最多 25 个角色、10 个自定义域名、3 个实时 SIEM 目标、专属中继与 99.9% SLA 要求。
- **强监管与私有化大单**：通过 **Enterprise**（$11,988/年起）交付 1,000 台设备、100 个自定义域名、20 个 SIEM、全员强制 MFA、3 年合规审计与私有化商业授权。

查看[透明美元定价](/pricing/)、核验 [PostgreSQL 16 RLS 与后量子安全架构](/security/)，或立即[预约 15 分钟交付试点](/contact/#pilot)。
