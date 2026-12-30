---
title: "Atoloa vs ZeroTier"
linkTitle: "Atoloa vs ZeroTier"
seoTitle: "Atoloa vs ZeroTier: WireGuard Mesh Plus Fleet Operations, or a Virtual Layer 2 Network"
description: "ZeroTier builds a virtual layer 2 network with its own protocol; Atoloa builds a free-P2P WireGuard mesh and adds recorded browser terminals, containers with host security policies, 38 MCP tools, OIDC/SAML SSO, and B2B2X customer portals. Includes ZeroTier's 2025 controller license change."
icon: "globe"
weight: 7
aliases:
  - "/vs/zerotier/"
eyebrow: "Atoloa vs ZeroTier"
heading: 'Atoloa vs ZeroTier: <span class="gradient-text">a network, or a network you can operate</span>'
lead: "Both connect machines peer to peer through NAT and relay traffic when a direct path fails. ZeroTier emulates a layer 2 Ethernet network with its own protocol and ships clients for almost everything. Atoloa uses userspace WireGuard (with free P2P direct traffic) and adds what you need to operate and deliver fleets: recorded browser terminals, container deployments with host security policies, 32 MiB offline telemetry spool, 38 MCP tools, OIDC/SAML 2.0 SSO, and B2B2X customer portals."
checked: 2026-12-30

glance:
  title: "At a glance"
  rows:
    - { label: "The network", verdict: "Different", side: "even", text: "Atoloa: userspace WireGuard (layer 3, P2P free). ZeroTier: own protocol (layer 2)" }
    - { label: "Clients", verdict: "ZeroTier", side: "them", text: "Desktops, phones, and routers today; Atoloa's desktop and mobile apps are in development" }
    - { label: "Packet rules", verdict: "ZeroTier", side: "them", text: "Flow rules enforced on every device" }
    - { label: "Fleet ops & MCP AI", verdict: "Atoloa", side: "us", text: "Recorded terminal, containers + host policy, 32 MiB spool, telemetry, logs, alerts & 38 MCP tools" }
    - { label: "SSO & B2B2X portals", verdict: "Atoloa", side: "us", text: "Business+ adds OIDC/SAML 2.0 SSO, PG 16 RLS customer portals, custom Proxy-Edge domains & SIEM" }
    - { label: "Pricing", verdict: "Same model", side: "even", text: "Both per device; ZeroTier free is non-commercial; Atoloa Free covers 10 active nodes (archived free), Starter {price:starter:month}/mo" }

pillars:
  eyebrow: "Which one fits"
  title: "Choose by what the network has to carry"
  lead: "If virtual Ethernet networking is the whole job, ZeroTier is a strong choice. If the Linux machines on the network need operating and customer delivery, Atoloa replaces the extra tools."
  items:
    - icon: "globe"
      size: "wide"
      title: "ZeroTier fits better when…"
      text: "…you need a flexible virtual layer 2 network across many kinds of devices."
      points:
        - "You need layer 2: Ethernet bridging, multicast, or non-IP protocols"
        - "Native clients must run today on desktops, phones, and routers such as MikroTik"
        - "You want packet-level rules enforced on every device (flow rules)"
        - "A personal, non-commercial network fits ZeroTier's free plan"
    - icon: "server"
      size: "wide"
      title: "Atoloa fits better when…"
      text: "…the network is for machines you operate: servers, gateways, AI hosts, robots, and field Linux devices."
      points:
        - "You want a recorded browser terminal, container deployments with host security policies, 32 MiB offline telemetry spool, logs, alerts, and 38 MCP tools alongside the mesh"
        - "Userspace WireGuard (free P2P direct traffic, TCP 443 DERP fallback) and routed IP suit you, with a gateway subnet-routing a whole site LAN"
        - "You want SSO-gated Proxy-Edge HTTPS URLs, plus Business+ OIDC/SAML 2.0 SSO, B2B2X customer portals (PG 16 RLS), custom domains, and SIEM streaming"

compare:
  eyebrow: "Side by side"
  title: "Atoloa and ZeroTier, feature by feature"
  lead: "What ZeroTier offers comes from ZeroTier's own pages; the sources and the date they were checked are listed at the end of this page."
  us: 1
  columns: ["", "Atoloa", "ZeroTier"]
  rows:
    - label: "Encrypted peer-to-peer network through NAT"
      cells: ["yes (P2P direct traffic free & unmetered)", "yes"]
    - label: "Protocol"
      cells: ["Userspace WireGuard, routed IP (layer 3)", "ZeroTier's own protocol, emulating a layer 2 Ethernet network"]
    - label: "When a direct path fails"
      cells: ["Atoloa-operated DERP relays over TCP 443 (ciphertext only)", "Root servers run by ZeroTier relay traffic; TCP relay if UDP is blocked"]
    - label: "Apps for laptops and phones"
      cells: ["In development; today the browser console and `atoloa-cli` (Linux, macOS, Windows)", "Windows, macOS, Linux, iOS, and Android, plus routers such as MikroTik and OpenWrt"]
    - label: "Access policy & customer isolation"
      cells: ["Custom RBAC (up to 25 roles) + B2B2X Fleet-Scoped portals (PG 16 RLS) on Business+; per-device port filtering via `ATOLOA_WG_MESHCORE_EXPORTS`", "Flow rules enforced on every device; custom rules on higher plans"]
    - label: "Enterprise single sign-on (SSO)"
      cells: ["Google, GitHub, email/password on self-serve (two-factor required for password admins); OIDC & SAML 2.0 SSO (JIT & enforce-SSO) on Business & Enterprise", "OIDC single sign-on on paid plans"]
    - label: "Proxy-Edge HTTPS URLs & custom domains"
      cells: ["yes (SSO/email-gated HTTPS URLs: temp ≤24h / 2 ports Free, permanent Starter+; 10 custom ACME/BYO domains Business / 100 Enterprise)", "no"]
    - label: "Terminal, containers + host policy, telemetry, 32 MiB spool & 38 MCP tools"
      cells: ["yes (all built into one outbound agent + 180s agent watchdog + Business+ SIEM streaming)", "ZeroTier's docs state it supplies no monitoring dashboard; the network is managed via UI, CLI, API, and webhooks"]
    - label: "Self-hosting"
      cells: ["Enterprise on-premises commercial licensing", "Source-available controller, free for non-commercial use only; self-hosted and air-gapped deployments on Enterprise"]
    - label: "Pricing model"
      cells: ["Per active device: Free 10 active nodes (archived free, P2P free); Starter {price:starter:month}/mo (30, 5 seats); Pro {price:scale:month}/mo (100, 15 seats); Business {price:business:month}/mo (300, 40 seats); Enterprise {price:enterprise:year}/yr (1,000)", "Per device; free plan is for personal, non-commercial use"]
  link:
    path: "/solutions/mesh-networking"
    text: "Atoloa's mesh networking in detail"

sources:
  - { title: "ZeroTier pricing", url: "https://www.zerotier.com/pricing/" }
  - { title: "ZeroTier: protocol", url: "https://docs.zerotier.com/protocol/" }
  - { title: "ZeroTier: relays", url: "https://docs.zerotier.com/relay/" }
  - { title: "ZeroTier: what is a controller", url: "https://docs.zerotier.com/what-is-a-controller/" }
  - { title: "ZeroTier One release notes (1.16.0 licence change)", url: "https://github.com/zerotier/ZeroTierOne/blob/main/RELEASE-NOTES.md" }
  - { title: "ZeroTier: platform compatibility", url: "https://docs.zerotier.com/compatibility/" }
  - { title: "ZeroTier: flow rules", url: "https://docs.zerotier.com/rules/" }
  - { title: "ZeroTier: metrics and monitoring", url: "https://docs.zerotier.com/metrics-monitoring/" }

faq:
  - q: "Should I switch from ZeroTier to Atoloa?"
    a: "Switch if your network is mostly machines you operate and you would otherwise add separate tools for terminal access, container deployments, telemetry, alerts, customer portals, and AI ops. Stay with ZeroTier if you need layer 2 Ethernet bridging, or native clients on every laptop, phone, and router today: Atoloa's desktop and mobile apps are still in development. See [Atoloa's mesh networking](/solutions/mesh-networking/)."
  - q: "Does ZeroTier use WireGuard?"
    a: "No. ZeroTier uses its own protocol and emulates a layer 2 Ethernet network. Atoloa uses userspace WireGuard (with hybrid `X25519 + ML-KEM-768` key exchange) and routes IP."
  - q: "Does Atoloa support layer 2 or Ethernet bridging?"
    a: "No. Atoloa routes IP over WireGuard. A Linux or OpenWrt gateway can subnet-route a whole site LAN onto the mesh, but Atoloa doesn't bridge Ethernet or carry multicast. If you need layer 2, ZeroTier fits better."
  - q: "Is ZeroTier's network controller still open source?"
    a: "Since ZeroTier One 1.16.0 (August 2025) the network controller is source-available and free for non-commercial use only; commercial use needs a separate license, and ZeroTier lists self-hosted and air-gapped deployments under its Enterprise plan. The ZeroTier One agent itself remains under the MPL-2.0 license."
  - q: "Can I self-host Atoloa?"
    a: "Atoloa is a managed cloud service; self-hosted on-premises commercial licensing is available on Enterprise annual contracts."
  - q: "How does pricing compare?"
    a: "Both charge per device. ZeroTier's free plan is for personal, non-commercial use, and commercial use starts on a paid plan. Atoloa Free covers 10 active devices (archived free, P2P direct traffic free) and 2 seats forever with no credit card; Starter is {price:starter:month}/month for 30 devices and 5 seats, Pro is {price:scale:month}/month for 100 devices and 15 seats, Business is {price:business:month}/month for 300 devices and 40 seats (OIDC/SAML SSO, B2B2X portals, 10 custom Proxy-Edge domains, 3 SIEM sinks), and Enterprise is {price:enterprise:year}/year for 1,000 devices — including the recorded terminal, containers, telemetry, alerts, and all 38 MCP tools."
---

## The short version

ZeroTier and Atoloa both put your machines on one encrypted network that works
through NAT, with relays when two peers can't reach each other directly.

ZeroTier is a general-purpose virtual network. It speaks its own protocol,
emulates a layer 2 Ethernet network, and runs on desktops, phones, and routers.

Atoloa is a userspace WireGuard control plane built for machines you operate.
Next to the mesh (with free P2P direct traffic), you get recorded browser
terminals, container deployments with dual-enforced host security policies,
32 MiB offline telemetry spool, alerts, SSO Proxy-Edge, all 38 MCP AI Ops tools,
and Business+ OIDC/SAML 2.0 SSO, B2B2X customer portals, and SIEM streaming.

## Where ZeroTier is ahead

- **Layer 2.** Ethernet bridging, multicast, and non-IP protocols work on a
  ZeroTier network. Atoloa routes IP (layer 3) only.
- **Clients everywhere.** Native apps for Windows, macOS, Linux, iOS, Android,
  Docker, and routers such as MikroTik and OpenWrt. Atoloa's desktop and mobile
  apps are in development.
- **Packet-level flow rules.** Flow rules are enforced by sender and receiver
  on every node. Atoloa focuses on workspace RBAC, B2B2X fleet-scoped portals
  (PostgreSQL 16 RLS), and per-device port filtering via
  `ATOLOA_WG_MESHCORE_EXPORTS`.

## What Atoloa adds

- **Recorded browser terminal.** Role-gated WebSocket shell over the agent's
  outbound mTLS connection with `asciicast v2` session recording.
- **Container deployments & Host Security Policies.** Deploy container images by
  tag (pre-pulling before stopping the old container and restarting the old one
  on failure), with dual-enforced tenant and app allowlists for host networking,
  bind mounts, and `/dev` paths.
- **Telemetry, logs, 32 MiB spool & 180s watchdog.** Configurable CPU, memory,
  disk, and network telemetry (shortest interval: 60s Free, 30s Starter, 10s
  Pro+), PromQL dashboards, journald/file logs, email/Slack/webhook alerts,
  a 32 MiB on-disk offline spool, and a 180-second agent upgrade rollback
  watchdog.
- **MCP AI Ops, SSO Proxy-Edge & B2B2X portals.** All 38 MCP tools via OAuth 2.1
  with human approval on Free; SSO-gated Proxy-Edge URLs; plus Business+
  OIDC/SAML 2.0 SSO, custom Proxy-Edge domains (ACME/BYO TLS), PostgreSQL 16 RLS
  customer portals, and real-time SIEM streaming.

## About ZeroTier's licenses

In August 2025, ZeroTier One 1.16.0 moved the network controller to a
source-available license that allows non-commercial use only; the default
binaries no longer include it. The agent that runs on each device stays
open source under MPL-2.0. If you planned to run your own controller for a
business, check ZeroTier's terms first.
