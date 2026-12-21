---
title: "Remote access behind CGNAT & Starlink"
linkTitle: "CGNAT & Starlink"
seoTitle: "Starlink CGNAT & 4G/5G Remote Access Without Port Forwarding | Atoloa"
description: "Bypass Starlink CGNAT, 4G/5G cellular NAT, and ISP double-NAT without port forwarding, static IP fees, or self-hosted VPS relays. Reach Linux, Windows, macOS, and OpenWrt routers via WireGuard hole punching, encrypted TCP-443 relays, browser terminal, and HTTPS Share Links."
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
    - { label: "Supported hosts", text: "Linux (x86_64/ARM/MIPS), OpenWrt .ipk, Windows Service, macOS" }
    - { label: "Web UI access", text: "One-click HTTPS Share Links with optional SSO or email allowlist" }
    - { label: "Free plan", text: "5 devices, no credit card" }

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
  answer: "Atoloa agents dial out over mTLS + WireGuard, recover seamlessly when IPs roam, and let you reach terminals, SSH, and web UIs without a single inbound port."

pillars:
  eyebrow: "Built for hostile networks"
  title: "Direct when possible, encrypted relay when not"
  items:
    - icon: "globe"
      size: "wide"
      title: "Automatic NAT hole punching + global relays"
      text: "MeshCore probes STUN, UPnP, NAT-PMP, and PCP to establish a direct peer-to-peer WireGuard path even across CGNAT. When both sides sit behind strict symmetric NAT, traffic fails over seamlessly to Atoloa's global relays in North America, Europe, and Asia-Pacific over HTTPS port 443 — where relays only see encrypted WireGuard packets."
      points:
        - "Seamless roaming when Starlink or LTE IPs change"
        - "Zero-decrypt DERP relays over TCP 443 when UDP is blocked"
        - "Multi-region connectors and relays in US, EU, and APAC"
    - icon: "terminal"
      size: "wide"
      title: "Browser terminal & HTTPS Share Links out of the box"
      text: "Open a recorded shell directly from your browser even over high-latency satellite links, or publish a local router, NVR, or Home Assistant web UI with a revocable HTTPS Share Link protected by workspace SSO or an email allowlist."
      points:
        - "Works on Linux, OpenWrt/MIPS `.ipk`, Windows Service (`install.ps1`), and macOS"
        - "Expose an entire remote site LAN behind one OpenWrt or Linux gateway via subnet routing"
        - "Built-in offline alerts and buffered telemetry survive link dropouts"

how:
  eyebrow: "How it works"
  title: "Bring a Starlink or 4G site online in 60 seconds"
  steps:
    - title: "Install on your router, server, or Windows PC"
      text: "Copy the one-line installer from the Atoloa console. On Linux/macOS run `install.sh`; on Windows run `install.ps1` (registers native Windows Service); on OpenWrt install the `.ipk` package."
      codeTitle: "linux / raspberry pi"
      code:
        - '<span class="p">$</span> curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | <span class="nowrap">CLAIM_TOKEN=<span class="s">&lt;token&gt;</span> sh</span>'
    - title: "Verify direct or relayed path"
      text: "The device appears online in your console with live CPU, memory, and latency telemetry — zero router rules touched."
    - title: "Open a shell, SSH, or HTTPS Share Link"
      text: "Launch the browser terminal directly, connect via `atoloa-cli ssh`, or create an email-allowlisted HTTPS Share Link for a local web UI."

faq:
  - q: "Does Atoloa work on Starlink Residential (CGNAT) without a Priority plan?"
    a: "Yes. Atoloa never requires an inbound port or dedicated public IPv4. The agent establishes an outbound connection that works identically on Starlink Residential, Starlink Roam, 4G/5G routers, and apartment CGNAT."
  - q: "What if a corporate or hotel firewall blocks all UDP traffic?"
    a: "When UDP is blocked or both peers are behind hard symmetric NAT, Atoloa falls back automatically to encrypted DERP relays over standard HTTPS (TCP port 443). WireGuard encryption remains end-to-end between your peers."
  - q: "Can I install Atoloa directly on my OpenWrt 4G/5G travel or site router?"
    a: "Yes. Atoloa publishes zero-dependency OpenWrt `.ipk` packages for `x86_64`, `aarch64`, `armv7`, and softfloat `mips`/`mipsel`/`mips64` routers with `procd` service management and UCI configuration."
  - q: "Can I install the agent on a remote Windows PC behind CGNAT?"
    a: "Yes. Run the PowerShell one-liner (`install.ps1`) as Administrator to verify SHA-256 checksums, install Wintun, and register the native `AtoloaAgent` Windows Service."
---

## Built for Starlink, cellular, and double-NAT reality

Carrier-grade NAT is no longer an edge case — it is the default across
Starlink, rural 4G/5G broadband, and modern residential fiber. Rather than
fighting ISP routers with brittle scripts or paying monthly surcharges for
static IPv4 addresses, Atoloa assumes every device starts behind NAT and makes
outbound connectivity the first-class path.
