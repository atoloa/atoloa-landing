---
title: "Atoloa vs ZeroTier"
linkTitle: "Atoloa vs ZeroTier"
seoTitle: "Atoloa vs ZeroTier: WireGuard Fleet Ops vs Layer 2 VPN"
description: "Compare Atoloa vs ZeroTier: L2 Ethernet vs WireGuard mesh (10 commercial nodes free), recorded terminals, containers, 38 MCP tools, and 1.16.0 license."
date: 2026-09-15
lastmod: 2026-12-30
icon: "globe"
weight: 7
aliases:
  - "/vs/zerotier/"
eyebrow: "Atoloa vs ZeroTier"
heading: 'Atoloa vs ZeroTier: <span class="gradient-text">a network, or a network you can operate</span>'
lead: "Both connect machines peer to peer through NAT and relay traffic when a direct path fails. ZeroTier emulates a layer 2 Ethernet network with its own protocol and restricts its 10-device free tier to non-commercial use. Atoloa uses userspace WireGuard (10 active devices free forever including commercial use, P2P traffic free) and adds recorded browser terminals, container host security policies, 32 MiB offline spool, 38 MCP tools, and B2B2X customer portals from Pro up."
checked: 2026-12-30

glance:
  title: "At a glance"
  rows:
    - { label: "The network", verdict: "Different", side: "even", text: "Atoloa: userspace WireGuard (layer 3, P2P free). ZeroTier: own protocol (layer 2 Ethernet)" }
    - { label: "Clients", verdict: "ZeroTier", side: "them", text: "Desktops, phones, and routers (MikroTik/OpenWrt) today; Atoloa desktop/mobile apps are in development" }
    - { label: "Packet rules", verdict: "ZeroTier", side: "them", text: "Flow rules enforced on every device" }
    - { label: "Fleet ops & 38 MCP", verdict: "Atoloa", side: "us", text: "Recorded terminal, containers + host policy, 180s anti-brick rollback watchdog, 32 MiB spool, telemetry, logs, alerts & 38 MCP tools" }
    - { label: "B2B2X & Enterprise", verdict: "Atoloa", side: "us", text: "Pro ({price:scale:month}/mo) starts B2B2X (3 roles, 2 custom domains); Business ({price:business:month}/mo) adds 25 roles, 10 domains, OIDC/SAML SSO, 3 SIEM sinks & 99.9% SLA" }
    - { label: "Pricing & free tier", verdict: "Atoloa (commercial free)", side: "us", text: "Atoloa Free: 10 active nodes forever & commercial OK (Starter {price:starter:month}/mo, Pro {price:scale:month}/mo); ZeroTier Free: tightened to 10 non-commercial devices, Essential $18/mo, Scale $179/mo" }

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
        - "A personal, non-commercial network fits ZeroTier's 10-device free plan"
    - icon: "server"
      size: "wide"
      title: "Atoloa fits better when…"
      text: "…the network is for machines you operate: servers, gateways, AI hosts, robots, and field Linux devices."
      points:
        - "You want 10 active devices free forever including commercial use (archived devices free, P2P direct traffic free), with recorded browser terminals, containers + host security policies, 32 MiB offline spool, alerts, and 38 MCP tools"
        - "Userspace WireGuard (full-stack post-quantum, TCP 443 DERP fallback) and routed IP suit you, with a Linux/OpenWrt gateway subnet-routing a whole site LAN"
        - "You want SSO-gated Proxy-Edge HTTPS URLs plus B2B2X customer portals starting on Pro ({price:scale:month}/mo: 3 roles, 2 custom domains) and scaling on Business ({price:business:month}/mo: 25 roles, 10 domains, OIDC/SAML SSO, 3 SIEM sinks, dedicated relay, 99.9% SLA)"

compare:
  eyebrow: "Side by side"
  title: "Atoloa and ZeroTier, feature by feature"
  lead: "What ZeroTier offers comes from ZeroTier's own pages; the sources and the date they were checked are listed at the end of this page."
  us: 1
  columns: ["", "Atoloa", "ZeroTier"]
  rows:
    - label: "Encrypted peer-to-peer network through NAT"
      cells: ["Yes (P2P direct traffic free & unmetered)", "yes"]
    - label: "Protocol"
      cells: ["Userspace WireGuard (full-stack PQC: `ML-DSA-65` + TLS 1.3 `X25519MLKEM768` + `ML-KEM-768`), routed IP (layer 3)", "ZeroTier's own protocol, emulating a layer 2 Ethernet network"]
    - label: "When a direct path fails"
      cells: ["Atoloa-operated DERP relays over TCP 443 (ciphertext only)", "Root servers run by ZeroTier relay traffic; TCP relay if UDP is blocked"]
    - label: "Apps for laptops and phones"
      cells: ["In development; today the browser console and `atoloa-cli` (Linux, macOS, Windows)", "Windows, macOS, Linux, iOS, and Android, plus routers such as MikroTik and OpenWrt"]
    - label: "Access policy & B2B2X isolation"
      cells: ["Pro: 3 custom RBAC roles + isolated Fleet-Scoped portals; Business+: up to 25 roles; per-device port filtering via `ATOLOA_WG_MESHCORE_EXPORTS`", "Flow rules enforced on every device; custom rules on higher plans"]
    - label: "Sign-in & Enterprise SSO"
      cells: ["Self-serve sign-up via Google or GitHub OAuth (invited or password-enabled accounts also support email/password with required 2FA for password admins); Business & Enterprise add OIDC & SAML 2.0 SSO (JIT & enforce-SSO)", "OIDC single sign-on on paid plans"]
    - label: "Proxy-Edge HTTPS URLs & custom domains"
      cells: ["Yes (SSO/email-gated HTTPS URLs: temp ≤24h / 2 ports Free, permanent Starter+; custom ACME/BYO domains: 2 Pro / 10 Business / 100 Enterprise)", "no"]
    - label: "Terminal, containers + host policy, telemetry, 32 MiB spool & 38 MCP tools"
      cells: ["Yes (all built into one outbound agent + 180s anti-brick upgrade rollback watchdog + Business+ SIEM streaming)", "ZeroTier's docs state it supplies no monitoring dashboard; the network is managed via UI, CLI, API, and webhooks"]
    - label: "Self-hosting & controller licensing"
      cells: ["Enterprise on-premises commercial licensing", "Commercial source-available controller license since 1.16.0 (non-commercial free only; commercial self-hosted/air-gapped deployments require Enterprise); endpoint agent stays MPL-2.0"]
    - label: "Pricing model"
      cells: ["Per active device (commercial OK on Free; archived & P2P free): Free 10 active nodes; Starter {price:starter:month}/mo (30, 5 seats); Pro {price:scale:month}/mo (100, 15 seats, 3 roles, 2 domains); Business {price:business:month}/mo (300, 40 seats, 25 roles, 10 domains, SSO, 3 SIEM, 99.9% SLA); Enterprise {price:enterprise:year}/yr (1,000)", "Per device: Free tightened to 10 devices (non-commercial only); Essential $18/mo; Scale $179/mo; Enterprise custom"]
  link:
    path: "/solutions/mesh-networking"
    text: "Atoloa's mesh networking in detail"

sources:
  - { title: "ZeroTier pricing (Free, Essential, Scale, Enterprise)", url: "https://www.zerotier.com/pricing/" }
  - { title: "ZeroTier: protocol", url: "https://docs.zerotier.com/protocol/" }
  - { title: "ZeroTier: relays", url: "https://docs.zerotier.com/relay/" }
  - { title: "ZeroTier: what is a controller", url: "https://docs.zerotier.com/what-is-a-controller/" }
  - { title: "ZeroTier One release notes (1.16.0 commercial source-available controller license)", url: "https://github.com/zerotier/ZeroTierOne/blob/main/RELEASE-NOTES.md" }
  - { title: "ZeroTier: platform compatibility", url: "https://docs.zerotier.com/compatibility/" }
  - { title: "ZeroTier: flow rules", url: "https://docs.zerotier.com/rules/" }
  - { title: "ZeroTier: metrics and monitoring", url: "https://docs.zerotier.com/metrics-monitoring/" }
  - { title: "ZeroTier Status: December 2026 Security Incident (PEAUZTB)", url: "https://status.zerotier.com/posts/details/PEAUZTB" }

how:
  id: "evaluate"
  eyebrow: "How to evaluate"
  title: "Test Atoloa beside ZeroTier on one Linux host"
  lead: "Atoloa MeshCore runs purely in userspace without touching ZeroTier's virtual Ethernet interfaces or routes, so you can test full fleet ops safely in parallel."
  steps:
    - title: "Enroll one host or batch-migrate a fleet (commercial OK on Free)"
      text: "Sign in via Google or GitHub OAuth (10 active devices free forever, commercial use allowed, no credit card) and enroll with a single-use claim token or reusable Fleet Enrollment Token (`CLAIM_TOKEN`). Prefer not to pipe `curl | sh`? See the manual SHA-256 verification commands below."
      codeTitle: "device · root"
      code:
        - '<span class="p">$</span> curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | <span class="nowrap">CLAIM_TOKEN=<span class="s">&lt;fleet-token&gt;</span> sh</span>'
    - title: "Try ops ZeroTier does not include"
      text: "Open an `asciicast v2` recorded browser terminal, deploy a container with `/dev` host security allowlists, inspect PromQL telemetry with 32 MiB offline spool, and connect 38 MCP tools."
    - title: "Publish SSO Proxy-Edge or B2B2X portals"
      text: "Expose a device web UI behind workspace SSO immediately, or start B2B2X customer delivery on Pro ({price:scale:month}/mo: 3 custom roles, isolated fleet portal, 2 custom domains)."

faq:
  - q: "Should I switch from ZeroTier to Atoloa?"
    a: "Switch if your network is mostly machines you operate, you want commercial use included on the 10-device Free tier, and you want terminal access, container deployments, telemetry, alerts, customer portals, and 38 MCP tools in one control plane. Stay with ZeroTier if you need layer 2 Ethernet bridging, or native clients on every laptop, phone, and MikroTik router today: Atoloa's desktop and mobile apps are still in development. See [Atoloa's mesh networking](/solutions/mesh-networking/)."
  - q: "Does ZeroTier use WireGuard?"
    a: "No. ZeroTier uses its own protocol and emulates a layer 2 Ethernet network. Atoloa uses userspace WireGuard with full-stack post-quantum security (`ML-DSA-65` on-device identity + TLS 1.3 `X25519MLKEM768` + hybrid `X25519 + ML-KEM-768` data plane) and routes IP."
  - q: "Does Atoloa support layer 2 or Ethernet bridging?"
    a: "No. Atoloa routes IP over WireGuard. A Linux or OpenWrt gateway can subnet-route a whole site LAN onto the mesh, but Atoloa doesn't bridge Ethernet or carry multicast. If you need layer 2, ZeroTier fits better."
  - q: "Is ZeroTier's network controller still open source?"
    a: "Since ZeroTier One 1.16.0 (August 2025), the network controller moved to a commercial source-available license permitting non-commercial use only; commercial, self-hosted, and air-gapped controller deployments require a commercial/Enterprise license. The ZeroTier One endpoint agent itself remains under MPL-2.0."
  - q: "Can I self-host Atoloa?"
    a: "Atoloa is a managed cloud service; self-hosted on-premises commercial licensing is available on Enterprise annual contracts."
  - q: "How does pricing compare?"
    a: "ZeroTier tightened its Free tier to 10 devices for personal, non-commercial use only, with paid plans at Essential ($18/mo) and Scale ($179/mo) for networking alone. Atoloa Free covers 10 active devices forever — **including commercial use** (archived devices free, P2P direct traffic free) — with 2 seats, all 6 ops plugins, and 38 MCP tools. Starter is {price:starter:month}/mo (30 devices, 5 seats), Pro is {price:scale:month}/mo (100 devices, 15 seats, starter B2B2X: 3 roles & 2 custom domains), Business is {price:business:month}/mo (300 devices, 40 seats, 25 roles, 10 domains, OIDC/SAML SSO, 3 SIEM sinks, dedicated relay, 99.9% SLA), and Enterprise is {price:enterprise:year}/yr (1,000 devices)."
---

## The short version

ZeroTier and Atoloa both put your machines on one encrypted network that works
through NAT, with relays when two peers can't reach each other directly.

ZeroTier is a general-purpose virtual network. It speaks its own protocol,
emulates a layer 2 Ethernet network, and runs on desktops, phones, and routers —
with Free tightened to 10 non-commercial devices, Essential at $18/mo, and Scale
at $179/mo.

Atoloa is a userspace WireGuard fleet control plane built for machines you
operate. Even on Free (10 active devices forever, **commercial use allowed**,
archived & P2P traffic free), you get recorded browser terminals, container
deployments with dual-enforced host security policies, 32 MiB offline telemetry
spool, alerts, SSO Proxy-Edge, and all 38 MCP AI Ops tools — scaling into B2B2X
customer portals on Pro ({price:scale:month}/mo: 3 roles, 2 custom domains) and
Business ({price:business:month}/mo: 25 roles, 10 domains, OIDC/SAML 2.0 SSO,
3 SIEM sinks, dedicated relay, 99.9% SLA).

## Where ZeroTier is ahead

- **Layer 2.** Ethernet bridging, multicast, and non-IP protocols work on a
  ZeroTier network. Atoloa routes IP (layer 3) only.
- **Clients everywhere.** Native apps for Windows, macOS, Linux, iOS, Android,
  Docker, and routers such as MikroTik and OpenWrt. Atoloa's desktop and mobile
  apps are in development.
- **Packet-level flow rules.** Flow rules are enforced by sender and receiver
  on every node. Atoloa focuses on workspace RBAC, strictly isolated B2B2X
  fleet-scoped portals, and per-device port filtering via
  `ATOLOA_WG_MESHCORE_EXPORTS`.

## What Atoloa adds

- **Recorded browser terminal.** Role-gated WebSocket shell over the agent's
  outbound mTLS connection with `asciicast v2` session recording.
- **Container deployments & Host Security Policies.** Deploy container images by
  tag (pre-pulling before stopping the old container and restarting the old one
  on failure), with dual-enforced tenant and app allowlists for host networking,
  bind mounts, and `/dev` paths.
- **Telemetry, logs, 32 MiB spool & 180s watchdog.** Configurable CPU, memory,
  disk, and network telemetry (60s Free, 30s Starter, 10s Pro+), PromQL
  dashboards, journald/file logs, email/Slack/webhook alerts, a 32 MiB on-disk
  offline spool, and a 180-second anti-brick automatic rollback watchdog
  protecting agent upgrades.
- **MCP AI Ops, SSO Proxy-Edge & B2B2X portals.** All 38 MCP tools via OAuth 2.1
  with human approval on Free; SSO-gated Proxy-Edge URLs; starter B2B2X on Pro
  ({price:scale:month}/mo: 3 custom roles, isolated fleet portals, 2 custom
  domains); and full Business ({price:business:month}/mo: 25 roles, 10 domains,
  OIDC/SAML 2.0 SSO, 3 SIEM sinks, dedicated relay, 99.9% SLA).

## About ZeroTier's 1.16.0 controller license

In August 2025, ZeroTier One 1.16.0 shifted the network controller to a
commercial source-available license that permits non-commercial use only;
default binaries no longer bundle it, and commercial self-hosted or air-gapped
deployments require an Enterprise license. The endpoint agent remains open
source under MPL-2.0. Check ZeroTier's terms carefully before self-hosting a
controller for business use.

## Batch migration & manual SHA-256 install (no curl | sh)

Migrating a fleet does not require generating one token per box or piping a
remote script into root. Create a reusable Fleet Enrollment Token in the
console (passed via `CLAIM_TOKEN=<fleet-token>` in automated provisioning), or
download the static binary and verify its SHA-256 checksum manually before
bootstrapping:

```sh
curl -fsSLO https://dl.atoloa.com/latest/atoloa-agent-linux-amd64
curl -fsSLO https://dl.atoloa.com/latest/checksums.txt
grep "atoloa-agent-linux-amd64" checksums.txt | sha256sum -c -
sudo install -m 0755 atoloa-agent-linux-amd64 /usr/local/bin/atoloa-agent
sudo atoloa-agent bootstrap --server-url https://api.atoloa.com --claim-token <fleet-token>
```

Official releases also publish keyless Cosign OIDC signatures and
CycloneDX/SPDX SBOMs alongside the checksum manifest so security teams can
verify artifacts independently.

## Evaluating hosted control-plane risk after ZeroTier's December 2026 incident

In December 2026, ZeroTier disclosed an unauthorized-access incident
([PEAUZTB](https://status.zerotier.com/posts/details/PEAUZTB), December 18–22,
2026) involving Legacy Central. ZeroTier confirmed that self-hosted
controllers, Root Servers, client binaries, and end-to-end encrypted traffic
were not affected, but noted it could not rule out access to hosted controller
keys and advised hosted users to recreate networks, migrate devices, and reset
MFA.

That incident highlights a structural reality shared by every managed mesh VPN:
whoever operates the coordination plane is a critical trust anchor. Atoloa
addresses control-plane blast radius with defense in depth — on-device
`ML-DSA-65` identity keys, short-lived 90-day CRL-checked mTLS certificates,
device-side `ATOLOA_WG_MESHCORE_EXPORTS` port restrictions, append-only audit
logs with real-time SIEM streaming (Business+), and optional self-hosted
on-premises deployment on Enterprise annual contracts.
