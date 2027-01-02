---
title: "Atoloa vs ngrok & frp"
linkTitle: "Atoloa vs ngrok & frp"
seoTitle: "Atoloa vs ngrok & frp: WireGuard Mesh & SSO Proxy-Edge"
description: "Compare Atoloa vs ngrok and frp: skip self-hosted frps and open public ports. Get free P2P WireGuard, SSO Proxy-Edge, recorded terminals, and 38 MCP tools."
date: 2026-09-15
lastmod: 2026-12-30
icon: "link"
weight: 4
aliases:
  - "/vs/frp-ngrok/"
eyebrow: "ngrok & frp Alternative"
heading: 'ngrok &amp; frp alternative: <span class="gradient-text">zero open ports, SSO Proxy-Edge on demand</span>'
lead: "frp and ngrok are tunnels: they publish a service behind NAT at a public address (with frp also supporting XTCP peer-to-peer NAT traversal via your frps server). Atoloa puts your machines on an encrypted userspace WireGuard mesh (100% free P2P traffic), adds SSO-gated Proxy-Edge HTTPS URLs with custom domains from Pro up, and includes recorded terminals, containers, telemetry, and 38 MCP tools — with zero VPS upkeep."
checked: 2026-12-30

glance:
  title: "At a glance"
  rows:
    - { label: "SSO HTTPS Proxy-Edge", verdict: "Atoloa", side: "us", text: "Temp ≤24h (2 ports) Free, permanent Starter+, custom ACME/BYO domains on Pro (2), Business (10) & Enterprise (100)" }
    - { label: "Raw TCP/UDP & edge rules", verdict: "frp, ngrok", side: "them", text: "Raw public TCP/UDP port forwarding, self-hosted frps (plus XTCP P2P), and ngrok Traffic Policy rules" }
    - { label: "Direct P2P mesh", verdict: "Atoloa", side: "us", text: "Managed userspace WireGuard mesh (free P2P direct traffic + TCP 443 DERP fallback); no self-hosted frps coordination server" }
    - { label: "Server to run", verdict: "frp only", side: "even", text: "frps requires a machine with a public IP that you host, secure, and patch" }
    - { label: "Fleet ops & B2B2X", verdict: "Atoloa", side: "us", text: "Recorded terminal, containers + host policy, 32 MiB spool, 38 MCP tools; Pro ({price:scale:month}/mo) starts B2B2X (3 roles, 2 domains); Business ({price:business:month}/mo) adds 25 roles, 10 domains, OIDC/SAML SSO, 3 SIEM & 99.9% SLA" }
    - { label: "Pricing", verdict: "Different", side: "even", text: "frp free (you pay for the VPS); ngrok: Free (3 endpoints, 1 GB/mo, interstitial warning), Hobbyist $10/mo, PAYG $20/mo+; Atoloa: Free 10 active nodes, Starter {price:starter:month}/mo" }

pillars:
  eyebrow: "Which one fits"
  title: "Choose by whether you need raw public tunnels or fleet operations"
  lead: "If arbitrary internet traffic needs raw TCP/UDP ports or programmable HTTP gateway rules, use a tunnel. If you operate remote Linux boxes, internal UIs, or customer portals, Atoloa replaces the tunnel and the ops glue."
  items:
    - icon: "link"
      size: "wide"
      title: "A tunnel fits better when…"
      text: "…arbitrary public clients need raw TCP/UDP forwarding or edge HTTP rules."
      points:
        - "You need raw public TCP/UDP port tunnels (non-HTTP protocols) or programmable HTTP Traffic Policy rules"
        - "frp: you already run a server with a public IP and want an open-source reverse proxy with STCP/XTCP P2P hole-punching and plugin hooks under your own control"
        - "ngrok: you want a hosted public API gateway with Traffic Policy actions such as OAuth, JWT validation, or IP restrictions"
    - icon: "shield"
      size: "wide"
      title: "Atoloa fits better when…"
      text: "…you connect and operate remote devices, internal dashboards, or B2B2X customer portals."
      points:
        - "Devices never open inbound ports — team members connect over a free-P2P WireGuard mesh or a recorded browser terminal"
        - "You want SSO-gated Proxy-Edge HTTPS URLs for local web UIs (temp ≤24h on Free, permanent on Starter+, custom ACME/BYO domains starting at 2 on Pro / 10 on Business / 100 on Enterprise)"
        - "You manage many devices and want container deployments with host security policies, 32 MiB offline telemetry spool, 180s anti-brick upgrade rollback watchdog, alerts, and 38 MCP tools in one agent"
        - "You'd rather not host, TLS-renew, and patch a public frps relay server — or deal with ngrok's 1 GB Free cap and browser interstitial warnings"

compare:
  eyebrow: "Side by side"
  title: "Atoloa, frp, and ngrok, feature by feature"
  lead: "What frp and ngrok offer comes from their own documentation and pricing pages; the sources and the date they were checked are listed at the end of this page."
  us: 1
  columns: ["", "Atoloa", "frp", "ngrok"]
  rows:
    - label: "What it is"
      cells: ["Edge fleet control plane with WireGuard mesh & Proxy-Edge", "Open-source reverse proxy & tunnel suite you run yourself", "Hosted tunnel and API gateway service"]
    - label: "Where a service becomes reachable"
      cells: ["Over the private WireGuard mesh, or via Proxy-Edge HTTPS URLs (random or custom domain from Pro+)", "On a port/domain of your `frps` server, or P2P via `XTCP` (requires `frpc` visitor + `frps` coordination)", "At an ngrok endpoint: public, unless made internal"]
    - label: "Server you have to run"
      cells: ["None (managed cloud; Enterprise self-hosted option)", "`frps`, on a machine with a public IP (still needed for XTCP signaling/fallback)", "None"]
    - label: "Encryption"
      cells: ["Full-stack PQC: on-device `ML-DSA-65`, control-plane TLS 1.3 `X25519MLKEM768`, WireGuard hybrid `X25519 + ML-KEM-768`; relays see ciphertext only", "TLS between `frpc` and `frps` by default; `frpc` checks server cert only if you configure a CA", "Agent connects out to ngrok on port 443"]
    - label: "Access control & enterprise SSO"
      cells: ["Workspace RBAC, Proxy-Edge public/SSO/email-allowlist gates, Pro+ isolated fleet portals (3 roles Pro / 25 Business+), and Business+ OIDC/SAML 2.0 SSO", "Open to anyone who reaches the port unless you add HTTP basic auth, STCP/XTCP shared secrets, or custom server plugins", "Open to anyone with the URL unless you add Traffic Policy rules (OAuth, OIDC, IP rules, basic auth)"]
    - label: "Short-lived or permanent HTTPS web URLs"
      cells: ["Proxy-Edge HTTPS URLs: temp ≤24h (2 ports) Free, permanent unlimited Starter+, revocable anytime, no browser warning interstitial", "yes", "Yes (Free tier shows an interstitial browser warning page on HTTP)"]
    - label: "Custom HTTPS domains"
      cells: ["Yes (Pro: 2 / Business: 10 / Enterprise: 100 CNAME-verified domains with On-Demand ACME or BYO TLS)", "Yes (on your `frps` server)", "Yes (paid plans)"]
    - label: "Raw public TCP/UDP tunnels & P2P"
      cells: ["Private TCP/UDP via WireGuard mesh / `atoloa-cli` port forwarding (no raw unauthenticated public TCP/UDP)", "Yes (TCP, UDP, STCP, plus XTCP P2P hole-punching & virtual network features)", "Yes (TCP / TLS)"]
    - label: "Fleet operations & AI ops"
      cells: ["Recorded browser terminal, containers + host security policy, 180s anti-brick upgrade rollback watchdog, telemetry, 32 MiB spool, logs, alerts, 38 MCP tools & Business+ SIEM", "Dashboard of proxies and their traffic (no device ops plane)", "Device gateway: an endpoint and credentials per device (no container/telemetry ops)"]
    - label: "Pricing model"
      cells: ["Per active device (archived & P2P free): Free 10 active nodes; Starter {price:starter:month}/mo (30, permanent Proxy-Edge); Pro {price:scale:month}/mo (100, 3 roles, 2 domains); Business {price:business:month}/mo (300, 25 roles, 10 domains, SSO, 3 SIEM, 99.9% SLA); Enterprise {price:enterprise:year}/yr (1,000)", "Free and open source (Apache-2.0); you pay for, secure, and patch the `frps` server", "Free (3 endpoints, 1 GB/mo transfer, browser interstitial warning); Hobbyist $10/mo; Pay-as-you-go (PAYG) $20/mo + usage metering"]
  link:
    path: "/solutions/remote-access"
    text: "Remote access without port forwarding"

sources:
  - { title: "frp on GitHub (README)", url: "https://github.com/fatedier/frp" }
  - { title: "frp: TLS", url: "https://gofrp.org/en/docs/features/common/network/network-tls/" }
  - { title: "frp: STCP and SUDP", url: "https://gofrp.org/en/docs/features/stcp-sudp/" }
  - { title: "frp: XTCP (P2P NAT traversal)", url: "https://gofrp.org/en/docs/features/xtcp/" }
  - { title: "frp: HTTP basic auth", url: "https://gofrp.org/en/docs/features/http-https/auth/" }
  - { title: "frp: authentication between frpc and frps", url: "https://gofrp.org/en/docs/features/common/authentication/" }
  - { title: "ngrok pricing (Free, Hobbyist $10/mo, PAYG $20/mo)", url: "https://ngrok.com/pricing" }
  - { title: "ngrok: free plan limits (3 endpoints, 1 GB/mo)", url: "https://ngrok.com/docs/pricing-limits/free-plan-limits" }
  - { title: "ngrok: OAuth Traffic Policy action", url: "https://ngrok.com/docs/gateway/traffic-policy/actions/oauth" }
  - { title: "ngrok: internal endpoints", url: "https://ngrok.com/docs/gateway/endpoints/internal-endpoints" }
  - { title: "ngrok: device gateway", url: "https://ngrok.com/use-cases/device-gateway" }

how:
  id: "evaluate"
  eyebrow: "How to evaluate"
  title: "Replace frpc or ngrok on one test device in 3 minutes"
  lead: "No VPS to rent, no port forwarding, and no interstitial warning screen — test Proxy-Edge and free-P2P WireGuard alongside your existing tunnel."
  steps:
    - title: "Enroll one device without a VPS"
      text: "Sign in with Google or GitHub OAuth (10 active devices free forever, no credit card) and install the single static binary with a claim token."
      codeTitle: "device · root"
      code:
        - '<span class="p">$</span> curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | <span class="nowrap">CLAIM_TOKEN=<span class="s">&lt;token&gt;</span> sh</span>'
    - title: "Publish a clean SSO Proxy-Edge URL"
      text: "Expose a local HTTP/WebSocket dashboard behind public, workspace SSO, or email allowlist gates (temp ≤24h on Free, permanent on Starter+) — plus open a recorded browser terminal."
    - title: "Attach custom domains & customer portals"
      text: "Upgrade to Pro ({price:scale:month}/mo) for 2 CNAME-verified custom Proxy-Edge domains and 3 custom RBAC roles (isolated fleet portals), or Business ({price:business:month}/mo) for 10 domains, OIDC/SAML SSO, and SIEM."

faq:
  - q: "Should I replace frp or ngrok with Atoloa?"
    a: "Replace them when you want zero inbound ports, free P2P WireGuard access, clean SSO-gated Proxy-Edge HTTPS URLs (with custom ACME/BYO domains from Pro up) without running an `frps` server, and built-in terminal, container deployments, telemetry, alerts, and 38 MCP tools on the same agent. Keep frp or ngrok when you need raw public TCP/UDP port forwarding, open-source self-hosted `frps`, or programmable edge Traffic Policy rules for a public website. See [remote access without port forwarding](/solutions/remote-access/)."
  - q: "Does frp support peer-to-peer (XTCP) without relaying traffic?"
    a: "Yes. `frp` includes `XTCP` NAT hole-punching (and newer virtual-network capabilities), though it still requires you to host and maintain an `frps` server for signaling/fallback and configure matching `frpc` visitors on both ends — and it remains a tunnel layer with no RBAC console, recorded terminals, containers, telemetry, or B2B2X portals."
  - q: "Is it safe to expose a service with frp?"
    a: "It depends on what you configure. `frp` encrypts the link between `frpc` and `frps` with TLS by default, but `frpc` only checks the server's certificate if you configure a CA. A service published on `frps` is open to anyone who reaches the port unless you add basic auth (HTTP proxies only) or switch to STCP/XTCP with a shared secret. With Atoloa the device opens no public port; Proxy-Edge links are opt-in and can require workspace SSO or an email allowlist."
  - q: "Can I expose web UIs, receive webhooks, or attach my own domain with Atoloa?"
    a: "Yes. Proxy-Edge gives device HTTP/WebSocket ports revocable HTTPS URLs gated by public access, workspace SSO, or an email allowlist without ngrok's Free interstitial warning: Free includes temporary URLs (≤24h, 2 active ports), Starter unlocks permanent unlimited URLs, and Pro (2), Business (10), and Enterprise (100) add CNAME-verified custom domains with On-Demand ACME TLS or encrypted BYO certificates. For raw public TCP/UDP ports, keep a tunnel."
  - q: "How does pricing compare?"
    a: "frp is free and open source (Apache-2.0), but you pay for and maintain the `frps` VPS. ngrok's Free tier is capped at 3 endpoints and 1 GB/month with an HTTP browser interstitial warning; paid plans start at Hobbyist ($10/mo) and Pay-as-you-go ($20/mo + usage metering). Atoloa charges per active device (archived & P2P traffic free): Free covers 10 active nodes and 2 seats (temp ≤24h Proxy-Edge + 38 MCP tools), Starter is {price:starter:month}/mo (30 nodes, permanent Proxy-Edge), Pro is {price:scale:month}/mo (100 nodes, 3 custom roles, 2 custom domains), and Business is {price:business:month}/mo (300 nodes, 25 roles, 10 custom domains, OIDC/SAML SSO, 3 SIEM sinks, dedicated relay, 99.9% SLA)."
---

## The short version

frp and ngrok solve "my service is behind NAT and the internet can't reach it"
by giving the service an address on the public internet. Atoloa solves "I need
to reach, operate, and safely expose my fleet of machines" — putting devices on
a free-P2P WireGuard mesh and letting you open SSO-gated Proxy-Edge HTTPS URLs
only when needed.

Both have clear roles. A raw tunnel is the right tool when strangers need public
TCP/UDP ports or programmable CDN/API-gateway policies. Atoloa is the right tool
when you are operating remote Linux devices, internal dashboards, or B2B2X
customer portals.

## How the tunnels work — and their limits

- **frp** is open-source software (Apache-2.0). You run `frps` on a server with
  a public IP, and `frpc` dials out to it. `frp` also supports `XTCP` P2P hole
  punching and newer virtual-network/plugin extensions, though `frps` still
  needs hosting for signaling/fallback and there is no built-in fleet ops plane.
- **ngrok** is a hosted service. Its Free tier is limited to 3 endpoints and
  1 GB/month transfer with an HTTP browser interstitial warning; paid plans
  start at Hobbyist ($10/mo) and Pay-as-you-go ($20/mo plus metered usage).

## What to check before you publish

- **Who can reach it.** A published port or URL is open to anyone who discovers
  it until you add rules. frp offers basic auth on HTTP proxies and STCP/XTCP
  shared secrets; ngrok offers Traffic Policy rules such as OAuth, OIDC, IP
  restrictions, and basic auth.
- **The tunnel itself.** frp enables TLS between `frpc` and `frps` by default,
  but `frpc` only verifies the server's certificate if you configure a CA.
- **The service behind it.** Any service reachable from the internet must keep
  its own authentication and security patches up to date.

## What Atoloa does instead

Each device runs one lightweight agent that only makes outbound mTLS connections
and joins an encrypted WireGuard mesh with zero inbound ports opened on the
device. Inside your workspace, access follows RBAC roles (with per-device port
filtering via `ATOLOA_WG_MESHCORE_EXPORTS`, starter B2B2X isolated fleet portals on
Pro, and 25-role SSO/SIEM governance on Business+). When you want browser access
to a local web UI, Proxy-Edge publishes a revocable HTTPS link gated by
workspace SSO or an email allowlist — with CNAME-verified custom domains on Pro
(2), Business (10), and Enterprise (100) — alongside a recorded browser
terminal, container deployments with host security policies, 32 MiB offline
telemetry spool, a 180-second anti-brick upgrade rollback watchdog, alerts, and
38 guardrailed MCP tools.
