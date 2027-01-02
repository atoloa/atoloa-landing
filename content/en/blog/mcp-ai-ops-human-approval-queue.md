---
title: "38 MCP Fleet Ops Tools Behind a Human Approval Queue"
draft: true
date: 2026-12-28
lastmod: 2026-12-30
author: "Atoloa Engineering"
tags: ["mcp", "ai-ops", "security", "oauth", "edge-fleet"]
description: "How Atoloa ships 38 real MCP fleet ops tools with OAuth 2.1 PKCE, a human approval queue, PromQL AST isolation, and immutable audit logs."
image: "/images/blog/mcp-ai-ops-human-approval-queue.svg" # staged in draft-assets/blog/; move to static/images/blog/ only when publishing
---

At 2:14 AM, an on-call engineer opens Claude Code to investigate why three edge gateways in Frankfurt stopped forwarding Modbus frames. Within thirty seconds, the model correlates container restarts, memory pressure, and a stuck rollout. Then comes the moment every operations team dreads: **how do you let an AI assistant diagnose a live Linux fleet without handing it raw SSH keys to reboot production?**

Most teams get trapped between two extremes. Handing an LLM a shell wrapper over SSH is an incident waiting for one hallucinated flag or prompt-injected log line. On the other hand, restricting AI to read-only Grafana screenshots turns the engineer back into a human copy-paste bridge at 2 AM.

When we built the Model Context Protocol (MCP) server inside Atoloa (`POST /api/v1/mcp`), we chose a third architecture: **expose a complete, typed 38-tool fleet control surface with zero-trust OAuth 2.1 authentication, let read-only diagnostics execute at full speed under server-side AST and strict multi-tenant isolation, and place a fail-closed Human-in-the-Loop approval queue in front of write operations.**

## Why a Bounded 38-Tool Surface Beats "SSH + Shell"

An LLM calling `ssh root@edge-07 "..."` has an unbounded blast radius and opaque intent. You cannot reliably distinguish a diagnostic `docker ps` from a destructive `rm -rf` or a credential scrape without brittle regexes that attackers and confused models bypass effortlessly.

Instead, Atoloa registers **38 typed JSON-RPC tools** (23 read-only, 15 mutating) across ten operational domains on a single Streamable HTTP MCP endpoint (`/api/v1/mcp`). Every tool declares an explicit JSON Schema, exact RBAC resource/action requirements, and server-enforced read-only vs. mutating classification that clients cannot spoof:

| Domain | Count | Read-Only Tools | Write / State-Changing Tools |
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

That boundary matters operationally. A model diagnosing an outage has rich read visibility — `telemetry.query_promql`, `logs.search`, `mesh.status`, `containers.inspect`, `rollouts.failures`, `shadow.diff`, `alerts.list` — without ever needing root shell access. When remediation requires action, it must invoke a structured tool like `deployments.create`, `shadow.set_desired`, `rollouts.pause`, or `commands.send` with validated inputs and auditable arguments.

## Zero-Copy-Paste Auth: OAuth 2.1 (RFC 9728 / 8414 / 7591 + PKCE S256)

Early MCP integrations forced developers to mint long-lived static API keys and paste them into plaintext JSON configs on laptops. For multi-tenant fleet operations, static admin keys are a compliance liability.

Atoloa implements the full MCP OAuth 2.1 stack directly inside the control plane:

1. **Protected Resource Discovery (RFC 9728)**: An unauthenticated `POST /api/v1/mcp` returns `401 Unauthorized` with standard `WWW-Authenticate` resource metadata discovery pointing to `/.well-known/oauth-protected-resource`.
2. **Authorization Server Metadata (RFC 8414) & Dynamic Client Registration (RFC 7591)**: Modern MCP clients (Claude Code, Cursor, VS Code, Windsurf, Zed) register dynamically with strict redirect URI validation covering RFC 8252 loopback HTTP, HTTPS, and approved native IDE deep-link schemes.
3. **Mandatory PKCE `S256`**: Plaintext PKCE methods are rejected unconditionally at both protocol and storage validation layers.
4. **Short-Lived Opaque Tokens with Live RBAC**: Short-lived access tokens are paired with bounded rotating refresh tokens. Every incoming request evaluates the user's **live** organization membership, RBAC permissions, and B2B2X fleet scope — if an admin revokes a user or narrows their fleet scope, active MCP sessions reflect it immediately.
5. **Strict API-Only Transport**: Browser CORS preflights are rejected and request bodies are strictly bounded.

Static organization API keys remain supported for headless CI pipelines and automation, but — as we will see next — they do not provide a backdoor around approval governance.

## Inside the Human-in-the-Loop Approval Queue

When an AI client invokes any mutating tool, the server evaluates the workspace's approval policy before executing any state change:

```text
AI Client ──POST /api/v1/mcp──► Auth + Live RBAC + Fleet Scope
                                       │
                        ┌──────────────┴──────────────┐
                        ▼                             ▼
               Read-Only Tool?                  Write / Mutating Tool
                        │                             │
                        ▼                             ▼
            Execute Immediately             Approval Required?
         (PromQL AST + Tenant Scope)          ├── No (Starter+ policy) ─► Execute + Audit
                        │                     └── Yes (Free locked / policy match)
                        ▼                                    │
                  Return JSON                                ▼
                                               Queue pending approval
                                               Return pending + review_url
                                                             │
                                               Human reviews in Console
                                                             │
                                               Pre-check RBAC + Scope Intersection
                                               Atomic single-winner execute
                                                             │
                                               AI polls approvals.get(approval_id)
```

Four design invariants separate a real safety boundary from UI theater:

### 1. Free Tier Hard-Locks All Writes (Including API Keys)

All 38 MCP tools ship on the permanent **Free tier** (10 active devices, $0/month), with all 15 mutating tools hard-locked behind the console human approval queue — **including static API-key calls** so automation cannot silently bypass review. Upgrading to **Starter ($29/mo)** or higher unlocks configurable autonomy:

- **Global mode**: **All writes** (default), **Destructive writes only** (auto-run non-destructive writes like `rollouts.pause`, gate destructive tools like `devices.delete`, `rollouts.execute`, `rollouts.cancel`, `commands.send`), or **Auto-approve**
- **Per-tool overrides**: Explicit auto-approve and always-require-approval lists (with require-approval winning on conflict)
- **Expiry & alerts**: Configurable bounded approval expiration and instant email notifications for on-call reviewers

If a paid workspace later downgrades to Free, runtime enforcement cleanly returns to requiring approval on all writes without erasing saved policy preferences.

### 2. RBAC Pre-Check Before Atomic Single-Winner Execution

When an operator clicks **Approve**, the server verifies that the approver personally holds every RBAC permission required by the queued tool **before** claiming the approval. Atomic state transitions prevent a low-privilege viewer from consuming a pending item and guarantee two operators clicking Approve simultaneously can never execute a deployment twice.

### 3. Privilege-Escalation Proof Under B2B2X Fleet Scopes

What happens if a customer-scoped operator (allowed to see only one fleet) queues an MCP write, and a full-workspace admin approves it? Atoloa recomputes live permissions at execution time and enforces the **strict set intersection** of the requester's fleet scope and the approver's fleet scope. Human approval can narrow scope — it can never widen it.

### 4. Sanitized Argument Previews and Immutable Audit Trails

Sensitive parameter values (passwords, secrets, tokens, API keys, private keys, cookies) are automatically redacted before review display or audit recording. Every tool call and approval decision lands in Atoloa's immutable, append-only audit log and streams live to Splunk HEC, Datadog, Elastic NDJSON, or HMAC-signed webhooks on Business+.

## Server-Side PromQL AST Isolation (Why Regex Fails)

Giving an AI agent `telemetry.query_promql` accelerates incident triage — and is notoriously dangerous if isolated with naive string concatenation or regexes, which break on subqueries, binary operators, or `ALERTS` expressions.

Atoloa parses every incoming query into a **PromQL AST** and rewrites it server-side:

1. **Tenant Metric Allowlist**: Queries referencing internal or non-tenant metrics are rejected unconditionally.
2. **Tenant & B2B2X Fleet-Device Injection**: Every vector selector is rewritten to inject the caller's verified organization boundary — and for B2B2X fleet-scoped users, locked strictly to their authorized device set.
3. **Plan Retention Clamping & Response Bounds**: Lookback modifiers are clamped to the workspace's retention window (7 to 365 days by tier), with strict query span and payload caps so a runaway query cannot blow up the LLM context window or backend memory.

## End-to-End Incident Walkthrough

During a 2 AM rollout regression, a typical five-step session from Claude Code or Cursor looks like this:

1. **Zero-friction read-only triage**: The assistant calls `rollouts.failures`, `containers.inspect`, `logs.search`, and `telemetry.query_promql`. All four are read-only, execute immediately inside your tenant/fleet boundary, and record structured audit entries.
2. **Propose remediation**: After identifying an OOM regression in a new release, the assistant calls `rollouts.pause` followed by `deployments.create` targeting the previous stable version.
3. **Policy evaluation**: On **Free**, both writes pause in the approval queue and return a console `review_url`. On **Starter ($29/mo)** and above, teams can allow `rollouts.pause` to execute immediately while holding `deployments.create`, `commands.send`, and `devices.delete` for human approval.
4. **One-click human verification**: The on-call engineer opens the console review link, inspects the redacted parameters, and clicks **Approve** to execute atomically.
5. **Closed-loop verification & automatic expiry**: The AI client polls `approvals.get`, verifies healthy convergence with `shadow.diff` and `containers.inspect`, and any unapproved request automatically expires when its TTL elapses.

## How This Compares to Alternative AI Ops Patterns

| Approach | Blast Radius on Hallucination | Multi-Tenant / Fleet Isolation | Approval & Audit Trail | Setup Friction |
| :--- | :--- | :--- | :--- | :--- |
| **LLM + Raw SSH / Shell MCP** | Full root shell on host | Manual per-host SSH keys | Unstructured terminal text | High (bastion + keys) |
| **Read-Only Monitoring MCP** | None (cannot remediate) | Often tenant-wide API token | Queries only; writes manual | Medium |
| **Atoloa 38-Tool MCP + Approval Queue** | Bounded by typed schema + human approval | Tenant + fleet isolation + PromQL AST + scope intersection | Atomic approval queue + immutable audit | Low (OAuth 2.1 DCR) |

## Putting It to Work on Your Fleet

You can try all 38 MCP tools and the human approval workflow today on Atoloa's permanent Free tier (up to 10 active nodes, no credit card). Point Claude Code or Cursor at `https://console.atoloa.com/api/v1/mcp`, complete OAuth 2.1 PKCE sign-in, and let your assistant inspect containers (`containers.inspect`), trace rollout failures (`rollouts.failures`), and queue safe changes for one-click review.

- Explore the full workflow on our [AI Agents & MCP Ops solution page](/solutions/ai-agents/).
- See how Atoloa compares against access-only proxies in [Atoloa vs Teleport](/compare/teleport/) and [Atoloa vs Tailscale](/compare/tailscale/).
- Check plan automation tiers (`Starter $29/mo`, `Pro $119/mo`, `Business $349/mo`) on [Pricing](/pricing/), or [book a 15-minute Fleet Pilot](/contact/#pilot) to walk through custom policies with our engineers.
