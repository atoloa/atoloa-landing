---
title: "Remote access behind CGNAT & Starlink"
linkTitle: "CGNAT & Starlink"
seoTitle: "Starlink & 4G/5G CGNAT Zero-Port Remote Access | Atoloa"
description: "Bypass Starlink, 4G/5G, and ISP CGNAT with zero open ports or static IPs. Direct WireGuard P2P, TCP 443 relays, 32 MiB offline spool, and browser terminal."
icon: "globe"
weight: 5
date: 2026-09-15
lastmod: 2026-12-30
eyebrow: "CGNAT & Starlink"
heading: 'Bypass Starlink &amp; 4G CGNAT. <span class="gradient-text">No public IP required.</span>'
lead: "Starlink residential, 4G/5G routers, and fiber ISPs increasingly place customers behind Carrier-Grade NAT (CGNAT), where port forwarding and dynamic DNS simply fail. Atoloa's outbound-only agent punches directly through NAT over userspace WireGuard and falls back automatically to encrypted TCP-443 relays when symmetric NAT blocks direct packets."
heroCTA:
  secondary:
    text: "How it works"
    url: "#how-it-works"

glance:
  title: "At a glance"
  rows:
    - { label: "Static IP / Business plan", text: "Not needed — works on standard Starlink & 4G/5G CGNAT" }
    - { label: "Router port forwarding", text: "Zero inbound ports opened" }
    - { label: "NAT traversal", text: "Automatic NAT traversal & WireGuard hole punching (free P2P) + encrypted TCP-443 DERP relays" }
    - { label: "Supported hosts", text: "Linux (x86_64/ARM/MIPS), macOS (`launchd`), and Windows (`AtoloaAgent` service via `install.ps1`). OpenWrt `.ipk` also available." }
    - { label: "Web UI access", text: "Publish SSO- or email-allowlist-gated Proxy-Edge HTTPS links (temp ≤24h on Free, permanent from Starter; custom device domains from Pro+), or forward ports with `atoloa-cli`." }
    - { label: "Outage resilience", text: "32 MiB on-disk offline spool buffers both telemetry and logs through drops; flushes on reconnect" }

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
  answer: "Atoloa agents dial out over mTLS 1.3 + userspace WireGuard, reconnect on their own when IPs change, buffer 32 MiB of telemetry and logs on disk during outages, and give you recorded terminals and Proxy-Edge HTTPS links with zero open ports."

pillars:
  eyebrow: "Built for hostile networks"
  title: "Direct when possible, encrypted relay when not"
  items:
    - icon: "globe"
      size: "wide"
      title: "Automatic NAT hole punching + global relays"
      text: "MeshCore probes STUN, UPnP, NAT-PMP, and PCP to establish a direct peer-to-peer WireGuard path (100% free and unmetered) even across CGNAT. When both sides sit behind strict symmetric NAT, traffic falls back to Atoloa's global relays in North America, Europe, and Asia-Pacific over HTTPS port 443 — where relays forward ciphertext only."
      points:
        - "Reconnects automatically when Starlink or LTE IPs rotate"
        - "Zero-decrypt DERP relays over TCP 443 when UDP is blocked"
        - "Multi-region connectors and relays in the US, EU (Frankfurt), and Japan (Tokyo)"
    - icon: "terminal"
      size: "wide"
      title: "Recorded terminal, 32 MiB offline spool & atoloa-cli"
      text: "Open an `asciicast v2`-recorded shell directly from your browser even over high-latency satellite links. Publish SSO-gated Proxy-Edge HTTPS links for device web UIs (such as Home Assistant), or connect with `atoloa-cli` on macOS, Linux, or Windows via browser OAuth (Google/GitHub, `--email`, or `--api-key`) for OpenSSH and port forwarding."
      points:
        - "Installers configure systemd, SysV, OpenWrt procd, macOS launchd, or native Windows Service `AtoloaAgent` (no host TUN or Wintun required)"
        - "Route an entire remote site LAN onto the mesh via pure userspace zero-root SNAT subnet routing (Linux gateway recommended)"
        - "32 MiB on-disk FIFO offline spool buffers both telemetry and logs through cellular/satellite outages and flushes in batches on reconnect, paired with built-in default offline alerts"

how:
  eyebrow: "How it works"
  title: "Bring a Starlink or 4G site online"
  steps:
    - title: "Install on your server, gateway, or Windows PC"
      text: "Copy the one-line installer from the Atoloa console and run it as root on Linux or macOS (`install.ps1` in Admin PowerShell on Windows; OpenWrt `.ipk` also available)."
      codeTitle: "linux / raspberry pi · root"
      code:
        - '<span class="p">$</span> curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | <span class="nowrap">CLAIM_TOKEN=<span class="s">&lt;token&gt;</span> sh</span>'
    - title: "Check that the device is online"
      text: "New workspaces automatically enable all 6 built-in plugins and provision a `Default Mesh`. The device appears online in your console with zero router rules touched."
    - title: "Open a recorded shell, or SSH from your laptop"
      text: "Launch the recorded browser terminal directly. For your own OpenSSH client on macOS, Linux, or Windows, run `atoloa-cli login --server https://api.atoloa.com` (Google/GitHub browser OAuth) and connect via `ssh -o ProxyCommand='atoloa-cli ssh %h' user@<device-name>` or forward ports over your `Default Mesh`."

faq:
  - q: "Does Atoloa work on Starlink Residential (CGNAT) without a Priority plan?"
    a: "Yes. Atoloa never requires an inbound port or dedicated public IPv4. The agent establishes an outbound connection that works identically on Starlink Residential, Starlink Roam, 4G/5G routers, and apartment CGNAT."
  - q: "What if a corporate or hotel firewall blocks all UDP traffic?"
    a: "When UDP is blocked or both peers are behind hard symmetric NAT, Atoloa falls back automatically to encrypted DERP relays over standard HTTPS (TCP port 443). WireGuard encryption remains end-to-end between your peers."
  - q: "What happens to telemetry and logs during a 4G or Starlink outage?"
    a: "Each agent maintains a `32 MiB` on-disk FIFO offline spool that buffers both telemetry and logs while disconnected and flushes them in batches automatically as soon as connectivity returns. Built-in default offline alerts notify you when a site goes dark."
  - q: "Can I install Atoloa directly on my OpenWrt 4G/5G travel or site router?"
    a: "Yes — an OpenWrt `.ipk` package is available alongside static Linux MIPS/ARM binaries. The `.ipk` build has had less testing than systemd Linux, and on OpenWrt the port list (`ATOLOA_WG_MESHCORE_EXPORTS`) can't be set yet."
  - q: "Can I install the agent on a remote Windows PC behind CGNAT?"
    a: "Yes. Run `install.ps1` in an elevated PowerShell window to install the native Windows Service `AtoloaAgent` (amd64/arm64) with pure userspace WireGuard (no TUN driver needed). Windows supports core management, MeshCore, Proxy-Edge, telemetry, file logs, and a pipe-backed PowerShell/CMD terminal (Docker named-pipe and ConPTY resize are on the roadmap)."
---

## Built for Starlink, cellular, and double-NAT reality

Carrier-grade NAT is no longer an edge case — it is the default across
Starlink, rural 4G/5G broadband, and modern residential fiber. Rather than
fighting ISP routers with brittle scripts or paying monthly surcharges for
static IPv4 addresses, Atoloa assumes every device starts behind NAT and makes
outbound connectivity, encrypted TCP 443 fallback, and a 32 MiB on-disk offline
spool first-class defaults.
