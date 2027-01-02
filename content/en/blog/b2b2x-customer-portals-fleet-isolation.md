---
title: "Fail-Closed B2B2X Customer Portals for Hardware & OEM Fleets"
draft: true
date: 2026-12-22
lastmod: 2026-12-30
author: "Atoloa Engineering"
tags: ["b2b2x", "sso", "siem", "security", "edge-fleet"]
description: "How Atoloa isolates OEM customer portals with fail-closed fleet boundaries, capped custom RBAC roles, custom Proxy-Edge domains, OIDC/SAML SSO, and SIEM."
image: "/images/blog/b2b2x-customer-portals-fleet-isolation.svg" # staged in draft-assets/blog/; move to static/images/blog/ only when publishing
---

Every robotics vendor, industrial gateway OEM, and edge-AI appliance company hits the same wall around enterprise customer number five. Early deployments run fine when your own engineers manage everything inside one admin dashboard. Then a hospital chain, factory group, or retail franchise signs a contract with four non-negotiable requirements:

1. **Isolated customer access**: Their site engineers need a login that sees *only* their deployed units — never another buyer's hostnames, alerts, terminal recordings, or shadow configs.
2. **Scoped roles**: Customer operators should inspect telemetry and restart containers, without editing your fleet-wide rollout definitions or billing settings.
3. **Branded HTTPS access and corporate SSO**: Point-and-click device UIs under their domain or your domain, plus Okta / Microsoft Entra ID SSO with JIT provisioning.
4. **Compliance audit streaming**: Real-time audit events flowing into their Splunk, Datadog, or Elastic SIEM.

Building a B2B2X customer portal from scratch eats four to six engineering months — and worse, locks your team into maintaining manual tenant and fleet filters across dozens of endpoints, background jobs, and AI tools. One missed filter in a new report endpoint leaks Customer A's factory telemetry to Customer B.

We built Atoloa's B2B2X isolation around **fail-closed multi-tenant and fleet boundaries enforced at both the control-plane and storage layers**, so missing or narrowed access context returns zero records by default.

## Why Application-Only Filters Eventually Leak

In a fast-moving control plane, tenant and fleet data is touched from API handlers, plugin routes, browser terminals, MCP AI tool calls, and export workers. Relying on every endpoint to remember per-customer filtering guarantees drift over time.

Atoloa enforces three fail-closed isolation invariants across every request lifecycle:

1. **Request-scoped isolation context**: Every authenticated request binds its verified organization identity and authorized fleet list strictly to that request's execution boundary, preventing cross-request state bleed across pooled connections.
2. **Default-deny on missing context**: If an organization boundary is absent or unverified, reads and writes fail closed and return zero records rather than falling back to unfiltered access.
3. **Empty fleet scope denies everything**: When a customer member is marked as fleet-scoped without any assigned fleets, every protected resource — fleets, devices, plugin state, device shadows, app health, `asciicast v2` terminal recordings, PromQL queries, logs, and device events — returns zero results. Organization-wide events that do not belong to a specific assigned device are hidden automatically.

## Capped Custom RBAC Governance

Customer portals require fine-grained roles — for example, a `site-viewer` role that can inspect telemetry and open Proxy-Edge links, or a `field-technician` role that can inspect logs and restart containers without deleting devices or viewing billing.

Atoloa enforces four non-bypassable role governance rules server-side:

1. **Strict permission ceiling**: Custom roles are capped strictly within the workspace-admin ceiling and can never be granted platform-level privileges.
2. **Atomic per-plan role quotas & reserved names**: Built-in system roles remain immutable, and plan limits are enforced atomically under concurrency — up to **3 custom roles on Pro** and up to **25 custom roles on Business and Enterprise**.
3. **Anti-lockout & cross-tenant protection**: Organization owners and workspace admins cannot be inadvertently restricted into a partial fleet scope, and fleet assignments are strictly validated within the owning organization.
4. **Unified policy evaluation**: Custom roles evaluate through the same authorization layer across browser console, CLI, API keys, and MCP AI tools.

## Honest Boundary: Multi-Device Portals vs. Custom Proxy-Edge Domains

When evaluating B2B2X architecture, vague white-label promises create painful surprises during procurement. Here is the exact boundary in Atoloa today:

- **Multi-device customer portals run on `console.atoloa.com`**: A customer invited with a fleet-scoped membership signs into `console.atoloa.com` (via OAuth, password, or your organization's OIDC/SAML 2.0 SSO) and sees only their assigned fleets, devices, recorded browser terminals, alerts, and logs.
- **Custom Proxy-Edge domains bind a single device's local web port in v1**: You can give a buyer a clean branded HTTPS URL like `robot07.acme-ops.com` routed straight to `127.0.0.1:8080` on a specific robot or PLC gateway, protected by workspace SSO, an email allowlist, or public mode.

Every custom domain verifies ownership via DNS CNAME/TXT before activation so pending unverified claims never block the legitimate domain owner, re-verifies DNS automatically on an ongoing schedule, and supports both **ACME On-Demand TLS** and **AEAD-encrypted BYO TLS certificates**.

## Enterprise OIDC / SAML 2.0 SSO and Real-Time SIEM Streaming

Moving upmarket adds identity and SOC compliance gates that Business and Enterprise address natively:

- **OIDC & SAML 2.0 SSO**: Supports DNS-verified corporate email domain routing (preventing cross-tenant domain hijacking), AEAD-encrypted OIDC client secrets, signed SAML 2.0 assertion enforcement, optional strict enforce-SSO mode, and least-privilege JIT role provisioning.
- **Real-Time SIEM Streaming**: Streams structured audit events from Atoloa's immutable, append-only audit trail to four native sink formats — **Splunk HEC**, **Datadog**, **Elastic NDJSON**, and **HMAC-signed Webhooks** — with checkpointed delivery, deduplication, attempt history, and strict tenant boundary verification.

## Onboarding Recipe: Shipping Customer Acme's Isolated Portal in Five Steps

Suppose you operate 80 deployed delivery robots across four buyers and want to onboard **Acme Logistics** without spinning up a separate backend cluster:

1. **Create a dedicated Fleet (`acme-eu-west`)**: Enroll Acme's 18 edge units directly into `acme-eu-west` with a reusable Fleet Enrollment Token (`CLAIM_TOKEN`). Every device, shadow, health record, terminal recording, and event inherits that boundary automatically.
2. **Define a scoped custom role**: Create a custom role such as `customer-site-ops` granting visibility into devices, metrics, logs, Proxy-Edge, and controlled container restarts while excluding device deletion, global rollout edits, and billing.
3. **Invite Acme engineers scoped to `acme-eu-west`**: Issue fleet-scoped invitations bound to `customer-site-ops` — or connect Acme's Okta / Microsoft Entra ID via OIDC or SAML 2.0 on Business+ so verified `@acme-logistics.com` operators land in their portal automatically via JIT provisioning.
4. **Optionally bind branded single-device HTTPS URLs**: Register `gateway-eu.acme-ops.com` pointing to the flagship gateway's local web port (`127.0.0.1:8080`), verify CNAME/TXT, let ACME mint the TLS cert (or upload a BYO cert), and lock it behind workspace SSO or an email allowlist.
5. **Attach Acme's SIEM sink (Business+)**: Connect Splunk HEC, Datadog, Elastic NDJSON, or an HMAC-signed webhook so every sign-in, Proxy-Edge grant, recorded terminal, and container rollout streams into Acme's SOC.

## Comparing B2B2X Multi-Customer Architectures

| Architecture | Cross-Customer Leak Risk | Operational Overhead | Time to First Customer Portal | Scaling to 20 Customers |
| :--- | :--- | :--- | :--- | :--- |
| **Homegrown Portal (Manual App Filters)** | High (one missed filter leaks data) | High (custom auth, SSO, SIEM, UI) | 4–6 engineering months | Ongoing security audit drag |
| **Separate Single-Tenant Cloud Stack per Customer** | Low (physical split) | Severe (20 deployments, 20 bills) | Weeks per customer | Ops team scales linearly |
| **Atoloa Fail-Closed Fleet Portals** | **Fail-closed control-plane + storage isolation** | **One control plane, one agent binary** | **Same afternoon** | **Same control plane; isolated per fleet** |

## Packaging That Matches Real Hardware Growth

Early-stage robotics and hardware startups should not have to buy a 300-device enterprise bundle just to ship isolated customer portals for their first 20 deployed units. Atoloa's commercial tiers close that gap cleanly:

| Tier | Price (USD) | Included Active Devices | Custom Roles & Isolated Portals | Custom Proxy-Edge Domains | OIDC / SAML 2.0 SSO | SIEM Sinks |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Free** | $0/mo | 10 | — | — | — | — |
| **Starter** | $29/mo | 30 | — | — | — | — |
| **Pro** | **$119/mo** | 100 | **Up to 3 roles + fleet portals** | **Up to 2 (`device_port`)** | — | — |
| **Business** | **$349/mo** | 300 | **Up to 25 roles + fleet portals** | **Up to 10 (`device_port`)** | **Included** | **Up to 3** |
| **Enterprise** | $11,988/yr | 1,000 | **Up to 25 roles + fleet portals** | **Up to 100 (`device_port`)** | **Included (+ Mandatory MFA)** | **Up to 20** |

A 15-to-50-device OEM can launch isolated customer portals and branded device URLs on **Pro ($119/mo)** today, then enable OIDC/SAML SSO, 25 custom roles, 10 custom domains, dedicated relays, and 3 SIEM sinks on **Business ($349/mo)** when enterprise procurement requires them.

- Dive into OEM delivery workflows on [B2B2X Customer Portals](/solutions/b2b2x-customer-portals/).
- Review our full cryptographic and isolation controls on [Security](/security/).
- Compare against OS-reflash and bastion stacks in [Atoloa vs balena](/compare/balena/) and [Atoloa vs Teleport](/compare/teleport/).
- Explore full quotas on [Pricing](/pricing/) or [book a 15-minute Fleet Pilot](/contact/#pilot) to test a customer-isolated fleet live.
