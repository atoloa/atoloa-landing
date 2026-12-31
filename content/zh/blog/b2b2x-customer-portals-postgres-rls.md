---
title: "PostgreSQL 16 RLS 隔离 B2B2X 门户"
draft: true
date: 2026-12-22
lastmod: 2026-12-30
author: "Atoloa 工程团队"
tags: ["postgresql", "rls", "b2b2x", "sso", "siem", "安全"]
description: "深度解析 Atoloa 如何用 PG 16 RLS 集群隔离、权限封顶自定义角色、OIDC/SAML SSO 与实时 SIEM 流交付 B2B2X 客户门户。"
image: "/images/blog/b2b2x-customer-portals-postgres-rls.svg"
---

几乎每一家机器人、工业网关或边缘 AI 盒子厂商，在签下第 5 家企业客户时都会撞上同一堵墙：前期交付靠自家研发在一个总后台看所有设备就行，但等到连锁医院、制造集团或海外大客户签约时，对方采购清单里一定写着四条硬指标：

1. **客户隔离门户**：客户自己的运维必须有独立登录入口，只能看到自己买走的设备 —— 绝不能窥见其他买家的主机名、告警、终端录像或影子配置。
2. **自定义受控角色**：允许客户工程师看指标、重启容器，但禁止其误删设备、篡改全局发布模板或触碰计费。
3. **品牌化 HTTPS 链接与企业 SSO**：单台设备的本地 Web 界面可通过自定义域名安全打开，同时接入客户的 Okta / Microsoft Entra ID 实现 SSO 与 JIT 自动开通。
4. **合规 SIEM 审计流**：所有登录、终端操作与配置变更实时推送到客户自有的 Splunk、Datadog 或 Elastic。

从零自研一套多租户 B2B2X 门户，通常要消耗 4–6 个月工程人月，更危险的是此后必须在几十个接口、异步任务与 AI 工具里靠人工维护 `WHERE tenant_id = ? AND fleet_id IN (...)` —— 只要有一处新查询漏写条件，客户 A 的工厂数据就会直接泄漏给客户 B。

Atoloa 把 B2B2X 隔离直接沉到了 **PostgreSQL 16 行级安全策略（RLS）** 中，让数据库本身在上下文缺失或收窄时默认 **fail-closed（默认拒绝）**。下文逐一拆解生产迁移 `000012`–`000015` 及 `internal/backend/infrastructure/postgres/tenant_context.go` 的真实落地架构。

## 为什么应用层 `WHERE` 过滤终究会漏

在真实的控制平面里，设备与集群数据会同时被 ConnectRPC 接口、REST 接口、插件 HTTP 路由、MCP AI 工具调用以及后台导出任务访问。把隔离安全寄托在“每位工程师永远不会在某条 `JOIN` 或子查询里漏写 `fleet_id`”，本质上是在赌概率。

Atoloa 首先把数据库属主与业务运行角色彻底解耦：

- **Schema 迁移**使用属主连接执行；
- **业务运行时查询**一律使用非属主角色 **`atoloa_app`**（`GRANT SELECT, INSERT, UPDATE, DELETE ... TO atoloa_app`），无条件受 PostgreSQL RLS 策略约束；同时在 `tenant_member_fleet_scopes`、`tenant_sso_configs`、`tenant_sso_domains`、`tenant_container_security_policies` 等关键治理表上叠加 `FORCE ROW LEVEL SECURITY`。

所有租户级仓储操作都经过 `WithTenantContext`（`internal/backend/infrastructure/postgres/tenant_context.go`）在事务内注入三个精确 GUC 变量：

```go
return db.RunInTx(ctx, nil, func(ctx context.Context, tx bun.Tx) error {
	if _, err := tx.ExecContext(ctx, "SET LOCAL app.tenant_id = ?", tenantID.String()); err != nil {
		return fmt.Errorf("set tenant context: %w", err)
	}
	if _, err := tx.ExecContext(ctx, "SET LOCAL app.fleet_scoped = ?", fleetScopedVal); err != nil {
		return fmt.Errorf("set fleet_scoped context: %w", err)
	}
	if _, err := tx.ExecContext(ctx, "SET LOCAL app.allowed_fleet_ids = ?", allowedListVal); err != nil {
		return fmt.Errorf("set allowed_fleet_ids context: %w", err)
	}
	return fn(tx)
})
```

三条机制共同保证事务级 fail-closed：

1. **`SET LOCAL` 随事务结束自动清除**：连接池复用绝不会把上一个客户的会话上下文串流给下一个请求。
2. **缺失 `app.tenant_id` 一律返回 0 行**：策略比对 `tenant_id = NULLIF(current_setting('app.tenant_id', true), '')`，空值转 `NULL` 后永不匹配任何行。
3. **空白名单同样 fail-closed**：当 `app.fleet_scoped = 'true'` 且成员尚未分配任何集群时，`formatAllowedFleetIDs` 传入空字符串 `""`；PostgreSQL 中 `string_to_array('', ',')` 返回空数组 `'{}'`，`fleet_id = ANY('{}')` 直接拒绝全部行。

## 贯穿 8 张核心表的集群级 RLS 隔离

在 `000013_custom_roles_and_fleet_scopes.up.sql` 中，成员关系表 `tenant_memberships` 新增 `fleet_scope_mode IN ('all', 'selected')`，配合关联表 `tenant_member_fleet_scopes (tenant_id, user_id, fleet_id)`（邀请令牌 `invite_tokens` 同样记录 `fleet_scope_mode` 与 `scoped_fleet_ids`，确保受邀客户首次登录即落入目标集群边界）。

只要事务内 `app.fleet_scoped = 'true'`，PostgreSQL 会在 **`fleets`、`devices`、`fleet_plugins`、`device_plugins`、`device_shadows`、`device_app_health`、`terminal_recordings`、`events`** 全部 8 张核心表上自动拦截跨集群读写：

```sql
-- 摘自 000013_custom_roles_and_fleet_scopes.up.sql
CREATE POLICY tenant_isolation_policy ON public.devices
    USING (
        tenant_id = NULLIF(current_setting('app.tenant_id', true), '')
        AND (
            COALESCE(current_setting('app.fleet_scoped', true), 'false') <> 'true'
            OR fleet_id = ANY(string_to_array(COALESCE(current_setting('app.allowed_fleet_ids', true), ''), ','))
        )
    )
    WITH CHECK (
        tenant_id = NULLIF(current_setting('app.tenant_id', true), '')
        AND (
            COALESCE(current_setting('app.fleet_scoped', true), 'false') <> 'true'
            OR fleet_id = ANY(string_to_array(COALESCE(current_setting('app.allowed_fleet_ids', true), ''), ','))
        )
    );
```

对于 `events` 表，策略额外要求 `device_id IS NOT NULL` —— 集群受限成员既看不到其他客户的设备事件，也看不到任何租户级全局事件。哪怕未来某个接口漏写了 `WHERE fleet_id = ...`，数据库引擎也会直接吐出空集，绝不泄漏其他买家的设备影子、应用健康状态或 `asciicast v2` 终端录像。

## 下沉到数据库触发器的自定义 RBAC 治理

交付客户门户离不开细粒度角色（比如只读遥测与代理链接的 `site-viewer`，或可看日志与重启容器但不能删机器的 `field-technician`）。迁移 `000013` 把四条核心治理边界直接写进 PostgreSQL `BEFORE` 触发器：

1. **权限天花板死锁在 `tenant_admin`**：`enforce_custom_role_permission_ceiling()` 每次写入 `role_permissions` 时，都会核对目标权限是否属于系统 `tenant_admin`（`rol_1111111111111112`），在数据库层永久封死全部 7 项平台级专属权限。
2. **并发原子配额与保留名保护**：`enforce_role_governance()` 禁止修改或删除系统内置角色、封禁保留角色名（`super_admin` / `tenant_admin` / `operator` / `viewer` / `owner`），并通过 `pg_advisory_xact_lock` 串行化单租户建角色事务，严格执行套餐上限 —— **Pro 档最多 3 个自定义角色，Business / Enterprise 档最多 25 个**。
3. **防管理员自我锁死**：`enforce_tenant_membership_governance()` 与 `enforce_member_fleet_scope_target()` 禁止将组织 Owner 或 `tenant_admin` 降级为 `selected` 集群范围，禁止绑定跨租户集群，并在切回 `all` 模式时由触发器自动清理残留关联行。
4. **Cedar 策略协同**：同步植入 `blanket.permission-based` 平台 Cedar 策略，让自定义角色与内置角色走同一套鉴权引擎。

## 坦诚说明边界：多设备门户 vs 自定义 Proxy-Edge 域名

严肃交付必须把能力边界讲透，避免客户验收时出现预期落差：

- **多设备客户隔离门户运行在 `console.atoloa.com`**：被配置为 `fleet_scope_mode = 'selected'` 的客户成员登录 `console.atoloa.com`（支持 OAuth、密码或客户企业 OIDC/SAML 2.0 SSO）后，即可在独立视角下管理自己名下的集群、设备、浏览器终端、日志与告警，全程由 PG 16 RLS 强制隔离。
- **自定义 Proxy-Edge 域名（`tenant_proxy_domains`，`pdm_*`）在 v1 绑定单机端口（`device_port`）**：在 `000014_proxy_custom_domains.up.sql` 与 `internal/backend/modules/proxy/custom_domain_service.go` 中，v1 显式锁定 `mode = 'device_port'`（如 `robot07.acme-ops.com` 直接代理至该台机器的 `127.0.0.1:8080` Web 管理面），并支持 `tenant_members` SSO、`email_allowlist`（单域名最高 100 邮箱白名单）或 `public` 门控。

自定义域名还内置了**防抢注部分唯一索引**（`WHERE status = 'verified'`，未校验的待确认记录不会卡死真正拥有 DNS 的租户）、每小时 10 次手动校验限流、每日自动巡检（连续 3 次确定性不匹配自动停用），以及 **ACME On-Demand TLS** 与 **BYO 自带证书**（私钥经 AEAD 加密存于 `key_cipher`，仅向已认证的归属 `atoloa-proxy` 节点下发）。

## 企业级 OIDC / SAML 2.0 SSO 与实时 SIEM 审计流

面向上游企业与出海硬件交付，迁移 `000012` 与 `000015` 补齐了最后两块合规拼图：

- **OIDC 与 SAML 2.0 SSO（`sso_*` / `sdm_*`）**：单租户最多启用一套协议（`uq_tenant_sso_single_enabled`），已校验企业邮箱域名全局唯一防劫持；OIDC 客户端密钥以 **AES-256-GCM AEAD** 加密落库（域标识 `atoloa-tenant-sso-aead`，AAD 为 `tenant_id:config_id`）；SAML 强制断言签名校验（`saml_want_assertions_signed`）；支持强制 SSO 与 JIT 自动建号（受 `CHECK (jit_default_role_id <> 'rol_1111111111111111')` 约束绝不可能赋予 `super_admin`）；登录前域名发现通过极窄的只读 `SECURITY DEFINER` 函数完成。
- **实时 SIEM 流式导出（`smk_*`）**：基于只可追加 `audit_logs` 上的复合升序游标索引 `(tenant_id, created_at ASC, id ASC)`，原生支持 4 种目标格式：**`webhook`**、**`splunk_hec`**、**`datadog`**、**`elastic_ndjson`**。高频游标与租约拆表存于 `siem_delivery_checkpoints`，投递记录在 `siem_delivery_attempts` 保留 14 天，晚提交事务由 `siem_exported_audit_ids` 去重，且 `ErrCrossTenantOrPlatformAudit` 严防任何平台级或跨租户记录外泄。

## 实战交付路径：五步把客户 Acme 的隔离门户上线

把上面四张迁移表串成一次真实的硬件交付流程，就能直观感受到省下的工程周期。假设你正在运维 80 台分布于四家大客户的边缘机器人，现在要给 **Acme Logistics** 交付专属客户视角，而不想为每个客户单独维护一套云后端：

1. **划分独立客户集群（`flt_acme_eu`）**：将 Acme 采购的 18 台设备归入 `flt_acme_eu`。此后该集群下的设备元数据、设备影子、应用健康记录、终端录像与设备事件天然带有清晰的集群归属。
2. **创建最小权限自定义角色**：在 `roles` 与 `role_permissions` 中新建 `customer-site-ops`，只授予设备查看、遥测、日志、Proxy-Edge 与必要的容器运维权限，明确剔除删除设备、修改全局发布与账单权限；PostgreSQL 的 `enforce_custom_role_permission_ceiling()` 会在底层锁死其绝不超过 `tenant_admin`。
3. **以 `fleet_scope_mode = 'selected'` 邀请客户成员**：发送绑定 `scoped_fleet_ids = ['flt_acme_eu']` 与 `customer-site-ops` 的邀请令牌（`invite_tokens`）；若在 Business 档及以上，还可直接对接 Acme 的 Okta / Microsoft Entra ID（OIDC 或 SAML 2.0），让 `@acme-logistics.com` 员工通过 JIT 首次登录即自动落入目标隔离范围。
4. **按需绑定单机自定义 HTTPS 域名（`device_port`）**：针对 Acme 现场核心网关的本地 Web 控制台（如 `127.0.0.1:8080`），在 `tenant_proxy_domains` 登记 `gateway-eu.acme-ops.com`，完成 CNAME/TXT 校验并启用 ACME On-Demand TLS（或上传加密存储的 BYO 证书），再用 `tenant_members` 或 `email_allowlist` 锁紧访问门控。
5. **挂载合规 SIEM 审计流（Business+）**：在 `tenant_siem_sinks` 配置 `splunk_hec`、`datadog`、`elastic_ndjson` 或签名 `webhook`，带游标检查点与 14 天投递追踪实时推送审计日志。

## 三种 B2B2X 多客户门户路线对比

| 架构路线 | 跨客户越权泄漏风险 | 运维复杂度 | 首个客户门户上线周期 | 扩展到 20 家客户时 |
| :--- | :--- | :--- | :--- | :--- |
| **自研后台（应用层手写 `WHERE` 过滤）** | 高（漏写一处即串数据） | 高（自研权限/SSO/SIEM/前端） | 4–6 个工程月 | 每次改接口都要全量安全审计 |
| **按客户独立部署整套云控制面** | 低（物理隔离） | 极高（20 套数据库与升级维护） | 每家客户数周 | 运维人力随客户数线性膨胀 |
| **Atoloa PG 16 RLS 集群隔离门户** | **数据库层 fail-closed（`atoloa_app` + `SET LOCAL`）** | **单一控制平面、单一 Agent** | **分钟级交付** | **同一控制平面按集群弹性隔离** |

## 贴合真实硬件成长曲线的商业阶梯

早期机器人和边缘硬件团队最头疼的问题，是手里只有 20 台落地设备，却为了给客户开一个隔离门户被迫一步买到 300 台企业大包。Atoloa 现已把入门级 B2B2X 能力下放至 **Pro 档（$119/月）**：

| 套餐 | 美元月价 | 含活跃设备 | 自定义角色与 RLS 门户 | 自定义 Proxy-Edge 域名 | OIDC / SAML 2.0 SSO | SIEM 目标数 |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Free** | $0/月 | 10 | — | — | — | — |
| **Starter** | $29/月 | 30 | — | — | — | — |
| **Pro** | **$119/月** | 100 | **最多 3 角色 + 集群门户** | **最多 2 个（`device_port`）** | — | — |
| **Business** | **$349/月** | 300 | **最多 25 角色 + 集群门户** | **最多 10 个（`device_port`）** | **包含** | **最多 3 个** |
| **Enterprise** | $11,988/年 | 1,000 | **最多 25 角色 + 集群门户** | **最多 100 个（`device_port`）** | **包含（+全员强制 MFA）** | **最多 20 个** |

15–50 台规模的出海硬件与交付团队，现在用 **Pro（$119/月）** 就能立刻给首批大客户交出隔离门户与自定义域名链接；当客户提出企业级 OIDC/SAML SSO、10 域名、25 角色、专属中继与 SIEM 合规要求时，无缝平滑升级到 **Business（$349/月）** 即可。

- 探索完整硬件交付方案：[B2B2X 客户隔离门户方案](/solutions/b2b2x-customer-portals/)
- 查看完整密码学与数据库隔离清单：[安全架构总览](/security/)
- 对比 OS 刷机与传统堡垒机方案：[Atoloa vs balena](/compare/balena/)、[Atoloa vs Teleport](/compare/teleport/)
- 查看完整配额与[美元定价](/pricing/)，或直接[预约 15 分钟集群交付试点](/contact/#pilot)现场演练双客户隔离视角。
