---
title: "Remote access behind CGNAT & Starlink"
linkTitle: "CGNAT & Starlink"
seoTitle: "Starlink CGNAT & 4G/5G Remote Access Without Port Forwarding | Atoloa"
description: "Bypass Starlink CGNAT, 4G/5G cellular NAT, and ISP double-NAT without port forwarding, static IP fees, or self-hosted VPS relays. Reach Linux and macOS machines with a browser terminal, or forward a port from your laptop over WireGuard with NAT hole punching and encrypted TCP-443 relays."
icon: "globe"
weight: 4
eyebrow: "CGNAT & Starlink"
heading: 'Bypass Starlink &amp; 4G CGNAT. <span class="gradient-text">No public IP required.</span>'
lead: "Starlink residential, 4G/5G routers, and fiber ISPs increasingly place customers behind Carrier-Grade NAT (CGNAT), where port forwarding and dynamic DNS simply fail. Atoloa's outbound-only agent punches directly through NAT over WireGuard and falls back automatically to encrypted TCP-443 relays when symmetric NAT blocks direct packets."
heroCTA:
  secondary:
    text: "How it works"
    url: "#how-it-works"

glance:
  title: "At a glance"
  rows:
    - { label: "Static IP / Business plan", text: "Not needed — works on standard Starlink & 4G/5G CGNAT" }
    - { label: "Router port forwarding", text: "Zero inbound ports opened" }
    - { label: "NAT traversal", text: "STUN/DISCO WireGuard hole punching + global encrypted TCP-443 DERP relays" }
    - { label: "Supported hosts", text: "Linux (x86_64/ARM/MIPS) and macOS. An OpenWrt .ipk package is available; it has had less testing, and on OpenWrt the port list can't be set yet." }
    - { label: "Web UI access", text: "Publish SSO- or email-allowlist-gated Proxy-Edge HTTPS links (temp ≤24h on Free, permanent from Starter; custom domains on Business+), or forward the port with `atoloa-cli`." }
    - { label: "Free plan", text: "10 active devices (archived free, P2P direct free), no credit card" }

problem:
  eyebrow: "Why standard remote access fails on Starlink & 4G"
  title: "CGNAT breaks port forwarding, DDNS, and naive VPNs"
  items:
    - kicker: "Shared IPv4"
      title: "Your router has no public IPv4"
      text: "On Starlink and mobile broadband, your router's WAN address sits in 100.64.0.0/10. Opening port 22 or 8123 on the router never reaches the internet."
    - kicker: "Expensive workarounds"
      title: "Static IPs and VPS jump boxes add ongoing cost"
      text: "Upgrading to a Priority/Business plan or maintaining an frps/WireGuard VPS just to reach a remote site means paying extra every month and patching another internet-facing server."
    - kicker: "Unstable links"
      title: "Cellular handoffs break reverse SSH tunnels"
      text: "When a 4G/5G modem or Starlink dish switches PoPs, static reverse-SSH tunnels hang silently until someone power-cycles the site."
  answer: "Atoloa agents dial out over mTLS + WireGuard, reconnect on their own when IPs change, and let you reach a terminal from the browser, web UIs over SSO-gated Proxy-Edge HTTPS links, and SSH through a port forward, without a single inbound port."

pillars:
  eyebrow: "Built for hostile networks"
  title: "Direct when possible, encrypted relay when not"
  items:
    - icon: "globe"
      size: "wide"
      title: "Automatic NAT hole punching + global relays"
      text: "MeshCore probes STUN, UPnP, NAT-PMP, and PCP to establish a direct peer-to-peer WireGuard path even across CGNAT. When both sides sit behind strict symmetric NAT, traffic falls back to Atoloa's global relays in North America, Europe, and Asia-Pacific over HTTPS port 443 — where relays only see encrypted WireGuard packets."
      points:
        - "Reconnects on its own when Starlink or LTE IPs change"
        - "Zero-decrypt DERP relays over TCP 443 when UDP is blocked"
        - "Multi-region connectors and relays in US, EU, and APAC"
    - icon: "terminal"
      size: "wide"
      title: "Browser terminal and port forwarding"
      text: "Open a recorded shell directly from your browser even over high-latency satellite links. For a web UI on the device, such as Home Assistant, publish an SSO-gated Proxy-Edge HTTPS link or forward its port to your laptop. If your account has a password, atoloa-cli can forward a local port from your laptop to the device over the private network, for your own SSH client. Accounts created by signing up with Google or GitHub can't use atoloa-cli yet; use the browser terminal."
      points:
        - "The installer sets up a systemd, SysV, OpenWrt procd or launchd service; systemd installs have had the most testing."
        - "Reach an entire remote site LAN behind one Linux gateway via subnet routing"
        - "Built-in offline alerts and buffered telemetry survive link dropouts"

how:
  eyebrow: "How it works"
  title: "Bring a Starlink or 4G site online"
  steps:
    - title: "Install on your server or gateway"
      text: "Copy the one-line installer from the Atoloa console and run it as root on Linux or macOS. On OpenWrt, an `.ipk` package is available, with less testing."
      codeTitle: "linux / raspberry pi · root"
      code:
        - '<span class="p">$</span> curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | <span class="nowrap">CLAIM_TOKEN=<span class="s">&lt;token&gt;</span> sh</span>'
    - title: "Check that the device is online"
      text: "The device appears online in your console — zero router rules touched. If the device page has no Terminal button, open Plugins and turn on Terminal, Containers, WireGuard, Telemetry and Logs."
    - title: "Open a shell, or SSH from your laptop"
      text: "Launch the browser terminal directly. For your own SSH client, connect to your auto-provisioned Default Mesh and forward the device's SSH port with `atoloa-cli` (it needs an account with a password; accounts created with Google or GitHub can't use it yet)."

faq:
  - q: "Does Atoloa work on Starlink Residential (CGNAT) without a Priority plan?"
    a: "Yes. Atoloa never requires an inbound port or dedicated public IPv4. The agent establishes an outbound connection that works identically on Starlink Residential, Starlink Roam, 4G/5G routers, and apartment CGNAT."
  - q: "What if a corporate or hotel firewall blocks all UDP traffic?"
    a: "When UDP is blocked or both peers are behind hard symmetric NAT, Atoloa falls back automatically to encrypted DERP relays over standard HTTPS (TCP port 443). WireGuard encryption remains end-to-end between your peers."
  - q: "Can I install Atoloa directly on my OpenWrt 4G/5G travel or site router?"
    a: "An OpenWrt .ipk package is available; it has had less testing, and on OpenWrt the port list can't be set yet."
  - q: "Can I install the agent on a remote Windows PC behind CGNAT?"
    a: "A Windows build is available; it has had less testing than the Linux builds."
---

## Built for Starlink, cellular, and double-NAT reality

Carrier-grade NAT is no longer an edge case — it is the default across
Starlink, rural 4G/5G broadband, and modern residential fiber. Rather than
fighting ISP routers with brittle scripts or paying monthly surcharges for
static IPv4 addresses, Atoloa assumes every device starts behind NAT and makes
outbound connectivity the first-class path.
