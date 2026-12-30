---
title: "Remote access without port forwarding"
linkTitle: "Remote access"
seoTitle: "Bypass CGNAT & Remote Access Without Port Forwarding — Zero Open Ports | Atoloa"
description: "Bypass CGNAT, Starlink and 4G without port forwarding, dynamic DNS or a jump host. Reach Linux servers, NAS and Raspberry Pi with a browser terminal, SSO Proxy-Edge, or port forwarding via atoloa-cli. Free for 10 active devices."
icon: "terminal"
weight: 2
eyebrow: "Remote access"
heading: 'Reach any machine behind NAT. <span class="gradient-text">No port forwarding.</span>'
lead: "Carrier-grade NAT, Starlink and 4G took away the public IP. Atoloa gives you a way in that doesn't need one: an outbound-only agent, a terminal in your browser and an encrypted WireGuard mesh."
heroCTA:
  secondary:
    text: "How it works"
    url: "#how-it-works"

glance:
  title: "At a glance"
  rows:
    - { label: "Public IP", text: "Not needed" }
    - { label: "Port forwarding", text: "None: the agent only dials out" }
    - { label: "Works behind", text: "NAT, CGNAT, 4G, Starlink and TCP-443-only firewalls" }
    - { label: "You connect from", text: "Any browser; `atoloa-cli` on Linux and macOS" }
    - { label: "HTTPS links", text: "Built-in Proxy-Edge HTTPS URLs gated by public access, workspace SSO, or email allowlist (temp ≤24h on Free, permanent from Starter; custom domains on Business+)." }
    - { label: "Free plan", text: "10 active devices (archived free), no credit card" }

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
      title: "A terminal in your browser"
      text: "Open a shell on any online device from the console, over the agent's existing outbound connection. Nothing to install on your laptop, nothing to configure on the device."
      points:
        - "On every plan, including Free"
        - "Granted by role"
        - "Open a web page on the device, such as Home Assistant, via an SSO-gated Proxy-Edge HTTPS link or by forwarding its port to your laptop (forwarding needs an account with a password; accounts created with Google or GitHub can't use it yet)"
    - icon: "key"
      size: "wide"
      title: "Your own SSH client"
      text: "If your account has a password, atoloa-cli can forward a local port from your laptop to the device over the private network, for your own SSH client. Accounts created by signing up with Google or GitHub can't use atoloa-cli yet; use the browser terminal. `ssh`, `scp` and VS Code Remote-SSH connect to the forwarded port."
    - icon: "globe"
      title: "Through CGNAT, Starlink and 4G"
      text: "Peers punch through NAT for a direct path (STUN, UPnP, NAT-PMP, PCP) and fall back to encrypted relays — over TCP 443 if that's all the network allows."
    - icon: "mesh"
      title: "A whole site behind one gateway"
      text: "Devices that can't run the agent — cameras, PLCs, printers — join through a Linux gateway that routes its site LAN onto the mesh; you reach them from Linux or macOS with `atoloa-cli` (advanced)."
    - icon: "chart"
      title: "Know it's up before you connect"
      text: "Configurable telemetry (shortest interval: 60s on Free, 30s on Starter, 10s from Pro) and a built-in device-offline alert tell you a machine went down before you need it."

how:
  eyebrow: "How it works"
  title: "Reach a Raspberry Pi behind CGNAT in three steps"
  steps:
    - title: "Install the agent"
      text: "Run the install command from the console on the Pi, server or industrial PC. It enrolls with its own certificate and connects out — nothing to change on the router."
      codeTitle: "raspberry pi · root"
      code:
        - '<span class="p">$</span> curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | <span class="nowrap">CLAIM_TOKEN=<span class="s">&lt;token&gt;</span> sh</span>'
    - title: "Open a terminal"
      text: "The device appears online in the console. Click Terminal and you have a shell — from your desk, your phone or a hotel Wi-Fi. If the device page has no Terminal button, open Plugins and turn on Terminal, Containers, WireGuard, Telemetry and Logs."
    - title: "Or use your own SSH client"
      text: "Use your auto-provisioned Default Mesh, forward the device's SSH port with `atoloa-cli`, and point OpenSSH at the local port. If you own the organization and sign in with a password, set up two-factor sign-in in the console first."
      codeTitle: "your laptop"
      code:
        - '<span class="p">$</span> atoloa-cli login --server https://api.atoloa.com --email you@example.com'
        - '<span class="p">$</span> atoloa-cli config set-tenant &lt;organization-id&gt;'
        - '<span class="p">$</span> atoloa-cli network list'
        - '<span class="p">$</span> atoloa-cli network peers &lt;network-id&gt;'
        - '<span class="p">$</span> atoloa-cli network connect &lt;network-id&gt; --forward 127.0.0.1:2222=&lt;mesh-ip&gt;:22'
        - '<span class="p">$</span> ssh -p 2222 pi@127.0.0.1'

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
    - label: "Browser terminal with role-based access"
      cells: ["yes", "no", "no", "no"]
    - label: "Telemetry and offline alerts"
      cells: ["yes", "no", "no", "no"]
  link:
    path: "/compare/frp-ngrok"
    text: "Atoloa vs frp and ngrok, in detail"

faq:
  - q: "How do I access a Raspberry Pi from outside my network without port forwarding?"
    a: "Install the Atoloa agent on the Pi. It makes an outbound connection, so it works behind any router or carrier NAT, and the Pi shows up in your console where you can open a terminal from any browser. Nothing is forwarded on the router and the Pi gets no public address."
  - q: "How can I get around CGNAT for remote access?"
    a: "You don't need an inbound port at all. Atoloa's agent dials out from behind CGNAT; your laptop and the device then connect directly through NAT hole punching where the network allows, and through encrypted relays where it doesn't. It works the same on Starlink, 4G/5G routers and apartment networks."
  - q: "Which NAT traversal tool is best, and how is Atoloa different?"
    a: "Tools such as frp and ngrok map a port on your device to a public address, which suits raw public exposure. If you need authenticated access and operations, Atoloa fits better: the device opens no inbound port, members sign in, the browser terminal is granted by role, Proxy-Edge publishes revocable HTTPS links behind public, workspace SSO, or email allowlist gates (with custom domains on Business+), and metrics, alerts and container deployment come with it."
  - q: "Is port forwarding safe?"
    a: "It exposes the service to the whole internet, where SSH and admin pages are scanned constantly. It can be hardened, but the safest open port is the one you never open — Atoloa needs none."
  - q: "Can I SSH into a device behind NAT?"
    a: "Yes. The browser terminal needs no setup on the device. If the device page has no Terminal button, open Plugins and turn on Terminal, Containers, WireGuard, Telemetry and Logs. For your own SSH client, use your auto-provisioned Default Mesh, forward the device's SSH port with `atoloa-cli` (it needs an account with a password; accounts created with Google or GitHub can't use it yet), and point `ssh`, `scp` or VS Code Remote-SSH at the local port."
  - q: "Do I need a static IP or dynamic DNS?"
    a: "No. You reach devices by name in the console, wherever they are and however often their public address changes."
  - q: "How fast is remote access to a NAS?"
    a: "Managing a NAS from the browser terminal rarely runs into bandwidth limits. Reaching a file service on the NAS directly is advanced use: forward its port to your laptop with `atoloa-cli` (it needs an account with a password; accounts created with Google or GitHub can't use it yet). When the network allows, the two ends connect directly and speed depends mostly on their upload bandwidth; when they can't, traffic goes through an encrypted relay and is limited by the relay and your traffic allowance."
  - q: "How do I reach cameras, PLCs or printers that can't run the agent?"
    a: "Put one Linux gateway on that site and let it route the site LAN onto the mesh (subnet routing). Everything behind it is then reachable through the gateway — today from Linux or macOS with `atoloa-cli`, as an advanced setup; desktop apps are in development."
  - q: "Can I access a Windows PC?"
    a: "A Windows build is available; it has had less testing than the Linux builds. You can also reach Windows hosts that don't run the agent on a site LAN through a Linux subnet router."
  - q: "Is it free?"
    a: "Free covers 10 active devices (archived free) and 6 personal machines with no credit card; Starter covers 30 devices and 5 seats for {price:starter:month}/month. Inviting teammates works directly from the console. See [pricing](/pricing/)."
---
