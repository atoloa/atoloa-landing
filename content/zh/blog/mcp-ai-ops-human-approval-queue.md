---
title: "38 个 MCP 集群运维工具与人工审批队列架构实践"
draft: true
date: 2026-12-28
lastmod: 2026-12-30
author: "Atoloa 工程团队"
tags: ["mcp", "ai运维", "安全", "oauth", "边缘设备管理"]
description: "解析 Atoloa 如何用 OAuth 2.1 PKCE、人工审批队列、PromQL AST 隔离与不可变审计日志，安全落地边缘集群 AI 运维。"
image: "/images/blog/mcp-ai-ops-human-approval-queue.svg" # staged in draft-assets/blog/; move to static/images/blog/ only when publishing
---

凌晨 2 点 14 分，值班工程师打开 Claude Code 排查法兰克福现场三台边缘网关突然停止转发 Modbus 帧的故障。30 秒内，模型就关联出了容器重启记录、内存曲线和一次卡住的灰度发布。接下来就是所有运维团队最纠结的临界点：**怎么让 AI 助手高效排障，却绝不把生产环境的 root SSH 私钥交到模型手里？**

现实中大多数团队都卡在两个极端：把 SSH Shell 直接包成工具喂给大模型，只要一次参数幻觉或日志里藏了一段提示词注入，就能酿成机群级事故；而如果彻底退回“只读看图”，工程师又得在凌晨两点人肉复制粘贴命令。

我们在 Atoloa 控制平面内置 Model Context Protocol（MCP）服务端（`POST /api/v1/mcp`）时，选择了第三条工程路线：**暴露一套强类型、边界清晰的 38 个集群运维工具，用 OAuth 2.1 PKCE 完成零粘贴认证，让只读诊断在服务端 AST 与严格租户/集群隔离下毫秒级返回，并在所有写操作前面立一道默认拒绝的人工审批闸口。**

## 为什么 38 个强类型工具远胜“把 SSH 交给 AI”

大模型调用 `ssh root@edge-07 "..."` 时，爆炸半径是无限的，而且意图不可解析 —— 靠正则去拦截危险命令既脆弱又容易被绕过。

Atoloa 在单一 Streamable HTTP 端点 `/api/v1/mcp` 上，按 10 个运维域精确注册了 **38 个强类型 JSON-RPC 工具**（23 个只读诊断工具、15 个状态变更工具）。每个工具都在服务端声明了严格的 JSON Schema、RBAC 权限以及客户端无法伪造的只读/变更分级：

| 运维领域 | 工具数 | 只读诊断工具 | 变更 / 写操作工具 |
| :--- | :---: | :--- | :--- |
| **Fleet（设备与分组）** | 8 | `devices.list`、`devices.get`、`groups.list`、`groups.get` | `devices.update`、`devices.delete`、`groups.update`、`groups.delete` |
| **Rollouts（灰度发布）** | 7 | `rollouts.list`、`rollouts.get`、`rollouts.failures` | `rollouts.execute`、`rollouts.pause`、`rollouts.resume`、`rollouts.cancel` |
| **Apps（应用与部署）** | 6 | `apps.list`、`apps.get`、`deployments.list` | `apps.create`、`app_versions.create`、`deployments.create` |
| **Diagnostics（深度排障）** | 4 | `telemetry.query_promql`、`logs.search`、`mesh.status`、`containers.inspect` | — |
| **Shadow（设备影子）** | 3 | `shadow.get`、`shadow.diff` | `shadow.set_desired` |
| **Observe（可观测与审计）** | 3 | `events.list`、`audit_logs.list`、`alerts.list` | — |
| **Device Access（代理授权）** | 3 | `device_access.get` | `device_access.grant`、`device_access.revoke` |
| **Approvals（审批查询）** | 2 | `approvals.get`、`approvals.list` | — |
| **Commands（离线可达指令）** | 1 | — | `commands.send` |
| **Users（成员查看）** | 1 | `users.list` | — |

这套边界带来的体验变化非常直观：AI 排障时可以直接调用 `telemetry.query_promql`、`logs.search`、`mesh.status`、`containers.inspect`、`rollouts.failures` 和 `shadow.diff` 拿到第一手诊断上下文，全程零 SSH 暴露；一旦需要修改生产状态，它必须调用 `deployments.create`、`shadow.set_desired`、`rollouts.pause` 或 `commands.send` 等结构化动作，每一项参数都可校验、可脱敏、可审计。

## 告别明文 Key：完整 OAuth 2.1（RFC 9728 / 8414 / 7591 + PKCE S256）

早期 MCP 工具普遍要求开发者生成长期有效的静态管理员 API Key，再粘贴进笔记本本地的明文 JSON 配置里。这在多租户边缘机群里是极高风险的合规隐患。

Atoloa 在控制平面内完整落地了 MCP OAuth 2.1 协议栈：

1. **受保护资源发现（RFC 9728）**：未携带凭据请求 `POST /api/v1/mcp` 时，服务端返回 `401 Unauthorized` 与标准 `WWW-Authenticate` 资源元数据发现头。
2. **元数据发现（RFC 8414）与动态客户端注册（RFC 7591）**：Claude Code、Cursor、VS Code、Windsurf、Zed 等客户端可自动完成注册，并对回调 URI 执行严格白名单校验（支持 RFC 8252 本地回环、HTTPS 及受控桌面深链）。
3. **强制 PKCE `S256`**：明文挑战方式在协议与存储校验层被无条件拒绝。
4. **短期不透明令牌 + 实时 RBAC 生效**：短生命周期访问令牌配合有限期的轮换刷新令牌；每次请求均实时评估调用方的租户成员身份、RBAC 权限与 B2B2X 集群范围 —— 只要管理员回收角色或缩窄可见集群，在线 AI 会话立刻生效。
5. **严格 API-Only 传输**：拒绝浏览器跨域预检，并对单次请求体实施严格大小封顶。

静态组织 API Key 依然支持 CI/CD 与无头自动化，但同样受到审批策略严格约束，无法绕开治理闸门。

## 人工审批队列核心设计

只要 AI 客户端调用任何写操作工具，服务端在执行变更前都会先评估工作区审批策略：

```text
AI 客户端 ──POST /api/v1/mcp──► 身份认证 + 实时 RBAC + 集群范围注入
                                       │
                        ┌──────────────┴──────────────┐
                        ▼                             ▼
                    只读诊断工具                   写入 / 变更工具
                        │                             │
                        ▼                             ▼
                   立即执行返回                   需要人工审批？
              (PromQL AST + 租户隔离)          ├── 否（Starter+ 策略）─► 执行 + 审计
                                               └── 是（Free 锁定 / 命中策略）
                                                             │
                                                             ▼
                                                进入待审批队列并返回 review_url
                                                             │
                                                人工在控制台复核
                                                             │
                                                RBAC 前置校验 + 权限交集计算
                                                原子单次认领并执行
                                                             │
                                                AI 轮询 approvals.get 获取结果
```

四条硬安全不变量确保审批队列是真正的防线，而不是前端摆设：

### 1. Free 档全写操作硬锁人工审批（含 API Key）

全部 38 个 MCP 工具在永久免费版（10 台活跃设备）就完整开放，但 15 个写操作（**包含使用静态 API Key 的调用**）均硬性锁定在控制台人工审批队列，彻底杜绝通过 API Key 绕过审批。升级到 **Starter**（$29/月）及以上后，团队可按需配置自动化策略：

- **全局模式**：**全部写操作**（默认全审批）、**仅高危变更**（放行 `rollouts.pause` 等温和写入，仅拦截高危变更）或**自动放行**；
- **工具级精细清单**：支持分别指定自动放行与强制审批工具列表（冲突时强制审批优先）；
- **过期与通知**：可自定义有限审批过期时长并配置实时邮件通知。

如果付费租户日后降级回 Free，运行时会自动切回全写入强制审批，且不覆盖原有策略配置，再次升级即可无缝恢复。

### 2. RBAC 前置校验 + 原子单赢家执行

管理员点击“通过”时，服务端先校验审批人本人是否持有该工具所需的全部 RBAC 权限，再执行原子认领与执行 —— 既防止低权限查看者干扰审批单，也杜绝两位管理员同时点击造成同一发布被重复执行。

### 3. B2B2X 集群范围防提权：请求方 ∩ 审批方交集

如果一位仅被授权管理单个集群的 B2B2X 客户运维发起写请求，而由全组织管理员点击通过，服务端在执行时会实时重载双方权限并计算**严格集合交集**。人工审批永远只会收窄边界，绝不会放大权限。

### 4. 参数自动脱敏与不可变审计日志

敏感字段（密码、密钥、令牌、API Key、私钥、Cookie 等）在进入复核预览与审计日志前均自动脱敏。每一次工具调用与审批决定都落入不可篡改的只可追加审计日志，Business 起支持实时流式外发至 Splunk HEC、Datadog、Elastic NDJSON 与 HMAC 签名 Webhook。

## 为什么 PromQL 租户隔离必须走服务端 AST 改写

让 AI 直接跑 `telemetry.query_promql` 能极大加速排障，但靠字符串拼接或正则注入过滤条件在子查询、二元运算或 `ALERTS` 表达式面前极易被绕过。

Atoloa 在服务端将每条 PromQL 解析为**语法树（AST）**后再改写执行：

1. **租户指标白名单**：仅放行租户与设备业务指标，平台内部指标直接拒绝。
2. **租户与 B2B2X 集群设备双注入**：对每个向量选择器强制注入经核验的组织归属；集群受限成员进一步锁定到授权设备集合。
3. **套餐留存期裁剪与防过载封顶**：按套餐留存窗口（7 天至 365 天）裁剪查询回溯跨度，并限制单次查询跨度与响应大小，避免失控查询冲爆模型上下文或服务端内存。

## 端到端排障演练

在一次真实的凌晨灰度回归事故中，Claude Code 或 Cursor 的典型五步闭环如下：

1. **零阻滞只读排障**：依次调用 `rollouts.failures`、`containers.inspect`、`logs.search` 与 `telemetry.query_promql`，四个只读工具在租户/集群隔离与 PromQL AST 保护下立即返回并写入审计。
2. **提出止损与回退**：助手定位新版本 OOM 回归，调用 `rollouts.pause` 并提交回退至稳定版本的 `deployments.create`。
3. **策略评估**：在 **Free** 档，两次写调用均暂停在审批队列并返回控制台复核链接；在 **Starter**（$29/月）及以上，可配置自动放行 `rollouts.pause` 止血，同时将 `deployments.create`、`commands.send`、`devices.delete` 保留给人工确认。
4. **一键人工复核**：值班工程师打开审批链接核对脱敏参数后点击批准，服务端原子执行并记录审计。
5. **闭环验收与超时失效**：AI 轮询 `approvals.get` 获取结果，再以 `shadow.diff` 和 `containers.inspect` 确认恢复；超过 TTL 未批复的审批单自动失效，杜绝陈旧指令延迟误触发。

## 三种 AI 运维接入模式横向对比

| 接入模式 | 模型幻觉爆炸半径 | 多租户 / 集群隔离 | 审批与审计留痕 | 接入成本 |
| :--- | :--- | :--- | :--- | :--- |
| **LLM + 裸 SSH / Shell 包装** | 宿主机完整 root 权限 | 靠人工分发机器私钥 | 杂乱终端文本流 | 高（堡垒机 + 私钥） |
| **纯只读监控 MCP** | 无（但无法执行恢复） | 常为租户级宽权限 Token | 仅查不改，变更靠人肉 | 中 |
| **Atoloa 38 工具 MCP + 审批队列** | 强类型参数 + 人工审批封顶 | 租户/集群隔离 + PromQL AST + 权限交集 | 原子审批队列 + 不可变审计 | 低（OAuth 2.1 DCR） |

## 立刻在你的边缘机群上验证

无需绑卡，在 Atoloa 永久免费版（10 台活跃设备）即可完整体验全部 38 个 MCP 工具与人工审批队列。将 Claude Code 或 Cursor 指向 `https://console.atoloa.com/api/v1/mcp` 完成 OAuth 2.1 PKCE 登录，即可让助手排查容器状态（`containers.inspect`）、分析失败发布（`rollouts.failures`）并把变更安全送入人工复核队列。

- 查看完整场景介绍：[AI Agent 受控运维方案](/solutions/ai-agents/)
- 横向对比传统接入工具：[Atoloa vs Teleport](/compare/teleport/)、[Atoloa vs Tailscale](/compare/tailscale/)
- 了解 Starter（$29/月）起可配置的自动策略与[套餐定价](/pricing/)，或直接[预约 15 分钟集群交付试点](/contact/#pilot)与工程团队交流。
