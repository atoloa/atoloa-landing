---
title: "Remote access without port forwarding"
linkTitle: "Remote access"
seoTitle: "Zero-Port Remote Access Without Port Forwarding | Atoloa"
description: "Reach Linux, macOS, and Windows machines behind CGNAT, Starlink, or 4G with zero open ports. Recorded browser terminal, Proxy-Edge, and atoloa-cli SSH."
icon: "terminal"
weight: 3
date: 2026-09-15
lastmod: 2026-12-30
eyebrow: "Remote access"
heading: 'Reach any machine behind NAT. <span class="gradient-text">No port forwarding.</span>'
lead: "Carrier-grade NAT, Starlink and 4G took away the public IP. Atoloa gives you a way in that doesn't need one: an outbound-only agent, a recorded browser terminal, SSO Proxy-Edge, and an encrypted WireGuard mesh."
heroCTA:
  secondary:
    text: "How it works"
    url: "#how-it-works"

glance:
  title: "At a glance"
  rows:
    - { label: "Public IP", text: "Not needed" }
    - { label: "Port forwarding", text: "None: the agent only dials out" }
    - { label: "Works behind", text: "NAT, CGNAT, 4G/5G, Starlink and TCP-443-only firewalls" }
    - { label: "You connect from", text: "Any browser; `atoloa-cli` on macOS, Linux, and Windows (browser OAuth with Google/GitHub)" }
    - { label: "HTTPS links", text: "Built-in Proxy-Edge HTTPS URLs gated by public access, workspace SSO, or email allowlist (temp ≤24h on Free, permanent from Starter; custom device domains from Pro+)." }
    - { label: "Free plan", text: "10 active devices (archived free, P2P direct free), no credit card" }

problem:
  eyebrow: "The problem"
  title: "The usual ways in don't work anymore — or aren't safe"
  items:
    - kicker: "CGNAT"
      title: "There's no port to forward"
      text: "Behind carrier-grade NAT, Starlink or a 4G router your machine shares a public address with strangers. Port forwarding and dynamic DNS simply have nothing to point at."
    - kicker: "Exposed"
      title: "An open port is a public invitation"
      text: "Where forwarding does work, SSH, NAS and admin pages are scanned within minutes of going online. One weak password is all it takes."
    - kicker: "Fragile"
      title: "Tunnels and jump hosts break quietly"
      text: "Reverse-SSH tunnels drop when the network changes, and a jump host is one more server to patch, pay for and secure."
  answer: "The Atoloa agent dials out and keeps the machine reachable from your console — through any NAT, with no port opened on the device."

pillars:
  eyebrow: "What you get"
  title: "Every way in, without a single open port"
  items:
    - icon: "terminal"
      size: "wide"
      title: "A recorded terminal in your browser"
      text: "Open a shell on any online device from the console, over the agent's existing outbound mTLS connection, recorded automatically as compressed `asciicast v2`. Nothing to install on your laptop, nothing to configure on the device."
      points:
        - "On every plan, including Free, with all 6 plugins enabled automatically on new workspaces"
        - "Granted by role and retained 7 days to 3 years by plan for audit replay"
        - "Open a device web UI (such as Home Assistant) via an SSO-gated Proxy-Edge HTTPS link or by forwarding its port with `atoloa-cli`"
    - icon: "key"
      size: "wide"
      title: "Your own SSH client via atoloa-cli"
      text: "Sign in on macOS, Linux, or Windows with `atoloa-cli login --server https://api.atoloa.com` (browser OAuth with Google or GitHub, `--email` for password accounts, or `--api-key` for CI/automation). Run `ssh -o ProxyCommand='atoloa-cli ssh %h' pi@<device-name>` directly, or forward any TCP port or SOCKS5 proxy for `scp` and VS Code Remote-SSH."
    - icon: "globe"
      title: "Through CGNAT, Starlink and 4G"
      text: "Peers punch through NAT for a direct path (STUN, UPnP, NAT-PMP, PCP; P2P direct traffic is 100% free) and fall back to encrypted DERP relays over TCP 443 when UDP is blocked."
    - icon: "mesh"
      title: "A whole site behind one gateway"
      text: "Devices that can't run the agent — cameras, PLCs, printers — join via pure userspace zero-root SNAT subnet routing (Linux gateway recommended), reachable from macOS, Linux, or Windows with `atoloa-cli`."
    - icon: "chart"
      title: "Know it's up before you connect"
      text: "Configurable telemetry (shortest interval: 60s on Free, 30s on Starter, 10s from Pro), 32 MiB on-disk offline spool, and built-in default offline/resource alerts tell you when a machine drops."

how:
  eyebrow: "How it works"
  title: "Reach a Raspberry Pi behind CGNAT in three steps"
  steps:
    - title: "Install the agent"
      text: "Run the install command from the console on the Pi, server, Mac, or industrial PC (Windows uses `install.ps1`). It enrolls with an on-device ML-DSA-65 key and connects out — zero router changes."
      codeTitle: "raspberry pi · root"
      code:
        - '<span class="p">$</span> curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | <span class="nowrap">CLAIM_TOKEN=<span class="s">&lt;token&gt;</span> sh</span>'
    - title: "Open a recorded browser terminal"
      text: "New workspaces automatically enable all 6 built-in plugins and create a `Default Mesh`. The device appears online in the console — click Terminal for a recorded shell from your desk, phone, or hotel Wi-Fi."
    - title: "Or connect with your own OpenSSH client"
      text: "Sign in via browser OAuth (your workspace is selected automatically if you belong to one; run `atoloa-cli config set-tenant <org-id>` only for multiple orgs). Connect directly by device name using `atoloa-cli ssh`, or forward any TCP port over your `Default Mesh`."
      codeTitle: "your laptop (macOS / Linux / Windows)"
      code:
        - '<span class="p">$</span> atoloa-cli login --server https://api.atoloa.com'
        - '<span class="p">$</span> ssh -o ProxyCommand=''atoloa-cli ssh %h'' pi@&lt;device-name&gt;'
        - '<span class="c"># Or forward any TCP port / SOCKS5 over your Default Mesh:</span>'
        - '<span class="p">$</span> atoloa-cli network list'
        - '<span class="p">$</span> atoloa-cli network connect &lt;network-id&gt; --forward 127.0.0.1:2222=&lt;mesh-ip&gt;:22'

compare:
  eyebrow: "Options compared"
  title: "Ways to reach a machine behind NAT"
  us: 1
  columns: ["", "Atoloa", "Port forwarding + DDNS", "Reverse SSH / jump host", "Public tunnel"]
  rows:
    - label: "Works behind CGNAT, Starlink or 4G"
      cells: ["yes", "no", "yes", "yes"]
    - label: "No open ports on the public internet"
      cells: ["yes", "no", "part", "no"]
    - label: "No server of your own to run"
      cells: ["yes", "yes", "no", "part"]
    - label: "Recorded browser terminal with RBAC"
      cells: ["yes", "no", "no", "no"]
    - label: "Telemetry, 32 MiB spool & offline alerts"
      cells: ["yes", "no", "no", "no"]
  link:
    path: "/compare/frp-ngrok"
    text: "Atoloa vs frp and ngrok, in detail"

faq:
  - q: "How do I access a Raspberry Pi from outside my network without port forwarding?"
    a: "Install `atoloa-agent` on the Pi. It makes an outbound connection, so it works behind any router or carrier NAT, and the Pi shows up in your console where you can open a recorded browser terminal. Nothing is forwarded on the router and the Pi gets no public address."
  - q: "How can I get around CGNAT for remote access?"
    a: "You don't need an inbound port at all. Atoloa's agent dials out from behind CGNAT; your laptop and the device then connect directly through NAT hole punching where the network allows (100% free P2P), and through encrypted TCP 443 DERP relays where it doesn't. It works the same on Starlink, 4G/5G routers and apartment networks."
  - q: "Which NAT traversal tool is best, and how is Atoloa different?"
    a: "Tools such as frp and ngrok map a port on your device to a public address, which suits raw public exposure. If you need authenticated access and operations, Atoloa fits better: the device opens no inbound port, members sign in, the browser terminal is role-gated and recorded, Proxy-Edge publishes revocable HTTPS links behind public, workspace SSO, or email allowlist gates (custom device domains from Pro+), and metrics, alerts and container deployment come built in."
  - q: "Is port forwarding safe?"
    a: "It exposes the service to the whole internet, where SSH and admin pages are scanned constantly. It can be hardened, but the safest open port is the one you never open — Atoloa needs none."
  - q: "Can I SSH into a device behind NAT?"
    a: "Yes. New workspaces automatically enable all 6 built-in plugins and create a `Default Mesh`, so the recorded browser terminal works immediately. For your own OpenSSH client (`ssh`, `scp`, or VS Code Remote-SSH), sign in with `atoloa-cli login --server https://api.atoloa.com` (Google/GitHub browser OAuth, `--email`, or `--api-key` on macOS, Linux, and Windows) and run `ssh -o ProxyCommand='atoloa-cli ssh %h' pi@<device-name>`."
  - q: "Do I need a static IP or dynamic DNS?"
    a: "No. You reach devices by name in the console or via `atoloa-cli ssh`, wherever they are and however often their public address changes."
  - q: "How fast is remote access to a NAS?"
    a: "Managing a NAS from the browser terminal rarely runs into bandwidth limits. To reach a file service directly, forward its port with `atoloa-cli` on macOS, Linux, or Windows over your `Default Mesh`. When NAT allows, direct P2P WireGuard traffic is unmetered and runs at your upload link speed; when relayed, traffic uses encrypted DERP relays within your monthly egress quota."
  - q: "How do I reach cameras, PLCs or printers that can't run the agent?"
    a: "Install `atoloa-agent` on one host on that site LAN (a Linux gateway is recommended) and enable pure userspace zero-root SNAT subnet routing. Everything behind it becomes reachable from macOS, Linux, or Windows via `atoloa-cli`."
  - q: "Can I access a Windows PC?"
    a: "Yes. `atoloa-agent` ships native Windows `amd64` and `arm64` builds installed via `install.ps1` as the native Windows Service `AtoloaAgent` (supporting MeshCore, Proxy-Edge, telemetry, file logs, and pipe-backed PowerShell/CMD terminal; Docker named-pipe and ConPTY resize are on the roadmap). You can also reach unmanaged Windows hosts on a site LAN through a subnet router."
  - q: "Is it free?"
    a: "Free covers 10 active devices (archived free, P2P direct free) and 6 personal machines with no credit card; Starter covers 30 devices and 5 seats for {price:starter:month}/month. See [pricing](/pricing/)."
---
