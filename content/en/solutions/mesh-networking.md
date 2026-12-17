---
title: "A WireGuard mesh with operations built in"
linkTitle: "Mesh networking"
seoTitle: "Tailscale Alternative & Post-Quantum WireGuard Mesh With Fleet Operations | Atoloa"
description: "Post-quantum userspace WireGuard mesh VPN (X25519+ML-KEM-768) for Linux (x86_64, ARM, MIPS/OpenWrt) and macOS with managed TCP 443 DERP relays, browser terminal, health-gated rollouts, telemetry and 33 MCP tools. Free for 5 devices."
icon: "mesh"
weight: 3
eyebrow: "Mesh networking"
heading: 'A WireGuard mesh, <span class="gradient-text">with operations built in.</span>'
lead: "Comparing Tailscale, ZeroTier, NetBird or Headscale? Atoloa connects your machines over a WireGuard mesh through NAT, encrypted end to end — across countries, clouds and home networks — and gives you the tools to operate them."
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
    - { label: "Free plan", text: "5 devices, no credit card" }

pillars:
  eyebrow: "The network"
  title: "The network under your machines"
  items:
    - icon: "mesh"
      size: "wide"
      title: "Userspace WireGuard, no root"
      text: "MeshCore runs WireGuard entirely in userspace — wireguard-go with a userspace network stack — so the data plane needs no kernel module, no TUN device and no root on devices."
      points:
        - "Direct peer-to-peer paths through NAT hole punching (STUN, UPnP, NAT-PMP, PCP)"
        - "Encrypted relay fallback, including a TCP 443-only mode for locked-down networks"
        - "Each peer reports whether its path is direct or relayed, its last handshake and its traffic"
    - icon: "server"
      size: "wide"
      title: "Relays you don't have to run"
      text: "Relays are operated by Atoloa: no coordination server or relay to self-host, as you would with Headscale or your own DERP. They forward only WireGuard ciphertext and admit only enrolled device and client keys."
      points:
        - "Relay egress is metered per organization and stated in every plan"
        - "Business and Enterprise can have a relay dedicated to their organization"
    - icon: "globe"
      size: "full"
      title: "One network, wherever your machines are"
      text: "A server in Frankfurt, a gateway in São Paulo, a GPU box at home: each joins with one outbound connection, from any cloud or ISP. Peers connect directly when NAT allows and through encrypted relays when it doesn't, and you operate all of them from the same console."
    - icon: "link"
      title: "Subnet routers"
      text: "One Linux gateway routes a whole site LAN — cameras, PLCs, printers, NAS — onto the mesh; reach it from Linux or macOS with `atoloa-cli` (advanced)."
    - icon: "terminal"
      title: "Operations on the same network"
      text: "Every peer is also a managed device: browser terminal, health-gated container rollouts, telemetry, logs and alerts."
    - icon: "users"
      title: "Organizations, roles, audit"
      text: "Built-in admin, operator and viewer roles, role-bound API keys, and an append-only audit log of control-plane changes."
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
    - label: "Health-gated app rollouts"
      cells: ["yes", "no", "no"]
    - label: "Device telemetry, logs and alerts"
      cells: ["yes", "no", "no"]

faq:
  - q: "Is Atoloa a Tailscale alternative?"
    a: "For connecting machines through NAT over WireGuard, yes. The difference is what comes with it: Atoloa is built to operate the machines on the network — terminal, rollouts, telemetry, logs and alerts under one set of roles, with control-plane changes in one audit log. Today you operate machines from the browser console and reach mesh services from Linux and macOS with `atoloa-cli`; desktop and mobile apps are in development. If you need a VPN on people's laptops and phones right now, a networking product will suit you better. For a point-by-point comparison, see [Atoloa vs Tailscale](/compare/tailscale/)."
  - q: "Do I need to self-host a control server, as with Headscale or NetBird?"
    a: "No. Atoloa is a managed service: the control plane and TCP 443 DERP relays are operated by Atoloa (enterprise on-premises Docker Compose deployment is available under an annual contract). For a full 4-way breakdown, see [NetBird vs Tailscale vs Headscale vs Atoloa](/compare/netbird-headscale/)."
  - q: "Does Atoloa support OpenWrt routers and MIPS devices without a kernel WireGuard module?"
    a: "Yes. MeshCore runs WireGuard entirely in userspace (no kernel module or TUN device required) and ships official softfloat binaries for Linux `mipsle`, `mips`, `mips64le`, `mips64`, `armv7`, `arm64` and `amd64` with automatic OpenWrt `procd` setup. See the [OpenWrt & MIPS guide](https://docs.atoloa.com/guide/openwrt-mips)."
  - q: "Does Atoloa use WireGuard?"
    a: "Yes. MeshCore runs post-quantum hybrid WireGuard (`X25519+ML-KEM-768`) in userspace (`wireguard-go` with a userspace network stack), connects peers directly through NAT hole punching and falls back to encrypted relays over TLS on TCP 443."
  - q: "How do I reach services on my devices over the mesh?"
    a: "Today from Linux and macOS with `atoloa-cli`: a local SOCKS5 proxy or a port forward carries your connection over the encrypted mesh. Each device opts in per port with an agent setting, so nothing is reachable until you choose. There is no automatic name resolution yet, and desktop and mobile apps are in development."
  - q: "Can Atoloa's relays read my traffic?"
    a: "No. Relays never hold network private keys; they forward WireGuard ciphertext between enrolled peers and refuse any key that isn't enrolled."
  - q: "How do laptops and phones join the network?"
    a: "Today you reach devices from any browser through the console, and from Linux and macOS with `atoloa-cli`. Desktop and mobile apps for macOS, Windows, Linux, iOS and Android are in development."
  - q: "Can my machines be in different countries?"
    a: "Yes. The agent only needs an outbound connection, so machines in any cloud, data centre or home network join the same mesh and reach each other directly when NAT allows, or through Atoloa's encrypted relays when it doesn't."
  - q: "How many devices can I connect for free?"
    a: "Free covers 5 devices, 2 members and 5 personal machines with no credit card; Plus starts at {price:plus:month} a month for 15 devices and 2 seats, and Starter is {price:starter:month} a month for 25 devices and 5 team seats. See [pricing](/pricing/)."
---

## Questions to ask any mesh VPN {#choosing}

1. **Where do the relays run, and who operates them?** Relays carry your
   traffic whenever a direct path fails. Atoloa operates its own and they only
   ever see ciphertext.
2. **What happens behind the strictest networks?** Look for a relay mode that
   works when only TCP 443 is allowed.
3. **What do you get besides connectivity?** Reaching a machine is the first
   step; restarting a service, rolling out an update and being alerted when it
   goes down are the next ones.
4. **Does it work where your machines are?** Machines spread across sites,
   clouds and home connections need a network that asks only for an outbound
   connection and still works behind CGNAT and TCP-443-only firewalls.
5. **What does it cost as you grow?** Compare plans on your own numbers —
   devices, people and the personal machines that connect to them.
