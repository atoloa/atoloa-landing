---
title: "Atoloa vs Teleport"
linkTitle: "Atoloa vs Teleport"
seoTitle: "Atoloa vs Teleport: Edge Fleet Control Plane vs Identity Access Plane"
description: "Teleport governs human access to cloud infrastructure, Kubernetes, and databases. Atoloa runs Linux edge fleets behind NAT with userspace WireGuard mesh, container rollouts, 32 MiB offline telemetry spool, 38 MCP tools, and B2B2X customer portals. Side-by-side comparison with dated sources."
icon: "shield"
weight: 2
aliases:
  - "/vs/teleport/"
eyebrow: "Atoloa vs Teleport"
heading: 'Atoloa vs Teleport: <span class="gradient-text">fleet operations, or infrastructure identity access</span>'
lead: "Teleport is built for short-lived certificates and privileged access across cloud servers, Kubernetes clusters, databases, and Windows desktops. Atoloa is built for operating distributed Linux edge fleets behind CGNAT — combining mesh networking, recorded browser terminals, container rollouts with host security policies, 32 MiB offline telemetry spool, 38 guardrailed MCP tools, and B2B2X customer portals."
checked: 2026-12-30

glance:
  title: "At a glance"
  rows:
    - { label: "Best fit", verdict: "Different layers", side: "even", text: "Teleport for cloud/K8s/DB access governance; Atoloa for remote Linux fleets & B2B2X hardware delivery" }
    - { label: "K8s & DB access", verdict: "Teleport", side: "them", text: "Native Kubernetes, PostgreSQL/MySQL/MongoDB, and Windows Desktop protocol proxies" }
    - { label: "Edge fleet ops", verdict: "Atoloa", side: "us", text: "Container rollouts, host security allowlists, 180s agent watchdog, telemetry, logs & alerts" }
    - { label: "Weak-link resilience", verdict: "Atoloa", side: "us", text: "32 MiB on-disk offline spool + userspace WireGuard mesh + free P2P direct traffic" }
    - { label: "B2B2X portals", verdict: "Atoloa", side: "us", text: "PostgreSQL 16 RLS fleet-scoped customer portals + custom Proxy-Edge domains (ACME/BYO)" }
    - { label: "Enterprise SSO", verdict: "Both", side: "even", text: "Teleport offers SAML/OIDC/AD; Atoloa includes OIDC & SAML 2.0 SSO on Business+" }
    - { label: "Pricing", verdict: "Per device vs seats", side: "even", text: "Atoloa: Free 10 active nodes, Starter {price:starter:month}/mo; Teleport: Identity/Access plans" }

pillars:
  eyebrow: "Which one fits"
  title: "Choose by whether you govern cloud databases or run edge fleets"
  lead: "Both eliminate exposed SSH ports and record sessions — the difference lies in everything that happens after the connection is open."
  items:
    - icon: "shield"
      size: "wide"
      title: "Teleport fits better when…"
      text: "…your primary problem is zero-trust access to cloud infrastructure."
      points:
        - "Engineers need short-lived certificates for Kubernetes APIs, PostgreSQL/MySQL databases, and Windows desktops"
        - "You require deep identity governance, Access Requests workflows, and hardware-key WebAuthn policies across cloud orgs"
        - "You already operate separate container deployment, metrics, log collection, and alerting stacks"
        - "You want an open-source Community Edition specifically for privileged access"
    - icon: "server"
      size: "wide"
      title: "Atoloa fits better when…"
      text: "…you run distributed Linux boxes, robots, gateways, or AI hosts behind NAT."
      points:
        - "You need container rollouts, live journald/file logs, telemetry, alerts, and 32 MiB offline spool alongside the terminal"
        - "Devices sit behind 4G/Starlink CGNAT and benefit from a userspace WireGuard mesh with free P2P direct traffic"
        - "You ship hardware to multiple enterprise buyers and need isolated B2B2X Fleet-Scoped customer portals"
        - "You want all 38 MCP AI Ops tools with a console human approval queue on Free forever"

compare:
  eyebrow: "Side by side"
  title: "Atoloa and Teleport, feature by feature"
  lead: "Teleport facts are drawn from official Teleport documentation and pricing pages checked on the date below."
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
    - label: "180s agent upgrade rollback watchdog"
      cells: ["yes", "no"]
    - label: "MCP AI Ops with console human approval queue"
      cells: ["yes (all 38 tools from Free)", "Teleport MCP Server (access governance)"]
    - label: "OIDC & SAML 2.0 SSO"
      cells: ["yes (Business & Enterprise)", "yes (OIDC, SAML, Active Directory)"]
    - label: "Real-time SIEM audit streaming"
      cells: ["yes (Splunk, Datadog, Elastic, Webhook on Business+)", "yes (Event Handler / Enterprise integrations)"]
    - label: "B2B2X Fleet-Scoped customer portals (PG RLS)"
      cells: ["yes (Business & Enterprise)", "Requires separate clusters / complex RBAC roles"]
    - label: "Custom Proxy-Edge HTTPS domains (ACME/BYO TLS)"
      cells: ["yes (10 Business / 100 Enterprise)", "Application Access on your cluster domain"]
    - label: "Self-hosted deployment"
      cells: ["Enterprise on-premises commercial license", "Community Edition (open source) & Enterprise"]
    - label: "Pricing model"
      cells: ["Free 10 active nodes (archived free, P2P free); Starter {price:starter:month}/mo (30); Pro {price:scale:month}/mo (100); Business {price:business:month}/mo (300); Enterprise {price:enterprise:year}/yr (1,000)", "Community self-hosted free; Cloud & Enterprise priced by usage/resources & identity features"]
  link:
    path: "/compare"
    text: "See all comparisons"

sources:
  - { title: "Teleport documentation overview", url: "https://goteleport.com/docs/" }
  - { title: "Teleport pricing", url: "https://goteleport.com/pricing/" }
  - { title: "Teleport Application Access", url: "https://goteleport.com/docs/enroll-resources/application-access/" }
  - { title: "Teleport Database Access", url: "https://goteleport.com/docs/enroll-resources/database-access/" }
  - { title: "Teleport Kubernetes Access", url: "https://goteleport.com/docs/enroll-resources/kubernetes-access/" }
  - { title: "Teleport Server Access & session recording", url: "https://goteleport.com/docs/enroll-resources/server-access/" }
  - { title: "Teleport Single Sign-On (OIDC / SAML)", url: "https://goteleport.com/docs/admin-guides/access-controls/sso/" }

how:
  id: "evaluate"
  eyebrow: "How to evaluate"
  title: "Test Atoloa beside Teleport on one edge site"
  lead: "Atoloa runs purely in outbound userspace and installs without touching Teleport agents, SSH keys, or kernel routes."
  steps:
    - title: "Enroll one Linux edge node"
      text: "Create a free workspace (10 active devices, no credit card) and install the single static binary with a claim token."
      codeTitle: "device · root"
      code:
        - '<span class="p">$</span> curl -fsSL {console}<wbr>/api/v1/<wbr>agent/install.sh | <span class="nowrap">CLAIM_TOKEN=<span class="s">&lt;token&gt;</span> sh</span>'
    - title: "Turn on ops & Proxy-Edge"
      text: "Open the recorded browser terminal, tail live journald logs, deploy a container by tag, and generate an SSO-gated Proxy-Edge HTTPS URL for the device's web UI."
    - title: "Scope a customer portal"
      text: "On Business+, assign a customer user to a single fleet scope (PostgreSQL 16 RLS) and verify they can operate only their own devices via your custom domain."

faq:
  - q: "Should we replace Teleport with Atoloa?"
    a: "Keep Teleport for Kubernetes, SQL databases, Windows Desktop access, and cloud identity workflows. Use Atoloa for remote Linux edge fleets, robots, gateways, and AI boxes that need container rollouts, telemetry, offline buffering, P2P WireGuard, and B2B2X customer portals in one agent."
  - q: "Does Atoloa support Enterprise SSO and SIEM like Teleport?"
    a: "Yes. Business and Enterprise include OIDC & SAML 2.0 SSO with DNS-verified email domains, JIT provisioning, and optional strict enforce-SSO mode, plus real-time SIEM audit streaming to Splunk HEC, Datadog, Elastic NDJSON, and HMAC-signed webhooks."
  - q: "How does Atoloa handle device identity?"
    a: "Each agent generates ML-DSA-65 (NIST FIPS 204) post-quantum keys locally on-device and authenticates over outbound-only mTLS 1.3 using 90-day certificates checked against a CRL on every handshake."
---

## The short version

Teleport and Atoloa both eliminate open inbound SSH ports, record interactive sessions, and ship enterprise SSO and audit exports. The difference is what problem each platform was designed to solve.

**Teleport** is an identity-native access plane for cloud engineering teams securing Kubernetes clusters, PostgreSQL/MySQL databases, Windows desktops, and internal web apps.

**Atoloa** is an edge fleet control plane for teams operating physical or remote Linux machines behind NAT — and teams delivering those machines to paying customers as isolated B2B2X portals.

## Where Teleport leads

- **Protocol breadth for cloud infrastructure.** Native Kubernetes API, SQL database, Windows Desktop, and Active Directory protocol proxies.
- **Open-source self-hosted Community Edition.** Ideal if you want an Apache-licensed privileged access gateway you run yourself.
- **Cloud access-request governance.** Mature multi-stage approval workflows tailored to SREs accessing production cloud accounts.

## Where Atoloa leads

- **Full device operations in one binary.** Container rollouts by tag with dual-enforced Host Security Policies, live logs, CPU/memory/disk/network telemetry, PromQL dashboards, alerts, and a 180-second agent upgrade watchdog.
- **Outage resilience.** A 32 MiB on-disk spool buffers telemetry and logs through 4G/Starlink drops and flushes automatically on reconnect.
- **P2P WireGuard mesh.** Direct peer-to-peer paths are 100% free and unmetered, with TCP 443 DERP fallback when UDP is blocked.
- **B2B2X customer delivery.** PostgreSQL 16 RLS fleet-scoped customer portals paired with CNAME-verified custom Proxy-Edge domains (ACME or BYO TLS).
- **38 guardrailed MCP tools on Free.** Connect Claude Code or Cursor via OAuth 2.1 with mutations held in a human approval queue on the permanent Free tier (10 active nodes).
