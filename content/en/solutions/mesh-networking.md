---
title: "A WireGuard mesh with operations built in"
linkTitle: "Mesh networking"
seoTitle: "Tailscale Alternative & WireGuard Mesh With Fleet Operations | Atoloa"
description: "Userspace WireGuard mesh VPN for Linux (x86_64, ARM, MIPS) and macOS with managed TCP 443 DERP relays, free P2P traffic, browser terminal, container deployment, telemetry and 38 MCP tools. Free for 10 active devices."
icon: "mesh"
weight: 3
eyebrow: "Mesh networking"
heading: 'A WireGuard mesh, <span class="gradient-text">with operations built in.</span>'
lead: "Comparing Tailscale, ZeroTier, NetBird or Headscale? Atoloa connects your laptop to your machines over a WireGuard network through NAT, encrypted end to end — across countries, clouds and home networks — and gives you the tools to operate them."
heroCTA:
  secondary:
    text: "Questions to ask any mesh VPN"
    url: "#choosing"

glance:
  title: "At a glance"
  rows:
    - { label: "Data plane", text: "WireGuard in userspace: no kernel module, no TUN device" }
    - { label: "Paths", text: "Direct first; an encrypted relay as the fallback, over TCP 443 if needed" }
    - { label: "Relays", text: "Run by Atoloa; ciphertext only, enrolled keys only" }
    - { label: "Whole sites", text: "Subnet routing through one Linux gateway" }
    - { label: "Free plan", text: "10 active devices (archived free, P2P free), no credit card" }

pillars:
  eyebrow: "The network"
  title: "The network under your machines"
  items:
    - icon: "mesh"
      size: "wide"
      title: "Userspace WireGuard, no kernel module"
      text: "MeshCore runs WireGuard entirely in userspace — wireguard-go with a userspace network stack — so devices need no kernel module and no TUN device."
      points:
        - "Direct peer-to-peer paths through NAT hole punching (STUN, UPnP, NAT-PMP, PCP)"
        - "Encrypted relay fallback, including a TCP 443-only mode for locked-down networks"
        - "Each peer reports whether its path is direct or relayed, its last handshake and its traffic"
    - icon: "server"
      size: "wide"
      title: "Relays you don't have to run"
      text: "Relays are operated by Atoloa: no coordination server or relay to self-host, as you would with Headscale or your own DERP. They forward only WireGuard ciphertext and admit only enrolled device and client keys."
      points:
        - "Direct P2P traffic is 100% free; relay egress is metered per organization and stated in every plan"
        - "Business and Enterprise can have a relay dedicated to their organization"
    - icon: "globe"
      size: "full"
      title: "One network, wherever your machines are"
      text: "A server in Frankfurt, a gateway in São Paulo, a GPU box at home: each joins with one outbound connection, from any cloud or ISP. Your laptop connects to them directly when NAT allows and through encrypted relays when it doesn't, and you operate all of them from the same console."
    - icon: "link"
      title: "Subnet routers"
      text: "One Linux gateway routes a whole site LAN — cameras, PLCs, printers, NAS — onto the mesh; reach it from Linux or macOS with `atoloa-cli` (advanced)."
    - icon: "terminal"
      title: "Operations on the same network"
      text: "Every device running the agent is also managed: browser terminal, container deployment, telemetry, logs and alerts."
    - icon: "users"
      title: "Organizations, roles, audit"
      text: "Built-in admin, operator and viewer roles, role-bound API keys, and an append-only audit log of control-plane changes; Business and Enterprise add up to 25 custom RBAC roles, PostgreSQL 16 RLS fleet-scoped customer portals, OIDC/SAML 2.0 SSO, and real-time SIEM streaming."
compare:
  eyebrow: "Compared"
  title: "Mesh VPN, or mesh VPN plus operations"
  lead: "If all you need is a network for people's laptops, a networking product may fit better. If what's on the network is machines you operate, Atoloa saves you the second and third tool."
  us: 1
  columns: ["", "Atoloa", "Typical mesh VPN", "Self-hosted mesh (e.g. Headscale)"]
  rows:
    - label: "Peer-to-peer WireGuard through NAT"
      cells: ["yes", "yes", "yes"]
    - label: "Managed relays — nothing to self-host"
      cells: ["yes", "yes", "no"]
    - label: "Browser terminal with role-based access"
      cells: ["yes", "part", "no"]
    - label: "Container deployment by tag"
      cells: ["yes", "no", "no"]
    - label: "Device telemetry, logs and alerts"
      cells: ["yes", "no", "no"]

faq:
  - q: "Is Atoloa a Tailscale alternative?"
    a: "For connecting your laptop to machines behind NAT over WireGuard, yes. The difference is what comes with it: Atoloa is built to operate the machines on the network — terminal, container deployment, telemetry, logs and alerts under one set of roles, with control-plane changes in one audit log. Today you operate machines from the browser console and reach their ports from Linux and macOS with `atoloa-cli` (it needs an account with a password; accounts created with Google or GitHub can't use it yet); desktop and mobile apps are in development. If you need a VPN on people's laptops and phones right now, a networking product will suit you better."
  - q: "What are the alternatives to ZeroTier, and how do I choose?"
    a: "When you choose a mesh tool, look at who runs the relays, whether it gets through the strictest networks, what you can do beyond connecting, whether it reaches machines spread across many places, and what it costs for your number of devices and people. Atoloa runs its own relays, works when only TCP 443 is allowed, and adds a browser terminal, container deployment, telemetry and alerts; use the five questions above to compare."
  - q: "Can my machines be in different countries?"
    a: "Yes. The agent only needs an outbound connection, so machines in any cloud, data centre or home network join the same network, and your laptop reaches them directly when NAT allows, or through Atoloa's encrypted relays when it doesn't. Programs on one device can't call another device over it."
  - q: "Do I need to self-host a control server, as with Headscale or NetBird?"
    a: "No. Atoloa is a managed service: the control plane and TCP 443 DERP relays are operated by Atoloa (enterprise on-premises Docker Compose deployment is available under an annual contract)."
  - q: "Does Atoloa support OpenWrt routers and MIPS devices without a kernel WireGuard module?"
    a: "MeshCore runs WireGuard entirely in userspace (no kernel module or TUN device required) and ships official softfloat binaries for Linux `mipsle`, `mips`, `mips64le`, `mips64`, as well as `armv7`, `arm64` and `amd64`. An OpenWrt .ipk package is available; it has had less testing, and on OpenWrt the port list can't be set yet. See the [OpenWrt & MIPS guide](https://docs.atoloa.com/guide/openwrt-mips)."
  - q: "Does Atoloa use WireGuard?"
    a: "Yes. MeshCore runs WireGuard in userspace (`wireguard-go` with a userspace network stack), connects your laptop to devices directly through NAT hole punching and falls back to encrypted relays over TLS on TCP 443."
  - q: "How do I reach services on my devices over the mesh?"
    a: "New workspaces auto-provision a Default Mesh bound to your Default Fleet (direct P2P traffic is 100% free). Use `atoloa-cli` on Linux or macOS: a local SOCKS5 proxy or a port forward carries your connection over the encrypted mesh. If your account has a password, atoloa-cli can forward a local port from your laptop to the device over the private network, for your own SSH client. Accounts created by signing up with Google or GitHub can't use atoloa-cli yet; use the browser terminal or an SSO-gated Proxy-Edge HTTPS link. The agent only dials out; you open no inbound port for it. On the private network, any member of your organization can reach the device's ports, including services bound to 127.0.0.1, unless you limit them with the agent setting ATOLOA_WG_MESHCORE_EXPORTS. There are no per-person or per-port rules yet. There is no automatic name resolution yet, and desktop and mobile apps are in development."
  - q: "Can Atoloa's relays read my traffic?"
    a: "No. Relays never hold network private keys; they forward WireGuard ciphertext between enrolled peers and refuse any key that isn't enrolled."
  - q: "How do I reach surveillance cameras and NVRs?"
    a: "Put a Linux gateway on the site where the cameras are and turn on subnet routing to bring the site LAN onto the network. You then reach the cameras and NVR through the gateway from Linux or macOS with `atoloa-cli` (advanced), without publishing them to the internet."
  - q: "How do laptops and phones join the network?"
    a: "Today you reach devices from any browser through the console, and from Linux and macOS with `atoloa-cli` (it needs an account with a password; accounts created with Google or GitHub can't use it yet). Desktop and mobile apps for macOS, Windows, Linux, iOS and Android are in development."
  - q: "How many devices can I connect for free?"
    a: "Free covers 10 active devices (archived free, P2P direct free), 2 members and 6 personal machines with no credit card; Starter is {price:starter:month}/month for 30 devices and 5 team seats, and Pro is {price:scale:month}/month for 100 devices and 15 seats. Inviting teammates works directly from the console. See [pricing](/pricing/)."
---

## Questions to ask any mesh VPN {#choosing}

1. **Where do the relays run, and who operates them?** Relays carry your
   traffic whenever a direct path fails. Atoloa operates its own and they only
   ever see ciphertext.
2. **What happens behind the strictest networks?** Look for a relay mode that
   works when only TCP 443 is allowed.
3. **What do you get besides connectivity?** Reaching a machine is the first
   step; restarting a container, deploying an update and being alerted when it
   goes down are the next ones.
4. **Does it work where your machines are?** Machines spread across sites,
   clouds and home connections need a network that asks only for an outbound
   connection and still works behind CGNAT and TCP-443-only firewalls.
5. **What does it cost as you grow?** Compare plans on your own numbers —
   devices, people and the personal machines that connect to them.
