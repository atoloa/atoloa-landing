---
title: "Remote access without port forwarding"
linkTitle: "Remote access"
seoTitle: "Bypass CGNAT & Remote Access Without Port Forwarding — Zero Open Ports | Atoloa"
description: "Bypass CGNAT, Starlink and 4G without port forwarding, dynamic DNS or a jump host. Reach Linux servers, OpenWrt routers, NAS and Raspberry Pi via browser terminal, Mesh SSH and revocable HTTPS links. Free for 5 devices."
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
    - { label: "Public link", text: "Public reverse proxy: random HTTPS link to a device's web port (preset, custom up to 365d, or permanent), revocable anytime" }
    - { label: "Free plan", text: "5 devices, no credit card" }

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
        - "Open a router, NAS or Home Assistant page from anywhere through public reverse-proxy access: a random HTTPS link (preset, custom up to 365d, or permanent) revocable at any time, included on every plan including Free, while the port stays bound to the device"
    - icon: "key"
      size: "wide"
      title: "Plain OpenSSH over the mesh"
      text: "Keep your SSH workflow: `atoloa-cli` works as the ProxyCommand, so `ssh`, `scp` and VS Code Remote-SSH reach the device over the encrypted mesh once the device exposes sshd to it (an agent setting)."
    - icon: "globe"
      title: "Through CGNAT, Starlink and 4G"
      text: "Peers punch through NAT for a direct path (STUN, UPnP, NAT-PMP, PCP) and fall back to encrypted relays — over TCP 443 if that's all the network allows."
    - icon: "mesh"
      title: "A whole site behind one gateway"
      text: "Devices that can't run the agent — cameras, PLCs, printers — join through a Linux gateway that routes its site LAN onto the mesh; you reach them from Linux or macOS with `atoloa-cli` (advanced)."
    - icon: "chart"
      title: "Know it's up before you connect"
      text: "Configurable telemetry (30s default; 60s minimum on Free, down to 10s on Pro+) and a built-in device-offline alert tell you a machine went down before you need it."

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
      text: "The device appears online in the console. Click Terminal and you have a shell — from your desk, your phone or a hotel Wi-Fi."
    - title: "Or use your own SSH client"
      text: "With sshd exposed to the mesh on the device, point OpenSSH at it through `atoloa-cli`."
      codeTitle: "your laptop"
      code:
        - '<span class="p">$</span> ssh -o ProxyCommand=<span class="s">''atoloa-cli ssh %h''</span> pi@rpi-home-12'

compare:
  eyebrow: "Options compared"
  title: "Ways to reach a machine behind NAT"
  us: 1
  columns: ["", "Atoloa", "Port forwarding + DDNS", "Reverse SSH / jump host", "Public tunnel"]
  rows:
    - label: "Works behind CGNAT, Starlink or 4G"
      cells: ["yes", "no", "yes", "yes"]
    - label: "No open ports; nothing public until you publish it"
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
    a: "You don't need an inbound port at all. Atoloa's agent dials out from behind CGNAT; peers then connect directly through NAT hole punching where the network allows, and through encrypted relays where it doesn't. It works the same on Starlink, 4G/5G routers and apartment networks."
  - q: "Can I SSH into a device behind NAT?"
    a: "Yes. The browser terminal works on every device with no setup. For your own SSH client, expose sshd to the mesh on the device (an agent setting) and use `atoloa-cli` as the ProxyCommand; `ssh`, `scp` and VS Code Remote-SSH then work over the encrypted mesh."
  - q: "Is port forwarding safe?"
    a: "It exposes the service to the whole internet, where SSH and admin pages are scanned constantly. It can be hardened, but the safest open port is the one you never open — Atoloa needs none."
  - q: "Do I need a static IP or dynamic DNS?"
    a: "No. You reach devices by name in the console and in `atoloa-cli`, wherever they are and however often their public address changes."
  - q: "How do I reach cameras, PLCs or printers that can't run the agent?"
    a: "Put one Linux gateway on that site and let it route the site LAN onto the mesh (subnet routing). Everything behind it is then reachable through the gateway — today from Linux or macOS with `atoloa-cli`, as an advanced setup; desktop apps are in development."
  - q: "Can I access a Windows PC?"
    a: "Yes. The device agent runs natively on Linux (x86_64, ARM, MIPS), OpenWrt (`.ipk`), macOS, and Windows (native `AtoloaAgent` Windows Service installed via `install.ps1` with automatic Wintun setup). You can also reach non-agent Windows hosts on a site LAN through a Linux or OpenWrt subnet router."
  - q: "Is it free?"
    a: "Free covers 5 devices and 5 personal machines (plus public reverse-proxy links) with no credit card; Plus covers 15 devices and 2 seats for {price:plus:month}/month. See [pricing](/pricing/)."
---
