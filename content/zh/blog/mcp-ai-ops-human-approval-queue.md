---
title: "38 个 MCP 集群运维工具与人工审批队列架构实践"
draft: true
date: 2026-12-28
lastmod: 2026-12-30
author: "Atoloa 工程团队"
tags: ["mcp", "ai运维", "安全", "oauth", "边缘设备管理"]
description: "揭秘 Atoloa 如何用 OAuth 2.1 PKCE、map_ 审批队列、PromQL AST 隔离与不可变审计日志，安全落地 AI 运维。"
image: "/images/blog/mcp-ai-ops-human-approval-queue.svg"
---

凌晨 2 点 14 分，值班工程师打开 Claude Code 排查法兰克福现场三台边缘网关突然停止转发 Modbus 帧的故障。30 秒内，模型就关联出了容器重启记录、内存曲线和一次卡住的灰度发布。接下来就是所有运维团队最纠结的临界点：**怎么让 AI 助手高效排障，却绝不把生产环境的 root SSH 私钥交到模型手里？**

现实中大多数团队都卡在两个极端：把 SSH Shell 直接包成工具喂给大模型，只要一次参数幻觉或日志里藏了一段提示词注入，就能酿成机群级事故；而如果彻底退回“只读看图”，工程师又得在凌晨两点人肉复制粘贴命令。

我们在 Atoloa 控制平面内置 Model Context Protocol（MCP）服务端（`POST /api/v1/mcp`）时，选择了第三条工程路线：**暴露一套强类型、边界清晰的 38 个集群运维工具，用 OAuth 2.1 PKCE 完成零粘贴认证，让只读诊断在服务端 AST 与行级安全隔离下毫秒级返回，并在所有写操作前面立一道默认 fail-closed 的人工审批闸口（`map_*`）。**

下文全部工具名、数据表、安全不变量与代码路径，均直接对应 Atoloa 生产主干真实实现（`cmd/atoloa/main.go`、`internal/backend/modules/ai/`、`internal/backend/modules/mcpops/` 与 `internal/backend/ports/mcp/`）。

## 为什么 38 个强类型工具远胜“把 SSH 交给 AI”

大模型调用 `ssh root@edge-07 "..."` 时，爆炸半径是无限的，而且意图不可解析 —— 靠正则去拦截危险命令既脆弱又容易被绕过。

Atoloa 在单一 Streamable HTTP 端点 `/api/v1/mcp` 上，按 10 个领域提供方精确注册了 **38 个强类型 JSON-RPC 工具**。每个工具都在服务端声明了严格的 JSON Schema、RBAC 资源动作权限以及客户端无法伪造的 `ReadOnlyHint` / `DestructiveHint` 注解（在 `internal/backend/ports/mcp/handler.go` 中，缺少注解默认按可写处理，杜绝绕过写闸门）：

| 领域 Provider | 工具数 | 只读诊断工具 | 变更 / 写操作工具 |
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

Atoloa 在控制平面内完整落地了 MCP OAuth 2.1 协议栈（见 `internal/backend/modules/mcpops/oauth_service.go` 及迁移 `000002_mcp_oauth_approvals.up.sql`）：

1. **受保护资源发现（RFC 9728）**：未携带凭据请求 `POST /api/v1/mcp` 时，服务端返回 `401 Unauthorized` 并附带：
   ```http
   WWW-Authenticate: Bearer resource_metadata="https://console.atoloa.com/.well-known/oauth-protected-resource", scope="mcp:read mcp:write"
   ```
2. **元数据发现（RFC 8414）与动态客户端注册（RFC 7591）**：Claude Code、Cursor、VS Code、Windsurf、Zed 等客户端可自动完成 DCR 注册，写入 `mcp_oauth_clients`（`moc_*` ID）。回调校验同时支持 RFC 8252 本地回环、HTTPS 与受控桌面深链协议（`cursor://`、`claude://`、`vscode://`、`vscode-insiders://`、`windsurf://`、`zed://`、`atoloa://`）。
3. **数据库层强制 PKCE S256**：`mcp_oauth_codes`（`moa_*`）表直接用 PostgreSQL 约束 `CHECK (code_challenge_method = 'S256')` 锁死校验方法，明文挑战从根上无法入库。
4. **短期不透明令牌 + 实时 RBAC 生效**：签发的令牌（`mot_*`）使用独立前缀（`atoloa_mcp_at_` 有效期 1 小时，`atoloa_mcp_rt_` 30 天轮换刷新）。每次请求都实时查询调用方的租户成员身份、RBAC 权限与 B2B2X 集群范围 —— 只要管理员回收角色或缩窄可见集群，在线 AI 会话立刻生效。
5. **严格 API-Only 传输**：`OPTIONS` 预检请求一律返回 `403 CORS not allowed`，单次请求体上限锁死 1 MiB。

静态组织 API Key 依然支持 CI/CD 与无头自动化，但同样受到审批策略严格约束，无法绕开治理闸门。

## `map_*` 人工审批队列核心状态机

只要 AI 客户端调用任何非只读工具，`MCPHandler.dispatch` 会在真正执行业务方法前先经过 `ApprovalService.ShouldRequireApproval`：

```text
AI 客户端 ──POST /api/v1/mcp──► 身份认证 + 实时 RBAC + 集群范围注入
                                       │
                        ┌──────────────┴──────────────┐
                        ▼                             ▼
                    只读诊断工具                   写入 / 变更工具
                        │                             │
                        ▼                             ▼
                   立即执行返回              ShouldRequireApproval()?
              (PromQL AST + PG 16 RLS)         ├── 否（Starter+ 自动策略）─► 执行 + 审计
                                               └── 是（Free 硬锁 / 命中策略）
                                                             │
                                                             ▼
                                                写入 mcp_approvals（map_*）
                                                返回 pending 与 review_url
                                                             │
                                                人工在控制台（/ai-ops）复核
                                                             │
                                                RBAC 前置校验 + 权限交集计算
                                                原子 ClaimForApproval() → 执行
                                                             │
                                                AI 轮询 approvals.get(map_*)
```

当写操作被拦截挂起时，AI 客户端同步收到的响应清晰且可编程：

```json
{
  "status": "pending",
  "approval_id": "map_8xk2mN9pQ4rTvW1z",
  "tool": "deployments.create",
  "destructive": false,
  "expires_at": "2026-12-28T02:30:00Z",
  "review_url": "https://console.atoloa.com/ai-ops?approval=map_8xk2mN9pQ4rTvW1z",
  "message": "Human approval is required before executing this write operation. Ask a workspace operator to review and approve it at review_url, then call approvals.get with approval_id to retrieve the execution result."
}
```

在 `internal/backend/modules/mcpops/approval_service.go` 中，有四条硬核安全不变量决定了它不是“前端弹窗摆设”，而是真正的防线：

### 1. Free 档全写操作硬锁人工审批（连 API Key 也不例外）

全部 38 个 MCP 工具在永久免费版（10 台活跃设备）就完整开放。但只要租户套餐不含 `mcp_autonomous_write` 权益，服务端在读取和评估策略时都会强制锁死 `mode = 'all_writes'`、`apply_to_api_keys = true` 且清空 `auto_approve_tools`。

更进一步，为了堵住“拿静态 API Key 改走 `atoloa-cli` 绕过 MCP 审批”的漏洞，`ApprovalService.APIKeyWritesNeedApproval` 会联动拦截受审批策略管辖的 API Key 写调用。升级到 **Starter（$29/月）** 及以上套餐后，团队可在 `mcp_approval_policies` 中灵活配置：

- **模式（`mode`）**：`all_writes`（默认全审批）、`destructive`（放行 `rollouts.pause` 等温和写入，仅拦截 `devices.delete`、`rollouts.execute`、`rollouts.cancel`、`commands.send` 等高危动作）或 `none`；
- **工具级精细清单**：`auto_approve_tools` 与 `require_approval_tools`（后者优先级高于自动放行与全局模式）；
- **过期与通知**：`approval_ttl_minutes`（默认 15 分钟，支持 1–1440 分钟）及最多 10 个 `notify_emails` 审批提醒邮箱。

此外，如果付费租户日后降级回 Free，`UpdatePolicy` 只在运行时强制锁定 `all_writes`，**不会销毁原先持久化的付费策略配置**，再次升级即可无缝恢复。

### 2. RBAC 前置校验 + 原子单赢家认领

`ApproveAndExecute` 在修改审批单状态**之前**，会先校验审批人本人是否持有该工具所需的全部 RBAC 权限（`ai.Satisfied(approverPerms, reqPerms)`），通过后才执行原子 `ClaimForApproval`。这既防止低权限查看者“消耗”挂起中的审批单，也杜绝两位管理员并发点击“通过”造成同一发布被执行两次。

### 3. B2B2X 集群范围防提权：请求方 ∩ 审批方交集

假设一位仅被授权管理 `flt_acme_eu` 集群的 B2B2X 客户运维，通过 MCP 发起了一次写请求，而最终点击通过的是拥有全租户权限的 `tenant_admin`。如果直接拿审批人的权限去跑，就会出现致命的“借刀提权”。

Atoloa 在 `applyEffectiveApprovalFleetScope` 中实时重载原始请求方的集群范围，并与审批方范围做**严格集合交集**，再将交集后的 `AllowedFleetIDs` 注入 PostgreSQL RLS 事务上下文。人工审批永远只会收窄边界，绝不会放大权限。

### 4. 参数自动脱敏与只可追加审计日志

写入 `arguments_preview` 与 `audit_logs` 前，`sanitizeAuditValue` 会递归将键名包含 `password`、`passphrase`、`secret`、`token`、`api_key`、`authorization`、`private_key`、`credential`、`cookie` 的字段替换为 `[REDACTED]` 并限制深度与长度。从 `mcp.<tool>` 到 `mcp.approval.requested` / `approved` / `rejected` 全链路落入只可追加的 `audit_logs`（Business 档起支持实时流式外发至 Splunk / Datadog / Elastic / Webhook SIEM）。

## 为什么 PromQL 租户隔离必须走服务端 AST 改写

让 AI 直接跑 `telemetry.query_promql` 能极大加速排障，但 Prometheus/VictoriaMetrics 位于 PostgreSQL RLS 之外。靠字符串拼接或正则注入 `tenant_id` 在子查询、二元运算或 `ALERTS` 表达式面前极易被绕过。

在 `internal/backend/modules/ai/tools_diagnostics.go` 与 `internal/backend/ports/mcp/handler.go` 中，Atoloa 对每条 PromQL 做服务端语法树（AST）解析与改写：

1. **指标前缀白名单**：`alerts.ScopePromQLForTenant` 仅放行 `atoloa_device_*`、`atoloa_fleet_*`、`atoloa_tenant_*` 与 `ALERTS`，其余平台内部指标直接返回 `ErrNonTenantMetric` 拒绝。
2. **租户与 B2B2X 集群设备双注入**：普通租户请求在每个向量选择器强制注入 `tenant_id`；若是 B2B2X 集群受限成员，`enforceFleetScopeForTool` 会解析其允许集群下的真实设备 ID 列表，调用 `alerts.ScopePromQLForTenantAndDevices` 将查询严格锁死在对应设备集合内。
3. **套餐留存期裁剪与防 OOM 封顶**：AST 检查 lookback 窗口并按套餐遥测留存期（Free 7 天 / Starter 与 Pro 30 天 / Business 90 天 / Enterprise 365 天）拦截越界查询，范围查询跨度上限 24 小时、最多 1,440 个数据点且响应体上限 2 MiB，防止一次宽查询打爆模型上下文或后端内存。

## 端到端排障演练：Starter+ 策略配置与 `approvals.get` 闭环

把上述机制放进一次真实的凌晨灰度事故里，完整交互只需要五个清晰步骤：

1. **零阻滞只读排障**：AI 客户端依次调用 `rollouts.failures`、`containers.inspect`（开启 `include_stats: true`）、`logs.search`（按 `source: "journal:atoloa-agent"` 与 `level: "error"` 筛选）以及 `telemetry.query_promql`（查询 `atoloa_device_memory_usage_percent`）。四次调用均为只读，在 PG 16 RLS 与 PromQL AST 隔离下毫秒级返回，并同步写入 `audit_logs`。
2. **提出止损与回退**：助手定位到 `ver_242` 存在内存泄漏，先发起 `rollouts.pause`，再调用 `deployments.create` 将 `flt_prod` 回退到上一个稳定版本 `ver_241`。
3. **命中租户审批策略**：在 **Free** 档，两次写调用都会返回 `status: "pending"` 与 `map_*` 审批号。升级到 **Starter（$29/月）** 及以上后，希望“自动止损、人工放行变更”的团队可在 `mcp_approval_policies` 配置如下策略：

```json
{
  "mode": "destructive",
  "apply_to_api_keys": true,
  "auto_approve_tools": ["rollouts.pause"],
  "require_approval_tools": ["deployments.create", "commands.send", "devices.delete"],
  "approval_ttl_minutes": 15,
  "notify_emails": ["oncall@acme-robots.com"]
}
```

这套策略会自动放行 `rollouts.pause` 立刻止血，同时把 `deployments.create` 挂起在 `mcp_approvals` 队列中，并通过 `SendSecurityAlert` 向 `oncall@acme-robots.com` 发送带 `review_url` 的提醒邮件。
4. **人工复核并原子执行**：值班工程师点开 `https://console.atoloa.com/ai-ops?approval=map_8xk2mN9pQ4rTvW1z`，核对脱敏后的 `arguments_preview` 并填写审批备注。点击通过后，`ApproveAndExecute` 先校审批人 RBAC、计算请求方与审批方集群交集、原子认领审批单并执行部署，随后把结果落库为 `executed`（或记录 `execution_error` 标记 `failed`）并写入 `mcp.approval.approved` 审计事件。
5. **闭环验收与自动过期**：AI 调用 `approvals.get` 传入 `map_8xk2mN9pQ4rTvW1z` 获取 `execution_result_json`，再用 `shadow.diff` 和 `containers.inspect` 确认恢复。如果超过 `approval_ttl_minutes` 无人审批，`ExpireStale` 会自动把审批单置为 `expired`，彻底杜绝过期指令数小时后意外触发。

## 三种 AI 运维接入模式横向对比

| 接入模式 | 模型幻觉爆炸半径 | 多租户 / 集群隔离 | 审批与审计留痕 | 接入成本 |
| :--- | :--- | :--- | :--- | :--- |
| **LLM + 裸 SSH / Shell 包装** | 宿主机完整 root 权限 | 靠人工分发机器私钥 | 杂乱终端文本流 | 高（堡垒机 + 私钥） |
| **纯只读监控 MCP** | 无（但无法执行恢复） | 常为租户级宽权限 Token | 仅查不改，变更靠人肉 | 中 |
| **Atoloa 38 工具 MCP + `map_*` 审批** | 强类型参数 + 人工审批封顶 | PG 16 RLS + PromQL AST + 交集 | 原子 `map_*` 队列 + 追加审计 | 低（OAuth 2.1 DCR） |

## 立刻在你的边缘机群上验证

无需绑卡，在 Atoloa 永久免费版（10 台活跃设备）即可完整体验全部 38 个 MCP 工具与 `map_*` 人工审批队列。将 Claude Code 或 Cursor 指向 `https://console.atoloa.com/api/v1/mcp` 完成 OAuth 2.1 PKCE 登录，即可让助手排查容器状态（`containers.inspect`）、分析失败发布（`rollouts.failures`）并把变更安全送入人工复核队列。

- 查看完整场景介绍：[AI Agent 受控运维方案](/solutions/ai-agents/)
- 横向对比传统接入工具：[Atoloa vs Teleport](/compare/teleport/)、[Atoloa vs Tailscale](/compare/tailscale/)
- 了解 Starter（$29/月）起可配置的自动策略与[套餐定价](/pricing/)，或直接[预约 15 分钟集群交付试点](/contact/#pilot)与工程团队交流。
