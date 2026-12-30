---
title: "Atoloa vs Teleport"
linkTitle: "Atoloa vs Teleport"
seoTitle: "Atoloa vs Teleport: Edge Fleet Ops vs Identity Access"
description: "Compare Atoloa vs Teleport: Teleport governs K8s and DB access; Atoloa runs NAT-traversing Linux fleets with containers, 32 MiB spool, and 38 MCP tools."
date: 2026-09-15
lastmod: 2026-12-30
icon: "shield"
weight: 2
aliases:
  - "/vs/teleport/"
eyebrow: "Atoloa vs Teleport"
heading: 'Atoloa vs Teleport: <span class="gradient-text">fleet operations, or infrastructure identity access</span>'
lead: "Teleport is built for short-lived certificates and privileged access across cloud servers, Kubernetes clusters, databases, Windows desktops, and external MCP servers. Atoloa is built for operating distributed Linux edge fleets behind CGNAT — combining free-P2P userspace WireGuard, recorded browser terminals, container rollouts with host security policies, 32 MiB offline telemetry spool, 38 built-in host MCP tools, and B2B2X customer portals from Pro up."
checked: 2026-12-30

glance:
  title: "At a glance"
  rows:
    - { label: "Best fit", verdict: "Different layers", side: "even", text: "Teleport for cloud/K8s/DB access governance; Atoloa for remote Linux fleets & B2B2X hardware delivery" }
    - { label: "K8s & DB access", verdict: "Teleport", side: "them", text: "Native Kubernetes, PostgreSQL/MySQL/MongoDB, and Windows Desktop protocol proxies" }
    - { label: "Edge fleet ops", verdict: "Atoloa", side: "us", text: "Container rollouts, host security allowlists, 180s anti-brick rollback watchdog, telemetry, logs & alerts" }
    - { label: "Weak-link resilience", verdict: "Atoloa", side: "us", text: "32 MiB on-disk offline spool + userspace WireGuard mesh + free P2P direct traffic" }
    - { label: "B2B2X portals & SSO", verdict: "Atoloa", side: "us", text: "Pro ({price:scale:month}/mo) starts B2B2X (3 roles, 2 custom domains); Business ({price:business:month}/mo) adds 25 roles, 10 domains, OIDC/SAML SSO, 3 SIEM sinks & 99.9% SLA" }
    - { label: "Community licensing", verdict: "Check terms", side: "even", text: "Teleport: AGPLv3 source + Teleport 16+ Commercial Community License (<100 employees & <$10M ARR, no embedding/reselling)" }
    - { label: "Pricing", verdict: "Per device vs MAU+TPR", side: "even", text: "Atoloa: Free 10 active nodes, Starter {price:starter:month}/mo; Teleport: usage-based MAU (Monthly Active Users) + TPR (Total Protected Resources)" }

pillars:
  eyebrow: "Which one fits"
  title: "Choose by whether you govern cloud databases or run edge fleets"
  lead: "Both eliminate exposed SSH ports and record sessions — the difference lies in everything that happens after the connection is open."
  items:
    - icon: "shield"
      size: "wide"
      title: "Teleport fits better when…"
      text: "…your primary problem is zero-trust access governance for cloud infrastructure."
      points:
        - "Engineers need short-lived certificates for Kubernetes APIs, PostgreSQL/MySQL databases, and Windows desktops"
        - "You want an identity-aware proxy to enroll, govern, and audit external third-party MCP servers"
        - "You require deep cloud identity governance, multi-stage Access Requests workflows, and hardware-key WebAuthn policies"
        - "You qualify for self-hosted Community Edition under AGPLv3 + Teleport 16+ Commercial Community License (<100 employees & <$10M ARR, non-embedded)"
    - icon: "server"
      size: "wide"
      title: "Atoloa fits better when…"
      text: "…you run distributed Linux boxes, robots, gateways, or AI hosts behind NAT."
      points:
        - "You need container rollouts, live journald/file logs, telemetry, alerts, and 32 MiB offline spool alongside the terminal"
        - "Devices sit behind 4G/Starlink CGNAT and benefit from a userspace WireGuard mesh with free P2P direct traffic"
        - "You ship hardware to multiple buyers and want B2B2X Fleet-Scoped portals (PG 16 RLS) + custom Proxy-Edge domains starting on Pro ({price:scale:month}/mo: 3 roles, 2 domains) and scaling on Business ({price:business:month}/mo: 25 roles, 10 domains, OIDC/SAML SSO, 3 SIEM sinks, dedicated relay, 99.9% SLA)"
        - "You want 38 built-in host-level MCP AI Ops tools with a console human approval queue on Free forever"

compare:
  eyebrow: "Side by side"
  title: "Atoloa and Teleport, feature by feature"
  lead: "Teleport facts are drawn from official Teleport documentation, licensing, and pricing pages checked on the date below."
  us: 1
  columns: ["", "Atoloa", "Teleport"]
  rows:
    - label: "Zero-inbound recorded browser terminal"
      cells: ["yes", "yes"]
    - label: "Kubernetes, SQL databases & Windows Desktop access"
      cells: ["no", "yes"]
    - label: "Userspace WireGuard P2P mesh (direct traffic free)"
      cells: ["yes", "no"]
    - label: "Container deployment by tag + host security policy"
      cells: ["yes", "no"]
    - label: "Device telemetry, alerts & 32 MiB offline spool"
      cells: ["yes", "no"]
    - label: "Agent upgrade safeguard"
      cells: ["180-second anti-brick automatic rollback watchdog on agent upgrades", "no"]
    - label: "MCP AI integration"
      cells: ["38 built-in host-level edge fleet ops MCP tools + console human approval queue (from Free)", "Enrolls and governs access to external MCP servers via Application Service (RBAC + audit)"]
    - label: "OIDC & SAML 2.0 SSO"
      cells: ["Yes (Business & Enterprise)", "Yes (OIDC, SAML, Active Directory)"]
    - label: "Real-time SIEM audit streaming"
      cells: ["Yes (Business: 3 sinks / Enterprise: 20 sinks — Splunk HEC, Datadog, Elastic NDJSON, Webhook)", "Yes (Event Handler / Enterprise integrations)"]
    - label: "B2B2X Fleet-Scoped customer portals (PG RLS)"
      cells: ["Yes (Pro: 3 custom roles / Business & Enterprise: 25 roles)", "Requires separate clusters or complex RBAC partitioning"]
    - label: "Custom Proxy-Edge HTTPS domains (ACME/BYO TLS)"
      cells: ["Yes (Pro: 2 / Business: 10 / Enterprise: 100)", "Application Access on your cluster domain"]
    - label: "Self-hosted & licensing"
      cells: ["Enterprise on-premises commercial license", "AGPLv3 source + Teleport 16+ Commercial Community License (<100 employees & <$10M ARR, no embedding/reselling); Enterprise commercial"]
    - label: "Pricing model"
      cells: ["Per active device (seats included, archived & P2P free): Free 10; Starter {price:starter:month}/mo (30); Pro {price:scale:month}/mo (100, 3 roles, 2 domains); Business {price:business:month}/mo (300, 25 roles, 10 domains, SSO, 3 SIEM, 99.9% SLA); Enterprise {price:enterprise:year}/yr (1,000)", "Community self-hosted free within license limits; Cloud & Enterprise priced by MAU (Monthly Active Users) + TPR (Total Protected Resources) and identity tier"]
  link:
    path: "/compare"
    text: "See all comparisons"

sources:
  - { title: "Teleport documentation overview", url: "https://goteleport.com/docs/" }
  - { title: "Teleport pricing (MAU & TPR)", url: "https://goteleport.com/pricing/" }
  - { title: "Teleport Application Access & MCP enrollment", url: "https://goteleport.com/docs/enroll-resources/application-access/" }
  - { title: "Teleport Database Access", url: "https://goteleport.com/docs/enroll-resources/database-access/" }
  - { title: "Teleport Kubernetes Access", url: "https://goteleport.com/docs/enroll-resources/kubernetes-access/" }
  - { title: "Teleport Server Access & session recording", url: "https://goteleport.com/docs/enroll-resources/server-access/" }
  - { title: "Teleport Single Sign-On (OIDC / SAML)", url: "https://goteleport.com/docs/admin-guides/access-controls/sso/" }
  - { title: "Teleport repository LICENSE (AGPLv3)", url: "https://github.com/gravitational/teleport/blob/master/LICENSE" }
  - { title: "Teleport legal & Community License terms", url: "https://goteleport.com/legal/" }

how:
  id: "evaluate"
  eyebrow: "How to evaluate"
  title: "Test Atoloa beside Teleport on one edge site"
  lead: "Atoloa runs purely in outbound userspace and installs without touching Teleport agents, SSH keys, or kernel routes."
  steps:
    - title: "Enroll one Linux edge node"
      text: "Create a free workspace with Google or GitHub OAuth (10 active devices, no credit card) and install the single static binary with a claim token."
      codeTitle: "device · root"
      code:
        - '<span class="p">$</span> curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | <span class="nowrap">CLAIM_TOKEN=<span class="s">&lt;token&gt;</span> sh</span>'
    - title: "Turn on ops & Proxy-Edge"
      text: "Open the recorded browser terminal, tail live journald logs, deploy a container by tag, and generate an SSO-gated Proxy-Edge HTTPS URL for the device's web UI."
    - title: "Scope a customer portal"
      text: "Start B2B2X on Pro ({price:scale:month}/mo: 3 custom roles, PG 16 RLS fleet portal, 2 custom domains) or upgrade to Business ({price:business:month}/mo: 25 roles, 10 domains, OIDC/SAML SSO, 3 SIEM sinks)."

faq:
  - q: "Should we replace Teleport with Atoloa?"
    a: "Keep Teleport for Kubernetes, SQL databases, Windows Desktop access, external MCP server governance, and cloud identity workflows. Use Atoloa for remote Linux edge fleets, robots, gateways, and AI boxes that need container rollouts, telemetry, offline buffering, P2P WireGuard, 38 built-in host MCP tools, and B2B2X customer portals in one agent."
  - q: "How does Teleport's MCP support differ from Atoloa's?"
    a: "Teleport acts as an identity-aware access gateway that enrolls, filters, and audits calls to external MCP servers you already operate. Atoloa ships 38 built-in host-level edge fleet operations MCP tools (container deployments, logs, commands, shadow state, tenant-scoped PromQL) directly over OAuth 2.1 with a console human approval queue included on Free."
  - q: "Does Atoloa support Enterprise SSO, SIEM, and B2B2X portals?"
    a: "Yes. Pro ({price:scale:month}/mo) opens starter B2B2X with 3 custom RBAC roles, PostgreSQL 16 RLS Fleet-Scoped portals, and 2 custom Proxy-Edge domains. Business ({price:business:month}/mo) expands to 25 custom roles, 10 custom domains, OIDC & SAML 2.0 SSO (DNS-verified domains, JIT provisioning, enforce-SSO), 3 real-time SIEM sinks (Splunk HEC, Datadog, Elastic NDJSON, HMAC webhooks), dedicated relay, and 99.9% SLA."
  - q: "How does Atoloa handle device identity and post-quantum security?"
    a: "Each agent generates `ML-DSA-65` (NIST FIPS 204) post-quantum keys locally on-device, authenticates over outbound-only mTLS 1.3 with `X25519MLKEM768` using 90-day CRL-checked certificates, and negotiates hybrid `X25519 + ML-KEM-768` WireGuard data sessions."
---

## The short version

Teleport and Atoloa both eliminate open inbound SSH ports, record interactive sessions, and ship enterprise SSO and audit exports. The difference is what problem each platform was designed to solve.

**Teleport** is an identity-native access plane for cloud engineering teams securing Kubernetes clusters, PostgreSQL/MySQL databases, Windows desktops, internal web apps, and external MCP servers — priced on Cloud and Enterprise via usage-based MAU (Monthly Active Users) + TPR (Total Protected Resources).

**Atoloa** is an edge fleet control plane for teams operating physical or remote Linux machines behind NAT — and teams delivering those machines to paying customers as isolated B2B2X portals with predictable per-active-device pricing.

## Where Teleport leads

- **Protocol breadth for cloud infrastructure.** Native Kubernetes API, SQL database, Windows Desktop, and Active Directory protocol proxies.
- **External MCP server governance.** Enrolls and proxies third-party stdio/HTTP MCP servers behind short-lived identities and per-tool RBAC.
- **Self-hosted Community Edition.** Available under AGPLv3 source + the Teleport 16+ Commercial Community License (free for personal use and organizations with <100 employees and <$10M ARR; embedding or reselling in commercial products is prohibited).
- **Cloud access-request governance.** Mature multi-stage approval workflows tailored to SREs accessing production cloud accounts.

## Where Atoloa leads

- **Full device operations in one binary.** Container rollouts by tag with dual-enforced Host Security Policies, live logs, CPU/memory/disk/network telemetry, PromQL dashboards, alerts, and a 180-second anti-brick automatic rollback watchdog protecting agent upgrades.
- **Outage resilience.** A 32 MiB on-disk spool buffers telemetry and logs through 4G/Starlink drops and flushes automatically on reconnect.
- **P2P WireGuard mesh.** Direct peer-to-peer paths are 100% free and unmetered, with TCP 443 DERP fallback when UDP is blocked.
- **B2B2X customer delivery from Pro up.** Start on Pro ({price:scale:month}/mo) with 3 custom RBAC roles, PostgreSQL 16 RLS fleet-scoped portals, and 2 CNAME-verified custom Proxy-Edge domains (ACME or BYO TLS); scale on Business ({price:business:month}/mo) to 25 roles, 10 domains, OIDC/SAML 2.0 SSO, 3 SIEM sinks, dedicated relay, and 99.9% SLA.
- **38 built-in host MCP tools on Free.** Connect Claude Code or Cursor via OAuth 2.1 with mutations held in a human approval queue on the permanent Free tier (10 active nodes).
