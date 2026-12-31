---
title: "38 MCP Fleet Ops Tools Behind a Human Approval Queue"
draft: true
date: 2026-12-28
lastmod: 2026-12-30
author: "Atoloa Engineering"
tags: ["mcp", "ai-ops", "security", "oauth", "edge-fleet"]
description: "How Atoloa ships 38 real MCP fleet ops tools with OAuth 2.1 PKCE, map_ human approval queues, PromQL AST isolation, and immutable audit logs."
image: "/images/blog/mcp-ai-ops-human-approval-queue.svg"
---

At 2:14 AM, an on-call engineer opens Claude Code to investigate why three edge gateways in Frankfurt stopped forwarding Modbus frames. Within thirty seconds, the model correlates container restarts, memory pressure, and a stuck rollout. Then comes the moment every operations team dreads: **how do you let an AI assistant diagnose a live Linux fleet without handing it raw SSH keys to reboot production?**

Most teams get trapped between two extremes. Handing an LLM a shell wrapper over SSH is an incident waiting for one hallucinated flag or prompt-injected log line. On the other hand, restricting AI to read-only Grafana screenshots turns the engineer back into a human copy-paste bridge at 2 AM.

When we built the Model Context Protocol (MCP) server inside Atoloa (`POST /api/v1/mcp`), we chose a third architecture: **expose a complete, typed 38-tool fleet control surface with zero-trust OAuth 2.1 authentication, let read-only diagnostics execute at full speed under server-side AST and Row-Level Security isolation, and place a fail-closed Human-in-the-Loop approval queue (`map_*`) in front of write operations.**

Every detail below reflects what ships in the Atoloa control plane today (`cmd/atoloa/main.go`, `internal/backend/modules/ai/`, `internal/backend/modules/mcpops/`, and `internal/backend/ports/mcp/`).

## Why a Bounded 38-Tool Surface Beats "SSH + Shell"

An LLM calling `ssh root@edge-07 "..."` has an unbounded blast radius and opaque intent. You cannot reliably distinguish a diagnostic `docker ps` from a destructive `rm -rf` or a credential scrape without brittle regexes that attackers and confused models bypass effortlessly.

Instead, Atoloa registers **38 typed JSON-RPC tools** across ten domain providers on a single Streamable HTTP MCP endpoint (`/api/v1/mcp`). Every tool declares an explicit JSON Schema, exact RBAC resource/action requirements, and server-side `ReadOnlyHint` / `DestructiveHint` annotations that clients cannot spoof (in `internal/backend/ports/mcp/handler.go`, an absent annotation defaults to mutable so unannotated calls can never skip the write gate):

| Provider | Count | Read-Only Tools | Write / State-Changing Tools |
| :--- | :---: | :--- | :--- |
| **Fleet** | 8 | `devices.list`, `devices.get`, `groups.list`, `groups.get` | `devices.update`, `devices.delete`, `groups.update`, `groups.delete` |
| **Rollouts** | 7 | `rollouts.list`, `rollouts.get`, `rollouts.failures` | `rollouts.execute`, `rollouts.pause`, `rollouts.resume`, `rollouts.cancel` |
| **Apps & Deployments** | 6 | `apps.list`, `apps.get`, `deployments.list` | `apps.create`, `app_versions.create`, `deployments.create` |
| **Diagnostics** | 4 | `telemetry.query_promql`, `logs.search`, `mesh.status`, `containers.inspect` | — |
| **Shadow** | 3 | `shadow.get`, `shadow.diff` | `shadow.set_desired` |
| **Observe** | 3 | `events.list`, `audit_logs.list`, `alerts.list` | — |
| **Device Access** | 3 | `device_access.get` | `device_access.grant`, `device_access.revoke` |
| **Approvals** | 2 | `approvals.get`, `approvals.list` | — |
| **Commands** | 1 | — | `commands.send` |
| **Users** | 1 | `users.list` | — |

That boundary matters operationally. Notice that a model diagnosing an outage has rich read visibility — `telemetry.query_promql`, `logs.search`, `mesh.status`, `containers.inspect`, `rollouts.failures`, `shadow.diff`, `alerts.list` — without ever needing root shell access. When remediation requires action, it must invoke a structured tool like `deployments.create`, `shadow.set_desired`, `rollouts.pause`, or `commands.send` with validated entity IDs and auditable arguments.

## Zero-Copy-Paste Auth: OAuth 2.1 (RFC 9728 / 8414 / 7591 + PKCE S256)

Early MCP integrations forced developers to mint long-lived static API keys and paste them into plaintext JSON configs on laptops. For multi-tenant fleet operations, static admin keys are a compliance liability.

Atoloa implements the full MCP OAuth 2.1 stack directly inside the control plane (`internal/backend/modules/mcpops/oauth_service.go` and migration `000002_mcp_oauth_approvals.up.sql`):

1. **Protected Resource Discovery (RFC 9728)**: An unauthenticated `POST /api/v1/mcp` returns `401 Unauthorized` with:
   ```http
   WWW-Authenticate: Bearer resource_metadata="https://console.atoloa.com/.well-known/oauth-protected-resource", scope="mcp:read mcp:write"
   ```
2. **Authorization Server Metadata (RFC 8414) & Dynamic Client Registration (RFC 7591)**: Modern MCP clients (Claude Code, Cursor, VS Code, Windsurf, Zed) register dynamically into `mcp_oauth_clients` (`moc_*` IDs). Redirect URI validation allows RFC 8252 loopback HTTP, HTTPS, and explicit native IDE deep-link schemes (`cursor://`, `claude://`, `vscode://`, `vscode-insiders://`, `windsurf://`, `zed://`, `atoloa://`).
3. **Mandatory PKCE S256 at the Database Layer**: `mcp_oauth_codes` (`moa_*`) enforces `CHECK (code_challenge_method = 'S256')` right in PostgreSQL. Plaintext PKCE challenges cannot even be persisted.
4. **Short-Lived Opaque Tokens with Live RBAC**: Issued tokens (`mot_*`) use distinct prefixes (`atoloa_mcp_at_` with a 1-hour TTL; `atoloa_mcp_rt_` with a 30-day rotating refresh TTL). Every incoming request resolves the user's **live** tenant membership, RBAC permissions, and B2B2X fleet scope — if an admin revokes a user or narrows their fleet scope, active MCP sessions reflect it immediately.
5. **Strict API-Only Transport**: `OPTIONS` preflight requests receive `403 CORS not allowed`, and request bodies are capped at 1 MiB (`maxRequestBodySize`).

Static organization API keys remain supported for headless CI pipelines and automation, but — as we will see next — they do not provide a backdoor around approval governance.

## Inside the `map_*` Human-in-the-Loop Approval Queue

When an AI client invokes any non-read-only tool, `MCPHandler.dispatch` runs `ApprovalService.ShouldRequireApproval` before `AIService.CallTool` ever touches a repository or message bus:

```text
AI Client ──POST /api/v1/mcp──► Auth + Live RBAC + Fleet Scope
                                       │
                        ┌──────────────┴──────────────┐
                        ▼                             ▼
               Read-Only Tool?                  Write / Mutating Tool
                        │                             │
                        ▼                             ▼
            Execute Immediately            ShouldRequireApproval()?
         (PromQL AST + PG 16 RLS)             ├── No (Starter+ policy) ─► Execute + Audit
                        │                     └── Yes (Free locked / policy match)
                        ▼                                    │
                  Return JSON                                ▼
                                               Insert mcp_approvals (map_*)
                                               Return pending + review_url
                                                             │
                                               Human reviews in Console (/ai-ops)
                                                             │
                                               Pre-check RBAC + Scope Intersection
                                               Atomic ClaimForApproval() → Execute
                                                             │
                                               AI polls approvals.get(map_*)
```

Here is what an actual `deployments.create` call looks like when approval is required:

```json
// Tool call from Claude Code / Cursor
{
  "name": "deployments.create",
  "arguments": {
    "app_id": "app_edge01",
    "version_id": "ver_241",
    "group_id": "flt_prod"
  }
}

// Synchronous response returned to the AI client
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

Four design invariants inside `internal/backend/modules/mcpops/approval_service.go` separate a real safety boundary from UI theater:

### 1. Free Tier Hard-Locks All Writes (Including API Keys)

All 38 MCP tools ship on the permanent **Free tier** (10 active devices, $0/month). However, plans without the `mcp_autonomous_write` entitlement hard-lock the effective policy to `mode = 'all_writes'`, `apply_to_api_keys = true`, and an empty `auto_approve_tools` list.

Even if a team tries to work around MCP approvals by putting a static API key into `atoloa-cli`, `ApprovalService.APIKeyWritesNeedApproval` refuses API-key writes whenever the organization's approval policy applies to API keys. Upgrading to **Starter ($29/mo)** or higher unlocks configurable autonomy in `mcp_approval_policies`:

- **`mode`**: `all_writes` (default), `destructive` (auto-run non-destructive writes like `rollouts.pause`, gate destructive tools like `devices.delete`, `rollouts.execute`, `rollouts.cancel`, `commands.send`), or `none`
- **Per-tool overrides**: `auto_approve_tools` and `require_approval_tools` (checked before the global mode, with `require_approval_tools` winning on conflict)
- **Expiry & alerts**: `approval_ttl_minutes` (default 15, configurable 1–1440) and up to 10 `notify_emails` for instant review notifications

One subtle engineering touch we are proud of: if a paid workspace ever downgrades to Free, `UpdatePolicy` enforces the `all_writes` runtime lock **without overwriting the tenant's saved paid policy settings**, so re-upgrading resumes their automation cleanly.

### 2. RBAC Pre-Check Before Atomic Single-Winner Claim

In `ApproveAndExecute`, the server verifies that the approving operator personally holds every RBAC permission required by the queued tool (`ai.Satisfied(approverPerms, reqPerms)`) **before** mutating the row. Only then does `ClaimForApproval` atomically transition the row out of `pending`. That prevents a low-privilege viewer from consuming or racing an approval, and guarantees two operators clicking "Approve" simultaneously can never execute a deployment twice.

### 3. Privilege-Escalation Proof Under B2B2X Fleet Scopes

What happens if a customer-scoped operator (allowed to see only `flt_acme_eu`) queues an MCP write, and a full-tenant `tenant_admin` approves it? In a naive implementation, executing with the approver's context would accidentally grant the queued request full-tenant reach.

Atoloa prevents that via `applyEffectiveApprovalFleetScope`: at execution time, `ApproveAndExecute` reloads the original requester's live permissions and computes the **strict set intersection** of the incoming context scope, the requester's live fleet scope, and the approver's fleet scope, then injects that intersected `AllowedFleetIDs` list into the PostgreSQL RLS transaction context. Approval can narrow scope — it can never widen it.

### 4. Sanitized Argument Previews and Append-Only Audit Trails

Before storing `arguments_preview` or writing to `audit_logs`, `sanitizeAuditValue` recursively redacts keys containing sensitive substrings (`password`, `passphrase`, `secret`, `token`, `api_key`, `authorization`, `private_key`, `credential`, `cookie`) and bounds string/array/depth sizes. Every lifecycle event — `mcp.<tool>`, `mcp.approval.requested`, `mcp.approval.approved`, `mcp.approval.rejected` — lands in the append-only `audit_logs` table (and streams live to Splunk, Datadog, Elastic, or Webhook SIEM sinks on Business+).

## Server-Side PromQL AST Isolation (Why Regex Fails)

Giving an AI agent `telemetry.query_promql` is extraordinarily useful during incident triage — and notoriously dangerous in multi-tenant systems. Naive string concatenation or regex label injection breaks on subqueries, binary operators, `vector()`, or `ALERTS` expressions.

In `internal/backend/modules/ai/tools_diagnostics.go` and `internal/backend/ports/mcp/handler.go`, Atoloa parses every incoming query into a **PromQL AST** and rewrites it server-side:

1. **Metric Allowlist**: `alerts.ScopePromQLForTenant` rejects any query referencing metrics outside tenant-scoped prefixes (`atoloa_device_*`, `atoloa_fleet_*`, `atoloa_tenant_*`, and `ALERTS`), returning `ErrNonTenantMetric`. Platform internals are unreachable.
2. **Tenant & B2B2X Fleet-Device Injection**: For full-tenant callers, the AST rewriter injects the verified `tenant_id` matcher onto every vector selector. For B2B2X fleet-scoped callers, `enforceFleetScopeForTool` resolves all authorized device IDs in `AllowedFleetIDs` and invokes `alerts.ScopePromQLForTenantAndDevices`, locking Prometheus/VictoriaMetrics queries to the exact same fleet boundary enforced by PostgreSQL RLS.
3. **Plan Retention Clamping**: The AST parser walks lookback modifiers and rejects or clamps timestamps older than the workspace's telemetry retention window (7 days on Free, 30 days on Starter/Pro, 90 days on Business, 365 days on Enterprise), capping range queries at 24 hours and 1,440 points (`maxPromResponseBytes = 2 MiB`) so a runaway query cannot blow up the LLM context window or backend memory.

## End-to-End Incident Walkthrough: Configuring Starter+ Policies & Polling `approvals.get`

To see how these primitives behave during a real 2 AM rollout failure, trace a typical five-step session from an OAuth-authenticated IDE or terminal agent:

1. **Triage with zero friction**: The assistant invokes `rollouts.failures`, `containers.inspect` (with `include_stats: true`), `logs.search` (`source: "journal:atoloa-agent"`, `level: "error"`), and `telemetry.query_promql` (`atoloa_device_memory_usage_percent{device_id="dev_..."}`). All four are read-only, execute immediately under PostgreSQL 16 RLS and PromQL AST rewriting, and write structured entries into `audit_logs`.
2. **Propose remediation**: The assistant discovers an OOM regression in `ver_242` and calls `rollouts.pause` followed by `deployments.create` targeting the previous verified version (`ver_241`) on `flt_prod`.
3. **Evaluate the tenant approval policy**: On **Free**, both calls return `status: "pending"` with `map_*` IDs and console deep-links. On **Starter ($29/mo)** and above, a team that wants fast automated mitigation with human brakes on destructive writes can configure `mcp_approval_policies` like this:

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

Under that policy, `rollouts.pause` executes immediately to stop the bleed, while `deployments.create` pauses in `mcp_approvals`, emails `oncall@acme-robots.com` via `SendSecurityAlert`, and returns `review_url`.
4. **One-click human verification**: The on-call engineer opens `https://console.atoloa.com/ai-ops?approval=map_8xk2mN9pQ4rTvW1z`, inspects the redacted `arguments_preview`, adds a `decision_note`, and clicks **Approve**. `ApproveAndExecute` checks the engineer's RBAC permissions, intersects requester and approver fleet scopes, atomically claims the row, executes `deployments.create`, and records `status: "executed"` (or `"failed"` with `execution_error`) plus `mcp.approval.approved` in `audit_logs`.
5. **Close the loop**: The AI client polls `approvals.get` with `approval_id: "map_8xk2mN9pQ4rTvW1z"` (or `approvals.list` when operating with tenant-wide visibility), retrieves `execution_result_json`, and verifies healthy convergence with `shadow.diff` and `containers.inspect`. If nobody approves within `approval_ttl_minutes`, `ExpireStale` automatically transitions the row to `expired` so stale remediation commands can never execute unexpectedly hours later.

## How This Compares to Alternative AI Ops Patterns

| Approach | Blast Radius on Hallucination | Multi-Tenant / Fleet Isolation | Approval & Audit Trail | Setup Friction |
| :--- | :--- | :--- | :--- | :--- |
| **LLM + Raw SSH / Shell MCP** | Full root shell on host | Manual per-host SSH keys | Unstructured terminal text | High (bastion + keys) |
| **Read-Only Monitoring MCP** | None (cannot remediate) | Often tenant-wide API token | Queries only; writes manual | Medium |
| **Atoloa 38-Tool MCP + `map_*` Queue** | Bounded by typed schema + human approval | PG 16 RLS + PromQL AST + scope intersection | Atomic `map_*` queue + append-only `audit_logs` | Low (OAuth 2.1 DCR) |

## Putting It to Work on Your Fleet

You can try all 38 MCP tools and the `map_*` human approval workflow today on Atoloa's permanent Free tier (up to 10 active nodes, no credit card). Point Claude Code or Cursor at `https://console.atoloa.com/api/v1/mcp`, complete the OAuth 2.1 PKCE sign-in, and watch your assistant inspect containers (`containers.inspect`), trace rollout failures (`rollouts.failures`), and queue safe changes for one-click review.

- Explore the full workflow on our [AI Agents & MCP Ops solution page](/solutions/ai-agents/).
- See how Atoloa compares against access-only proxies in [Atoloa vs Teleport](/compare/teleport/) and [Atoloa vs Tailscale](/compare/tailscale/).
- Check plan automation tiers (`Starter $29/mo`, `Pro $119/mo`, `Business $349/mo`) on [Pricing](/pricing/), or [book a 15-minute Fleet Pilot](/contact/#pilot) to walk through custom policies with our engineers.
