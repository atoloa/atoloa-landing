---
title: "Fail-Closed B2B2X Customer Portals on PostgreSQL 16 RLS"
draft: true
date: 2026-12-22
lastmod: 2026-12-30
author: "Atoloa Engineering"
tags: ["postgresql", "rls", "b2b2x", "sso", "siem", "security"]
description: "How Atoloa isolates OEM customer portals in PostgreSQL 16 using app.fleet_scoped RLS, permission-ceiling custom roles, OIDC/SAML SSO, and SIEM sinks."
image: "/images/blog/b2b2x-customer-portals-postgres-rls.svg"
---

Every robotics vendor, industrial gateway OEM, and edge-AI appliance company hits the same wall around enterprise customer number five. Early deployments run fine when your own engineers manage everything inside one admin dashboard. Then a hospital chain, factory group, or retail franchise signs a contract with four non-negotiable requirements:

1. **Isolated customer access**: Their site engineers need a login that sees *only* their deployed units — never another buyer's hostnames, alerts, terminal recordings, or shadow configs.
2. **Scoped roles**: Customer operators should inspect telemetry and restart containers, without editing your fleet-wide rollout definitions or billing settings.
3. **Branded HTTPS access and corporate SSO**: Point-and-click device UIs under their domain or your domain, plus Okta / Microsoft Entra ID SSO with JIT provisioning.
4. **Compliance audit streaming**: Real-time audit events flowing into their Splunk, Datadog, or Elastic SIEM.

Building a B2B2X customer portal from scratch eats four to six engineering months — and worse, locks your team into maintaining `WHERE tenant_id = ? AND fleet_id IN (...)` filters across dozens of endpoints, background jobs, and AI tools. One forgotten `WHERE` clause in a new report endpoint leaks Customer A's factory telemetry to Customer B.

We built Atoloa's B2B2X isolation directly inside **PostgreSQL 16 Row-Level Security (RLS)** so the database itself fails closed whenever context is missing or narrowed. Here is the exact SQL and Go architecture shipped in migrations `000012` through `000015` and `internal/backend/infrastructure/postgres/tenant_context.go`.

## Why Application-Layer `WHERE` Clauses Eventually Leak

In a fast-moving control plane, tenant and fleet data is touched from ConnectRPC handlers, REST endpoints, plugin HTTP routes, MCP AI tool calls, and async export workers. Relying on every developer to remember fleet-filtering predicates on every `SELECT`, `JOIN`, and `UPDATE` guarantees drift over time.

Atoloa's approach separates schema ownership from runtime execution:

- **Migrations** run with the schema-owner connection.
- **Runtime queries** execute under the non-owner **`atoloa_app`** database role (`GRANT SELECT, INSERT, UPDATE, DELETE ... TO atoloa_app`), which is unconditionally bound by PostgreSQL RLS policies (with `FORCE ROW LEVEL SECURITY` additionally enforced on sensitive governance tables including `tenant_member_fleet_scopes`, `tenant_sso_configs`, `tenant_sso_domains`, and `tenant_container_security_policies`).

Every tenant-scoped repository transaction passes through `WithTenantContext` (`internal/backend/infrastructure/postgres/tenant_context.go`):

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

Three details make this transaction pattern fail-closed:

1. **`SET LOCAL` is transaction-scoped**: Connection pooling can never leak one customer's GUC state into the next request on the same pooled socket.
2. **Missing `app.tenant_id` returns zero rows**: Policies match `tenant_id = NULLIF(current_setting('app.tenant_id', true), '')`. Because `NULL` never equals a `tenant_id`, an unset GUC returns nothing rather than everything.
3. **Empty `app.allowed_fleet_ids` fails closed**: When `app.fleet_scoped = 'true'` and the member has no assigned fleets, `formatAllowedFleetIDs` passes `""`. In PostgreSQL, `string_to_array('', ',')` evaluates to `'{}'` (empty array), so `fleet_id = ANY('{}')` returns zero rows across every protected table.

## Fleet-Scoped RLS Across Core Tables and Child Records

In `000013_custom_roles_and_fleet_scopes.up.sql`, each organization membership carries `fleet_scope_mode IN ('all', 'selected')` paired with the join table `tenant_member_fleet_scopes (tenant_id, user_id, fleet_id)` (even invitations in `invite_tokens` carry `fleet_scope_mode` and `scoped_fleet_ids` so customers land in their exact fleet boundary on first sign-in).

Once `app.fleet_scoped = 'true'` is set for a customer member, PostgreSQL enforces fleet isolation automatically across **eight core tables**: `fleets`, `devices`, `fleet_plugins`, `device_plugins`, `device_shadows`, `device_app_health`, `terminal_recordings`, and `events`:

```sql
-- Excerpt from 000013_custom_roles_and_fleet_scopes.up.sql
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

Notice the `events` policy goes even further: when `app.fleet_scoped = 'true'`, rows with `device_id IS NULL` (organization-wide events) are hidden completely, and only events attached to devices inside `app.allowed_fleet_ids` pass. Even if a handler forgets to filter by fleet ID, PostgreSQL refuses to emit another customer's device shadow, health history, or `asciicast v2` terminal recording.

## Database-Enforced RBAC Governance Triggers

Customer portals also require custom roles — for example, a `site-viewer` role that can view telemetry and open Proxy-Edge links, or a `field-technician` role that can view logs and restart containers without touching device deletion or billing.

Rather than enforcing role boundaries solely in Go handlers, migration `000013` encodes four governance invariants directly into PostgreSQL `BEFORE` triggers:

1. **Permission Ceiling Sealed at `tenant_admin`**: `enforce_custom_role_permission_ceiling()` checks every insert/update on `role_permissions` for non-system roles against canonical `tenant_admin` (`rol_1111111111111112`). Even a rogue SQL write cannot grant a custom role any of the 7 platform-exclusive permissions.
2. **Concurrent Plan-Cap Serialization**: `enforce_role_governance()` protects immutable system roles (`super_admin`, `tenant_admin`, `operator`, `viewer`, `owner`), validates active plan entitlement (`custom_roles = true`), and acquires a per-tenant `pg_advisory_xact_lock` before counting custom roles — enforcing up to **3 custom roles on Pro** and up to **25 custom roles on Business and Enterprise** atomically under concurrency.
3. **Owner & Admin Anti-Lockout**: `enforce_tenant_membership_governance()` and `enforce_member_fleet_scope_target()` forbid putting the organization owner or a `tenant_admin` into `selected` fleet scope, forbid cross-tenant fleet bindings, and trigger `cleanup_member_fleet_scopes_on_all()` whenever a membership returns to `all`.
4. **Cedar Authorization Alignment**: The same migration seeds the `blanket.permission-based` Cedar platform policy so custom roles evaluate identically alongside canonical roles.

## Honest Boundary: Multi-Device Portals vs. Custom Proxy-Edge Domains

When pitching B2B2X architecture, vague marketing claims create painful surprises during procurement. Here is the exact boundary in our codebase today:

- **Multi-device customer portals run on `console.atoloa.com`**: A customer invited with `fleet_scope_mode = 'selected'` signs into `console.atoloa.com` (via OAuth, password, or your tenant's OIDC/SAML 2.0 SSO) and sees only their assigned fleets, devices, browser terminals, alerts, and logs — isolated by PG 16 RLS.
- **Custom Proxy-Edge domains (`tenant_proxy_domains`, `pdm_*`) bind a single device's local web port in v1**: In `000014_proxy_custom_domains.up.sql` and `internal/backend/modules/proxy/custom_domain_service.go`, v1 explicitly enforces `mode = 'device_port'` (rejecting `tenant_base` with `ErrUnsupportedMode`). That lets you give a buyer a clean HTTPS URL like `robot07.acme-ops.com` routed straight to `127.0.0.1:8080` on a specific robot or PLC gateway, protected by `tenant_members` SSO, `email_allowlist` (up to 100 emails on custom domains), or `public` mode.

Every custom domain uses an **anti-squatting partial unique index** (`WHERE status = 'verified'`) so an unverified pending record can never block the real DNS owner, rate-limits manual DNS verification to 10 checks/hour, runs daily DNS rechecks (auto-disabling after 3 consecutive deterministic mismatches), and supports both **ACME On-Demand TLS** and **BYO TLS certificates** (private keys stored encrypted in `key_cipher` and decrypted only for the authenticated owning `atoloa-proxy` edge).

## Enterprise OIDC / SAML 2.0 SSO and Real-Time SIEM Streaming

Moving upmarket adds identity and compliance gates that `000012_tenant_sso.up.sql` and `000015_audit_siem_export.up.sql` address natively:

- **OIDC & SAML 2.0 SSO (`sso_*` / `sdm_*`)**: At most one enabled SSO config per tenant (`uq_tenant_sso_single_enabled`), globally unique verified corporate email domains (`uq_tenant_sso_domains_verified`), OIDC client secrets encrypted via **AES-256-GCM AEAD** (`oidc_client_secret_cipher`, domain `atoloa-tenant-sso-aead`, AAD `tenant_id:config_id`), SAML signed assertion enforcement (`saml_want_assertions_signed`), optional `enforce_sso`, and JIT provisioning constrained by `CHECK (jit_default_role_id <> 'rol_1111111111111111')` so JIT can never create a `super_admin`. Pre-auth discovery runs through narrow read-only `SECURITY DEFINER` SQL functions exposing only verified domains of non-deleted tenants.
- **Real-Time SIEM Streaming (`smk_*`)**: Streams canonical JSON audit events from the append-only `audit_logs` table using an ascending composite cursor index `(tenant_id, created_at ASC, id ASC)` to four native sink formats: **`webhook`**, **`splunk_hec`**, **`datadog`**, and **`elastic_ndjson`**. High-frequency cursor/lease state lives in `siem_delivery_checkpoints`, recent attempts keep 14-day history in `siem_delivery_attempts`, late-committing audit transactions are deduplicated via `siem_exported_audit_ids`, and `ErrCrossTenantOrPlatformAudit` refuses to export any platform-scope or mismatched-tenant record.

## Onboarding Recipe: Shipping Customer Acme's Isolated Portal in Five Steps

Seeing the database primitives end to end makes it clear why OEM teams save months of portal engineering. Suppose you operate 80 deployed delivery robots across four buyers and want to onboard **Acme Logistics** without spinning up a separate backend cluster:

1. **Create a dedicated Fleet (`flt_acme_eu`)**: Enroll Acme's 18 edge units directly into `flt_acme_eu` (or move them from `Default` Fleet). Every device, shadow, app health row, terminal recording, and device event inherits that fleet boundary automatically.
2. **Define a scoped custom role**: Create a tenant custom role such as `customer-site-ops` in `roles` + `role_permissions` granting read access to devices, metrics, logs, and terminal/proxy views (or controlled container restarts) while excluding `device:delete`, `rollout:write`, and `billing:*`. PostgreSQL's `enforce_custom_role_permission_ceiling()` guarantees it can never exceed `tenant_admin`.
3. **Invite Acme engineers with `fleet_scope_mode = 'selected'`**: Issue invites (`invite_tokens`) pre-bound to `scoped_fleet_ids = ['flt_acme_eu']` and role `customer-site-ops` (or configure Acme's Okta/Entra ID OIDC or SAML 2.0 provider on Business+ so verified `@acme-logistics.com` users land via JIT provisioning).
4. **Optionally bind branded single-device HTTPS URLs (`device_port`)**: For Acme's flagship warehouse gateway, register `gateway-eu.acme-ops.com` in `tenant_proxy_domains` pointing to `device_id` + local `target_port` (for example `8080`), verify DNS CNAME/TXT, let ACME On-Demand TLS mint the certificate (or upload a BYO cert), and set `access_mode = 'tenant_members'` or `'email_allowlist'`.
5. **Attach Acme's SIEM sink (Business+)**: Point a `splunk_hec`, `datadog`, `elastic_ndjson`, or HMAC-signed `webhook` sink in `tenant_siem_sinks` so every login, Proxy-Edge grant, and container action streams cleanly with checkpointed delivery and 14-day attempt history.

## Comparing B2B2X Multi-Customer Architectures

| Architecture | Cross-Customer Leak Risk | Operational Overhead | Time to First Customer Portal | Scaling to 20 Customers |
| :--- | :--- | :--- | :--- | :--- |
| **Homegrown Portal (`WHERE` filters in app code)** | High (one missed filter leaks rows) | High (custom auth, SSO, SIEM, UI) | 4–6 engineering months | Ongoing security audit drag |
| **Separate Single-Tenant Cloud Stack per Customer** | Low (physical split) | Severe (20 DBs, 20 upgrades, 20 bills) | Weeks per customer | Ops team scales linearly |
| **Atoloa PostgreSQL 16 RLS Fleet Portals** | **Fail-closed at DB (`atoloa_app` + `SET LOCAL`)** | **One control plane, one agent binary** | **Minutes** | **Same control plane; isolated per fleet** |

## Packaging That Matches Real Hardware Growth

A common complaint from early-stage robotics and hardware startups is having to jump straight from a developer tier to a 300-device enterprise bundle just to ship a customer portal for their first 20 deployed units. We restructured Atoloa's commercial tiers specifically to close that gap:

| Tier | Price (USD) | Included Active Devices | Custom Roles & RLS Portals | Custom Proxy-Edge Domains | OIDC / SAML 2.0 SSO | SIEM Sinks |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Free** | $0/mo | 10 | — | — | — | — |
| **Starter** | $29/mo | 30 | — | — | — | — |
| **Pro** | **$119/mo** | 100 | **Up to 3 roles + RLS portals** | **Up to 2 (`device_port`)** | — | — |
| **Business** | **$349/mo** | 300 | **Up to 25 roles + RLS portals** | **Up to 10 (`device_port`)** | **Included** | **Up to 3** |
| **Enterprise** | $11,988/yr | 1,000 | **Up to 25 roles + RLS portals** | **Up to 100 (`device_port`)** | **Included (+ Mandatory MFA)** | **Up to 20** |

That means a 15-to-50-device OEM can start shipping isolated customer portals and branded device links on **Pro ($119/mo)** today, then flip on OIDC/SAML SSO, 25 custom roles, 10 custom domains, dedicated relays, and 3 SIEM sinks on **Business ($349/mo)** the day an enterprise procurement checklist requires them.

- Dive into OEM delivery workflows on [B2B2X Customer Portals](/solutions/b2b2x-customer-portals/).
- Review our full cryptographic and isolation controls on [Security](/security/).
- Compare against OS-reflash and bastion stacks in [Atoloa vs balena](/compare/balena/) and [Atoloa vs Teleport](/compare/teleport/).
- Explore full quotas on [Pricing](/pricing/) or [book a 15-minute Fleet Pilot](/contact/#pilot) to test a customer-isolated fleet live.
