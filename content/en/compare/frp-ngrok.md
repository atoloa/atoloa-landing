---
title: "Atoloa vs ngrok & frp"
linkTitle: "Atoloa vs ngrok & frp"
seoTitle: "ngrok Alternative & frp Alternative: WireGuard Mesh + SSO Proxy-Edge | Atoloa"
description: "Looking for an ngrok alternative or frp alternative without hosting a VPS? Compare ngrok, frp, and Atoloa: outbound-only WireGuard mesh (free P2P), SSO-gated Proxy-Edge HTTPS URLs (custom domains on Business+), recorded browser terminal, 38 MCP tools, and B2B2X portals."
icon: "link"
weight: 4
aliases:
  - "/vs/frp-ngrok/"
eyebrow: "ngrok & frp Alternative"
heading: 'ngrok &amp; frp alternative: <span class="gradient-text">zero open ports, SSO Proxy-Edge on demand</span>'
lead: "frp and ngrok are tunnels: they publish a service behind NAT at a public address. Atoloa puts your machines on an encrypted userspace WireGuard mesh (with free P2P direct traffic) and adds built-in Proxy-Edge HTTPS URLs gated by public access, workspace SSO, or email allowlists — with custom domains (ACME/BYO TLS) on Business+, no open ports, and no VPS to run."
checked: 2026-12-30

glance:
  title: "At a glance"
  rows:
    - { label: "SSO HTTPS Proxy-Edge", verdict: "Atoloa", side: "us", text: "Temp ≤24h (2 ports) on Free, permanent Starter+, custom ACME/BYO domains on Business+" }
    - { label: "Raw TCP/UDP & edge rules", verdict: "frp, ngrok", side: "them", text: "Raw public TCP/UDP port forwarding, self-hosted frps, and ngrok Traffic Policy rules" }
    - { label: "Direct P2P mesh", verdict: "Atoloa", side: "us", text: "Encrypted WireGuard mesh with free P2P direct traffic and TCP 443 DERP fallback" }
    - { label: "Server to run", verdict: "frp only", side: "even", text: "frps requires a machine with a public IP that you host and patch" }
    - { label: "Fleet ops & B2B2X", verdict: "Atoloa", side: "us", text: "Recorded terminal, containers + host policy, telemetry/32 MiB spool, 38 MCP tools & B2B2X portals" }
    - { label: "Pricing", verdict: "Different", side: "even", text: "frp free (you pay for the server); ngrok by plan/usage; Atoloa Free 10 active nodes, Starter {price:starter:month}/mo" }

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
        - "frp: you already run a server with a public IP and want an open-source reverse proxy under your own control"
        - "ngrok: you want a hosted public API gateway with Traffic Policy actions such as OAuth, JWT validation, or IP restrictions"
    - icon: "shield"
      size: "wide"
      title: "Atoloa fits better when…"
      text: "…you connect and operate remote devices, internal dashboards, or B2B2X customer portals."
      points:
        - "Devices never open inbound ports — team members connect over a free-P2P WireGuard mesh or a recorded browser terminal"
        - "You want SSO-gated Proxy-Edge HTTPS URLs for local web UIs (temp ≤24h on Free, permanent on Starter+, custom ACME/BYO domains on Business+)"
        - "You manage many devices and want container deployments with host security policies, 32 MiB offline telemetry spool, alerts, and 38 MCP tools in one agent"
        - "You'd rather not host, TLS-renew, and patch a public frps relay server"

compare:
  eyebrow: "Side by side"
  title: "Atoloa, frp, and ngrok, feature by feature"
  lead: "What frp and ngrok offer comes from their own documentation and pricing pages; the sources and the date they were checked are listed at the end of this page."
  us: 1
  columns: ["", "Atoloa", "frp", "ngrok"]
  rows:
    - label: "What it is"
      cells: ["Edge fleet control plane with WireGuard mesh & Proxy-Edge", "Open-source reverse proxy you run yourself", "Hosted tunnel and API gateway service"]
    - label: "Where a service becomes reachable"
      cells: ["Over the private WireGuard mesh, or via Proxy-Edge HTTPS URLs (random or custom domain on Business+)", "On a port or domain of your `frps` server", "At an ngrok endpoint: public, unless made internal"]
    - label: "Server you have to run"
      cells: ["None (managed cloud; Enterprise self-hosted option)", "`frps`, on a machine with a public IP", "None"]
    - label: "Encryption"
      cells: ["End-to-end WireGuard (hybrid X25519 + ML-KEM-768); relays only see ciphertext; mTLS 1.3 control plane", "TLS between `frpc` and `frps` by default; `frpc` checks server cert only if you configure a CA", "Agent connects out to ngrok on port 443"]
    - label: "Access control & enterprise SSO"
      cells: ["Workspace RBAC, Proxy-Edge public/SSO/email-allowlist gates, plus Business+ OIDC/SAML 2.0 SSO & PG 16 RLS customer portals", "Open to anyone who reaches the port unless you add HTTP basic auth or STCP/XTCP shared secrets", "Open to anyone with the URL unless you add Traffic Policy rules (OAuth, OIDC, IP rules, basic auth)"]
    - label: "Short-lived or permanent HTTPS web URLs"
      cells: ["Proxy-Edge HTTPS URLs: temp ≤24h (2 ports) on Free, permanent unlimited on Starter+, revocable anytime", "yes", "yes"]
    - label: "Custom HTTPS domains"
      cells: ["yes (Business: 10, Enterprise: 100 CNAME-verified domains with On-Demand ACME or BYO TLS)", "yes (on your `frps` server)", "yes"]
    - label: "Raw public TCP/UDP tunnels"
      cells: ["no (use WireGuard mesh / `atoloa-cli` port forwarding for private TCP access)", "yes", "yes (TCP / TLS)"]
    - label: "Fleet operations & AI ops"
      cells: ["Recorded browser terminal, containers + host security policy, telemetry, 32 MiB spool, logs, alerts, 38 MCP tools & SIEM", "Dashboard of proxies and their traffic", "Device gateway: an endpoint and credentials per device"]
    - label: "Pricing model"
      cells: ["Per active device: Free 10 active nodes (archived free, P2P free); Starter {price:starter:month}/mo (30, permanent Proxy-Edge); Pro {price:scale:month}/mo (100); Business {price:business:month}/mo (300, 10 custom domains); Enterprise {price:enterprise:year}/yr (1,000)", "Free and open source (Apache-2.0); you pay for the server", "Free plan with usage limits; paid plans, some billed by usage"]
  link:
    path: "/solutions/remote-access"
    text: "Remote access without port forwarding"

sources:
  - { title: "frp on GitHub (README)", url: "https://github.com/fatedier/frp" }
  - { title: "frp: TLS", url: "https://gofrp.org/en/docs/features/common/network/network-tls/" }
  - { title: "frp: STCP and SUDP", url: "https://gofrp.org/en/docs/features/stcp-sudp/" }
  - { title: "frp: XTCP", url: "https://gofrp.org/en/docs/features/xtcp/" }
  - { title: "frp: HTTP basic auth", url: "https://gofrp.org/en/docs/features/http-https/auth/" }
  - { title: "frp: authentication between frpc and frps", url: "https://gofrp.org/en/docs/features/common/authentication/" }
  - { title: "ngrok pricing", url: "https://ngrok.com/pricing" }
  - { title: "ngrok: free plan limits", url: "https://ngrok.com/docs/pricing-limits/free-plan-limits" }
  - { title: "ngrok: OAuth Traffic Policy action", url: "https://ngrok.com/docs/gateway/traffic-policy/actions/oauth" }
  - { title: "ngrok: internal endpoints", url: "https://ngrok.com/docs/gateway/endpoints/internal-endpoints" }
  - { title: "ngrok: device gateway", url: "https://ngrok.com/use-cases/device-gateway" }

faq:
  - q: "Should I replace frp or ngrok with Atoloa?"
    a: "Replace them when you want zero inbound ports, free P2P WireGuard access, SSO-gated Proxy-Edge HTTPS URLs (with custom ACME/BYO domains on Business+) without running an `frps` server, and built-in terminal, container deployments, telemetry, alerts, and 38 MCP tools on the same agent. Keep frp or ngrok when you need raw public TCP/UDP port forwarding, open-source self-hosted `frps`, or programmable edge Traffic Policy rules for a public website. See [remote access without port forwarding](/solutions/remote-access/)."
  - q: "Is it safe to expose a service with frp?"
    a: "It depends on what you configure. `frp` encrypts the link between `frpc` and `frps` with TLS by default, but `frpc` only checks the server's certificate if you configure a CA. A service published on `frps` is open to anyone who reaches the port unless you add basic auth (HTTP proxies only) or switch to STCP/XTCP with a shared secret. With Atoloa the device opens no public port; Proxy-Edge links are opt-in and can require workspace SSO or an email allowlist."
  - q: "Do I need a server with a public IP?"
    a: "For frp, yes: `frps` must be reachable from the internet. ngrok is hosted, so you don't. Atoloa doesn't need one either: the agent makes only outbound connections."
  - q: "Can I expose web UIs, receive webhooks, or attach my own domain with Atoloa?"
    a: "Yes. Proxy-Edge gives device HTTP/WebSocket ports revocable HTTPS URLs gated by public access, workspace SSO, or an email allowlist: Free includes temporary URLs (≤24h, up to 2 active ports), Starter and Pro unlock permanent unlimited URLs, and Business (10) and Enterprise (100) add CNAME-verified custom domains with On-Demand ACME TLS or encrypted BYO certificates. For raw public TCP/UDP ports, keep a tunnel."
  - q: "How does Atoloa compare to Cloudflare Tunnel?"
    a: "Cloudflare Tunnel excels at putting public web applications behind Cloudflare's CDN, WAF, and Access policies on Cloudflare DNS. Atoloa is built for private machine-to-machine networking and fleet operations: free-P2P WireGuard, recorded browser terminal, container deployments with host security policies, 32 MiB offline telemetry spool, 38 guardrailed MCP tools, and SSO Proxy-Edge with optional custom domains (Business+) — with zero DNS setup required to start."
  - q: "How does pricing compare?"
    a: "frp is free and open source (Apache-2.0); you pay for, run, and patch the server for `frps`. ngrok has a free plan with usage limits and paid plans, some billed by usage. Atoloa charges per active device (archived devices free, P2P direct traffic free): Free covers 10 active devices and 2 seats (temp ≤24h Proxy-Edge + 38 MCP tools), Starter is {price:starter:month}/month for 30 devices and 5 seats (permanent Proxy-Edge), Pro is {price:scale:month}/month for 100 devices, and Business is {price:business:month}/month for 300 devices including 10 custom domains, OIDC/SAML SSO, B2B2X customer portals, and SIEM."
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

## How the tunnels work

- **frp** is open-source software. You run `frps` on a server with a public IP,
  and `frpc` next to the service dials out to it. `frps` then exposes the
  service on one of its ports or domains.
- **ngrok** is a hosted service. Its agent dials out over port 443, and ngrok
  serves an HTTP, HTTPS, TCP, or TLS endpoint (public unless set internal).

## What to check before you publish

- **Who can reach it.** A published port or URL is open to anyone who discovers
  it until you add rules. frp offers basic auth on HTTP proxies and STCP/XTCP
  for visitors with a shared secret; ngrok offers Traffic Policy rules such as
  OAuth, OpenID Connect, IP restrictions, and basic auth.
- **The tunnel itself.** frp enables TLS between `frpc` and `frps` by default,
  but `frpc` only verifies the server's certificate if you configure a CA.
- **The service behind it.** Any service reachable from the internet must keep
  its own authentication and security patches up to date.

## What Atoloa does instead

Each device runs one lightweight agent that only makes outbound mTLS connections
and joins an encrypted WireGuard mesh with zero inbound ports opened on the
device. Inside your workspace, access follows RBAC roles (with per-device port
filtering via `ATOLOA_WG_MESHCORE_EXPORTS` and Business+ PostgreSQL 16 RLS
fleet-scoped customer portals). When you want browser access to a local web UI,
Proxy-Edge publishes a revocable HTTPS link gated by workspace SSO or an email
allowlist — with CNAME-verified custom domains on Business+ — alongside a
recorded browser terminal, container deployments with host security policies,
32 MiB offline telemetry spool, alerts, and 38 guardrailed MCP tools.
