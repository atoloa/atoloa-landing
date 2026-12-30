---
title: "AI Agent 安全远程运维"
linkTitle: "AI Agent"
seoTitle: "自建 AI Agent 零端口运维与MCP | Atoloa"
description: "零端口远程运维 OpenClaw、Hermes、Ollama 与 ComfyUI：录制终端、实时日志、SSO 代理与 38 个受控 MCP 工具，10台免费。"
icon: "ai"
weight: 2
date: 2026-09-15
lastmod: 2026-12-30
eyebrow: "AI Agent 与 MCP AI 运维"
heading: '你的 AI Agent，随处可管，<span class="gradient-text">不上公网</span>'
lead: "OpenClaw（龙虾）、Hermes Agent、Ollama、ComfyUI 最适合跑在你自己掌控的机器上——Mac mini、显卡主机、树莓派或云服务器。Atoloa 让你用任意浏览器通过录制终端与 38 个 Model Context Protocol（MCP）工具安全运维这台机器，绝不把网关、模型 API 或面板摆到公网上。"
heroCTA:
  secondary:
    text: "看看怎么用"
    url: "#how-it-works"

glance:
  title: "一眼看懂"
  rows:
    - { label: "适用于", text: "Linux、macOS 与 Windows 上的 OpenClaw（龙虾）、Hermes Agent、Ollama、ComfyUI" }
    - { label: "开放端口", text: "公网 0 开放端口（纯出站 mTLS 1.3）" }
    - { label: "任意浏览器", text: "自动录制的 `asciicast v2` 终端、实时日志、监控、重启容器" }
    - { label: "Web 控制台", text: "签发受 SSO 或邮箱白名单保护的 Proxy-Edge HTTPS 链接（免费版临时 ≤24h，Starter 起永久，Pro 起支持单机自定义域名），或用 `atoloa-cli` 转发端口。" }
    - { label: "免费版", text: "10 台活跃设备（归档免费）、6 台个人机器，含全部 38 个 MCP 工具" }

problem:
  eyebrow: "痛点"
  title: "自建 AI Agent，需要一扇只有你能打开的门"
  lead: "一个能读邮件、能执行命令、手里握着 API Key 的 Agent，最不该出现在公网地址上。可常见的“远程访问龙虾”方案，恰恰就是把它映射出去。"
  items:
    - kicker: "暴露"
      title: "端口映射和内网穿透，等于把网关公开"
      text: "把 Agent 的 Web 控制台映射到公网，任何找到地址的人都能来试——而 Agent 网关正是最值得被找的目标。"
    - kicker: "连不上"
      title: "家里没有公网 IP"
      text: "运营商 CGNAT、4G、星链下往往根本没有端口可映射，放在家里或公司的机器从外面就是连不上。"
    - kicker: "看不见"
      title: "挂了也不知道"
      text: "磁盘写满、容器崩溃、更新卡住，都要等到 Agent 不再回复你才发现——而那时你往往不在机器旁边。"
  answer: "Atoloa Agent 只向外连接，用任意浏览器就能打开自动录制的终端、实时日志、监控、预置告警与 38 个受审批保护的 MCP 工具——不需要开放任何入站端口。"

pillars:
  eyebrow: "你能得到什么"
  title: "随时随地，运维 Agent 所在的那台机器"
  lead: "在 Linux、macOS 或 Windows 上的 OpenClaw、Hermes Agent、Ollama 或 ComfyUI 旁边装一个 Atoloa Agent。它只建立出站连接，任何 NAT 后都能用，也不打开任何入站端口。"
  items:
    - icon: "terminal"
      size: "wide"
      title: "浏览器里的录制终端"
      text: "在笔记本或手机浏览器里打开这台机器的 Shell：查看 Agent 状态、拉取模型、查看磁盘空间——走的是 Agent 已有的出站 mTLS 连接，并自动以压缩 `asciicast v2` 格式录制留存。"
      points:
        - "浏览器终端无需 SSH 端口、公网 IP 或 VPN 客户端"
        - "按角色授权，每次会话均自动录制以备审计回放（按套餐留存 7 天至 3 年）"
        - "要打开 Open WebUI 等 Web 界面，可签发受 SSO 保护的 Proxy-Edge HTTPS 链接，或用 `atoloa-cli` 转发端口（支持 Google/GitHub 浏览器 OAuth、`--email` 与 `--api-key`）"
    - icon: "chart"
      size: "wide"
      title: "日志、监控、32 MiB 缓冲与预置告警"
      text: "实时跟踪 journald 和日志文件并配备 32 MiB 本地磁盘离线缓冲，持续采集 CPU、内存、磁盘和网络遥测（最短采集间隔：免费版 60 秒，Starter 30 秒，Pro 起 10 秒）；新工作区自动预置离线、CPU、内存与磁盘默认告警规则及邮件通知渠道，并支持扩展到 Slack 或 Webhook。"
    - icon: "box"
      title: "容器与更新"
      text: "在 Linux（或配置 `DOCKER_HOST` 的 macOS）上启动、停止、重启 AI 应用容器，支持按集群或设备标签部署。设备先拉取新镜像再停旧容器，启动失败自动恢复旧容器；租户与应用双层宿主安全策略严格控制 `/dev` 与挂载路径。控制台暂未开放分批等待与整批自动回滚开关，发布后建议在设备上确认结果。"
    - icon: "ai"
      title: "经 Model Context Protocol（MCP）让 AI 助手协同运维"
      text: "内置的 **Model Context Protocol**（MCP）服务（`/api/v1/mcp`）让 Claude Code、Cursor 等客户端经 OAuth 2.1（RFC 9728）查看和操作设备。全套餐（含免费版）开放全部 38 个内置工具：**免费版**所有写操作（**包含使用 API Key 的调用**）均硬性锁定在控制台人工审批队列（`map_...`）；**Starter 及以上**解锁可配置自动写入策略（使用 API Key 的客户端默认免审批，也可按需开启）。PromQL 查询强制限定在你的组织与集群内，每次调用均写入只可追加审计日志（Business+ 支持实时推送 SIEM）。"
    - icon: "mesh"
      title: "经 MeshCore 安全调用模型 API"
      text: "需要在 macOS、Linux 或 Windows 笔记本上调用 Ollama 的 API？新工作区已自动创建 Default Mesh（P2P 直连流量 100% 免费），执行 `atoloa-cli login --server https://api.atoloa.com` 登录后即可私密转发 11434 端口。"

how:
  eyebrow: "使用流程"
  title: "三步，让 AI 主机私有又可达"
  steps:
    - title: "在 AI 主机上安装 Agent"
      text: "在运行 Agent 或模型的 Linux 主机、树莓派、Mac mini 或云服务器上执行控制台给出的安装命令（Windows 使用 `install.ps1`）。新工作区已自动启用全部 6 大内置插件并创建 `Default Mesh`，路由器上什么都不用开。"
      codeTitle: "ai 主机 · root"
      code:
        - '<span class="p">$</span> curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | <span class="nowrap">CLAIM_TOKEN=<span class="s">&lt;token&gt;</span> sh</span>'
    - title: "让 Agent 的端口只留在本机"
      text: "OpenClaw 网关、Ollama（11434 端口）、ComfyUI（8188 端口）都只绑定在本机即可，不再需要在路由器上做端口映射，也不用把它们穿透到公网。"
    - title: "用任意浏览器或 MCP 客户端运维"
      text: "在笔记本或手机上登录控制台：打开录制终端、查看日志、签发受 SSO 保护的 Proxy-Edge HTTPS 链接、重启容器，或将 Claude Code / Cursor 接入 `/api/v1/mcp`。需要本地端口转发时，用 `atoloa-cli` 通过浏览器 OAuth 登录即可直连 `Default Mesh`。"

checklist:
  eyebrow: "为什么更安全"
  title: "Agent 的任何东西都不会被公开"
  items:
    - icon: "shield"
      title: "不开放入站端口"
      text: "Agent 只向外连接，你无需为它开放任何入站端口。在私有网络内，组织的任何成员都能访问设备上的端口（包括只监听 127.0.0.1 的服务），除非你用 Agent 的 ATOLOA_WG_MESHCORE_EXPORTS 设置加以限制。目前还不能按人或按端口设置规则。"
    - icon: "key"
      title: "登录、角色与两步验证"
      text: "终端权限按角色授予。使用密码或企业 OIDC/SAML SSO 登录的租户管理员（Tenant Admin）必须开启 TOTP 两步验证（仅非 Enterprise 套餐下无密码 Google/GitHub 消费级 OAuth 管理员豁免）；Enterprise 强制全员开启 TOTP MFA。"
    - icon: "eye"
      title: "变更、终端与 AI 调用全量审计"
      text: "控制平面变更、录制的 `asciicast v2` 终端会话、Proxy-Edge 授权以及每一次 Model Context Protocol（MCP）工具调用与审批决定，均写入只可追加审计日志。"
  link:
    path: "/security"
    text: "了解 Atoloa 的安全设计"

compare:
  eyebrow: "方案对比"
  title: "远程访问自建 Agent 的几种方式"
  us: 1
  columns: ["", "Atoloa", "端口映射", "内网穿透", "只用组网工具"]
  rows:
    - label: "Agent 不暴露在公网"
      cells: ["yes", "no", "no", "yes"]
    - label: "CGNAT、4G、星链下可用"
      cells: ["yes", "no", "yes", "yes"]
    - label: "录制浏览器终端、日志与主机监控"
      cells: ["yes", "no", "no", "part"]
    - label: "容器部署 + 宿主安全策略"
      cells: ["yes", "no", "no", "no"]
    - label: "38 个 MCP 工具 + 人工审批队列"
      cells: ["yes", "no", "no", "part"]

faq:
  - q: "怎么远程访问 OpenClaw（龙虾），又不把它暴露到公网？"
    a: "让 OpenClaw 网关只绑定在它所在的机器上，并在旁边安装 `atoloa-agent`。之后用任意浏览器就能打开自动录制的终端、查看日志和监控；如果它跑在容器里，还能在控制台重启容器。全程没有任何端口被映射或穿透到公网。"
  - q: "OpenClaw 有哪些安全隐患？把 Web 控制台放到公网安全吗？"
    a: "不要裸奔暴露无鉴权端口。任何公网地址都可能被扫描，而 Agent 通常握有 API Key 还能执行命令。建议让 Agent 只在本机或私有网络里监听；需要在别处打开 Web 界面时，使用受 SSO 或邮箱白名单保护的 Proxy-Edge HTTPS 链接（免费版临时 ≤24h，Starter 起永久，Pro 起支持自定义域名），或用 `atoloa-cli` 转发到笔记本。"
  - q: "能在另一台电脑上调用 Ollama 的 API 吗？"
    a: "可以。在 macOS、Linux 或 Windows 上执行 `atoloa-cli login --server https://api.atoloa.com`（支持 Google/GitHub 浏览器 OAuth、`--email` 与 `--api-key`），经系统自动创建的 Default Mesh 把 11434 端口转发到本地。公网上不会开放任何端口；私网内可通过 `ATOLOA_WG_MESHCORE_EXPORTS` 限制可达端口。"
  - q: "OpenClaw、Hermes Agent 部署在云服务器、Mac mini 还是树莓派好？"
    a: "都可以。`atoloa-agent` 只建立出站连接，家里路由器后面的 Mac mini 或树莓派、Windows 主机以及机房云服务器运维方式完全一致，也都不需要开放端口。"
  - q: "能看到 GPU 使用率吗？"
    a: "暂时不能。遥测覆盖 CPU、内存、磁盘和网络（最短采集间隔：免费版 60 秒，Starter 30 秒，Pro 起 10 秒），目前不采集 GPU 指标；你可以在录制浏览器终端里直接查看显卡状态。"
  - q: "AI 助手能通过 Atoloa 操作我的机器吗？"
    a: "可以。通过内置的 Model Context Protocol（MCP）服务（`/api/v1/mcp`），Claude Code、Cursor 等客户端可经 OAuth 2.1（RFC 9728）查看和操作设备。全套餐（含免费版）开放全部 38 个内置工具：**免费版**所有写操作（含 API Key 调用）强制进入控制台人工审批队列；**Starter 及以上**解锁可配置自动写入策略（API Key 客户端默认免审批）。每次调用均写入只可追加审计日志，PromQL 查询锁定在你的组织与集群内。"
  - q: "有免费版吗？"
    a: "有。免费版包含 10 台活跃设备（归档免费）、2 个席位、6 台个人机器、全部 6 大插件及 38 个 MCP 工具（人工审批），无需绑卡；更大规模可选 Starter（{price:starter:month}/月，30 台设备、5 席位，含 MCP 自动策略与永久 Proxy-Edge）。详见[价格](/pricing/)。"
---

## 更安全地运行 OpenClaw、Hermes Agent 和本地大模型

自建 Agent 和本地大模型已经从尝鲜变成了日常工具，但风险也随之集中：Agent 能读文件、能用你的 Key 调 API、能在主机上执行命令。最稳妥的网络做法很简单——**Agent 和模型只在自己所在的机器上监听**，你再通过一条私有、需要认证的通道去管理这台机器。

### OpenClaw（龙虾）与 Hermes Agent

把 Agent 部署在 Mac mini、Linux 主机、树莓派或云服务器上，让它的网关只监听 `localhost`。在旁边装好 Atoloa 之后，无论人在哪里，都能用浏览器查看 Agent 状态、翻日志，在控制台重启它的容器；主机一旦离线或磁盘告急，预置默认告警会第一时间通知你。

### Ollama 与 Open WebUI

Ollama 在 11434 端口提供的 API 本身没有登录认证，绝不应该从公网可达。让它只在本机监听；需要在其他电脑上调用时，经自动创建的 Default Mesh 用 `atoloa-cli` 做端口转发；它周边的容器直接在控制台按集群或标签更新。

### 显卡主机上的 ComfyUI

显卡工作站通常放在家里或公司，路由器后面，你并不想为它开洞。Atoloa 能在 CGNAT 后连上它，队列卡住了可以在录制终端里排查，跑大模型之前也能随时关注磁盘余量。
