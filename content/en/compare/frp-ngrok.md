---
title: "Atoloa vs ngrok & frp"
linkTitle: "Atoloa vs ngrok & frp"
seoTitle: "ngrok Alternative & frp Alternative: Private Mesh + Revocable HTTPS Proxy | Atoloa"
description: "Looking for an ngrok alternative or frp alternative without hosting a VPS? Compare ngrok, frp and Atoloa: keep services private on WireGuard by default, publish revocable HTTPS links (temporary, custom or permanent) on demand, plus browser terminal and fleet ops. Free for 5 devices."
icon: "link"
weight: 3
eyebrow: "ngrok & frp Alternative"
heading: 'ngrok &amp; frp alternative: <span class="gradient-text">private by default, public on demand</span>'
lead: "frp and ngrok are tunnels: they make a service behind NAT reachable at a public address. Atoloa keeps services on a private, post-quantum WireGuard network by default, and when you want to publish a web service or webhook, its built-in reverse proxy gives any local HTTP/WebSocket port a random HTTPS link — temporary, custom (up to 365 days) or permanent, revocable anytime — with no port opened and no server to run."
checked: 2026-12-17

glance:
  title: "At a glance"
  rows:
    - { label: "Short-lived public link", verdict: "Atoloa, ngrok", side: "even", text: "Atoloa: one click (preset, custom up to 365d, or permanent), included on Free; frp needs your own server" }
    - { label: "Custom domains / raw TCP", verdict: "frp, ngrok", side: "them", text: "Custom vanity domains, raw TCP/UDP port forwarding and Traffic Policy rules" }
    - { label: "Private access", verdict: "Atoloa", side: "us", text: "Only enrolled devices and signed-in members" }
    - { label: "Server to run", verdict: "frp only", side: "even", text: "frps needs a machine with a public IP" }
    - { label: "Operating devices", verdict: "Atoloa", side: "us", text: "Terminal, rollouts, telemetry and alerts" }
    - { label: "Pricing", verdict: "Different", side: "even", text: "frp free (you pay for the server); ngrok by plan and usage; Atoloa per device" }

pillars:
  eyebrow: "Which one fits"
  title: "Choose by who needs to reach the service"
  lead: "If people or services on the internet must reach it, use a tunnel. If only you, your team and your machines do, keep it private."
  items:
    - icon: "link"
      size: "wide"
      title: "A tunnel fits better when…"
      text: "…something on the internet has to reach your service."
      points:
        - "You need custom vanity domains, raw TCP/UDP port tunnels or gateway rules in front of a public website"
        - "frp: you already run a server with a public IP and want an open-source tool under your control"
        - "ngrok: you want a hosted endpoint in minutes, with rules such as OAuth or IP restrictions in front of it"
    - icon: "shield"
      size: "wide"
      title: "Atoloa fits better when…"
      text: "…only you, your team or your other machines need access."
      points:
        - "Strangers shouldn't reach the device at all, not even its login page"
        - "You reach many devices, not one service, and want a terminal, rollouts, telemetry and alerts for them"
        - "You'd rather not run and patch a public server for the tunnel"
        - "You want to publish a device's web UI or webhook without opening ports: built-in public reverse-proxy gives it a random HTTPS link — preset, custom (up to 365 days) or permanent — and you can revoke it in one click"

compare:
  eyebrow: "Side by side"
  title: "Atoloa, frp and ngrok, feature by feature"
  lead: "What frp and ngrok offer comes from their own documentation and pricing pages; the sources and the date they were checked are listed at the end of this page."
  us: 1
  columns: ["", "Atoloa", "frp", "ngrok"]
  rows:
    - label: "What it is"
      cells: ["A private network with device operations", "An open-source reverse proxy you run yourself", "A hosted tunnel service"]
    - label: "Where a service becomes reachable"
      cells: ["Inside your private network, or at a random public HTTPS link (preset, custom up to 365d, or permanent)", "On a port or domain of your frps server", "At an ngrok endpoint: public, unless you make it internal"]
    - label: "Server you have to run"
      cells: ["None", "frps, on a machine with a public IP", "None"]
    - label: "Encryption"
      cells: ["WireGuard end to end; relays only see ciphertext", "TLS between frpc and frps by default; frpc checks the server certificate only if you configure a CA", "The agent connects out to ngrok on port 443"]
    - label: "Who can connect"
      cells: ["Enrolled devices and signed-in members, by role; anyone with a temporary public link you created", "Anyone who reaches the port, unless you add basic auth (HTTP proxies only) or use STCP or XTCP with a shared secret", "Anyone with the URL, unless you add Traffic Policy rules such as OAuth, OIDC, IP restrictions or basic auth"]
    - label: "A short-lived public link anyone can open (a demo, a preview, testing a webhook)"
      cells: ["Built-in public reverse proxy: random HTTPS link (5m–30d presets, custom up to 365d, or permanent), revocable anytime", "yes", "yes"]
    - label: "A public address that stays up (webhook endpoints, web UIs)"
      cells: ["yes (permanent or custom-TTL random HTTPS links for HTTP/WebSocket ports; no custom domains yet)", "yes", "yes"]
    - label: "For device fleets"
      cells: ["Terminal, health-gated container rollouts, telemetry, logs and alerts", "A dashboard of proxies and their traffic", "A device gateway: an endpoint and credentials per device, for remote access"]
    - label: "Pricing model"
      cells: ["Per device: Free for 5 devices; Plus {price:plus:month}/mo (15 devices, 2 seats); Starter {price:starter:month}/mo (25 devices, 5 seats)", "Free and open source (Apache-2.0); you pay for the server", "A free plan with usage limits; paid plans, some billed by usage"]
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
    a: "Replace them when you want machines private by default, want zero-setup HTTPS links (temporary, custom up to 365 days, or permanent) without running an frps server, and want built-in terminal, rollouts, telemetry and alerts on the same agent. Keep frp or ngrok when you need custom vanity domains, raw TCP/UDP forwarding or edge Traffic Policy rules for a public website. See [remote access without port forwarding](/solutions/remote-access/)."
  - q: "Is it safe to expose a service with frp?"
    a: "It depends on what you add. frp encrypts the link between frpc and frps with TLS by default, but frpc only checks the server's certificate if you configure a CA. A service published on frps is open to anyone who reaches the port unless you add basic auth (HTTP proxies only) or switch to STCP or XTCP, which need a visitor with a shared secret. With Atoloa the device opens no port, so there is no public port of yours to protect."
  - q: "Do I need a server with a public IP?"
    a: "For frp, yes: frps has to be reachable from the internet. ngrok is hosted, so you don't. Atoloa doesn't need one either: the agent only makes outbound connections."
  - q: "Can I receive webhooks or share a demo with Atoloa?"
    a: "Yes. Public reverse-proxy access gives any device HTTP/WebSocket port a random HTTPS link that browsers and webhook senders can reach directly — choose 5m–30d presets, any custom duration up to 365 days, or a permanent link, and revoke it anytime. It is included on every plan including Free. For custom vanity domains or raw TCP/UDP ports, keep a tunnel."
  - q: "How does Atoloa compare to Cloudflare Tunnel?"
    a: "Cloudflare Tunnel excels at putting public web applications behind Cloudflare's CDN and Access policies on your own custom domain. Atoloa is built for private machine-to-machine networking and fleet operations: browser terminal, health-gated container rollouts, telemetry, alerts, 33 MCP tools, and revocable random HTTPS links on demand — with no DNS setup required."
  - q: "How does pricing compare?"
    a: "frp is free and open source (Apache-2.0); you pay for, run and patch the server for frps. ngrok has a free plan with usage limits and paid plans, some billed by usage. Atoloa charges per device: Free covers 5 devices and 2 members (with public proxy links included), Plus starts at {price:plus:month} a month for 15 devices and 2 seats, and Starter is {price:starter:month} a month for 25 devices and 5 team seats."
---

## The short version

frp and ngrok solve "my service is behind NAT and the internet can't reach it"
by giving the service an address on the internet. Atoloa solves "I can't reach
my own machines" by putting them, and you, on a private network.

Both are useful. A tunnel is the right tool when strangers or other services
must connect. A private network is the right tool when only you, your team and
your machines need to.

## How the tunnels work

- **frp** is open-source software. You run frps on a server with a public IP,
  and frpc next to the service dials out to it. frps then serves the service on
  one of its ports, or on a domain for HTTP and HTTPS.
- **ngrok** is a hosted service. Its agent dials out over port 443, and ngrok
  serves an HTTP, HTTPS, TCP or TLS endpoint for you. Endpoints are public
  unless you make them internal.

## What to check before you publish

- **Who can reach it.** A published port or URL is open to anyone who finds it
  until you add a rule. frp offers basic auth on HTTP proxies, and STCP or XTCP
  for visitors with a shared secret. ngrok offers Traffic Policy rules such as
  OAuth, OpenID Connect, IP restrictions and basic auth.
- **The tunnel itself.** frp turns TLS on by default between frpc and frps,
  but frpc only checks the server's certificate if you configure a CA.
- **The service behind it.** Whatever is published is now reachable from the
  internet, so its own login and updates matter.

## What Atoloa does instead

Each device runs one agent that only makes outbound connections and joins an
encrypted WireGuard network. Only enrolled devices and signed-in members can
use it, and access follows their roles. From the same console you open a
terminal on the device, roll out containers with health checks, and watch telemetry,
logs and alerts.
