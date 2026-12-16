---
title: "Atoloa vs ZeroTier"
linkTitle: "Atoloa vs ZeroTier"
seoTitle: "Atoloa vs ZeroTier: WireGuard Mesh Plus Device Operations, or a Virtual Layer 2 Network"
description: "ZeroTier builds a virtual layer 2 network with its own protocol; Atoloa builds a WireGuard mesh and adds a terminal, rollouts, telemetry and alerts for the machines on it. Compared feature by feature, including ZeroTier's 2025 controller licence change, with sources."
icon: "globe"
weight: 2
eyebrow: "Atoloa vs ZeroTier"
heading: 'Atoloa vs ZeroTier: <span class="gradient-text">a network, or a network you can operate</span>'
lead: "Both connect machines peer to peer through NAT and relay the traffic when a direct path fails. ZeroTier emulates a layer 2 Ethernet network with its own protocol and has clients for almost everything. Atoloa uses WireGuard and adds what you need to operate the machines: a terminal, rollouts, telemetry and alerts."
checked: 2026-12-10

glance:
  title: "At a glance"
  rows:
    - { label: "The network", verdict: "Different", side: "even", text: "Atoloa: WireGuard, layer 3. ZeroTier: its own protocol, layer 2" }
    - { label: "Clients", verdict: "ZeroTier", side: "them", text: "Desktops, phones and routers; Atoloa's apps are in development" }
    - { label: "Rules", verdict: "ZeroTier", side: "them", text: "Flow rules enforced on every device" }
    - { label: "Operating machines", verdict: "Atoloa", side: "us", text: "Terminal, rollouts, telemetry, logs and alerts" }
    - { label: "Pricing", verdict: "Same model", side: "even", text: "Both per device; ZeroTier's free plan is non-commercial" }

pillars:
  eyebrow: "Which one fits"
  title: "Choose by what the network has to carry"
  lead: "If the network is the whole job, ZeroTier is a strong choice. If the machines on it need operating, Atoloa saves you the extra tools."
  items:
    - icon: "globe"
      size: "wide"
      title: "ZeroTier fits better when…"
      text: "…you need a flexible virtual network on many kinds of device."
      points:
        - "You need layer 2: Ethernet bridging, multicast or protocols that aren't IP"
        - "Clients must run on desktops, phones and routers, such as MikroTik and OpenWrt"
        - "You want rules enforced on every device (flow rules)"
        - "A personal, non-commercial network fits ZeroTier's free plan"
    - icon: "server"
      size: "wide"
      title: "Atoloa fits better when…"
      text: "…the network is for machines you operate: servers, gateways, AI hosts and devices in the field."
      points:
        - "You want a browser terminal, health-gated container rollouts, telemetry, logs and alerts for the machines on the network"
        - "WireGuard and routed IP suit you, with a gateway that brings a whole site LAN onto the mesh"
        - "One set of roles and one audit log should cover the network and the work done on it"

compare:
  eyebrow: "Side by side"
  title: "Atoloa and ZeroTier, feature by feature"
  lead: "What ZeroTier offers comes from ZeroTier's own pages; the sources and the date they were checked are listed at the end of this page."
  us: 1
  columns: ["", "Atoloa", "ZeroTier"]
  rows:
    - label: "Encrypted peer-to-peer network through NAT"
      cells: ["yes", "yes"]
    - label: "Protocol"
      cells: ["WireGuard, routed IP (layer 3)", "ZeroTier's own protocol, emulating a layer 2 Ethernet network"]
    - label: "When a direct path fails"
      cells: ["Relays run by Atoloa, over TCP 443 if that's all the network allows", "Root servers run by ZeroTier relay the traffic; a TCP relay if UDP is blocked"]
    - label: "Apps for laptops and phones"
      cells: ["In development; today the browser console, and `atoloa-cli` on Linux and macOS", "Windows, macOS, Linux, iOS and Android, plus routers such as MikroTik and OpenWrt"]
    - label: "Network rules"
      cells: ["Roles for people; each device opens ports to the mesh one by one (advanced)", "Flow rules enforced on every device; custom rules on higher plans"]
    - label: "Single sign-on"
      cells: ["Google & GitHub sign-in supported; enterprise OIDC/SAML SSO not available yet; two-factor authentication required for admins", "OIDC single sign-on on paid plans"]
    - label: "Self-hosting"
      cells: ["Enterprise on-premises deployment, by agreement", "A source-available controller, free for non-commercial use only; self-hosted and air-gapped deployments on Enterprise"]
    - label: "Terminal, rollouts, telemetry and alerts for devices"
      cells: ["yes", "ZeroTier's docs say it supplies no monitoring dashboard; the network is managed through its UI, CLI, API and webhooks"]
    - label: "Pricing model"
      cells: ["Per device: Free for 5 devices; Plus {price:plus:month}/mo (15 devices, 2 seats); Starter {price:starter:month}/mo (25 devices, 5 seats)", "Per device; the free plan is for personal, non-commercial use"]
  link:
    path: "/solutions/mesh-networking"
    text: "Atoloa's mesh networking in detail"

sources:
  - { title: "ZeroTier pricing", url: "https://www.zerotier.com/pricing/" }
  - { title: "ZeroTier: protocol", url: "https://docs.zerotier.com/protocol/" }
  - { title: "ZeroTier: relays", url: "https://docs.zerotier.com/relay/" }
  - { title: "ZeroTier: what is a controller", url: "https://docs.zerotier.com/what-is-a-controller/" }
  - { title: "ZeroTier One release notes (1.16.0 licence change)", url: "https://github.com/zerotier/ZeroTierOne/blob/main/RELEASE-NOTES.md" }
  - { title: "ZeroTier: platform compatibility", url: "https://docs.zerotier.com/compatibility/" }
  - { title: "ZeroTier: flow rules", url: "https://docs.zerotier.com/rules/" }
  - { title: "ZeroTier: metrics and monitoring", url: "https://docs.zerotier.com/metrics-monitoring/" }

faq:
  - q: "Should I switch from ZeroTier to Atoloa?"
    a: "Switch if your network is mostly machines you operate and you would otherwise add separate tools for terminal access, rollouts and monitoring. Stay with ZeroTier if you need layer 2 networking, or clients on every laptop, phone and router today: Atoloa's desktop and mobile apps are still in development. See [Atoloa's mesh networking](/solutions/mesh-networking/)."
  - q: "Does ZeroTier use WireGuard?"
    a: "No. ZeroTier uses its own protocol and emulates a layer 2 Ethernet network. Atoloa uses WireGuard and routes IP."
  - q: "Does Atoloa support layer 2 or Ethernet bridging?"
    a: "No. Atoloa routes IP over WireGuard. A Linux gateway can route a whole site LAN onto the mesh, but Atoloa doesn't bridge Ethernet or carry multicast. If you need layer 2, ZeroTier fits better."
  - q: "Is ZeroTier's network controller still open source?"
    a: "Since ZeroTier One 1.16.0 (August 2025) the network controller is source-available and free for non-commercial use only; commercial use needs a separate licence, and ZeroTier lists self-hosted and air-gapped deployments under its Enterprise plan. The ZeroTier One agent itself remains under the MPL-2.0 licence."
  - q: "Can I self-host Atoloa?"
    a: "Atoloa is a managed service; on-premises deployment is available to Enterprise customers under a separate agreement."
  - q: "How does pricing compare?"
    a: "Both charge per device. ZeroTier's free plan is for personal, non-commercial use, and commercial use starts on a paid plan. Atoloa Free covers 5 devices and 2 members with no credit card; Plus starts at {price:plus:month} a month for 15 devices and 2 seats, and Starter is {price:starter:month} a month for 25 devices and 5 team seats — including the terminal, rollouts, telemetry and alerts."
---

## The short version

ZeroTier and Atoloa both put your machines on one encrypted network that works
through NAT, with relays when two peers can't reach each other directly.

ZeroTier is a general-purpose virtual network. It speaks its own protocol,
emulates an Ethernet network, and runs on desktops, phones and routers.

Atoloa is a WireGuard mesh built for machines you operate. Next to the network
you get a terminal in any browser, container rollouts gated by
health checks, telemetry, logs and alerts.

## Where ZeroTier is ahead

- **Layer 2.** Bridging, multicast and protocols that aren't IP work on a
  ZeroTier network. Atoloa routes IP only.
- **Clients everywhere.** Windows, macOS, Linux, iOS, Android, Docker and
  routers such as MikroTik and OpenWrt. Atoloa's desktop and mobile apps are in
  development.
- **Rules on every device.** Flow rules are enforced by sender and receiver.
  Atoloa gives people roles, and each device opens its ports to the mesh one by
  one.
- **Single sign-on** on paid plans. Atoloa doesn't offer enterprise single
  sign-on yet.

## What Atoloa adds

- **A terminal from any browser,** over the agent's outbound connection.
- **App rollouts.** Container images released in batches or as a
  canary, each batch gated by health checks on the device.
- **Telemetry, logs and alerts.** Configurable CPU, memory, disk and network
  telemetry (30s default; 60s min on Free, down to 10s on Pro+), journald and
  file logs, dashboards, and alerts when a device goes offline or a disk fills up.
- **Fleet plumbing.** Claim and fleet enrollment tokens, device groups, desired
  and reported state, and a buffer that keeps telemetry and logs through an
  outage.

## About ZeroTier's licences

In August 2025, ZeroTier One 1.16.0 moved the network controller to a
source-available licence that allows non-commercial use only; the default
binaries no longer include it. The agent that runs on each device stays
open source under MPL-2.0. If you planned to run your own controller for a
business, check ZeroTier's terms first.
