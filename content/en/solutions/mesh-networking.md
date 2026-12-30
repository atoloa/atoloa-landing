---
title: "A WireGuard mesh with operations built in"
linkTitle: "Mesh networking"
seoTitle: "WireGuard Mesh Networking With Fleet Operations | Atoloa"
description: "Userspace WireGuard mesh for Linux, macOS, and Windows with free P2P traffic, TCP 443 DERP relays, recorded terminals, containers, telemetry, and 38 MCP."
icon: "mesh"
weight: 4
date: 2026-09-15
lastmod: 2026-12-30
eyebrow: "Mesh networking"
heading: 'A WireGuard mesh, <span class="gradient-text">with operations built in.</span>'
lead: "Comparing Tailscale, ZeroTier, NetBird or Headscale? Atoloa connects your laptop to Linux, macOS, and Windows machines over a pure userspace WireGuard mesh through NAT, encrypted end to end — and gives you the control plane to operate them."
heroCTA:
  secondary:
    text: "Questions to ask any mesh VPN"
    url: "#choosing"

glance:
  title: "At a glance"
  rows:
    - { label: "Data plane", text: "Userspace WireGuard (`wireguard-go` + netstack): no kernel module, no host TUN device" }
    - { label: "Paths & PQC", text: "Direct P2P first (100% free); TCP 443 ciphertext DERP fallback; hybrid X25519 + ML-KEM-768" }
    - { label: "Platforms", text: "Agent & `atoloa-cli` on Linux (x86_64/ARM/MIPS), macOS, and Windows (`install.ps1`)" }
    - { label: "Whole sites", text: "Pure userspace zero-root SNAT subnet routing (Linux gateway recommended)" }
    - { label: "Free plan", text: "10 active devices (archived free, P2P direct free), auto-provisioned Default Mesh" }

pillars:
  eyebrow: "The network"
  title: "The network under your machines"
  items:
    - icon: "mesh"
      size: "wide"
      title: "Userspace WireGuard, no kernel module or TUN"
      text: "MeshCore runs WireGuard entirely in userspace (`wireguard-go` + gVisor netstack) with hybrid post-quantum `X25519 + ML-KEM-768` (`Noise_IKhfs`), so devices need no kernel module and no host TUN interface."
      points:
        - "Direct peer-to-peer paths through NAT hole punching (STUN, UPnP, NAT-PMP, PCP)"
        - "Encrypted DERP relay fallback, including TCP 443-only mode for locked-down networks"
        - "Each peer reports whether its path is direct or relayed, its last handshake and its traffic"
    - icon: "server"
      size: "wide"
      title: "Relays you don't have to run"
      text: "Relays are operated by Atoloa: no coordination server or relay to self-host, as you would with Headscale or your own DERP. They forward only WireGuard ciphertext and admit only enrolled device and client keys."
      points:
        - "Direct P2P traffic is 100% free and unmetered; only relay and Proxy-Edge egress is metered"
        - "Business and Enterprise include dedicated relay routing for your organization"
    - icon: "globe"
      size: "full"
      title: "One network, wherever your machines are"
      text: "A server in Frankfurt, a gateway in São Paulo, a Windows IPC in a store, or a GPU box at home: each joins your auto-provisioned `Default Mesh` with one outbound connection. Your laptop connects directly when NAT allows and through encrypted relays when it doesn't, and you operate all of them from one console."
    - icon: "link"
      title: "Zero-root userspace subnet routers"
      text: "Route an entire site LAN — cameras, PLCs, printers, NAS — onto the mesh using pure userspace zero-root SNAT (no `iptables` required; Linux gateway recommended), reachable from macOS, Linux, or Windows via `atoloa-cli`."
    - icon: "terminal"
      title: "Operations on the same network"
      text: "Every device running the agent is also managed: recorded `asciicast v2` browser terminal, container deployment with Host Security Policies, 32 MiB offline spool telemetry, live logs, alerts, and 38 MCP tools."
    - icon: "users"
      title: "Organizations, B2B2X portals & audit"
      text: "Built-in roles, role-bound API keys, and append-only audit logs on every plan; Pro unlocks starter B2B2X (3 custom roles & PG 16 RLS fleet portals + 2 custom device domains); Business and Enterprise expand to 25 custom roles, 10/100 custom domains, OIDC/SAML 2.0 SSO, and real-time SIEM streaming."

compare:
  eyebrow: "Compared"
  title: "Mesh VPN, or mesh VPN plus operations"
  lead: "If all you need is a network for people's laptops, a networking product may fit better. If what's on the network is machines you operate, Atoloa saves you the second and third tool."
  us: 1
  columns: ["", "Atoloa", "Typical mesh VPN", "Self-hosted mesh (e.g. Headscale)"]
  rows:
    - label: "Peer-to-peer WireGuard through NAT (free P2P)"
      cells: ["yes", "yes", "yes"]
    - label: "Managed TCP 443 DERP relays — nothing to self-host"
      cells: ["yes", "yes", "no"]
    - label: "Recorded browser terminal with RBAC"
      cells: ["yes", "part", "no"]
    - label: "Container deployment + Host Security Policy"
      cells: ["yes", "no", "no"]
    - label: "Telemetry, 32 MiB offline spool, logs & alerts"
      cells: ["yes", "no", "no"]

faq:
  - q: "Is Atoloa a Tailscale alternative?"
    a: "For connecting your laptop to Linux, macOS, and Windows machines behind NAT over WireGuard, yes. The difference is what comes with it: Atoloa operates its own DERP relays (nothing to self-host) and builds operations directly on the network — recorded browser terminals, SSO Proxy-Edge, container deployment, telemetry, logs, alerts, and 38 MCP tools under one RBAC model and audit log. Today you operate machines from the browser console and connect from macOS, Linux, and Windows with `atoloa-cli` (browser OAuth with Google/GitHub); desktop and mobile apps are in development. If you need a VPN app on employees' phones right now, pair a networking product for phones with Atoloa for fleets."
  - q: "What are the alternatives to ZeroTier, and how do I choose?"
    a: "When you choose a mesh tool, look at who runs the relays, whether it gets through TCP-443-only networks, what you can do beyond connecting, whether it reaches machines spread across many places, and what it costs for your number of devices and people. Atoloa runs its own ciphertext-only relays, works over TCP 443, keeps P2P direct traffic 100% free, and adds recorded browser terminals, container deployment, telemetry, and alerts."
  - q: "Can my machines be in different countries, and can devices call each other directly?"
    a: "Yes — machines in any cloud, data centre, or home network join the same mesh via outbound connections, and your laptop reaches them directly (or via encrypted DERP relays). Because `atoloa-agent` runs WireGuard purely in userspace without creating a host OS TUN interface or kernel route table, arbitrary host processes on one device cannot dial another device's mesh IP directly."
  - q: "Do I need to self-host a control server, as with Headscale or NetBird?"
    a: "No. Atoloa is a managed service: the control plane and TCP 443 DERP relays are operated by Atoloa (Enterprise annual contracts also offer optional self-hosted on-premises deployment)."
  - q: "Does Atoloa support OpenWrt routers, MIPS devices, and Windows without kernel WireGuard?"
    a: "Yes. MeshCore runs WireGuard entirely in userspace (no kernel module or host TUN device required) and ships official binaries for Linux `mipsle`, `mips`, `mips64le`, `mips64` (softfloat), `armv7`, `arm64`, `amd64`, macOS (`arm64`/`amd64`), and Windows (`amd64`/`arm64` native service via `install.ps1`). An OpenWrt `.ipk` package is available; it has had less testing, and on OpenWrt the port list can't be set yet. See the [OpenWrt & MIPS guide](https://docs.atoloa.com/guide/openwrt-mips)."
  - q: "Does Atoloa use WireGuard?"
    a: "Yes. MeshCore runs WireGuard in userspace (`wireguard-go` + gVisor netstack) with hybrid post-quantum `X25519 + ML-KEM-768`, punches through NAT for free P2P paths, and falls back to encrypted DERP relays over TLS on TCP 443."
  - q: "How do I reach services on my devices over the mesh?"
    a: "New workspaces auto-provision a `Default Mesh` bound to your `Default` fleet and enable all 6 plugins. Sign in on macOS, Linux, or Windows with `atoloa-cli login --server https://api.atoloa.com` (Google/GitHub browser OAuth, `--email`, or `--api-key`), then use `atoloa-cli ssh`, a local SOCKS5 proxy, or a TCP port forward — or publish an SSO-gated Proxy-Edge HTTPS link directly from the console. On the private network, any member of your organization can reach the device's ports (including `127.0.0.1` services) unless limited with `ATOLOA_WG_MESHCORE_EXPORTS`. There is no automatic DNS (MagicDNS) yet, and desktop/mobile apps are in development."
  - q: "Can Atoloa's relays read my traffic?"
    a: "No. Relays never hold network private keys; they forward WireGuard ciphertext between enrolled peers and refuse any key that isn't enrolled."
  - q: "How do I reach surveillance cameras and NVRs?"
    a: "Install `atoloa-agent` on one host on the site LAN (Linux gateway recommended) and turn on userspace zero-root SNAT subnet routing. You then reach the cameras and NVR through the gateway from macOS, Linux, or Windows with `atoloa-cli`, without publishing them to the internet."
  - q: "How do laptops and phones join the network?"
    a: "Today you operate devices from any phone or laptop browser through `console.atoloa.com`, and connect from macOS, Linux, and Windows laptops using `atoloa-cli` with browser OAuth (Google/GitHub). Native desktop and mobile apps for macOS, Windows, Linux, iOS, and Android are in development."
  - q: "How many devices can I connect for free?"
    a: "Free covers 10 active devices (archived free, P2P direct free), 2 members and 6 personal machines with no credit card; Starter is {price:starter:month}/month for 30 devices and 5 seats, and Pro is {price:scale:month}/month for 100 devices, 15 seats, and starter B2B2X portals. See [pricing](/pricing/)."
---

## Questions to ask any mesh VPN {#choosing}

1. **Where do the relays run, and who operates them?** Relays carry your
   traffic whenever a direct path fails. Atoloa operates its own and they only
   ever see ciphertext.
2. **What happens behind the strictest networks?** Look for a relay mode that
   works when only TCP 443 is allowed.
3. **What do you get besides connectivity?** Reaching a machine is the first
   step; opening a recorded terminal, restarting a container, deploying an
   update, and getting alerted when it drops are the daily work.
4. **Does it work where your machines are?** Machines spread across sites,
   clouds, and home connections need a network that asks only for an outbound
   connection and still works behind CGNAT and TCP-443-only firewalls.
5. **What does it cost as you grow?** Compare plans on your own numbers —
   devices, people, and whether P2P traffic and archived devices are free.
