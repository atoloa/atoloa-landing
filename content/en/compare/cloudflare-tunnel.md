---
title: "Atoloa vs Cloudflare Tunnel"
linkTitle: "Atoloa vs Cloudflare Tunnel"
seoTitle: "Atoloa vs Cloudflare Tunnel: Private Mesh vs Edge Proxy"
description: "Compare Atoloa vs Cloudflare Tunnel: CDN/WAF ingress vs free P2P WireGuard mesh, recorded terminals, containers, 38 host MCP tools, and zero-DNS Proxy-Edge."
date: 2026-09-15
lastmod: 2026-12-30
icon: "shield"
weight: 5
aliases:
  - "/vs/cloudflare-tunnel/"
eyebrow: "Cloudflare Tunnel Alternative"
heading: 'Atoloa vs Cloudflare Tunnel: <span class="gradient-text">CDN ingress, or private mesh + fleet ops</span>'
lead: "Cloudflare Tunnel (cloudflared) routes origins through Cloudflare's global edge for CDN, WAF, Access SSH command logging, and Access MCP Server Portals. Atoloa builds a free-P2P WireGuard mesh between your machines and runs the fleet itself: recorded zero-SSH terminals, container host security policies, 32 MiB offline spool, 38 built-in host MCP tools with human approval, zero-DNS SSO Proxy-Edge, and B2B2X customer portals from Pro up."
checked: 2026-12-30

glance:
  title: "At a glance"
  rows:
    - { label: "Public CDN, WAF & DDoS", verdict: "Cloudflare Tunnel", side: "them", text: "Global CDN caching, WAF rules, Access MCP Server Portals, and DDoS mitigation on Cloudflare DNS" }
    - { label: "Direct P2P WireGuard mesh", verdict: "Atoloa", side: "us", text: "NAT hole-punching P2P traffic (100% free); TCP 443 DERP relays see ciphertext only" }
    - { label: "Fleet ops & 38 host MCP", verdict: "Atoloa", side: "us", text: "Recorded zero-SSH terminal, containers + host policy, 32 MiB spool, telemetry, logs, alerts & 38 host MCP tools with approval queue" }
    - { label: "Zero-DNS & B2B2X portals", verdict: "Atoloa", side: "us", text: "Zero-DNS SSO Proxy-Edge on Free/Starter; Pro ({price:scale:month}/mo) adds 3 roles & 2 custom domains; Business ({price:business:month}/mo) adds 25 roles, 10 domains, OIDC/SAML SSO, 3 SIEM sinks & 99.9% SLA" }
    - { label: "Enterprise SSO", verdict: "Both", side: "even", text: "Cloudflare Access across SaaS/web apps; Atoloa Business+ includes OIDC/SAML 2.0 SSO & isolated B2B2X portals" }
    - { label: "Pricing", verdict: "Different", side: "even", text: "Atoloa: Free 10 active nodes (archived free), Starter {price:starter:month}/mo; Cloudflare: Tunnel free on CF DNS, Zero Trust Free (50 users) or Standard $7/user/mo" }

pillars:
  eyebrow: "Which one fits"
  title: "Choose by whether you are publishing a website or operating machines"
  lead: "Cloudflare Tunnel terminates HTTP at Cloudflare's edge on your DNS zone. Atoloa connects devices directly over WireGuard and operates the fleet from one control plane."
  items:
    - icon: "globe"
      size: "wide"
      title: "Cloudflare Tunnel fits better when…"
      text: "…you are publishing a public website, API, or corporate SaaS access gateway behind a global CDN and WAF."
      points:
        - "Your domain uses Cloudflare DNS and you need CDN caching, WAF rules, and DDoS absorption in front of an origin server"
        - "You want Cloudflare Access policies across corporate SaaS apps, Access SSH Command Logging, or Access MCP Server Portals aggregating external MCP servers"
        - "You don't need direct peer-to-peer WireGuard networking, container deployments, or host telemetry and offline log buffering"
    - icon: "server"
      size: "wide"
      title: "Atoloa fits better when…"
      text: "…you are connecting and operating Linux servers, homelabs, routers, AI boxes, or industrial fleets behind NAT."
      points:
        - "You want direct WireGuard P2P bandwidth (100% free & unmetered — no hairpinning large streams or SCP transfers through an HTTP proxy)"
        - "You need a zero-SSH recorded browser terminal (`asciicast v2`), container deployments with host security policies, 32 MiB offline telemetry/log spool, alerts, and 38 built-in host MCP tools with a human approval queue"
        - "You want zero-DNS SSO Proxy-Edge URLs immediately — scaling into CNAME custom domains (ACME/BYO TLS) and isolated B2B2X portals on Pro ({price:scale:month}/mo: 3 roles, 2 domains) and Business ({price:business:month}/mo: 25 roles, 10 domains, OIDC/SAML SSO, 3 SIEM sinks, dedicated relay, 99.9% SLA)"
        - "You manage Linux (`amd64`, `arm64`, `armv7`, `mips*` softfloat + OpenWrt `.ipk`, full 6-plugin parity) alongside native macOS and Windows agents (Windows excludes Docker containers & ConPTY resize today)"

compare:
  eyebrow: "Side by side"
  title: "Atoloa and Cloudflare Tunnel, feature by feature"
  lead: "Cloudflare Tunnel and Access capabilities come from Cloudflare's official documentation; sources and check date are listed below."
  us: 1
  columns: ["", "Atoloa", "Cloudflare Tunnel (cloudflared)"]
  rows:
    - label: "Works behind CGNAT, Starlink, and outbound-only firewalls"
      cells: ["yes", "yes"]
    - label: "Domain & DNS zone required before first connection"
      cells: ["No — works immediately with zero DNS setup", "Required for named tunnels (Quick Tunnels are ephemeral and unauthenticated)"]
    - label: "Direct peer-to-peer WireGuard mesh (no proxy hairpin)"
      cells: ["Yes (P2P direct traffic free; TCP 443 DERP fallback)", "No (traffic routes through Cloudflare edge; private networks require WARP client)"]
    - label: "End-to-end encryption where relays cannot read payloads"
      cells: ["Yes (WireGuard mesh; relays only forward ciphertext)", "TLS terminates at Cloudflare edge for HTTP proxying"]
    - label: "Custom HTTPS domains"
      cells: ["Yes (Pro: 2 / Business: 10 / Enterprise: 100 CNAME-verified Proxy-Edge domains with ACME or BYO TLS; zero-DNS URLs on all plans)", "Yes (requires domain on Cloudflare DNS)"]
    - label: "Global CDN caching, WAF & DDoS mitigation"
      cells: ["No (built for device portals & internal UIs, not public websites)", "yes"]
    - label: "Per-link identity gate & Enterprise SSO"
      cells: ["Yes (Proxy-Edge public, workspace SSO, or email allowlist; temp ≤24h / 2 ports Free, permanent Starter+; OIDC/SAML 2.0 SSO Business+)", "Yes (via Cloudflare Access with Okta, Entra ID, SAML, OIDC)"]
    - label: "Browser terminal & SSH session logging"
      cells: ["Yes (outbound mTLS browser terminal + `asciicast v2` replay, zero `sshd` setup)", "Browser-rendered SSH + Cloudflare Access SSH Command Logging (HPKE-encrypted logs; requires `sshd` + Access CA/key setup)"]
    - label: "Container deployments & host security policies"
      cells: ["Yes (Linux deploy by tag, pre-pull restart protection, dual-enforced tenant+app `/dev`, bind-mount & host-network allowlists; 180s anti-brick upgrade rollback watchdog)", "no"]
    - label: "Device telemetry, logs, 32 MiB offline spool & alerts"
      cells: ["Yes (CPU/RAM/disk/net, 32 MiB offline spool, PromQL dashboards, journald/file logs, email/Slack/webhook alerts)", "Tunnel health metrics only (no host OS metrics or offline host log spool)"]
    - label: "MCP AI integration"
      cells: ["38 built-in host-level edge ops MCP tools + console human approval queue (from Free)", "Cloudflare Access MCP Server Portals (authenticates, aggregates & logs access to external/hosted MCP servers; no host fleet ops engine)"]
    - label: "B2B2X customer portals & SIEM"
      cells: ["Yes (Pro: 3 custom roles & isolated fleet portals; Business: 25 roles, 3 SIEM sinks, dedicated relay & 99.9% SLA)", "Enterprise Zero Trust policies & Logpush; no built-in fleet-scoped device portal"]
    - label: "Linux MIPS/OpenWrt & multi-platform support"
      cells: ["Yes (Linux `amd64`/`arm64`/`armv7`/`mips*` softfloat + OpenWrt `.ipk` with full 6-plugin parity; native macOS & Windows agents — Windows excludes Docker containers & ConPTY resize)", "Linux, macOS, Windows, Docker (limited MIPS router builds)"]
    - label: "Pricing model"
      cells: ["Per active device: Free 10 active nodes (archived & P2P free); Starter {price:starter:month}/mo (30); Pro {price:scale:month}/mo (100, 3 roles, 2 domains); Business {price:business:month}/mo (300, 25 roles, 10 domains, SSO, 3 SIEM, 99.9% SLA); Enterprise {price:enterprise:year}/yr (1,000)", "Tunnel free on Cloudflare DNS; Cloudflare Zero Trust Free up to 50 users, Standard $7/user/mo, Enterprise custom"]
  link:
    path: "/solutions/remote-access"
    text: "Remote access without port forwarding"

sources:
  - { title: "Cloudflare Tunnel documentation", url: "https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/" }
  - { title: "Cloudflare One docs (Access MCP Server Portals & SSH Command Logging)", url: "https://developers.cloudflare.com/cloudflare-one/" }
  - { title: "Cloudflare Quick Tunnels (TryCloudflare)", url: "https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/do-more-with-tunnels/trycloudflare/" }
  - { title: "Cloudflare Zero Trust pricing ($7/user/mo Standard)", url: "https://www.cloudflare.com/plans/zero-trust-services/" }
  - { title: "Cloudflare Access browser-rendered SSH", url: "https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/use-cases/ssh/ssh-browser-rendering/" }
  - { title: "Cloudflare Self-Serve Subscription Agreement (Section 2.8)", url: "https://www.cloudflare.com/terms/" }

how:
  id: "evaluate"
  eyebrow: "How to evaluate"
  title: "Test Atoloa beside cloudflared with zero DNS changes"
  lead: "Keep your public website on Cloudflare Tunnel and enroll one Linux host in Atoloa — no NS migration, no open ports, and no host TUN route conflict."
  steps:
    - title: "Enroll one host with zero DNS setup"
      text: "Sign in with Google or GitHub OAuth (10 active devices free forever, no credit card) and install the single static binary with a claim token."
      codeTitle: "device · root"
      code:
        - '<span class="p">$</span> curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | <span class="nowrap">CLAIM_TOKEN=<span class="s">&lt;token&gt;</span> sh</span>'
    - title: "Test P2P WireGuard, terminal & 38 host MCP tools"
      text: "Open a zero-SSH recorded browser terminal, deploy a container by tag, verify 32 MiB offline spooling, and connect Claude Code or Cursor to the 38 approval-gated host MCP tools."
    - title: "Attach a custom domain without migrating DNS"
      text: "Generate an instant SSO Proxy-Edge URL on Free/Starter, or bind a CNAME custom domain (ACME/BYO TLS) and isolated fleet-scoped customer portal starting on Pro ({price:scale:month}/mo: 2 domains, 3 roles)."

faq:
  - q: "Should I replace Cloudflare Tunnel with Atoloa?"
    a: "Keep Cloudflare Tunnel for public websites, APIs, and Access MCP Server Portals where you want Cloudflare's global CDN, WAF, and DDoS absorption on your domain. Use Atoloa when you want a direct peer-to-peer WireGuard mesh (free P2P traffic), zero-SSH recorded browser terminals, container deployments with host security policies, 32 MiB offline telemetry spool, 38 built-in host MCP tools, and zero-DNS SSO Proxy-Edge portals scaling into custom domains and isolated fleet-scoped customer portals from Pro ({price:scale:month}/mo) up."
  - q: "How do Cloudflare Access MCP Server Portals compare to Atoloa's MCP server?"
    a: "Cloudflare Access MCP Server Portals govern, authenticate, and aggregate access to external or self-hosted MCP servers you already build and run. Atoloa ships 38 built-in host-level edge operations MCP tools (container deployments, logs, commands, shadow state, tenant-scoped PromQL) directly on top of your fleet with a console human approval queue on Free."
  - q: "Does Atoloa work without moving DNS — and can I add custom domains later?"
    a: "Yes. Devices enroll with a single claim token and work with zero DNS setup: Free includes temporary SSO-gated Proxy-Edge HTTPS URLs (≤24h, 2 ports), and Starter unlocks permanent unlimited URLs. When you want branded customer portals on your own domain, Pro (2 domains, 3 custom roles), Business (10 domains, 25 roles, OIDC/SAML SSO, 3 SIEM sinks), and Enterprise (100 domains) support CNAME-verified custom Proxy-Edge domains with On-Demand ACME TLS or encrypted BYO certificates — without migrating your DNS zone."
  - q: "What about heavy media streaming or large file transfers?"
    a: "Cloudflare's Self-Serve Subscription Agreement (Section 2.8) restricts serving disproportionate non-HTML media/video over the standard CDN proxy unless using Cloudflare Stream, R2, or paid add-ons. Over Atoloa's WireGuard mesh, peers punch directly through NAT so video streams and SSH/SCP file transfers run peer-to-peer — 100% free and unmetered — without hitting an HTTP proxy bottleneck."
---

## The short version

Cloudflare Tunnel is an **edge ingress proxy** built to put public web apps on
your domain behind Cloudflare's CDN, WAF, and Access policies (including Access
SSH Command Logging and Access MCP Server Portals, with Zero Trust Standard at
$7/user/mo beyond 50 free users). Atoloa is an **edge fleet control plane and
WireGuard mesh** built to operate the machines themselves and deliver isolated
B2B2X customer portals.

If your primary goal is exposing a public website on `app.yourdomain.com` with
global caching and DDoS protection, Cloudflare Tunnel is hard to beat. If your
goal is reaching and operating machines behind CGNAT — opening zero-SSH
recorded shells, deploying containers with host security policies, buffering
32 MiB of telemetry and logs through outages, running 38 built-in host MCP
tools with a human approval queue, or handing buyers custom-domain SSO portals
without migrating DNS — Atoloa handles the whole stack in one agent.

## Key architectural difference: edge proxy vs P2P mesh

- **Cloudflare Tunnel** routes every byte through Cloudflare's edge PoPs, where
  HTTP traffic is terminated so WAF, caching, Access SSH logging, and Access
  MCP Server Portals can run.
- **Atoloa** connects devices directly peer-to-peer over userspace WireGuard
  (100% free P2P traffic, falling back to zero-decrypt TCP 443 DERP relays only
  when NAT blocks UDP). For browser access to local web UIs, Atoloa adds
  on-demand Proxy-Edge HTTPS URLs gated by public access, workspace SSO, or
  email allowlists — starting CNAME-verified custom domains and strictly
  isolated customer portals on Pro ({price:scale:month}/mo: 2 domains, 3 roles) and
  expanding to 10 domains, 25 roles, OIDC/SAML 2.0 SSO, 3 SIEM sinks, dedicated
  relay, and 99.9% SLA on Business ({price:business:month}/mo).
