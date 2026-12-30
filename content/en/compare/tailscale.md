---
title: "Atoloa vs Tailscale"
linkTitle: "Atoloa vs Tailscale"
seoTitle: "Atoloa vs Tailscale: A Mesh VPN, or a Mesh VPN Plus Fleet Operations"
description: "Atoloa and Tailscale both connect machines over WireGuard through NAT. Tailscale is the more complete VPN for people's laptops and phones; Atoloa adds recorded browser terminals, container deployments with host security policies, 38 MCP tools, B2B2X customer portals, and OIDC/SAML SSO on Business+."
icon: "mesh"
weight: 1
aliases:
  - "/vs/tailscale/"
eyebrow: "Atoloa vs Tailscale"
heading: 'Atoloa vs Tailscale: <span class="gradient-text">the same kind of network, a different job</span>'
lead: "Both connect your machines over WireGuard through NAT and fall back to relays when a direct path fails. Tailscale is built around people and their devices: apps on every platform, MagicDNS, packet-level ACLs, and IdP-only sign-in across every tier. Atoloa is built around the machines you operate: userspace WireGuard (with free P2P direct traffic) plus recorded terminals, container deployments with host security policies, 38 guardrailed MCP tools, Proxy-Edge, and B2B2X customer portals."
checked: 2026-12-30

glance:
  title: "At a glance"
  rows:
    - { label: "The network", verdict: "Same foundation", side: "even", text: "WireGuard through NAT, managed relays on fallback; Atoloa P2P direct traffic is 100% free" }
    - { label: "Apps for people", verdict: "Tailscale", side: "them", text: "Clients on every major OS today; Atoloa's desktop and mobile apps are in development" }
    - { label: "Names & packet ACLs", verdict: "Tailscale", side: "them", text: "MagicDNS, packet-level ACLs/grants, and peer relays" }
    - { label: "Fleet ops & AI", verdict: "Atoloa", side: "us", text: "Recorded terminal, containers + host policy, 32 MiB spool, telemetry, logs, alerts & 38 MCP tools" }
    - { label: "B2B2X & Enterprise SSO", verdict: "Atoloa", side: "us", text: "Business+ includes OIDC/SAML 2.0 SSO, PG 16 RLS customer portals, custom Proxy-Edge domains & SIEM" }
    - { label: "Pricing", verdict: "Per device vs seat", side: "even", text: "Atoloa: Free 10 active nodes (archived free), Starter {price:starter:month}/mo; Tailscale: per user" }

pillars:
  eyebrow: "Which one fits"
  title: "Choose by what is on the network"
  lead: "The two overlap on the WireGuard mesh itself. They differ in whether you are connecting employees' devices or operating Linux fleets."
  items:
    - icon: "laptop"
      size: "wide"
      title: "Tailscale fits better when…"
      text: "…the network is mainly for people and the laptops and phones they carry."
      points:
        - "Everyone needs a native app today: Tailscale ships clients for macOS, Windows, Linux, iOS, Android, and more"
        - "You want OS-level MagicDNS names and packet-level ACLs or grants in a policy file"
        - "You want IdP-only sign-in (Entra ID, Okta, OneLogin, custom OIDC) even on entry plans — Atoloa includes OIDC & SAML 2.0 SSO on Business and Enterprise"
        - "You need peer relays or server-to-server mesh traffic between arbitrary cloud hosts"
    - icon: "server"
      size: "wide"
      title: "Atoloa fits better when…"
      text: "…the network is for machines you operate: edge gateways, servers, AI hosts, robots, and field Linux boxes."
      points:
        - "You want a recorded browser terminal, container deployments with host security policies, live logs, telemetry, 32 MiB offline spool, and alerts in one outbound agent"
        - "You want all 38 MCP AI Ops tools via OAuth 2.1 with a console human approval queue on Free forever"
        - "You deliver hardware to paying buyers and need B2B2X Fleet-Scoped customer portals (PostgreSQL 16 RLS), custom Proxy-Edge domains, OIDC/SAML SSO, and SIEM"
        - "You want per-active-device pricing (10 active nodes free, archived devices free, P2P direct traffic free) rather than paying per seat"

compare:
  eyebrow: "Side by side"
  title: "Atoloa and Tailscale, feature by feature"
  lead: "What Tailscale offers comes from Tailscale's own pages; the sources and the date they were checked are listed at the end of this page."
  us: 1
  columns: ["", "Atoloa", "Tailscale"]
  rows:
    - label: "WireGuard mesh through NAT with managed relay fallback"
      cells: ["yes (userspace MeshCore; P2P direct traffic free & unmetered; TCP 443 DERP fallback)", "yes (global Tailscale DERP network)"]
    - label: "Apps for laptops and phones"
      cells: ["In development; today the browser console, plus `atoloa-cli` on Linux, macOS, and Windows", "macOS, Windows, Linux, iOS, Android, and more"]
    - label: "How people sign in"
      cells: ["Google, GitHub, or email/password (two-factor required for password admins); Enterprise OIDC & SAML 2.0 SSO (JIT & enforce-SSO) on Business & Enterprise", "Through an identity provider (Google, Microsoft, GitHub, Apple, Okta, OneLogin, or OIDC); no Tailscale passwords"]
    - label: "Automatic OS-level DNS names (MagicDNS)"
      cells: ["no (reference devices by name in the console and `atoloa-cli`)", "yes"]
    - label: "Network & fleet access policy"
      cells: ["Custom RBAC (up to 25 roles) + B2B2X Fleet-Scoped customer portals (PG 16 RLS) on Business+; per-device port filtering via `ATOLOA_WG_MESHCORE_EXPORTS`", "ACLs and grants in a policy file, with tags"]
    - label: "Unattended enrollment"
      cells: ["Single-use claim tokens and reusable fleet enrollment tokens (new workspaces auto-create a Default Mesh)", "Auth keys"]
    - label: "Browser terminal"
      cells: ["Recorded browser terminal (`asciicast v2`) by role over the agent's outbound mTLS connection, zero SSH setup", "SSH console in the admin console, for admins, on machines set up for Tailscale SSH"]
    - label: "Share a local web service at an HTTPS address"
      cells: ["Proxy-Edge HTTPS URLs (public, workspace SSO, or email allowlist): temp ≤24h (2 ports) Free, permanent Starter+, custom domains (ACME/BYO TLS: 10 Business / 100 Enterprise)", "Funnel publishes it to anyone; Serve shares it inside your tailnet"]
    - label: "Container deployments & host security policies"
      cells: ["yes (deploy by tag, pre-pull restart protection, dual-enforced tenant+app `/dev`, bind-mount & host-network allowlists)", "Not on Tailscale's feature list; the Tailscale client can update itself"]
    - label: "Device telemetry, logs, offline spool & alerts"
      cells: ["CPU, memory, disk, and network (shortest interval: 60s Free, 30s Starter, 10s Pro+); 32 MiB offline spool; journald/file logs; PromQL dashboards; email, Slack, or webhook alerts", "Network metrics, flow logs, and audit logs; webhooks for tailnet events"]
    - label: "MCP AI Ops with human approval queue"
      cells: ["yes (all 38 tools via OAuth 2.1 on Free with human approval; autonomous policies Starter+)", "No built-in fleet MCP operations plane"]
    - label: "Real-time SIEM audit streaming"
      cells: ["yes (Splunk HEC, Datadog, Elastic NDJSON, HMAC webhooks on Business+)", "Audit log streaming on Enterprise"]
    - label: "Agent upgrade safeguard"
      cells: ["180-second agent upgrade rollback watchdog", "Client auto-updates"]
    - label: "Pricing model"
      cells: ["Per active device: Free 10 active nodes (archived free, P2P free); Starter {price:starter:month}/mo (30, 5 seats, add-on {addon:starter}); Pro {price:scale:month}/mo (100, 15 seats, add-on {addon:scale}); Business {price:business:month}/mo (300, 40 seats, add-on {addon:business}); Enterprise {price:enterprise:year}/yr (1,000)", "Per user (seat): user devices unlimited; tagged servers and devices beyond an included allowance are charged each"]
  link:
    path: "/solutions/mesh-networking"
    text: "Atoloa's mesh networking in detail"

sources:
  - { title: "Tailscale pricing", url: "https://tailscale.com/pricing" }
  - { title: "Tailscale: install on each platform", url: "https://tailscale.com/docs/install" }
  - { title: "Tailscale: supported identity providers", url: "https://tailscale.com/docs/integrations/identity" }
  - { title: "Tailscale: MagicDNS", url: "https://tailscale.com/docs/features/magicdns" }
  - { title: "Tailscale: access control with ACLs", url: "https://tailscale.com/docs/features/access-control/acls" }
  - { title: "Tailscale: grants", url: "https://tailscale.com/docs/features/access-control/grants" }
  - { title: "Tailscale: auth keys", url: "https://tailscale.com/docs/features/access-control/auth-keys" }
  - { title: "Tailscale SSH Console", url: "https://tailscale.com/docs/features/tailscale-ssh/tailscale-ssh-console" }
  - { title: "Tailscale: client metrics", url: "https://tailscale.com/docs/reference/tailscale-client-metrics" }
  - { title: "Tailscale: network flow logs", url: "https://tailscale.com/docs/features/logging/network-flow-logs" }
  - { title: "Tailscale: configuration audit logs", url: "https://tailscale.com/docs/features/logging/audit-logging" }
  - { title: "Tailscale: webhooks", url: "https://tailscale.com/docs/features/webhooks" }
  - { title: "Tailscale: DERP relay servers", url: "https://tailscale.com/docs/reference/derp-servers" }
  - { title: "Tailscale: peer relays", url: "https://tailscale.com/docs/features/peer-relay" }
  - { title: "Tailscale Funnel", url: "https://tailscale.com/docs/features/tailscale-funnel" }
  - { title: "Tailscale: custom coordination servers (Headscale)", url: "https://tailscale.com/docs/how-to/set-up-custom-coordination-server" }
  - { title: "Tailscale: exit nodes", url: "https://tailscale.com/docs/features/exit-nodes" }

faq:
  - q: "Should I switch from Tailscale to Atoloa?"
    a: "Switch if your network is mostly machines you operate and you would otherwise stitch together separate tools for terminal access, container deployments, monitoring, customer portals, and AI ops. Stay with Tailscale if it is mainly a VPN for people's laptops and phones: Atoloa's desktop and mobile apps are still in development. See [Atoloa as a Tailscale alternative](/solutions/mesh-networking/)."
  - q: "Does Atoloa use Tailscale?"
    a: "Not the service: Atoloa runs its own control plane and relays, and you don't need a Tailscale account. Its network engine builds on open-source components that Tailscale publishes — `wireguard-go` and NAT-traversal code — which is why both punch through NAT cleanly."
  - q: "Does Atoloa have MagicDNS or exit nodes?"
    a: "Atoloa supports exit nodes (`0.0.0.0/0` and `::/0`) on its WireGuard mesh, controlled per network and peer in the console. It does not yet offer OS-level automatic DNS name resolution (MagicDNS) — you reference devices by name inside the console and `atoloa-cli`. If you need MagicDNS across every laptop and phone today, Tailscale is the better choice."
  - q: "Does Atoloa support enterprise single sign-on, such as Okta or Microsoft Entra ID?"
    a: "Yes. Business and Enterprise include OIDC & SAML 2.0 SSO with DNS-verified email domains, JIT role provisioning, and optional strict enforce-SSO mode. Self-serve plans support Google, GitHub, and email/password (with required two-factor sign-in for password admins)."
  - q: "Can I self-host Atoloa, the way people self-host Headscale?"
    a: "Atoloa is a managed cloud service, with optional self-hosted on-premises commercial licensing on Enterprise annual contracts. Tailscale's own coordination server is closed source; Headscale is an independent, community-maintained implementation of it."
  - q: "How does pricing compare?"
    a: "Tailscale charges per user (seat): people's own devices are unlimited, and tagged servers beyond an included allowance are charged separately. Atoloa charges per active device (archived devices free, P2P direct traffic free) with seats included: Free covers 10 active devices and 2 seats (all 6 plugins + 38 MCP tools), Starter is {price:starter:month}/month for 30 devices and 5 seats (add-on {addon:starter}/device), Pro is {price:scale:month}/month for 100 devices and 15 seats (add-on {addon:scale}/device), Business is {price:business:month}/month for 300 devices and 40 seats (OIDC/SAML SSO, B2B2X customer portals, 10 custom Proxy-Edge domains, 3 SIEM sinks), and Enterprise is {price:enterprise:year}/year for 1,000 devices."
---

## The short version

Tailscale and Atoloa build the same kind of network: WireGuard between your
machines, hole punching through NAT and CGNAT, and managed relays when a direct
path fails. Neither asks you to run a server.

Tailscale is the more complete VPN for people. It has apps on every major
platform, MagicDNS names for every device, a packet-level policy language for
access, and IdP-only sign-in starting from its entry plans.

Atoloa is narrower as an employee VPN today, but it operates the machines on the
network end to end: recorded browser terminals, container deployments with host
security policies, 38 guardrailed MCP AI Ops tools, Proxy-Edge with custom
domains, B2B2X customer portals, telemetry, logs, and alerts — under one set of
roles and one append-only audit log.

## Where Tailscale is ahead

- **Apps.** Mature clients for macOS, Windows, Linux, iOS, Android, and more.
  Atoloa's desktop and mobile apps are in development; today you work from the
  browser console and `atoloa-cli`.
- **Names.** MagicDNS gives every device an OS-level hostname. Atoloa does not
  offer automatic DNS name resolution yet.
- **Packet-level policy.** ACLs and grants in a policy file, with tags. Atoloa
  focuses on workspace RBAC, B2B2X fleet-scoped portals (PostgreSQL 16 RLS),
  and per-device port filtering via `ATOLOA_WG_MESHCORE_EXPORTS`.
- **IdP-only sign-in on entry tiers.** Tailscale delegates sign-in exclusively
  to an identity provider across all tiers. Atoloa supports Google, GitHub, and
  email/password on self-serve plans, and includes full Enterprise OIDC & SAML
  2.0 SSO (with DNS-verified domains, JIT provisioning, and enforce-SSO mode) on
  Business and Enterprise.
- **More VPN-centric features.** Peer relays let your own devices relay traffic
  for others, and Serve shares HTTPS services inside your tailnet with automatic
  certificates.

## What Atoloa adds

- **Recorded browser terminal.** Open a role-gated WebSocket shell over the
  agent's outbound mTLS connection with `asciicast v2` session recording and no
  SSH setup on the device.
- **Container deployments & Host Security Policies.** Deploy container images by
  tag — agents pre-pull the new image before stopping the old container and
  restart the old one if startup fails. Dual-enforced tenant and application
  Host Security Policies let admins explicitly allowlist host networking, bind
  mounts, and `/dev` paths without sacrificing fleet isolation.
- **38 MCP AI Ops tools on Free.** Connect Claude Code or Cursor via OAuth 2.1
  (RFC 9728). Every plan including Free unlocks all 38 tools; mutating actions
  wait in the console human approval queue on Free, with configurable autonomous
  policies from Starter up.
- **Proxy-Edge & B2B2X customer portals.** Publish revocable HTTPS links behind
  workspace SSO or email allowlists (temp ≤24h / 2 ports on Free, permanent on
  Starter+). Business and Enterprise add CNAME-verified custom Proxy-Edge
  domains (ACME or BYO TLS), PostgreSQL 16 RLS Fleet-Scoped customer portals,
  OIDC/SAML 2.0 SSO, and real-time SIEM audit streaming.
- **Telemetry, logs, 32 MiB spool & 180s watchdog.** Configurable CPU, memory,
  disk, and network telemetry (shortest interval: 60s Free, 30s Starter, 10s
  Pro+), PromQL dashboards, live journald/file log tail, email/Slack/webhook
  alerts, a 32 MiB on-disk offline spool, and a 180-second agent upgrade
  rollback watchdog.

## Using both

Because the two overlap only on the network, many teams keep Tailscale for
employees' laptops and phones while running Atoloa on the Linux servers,
gateways, robots, and AI hosts they operate and deliver to customers.
