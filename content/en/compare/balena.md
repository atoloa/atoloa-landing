---
title: "Atoloa vs balena"
linkTitle: "Atoloa vs balena"
seoTitle: "Atoloa vs balena: Fleet Ops & Host Security Policies Without Reflashing balenaOS"
description: "balena requires flashing balenaOS onto every device. Atoloa installs as a single binary on the Linux you already run — adding dual-enforced container Host Security Policies (/dev, bind mounts), free P2P WireGuard mesh, 38 MCP tools, and B2B2X customer portals."
icon: "chip"
weight: 3
aliases:
  - "/vs/balena/"
eyebrow: "Atoloa vs balena"
heading: 'Atoloa vs balena: <span class="gradient-text">a locked vendor OS, or the Linux you already run</span>'
lead: "balena manages the whole stack by flashing balenaOS onto every device, updating the host OS with rollback and building docker-compose delta releases. Atoloa never forces an OS reflash: install one outbound binary on existing Ubuntu, Debian, Jetson, Raspberry Pi, or OpenWrt Linux, enforce dual-layer container Host Security Policies, connect devices over a free-P2P WireGuard mesh, and deliver B2B2X customer portals."
checked: 2026-12-30

glance:
  title: "At a glance"
  rows:
    - { label: "Host OS updates", verdict: "balena", side: "them", text: "Flashed balenaOS, updated with dual-path automatic OS rollback" }
    - { label: "No OS lock-in", verdict: "Atoloa", side: "us", text: "One binary on existing Linux (Debian, Ubuntu, Jetson, Pi, OpenWrt) — zero reflashing" }
    - { label: "Host security policy", verdict: "Atoloa", side: "us", text: "Dual-enforced tenant + app allowlists for `/dev`, bind mounts, and host networking" }
    - { label: "Container pipeline", verdict: "balena", side: "them", text: "Cloud builds, docker-compose multi-container releases, and delta updates" }
    - { label: "Device mesh & portals", verdict: "Atoloa", side: "us", text: "Free P2P WireGuard mesh + SSO Proxy-Edge + B2B2X PG RLS customer portals (Business+)" }
    - { label: "Pricing", verdict: "Per device", side: "even", text: "Atoloa: Free 10 active nodes (archived free), Starter {price:starter:month}/mo; balena: per-device plans" }

pillars:
  eyebrow: "Which one fits"
  title: "Choose by whether you want to reflash every board to balenaOS"
  lead: "If you want the vendor to own and update the OS image on supported boards, balena fits. If your fleet keeps its own Linux and needs controlled hardware access, networking, and customer portals, Atoloa fits."
  items:
    - icon: "chip"
      size: "wide"
      title: "balena fits better when…"
      text: "…you build a product on supported boards and want the host OS image managed for you."
      points:
        - "Every device can be flashed with balenaOS and you need managed host OS updates with automatic rollback"
        - "Your releases depend on cloud docker-compose builds and binary delta image updates"
        - "You want an open-source self-hosted server (`openBalena`, AGPL-3.0), even without the web dashboard or deltas"
        - "Devices never need to talk directly over a peer-to-peer WireGuard mesh"
    - icon: "server"
      size: "wide"
      title: "Atoloa fits better when…"
      text: "…your fleet already runs Ubuntu, Debian, Jetson, Raspberry Pi OS, or OpenWrt and cannot be reflashed."
      points:
        - "Zero balenaOS lock-in: install one static binary on existing Linux (`amd64`, `arm64`, `armv7`, `mips*`/`mips64*` softfloat), macOS, or Windows"
        - "Dual-enforced Container Host Security Policies let admins explicitly allowlist `/dev` hardware paths, bind mounts, and host networking per tenant and per app"
        - "Userspace WireGuard mesh (free P2P direct traffic, TCP 443 DERP fallback) plus SSO Proxy-Edge HTTPS URLs and custom domains on Business+"
        - "All 38 MCP AI Ops tools free with human approval, 32 MiB offline spool, plus Business+ B2B2X Fleet-Scoped portals (PG 16 RLS), OIDC/SAML SSO, and SIEM"

compare:
  eyebrow: "Side by side"
  title: "Atoloa and balena, feature by feature"
  lead: "What balena offers comes from balena's own pages; the sources and the date they were checked are listed at the end of this page."
  us: 1
  columns: ["", "Atoloa", "balena"]
  rows:
    - label: "Operating system on the device"
      cells: ["The Linux you already run (`amd64`, `arm64`, `armv7`, `mips*`/`mips64*`), macOS, Docker, or Windows — no OS reflashing", "balenaOS, flashed as a host OS image"]
    - label: "Host OS updates with automatic rollback"
      cells: ["no (agent self-upgrades carry an independent 180-second rollback watchdog)", "yes"]
    - label: "What you deploy & update behavior"
      cells: ["Container images deployed by tag (pre-pulls new image before stopping old container; restarts old on startup failure)", "Containers as `docker-compose` releases with cloud builds, delta updates, and release pinning"]
    - label: "Container Host Security Policies (/dev, bind mounts, host net)"
      cells: ["yes (denied by default; dual-enforced tenant + app allowlists on both backend and agent)", "Configured per service in `docker-compose` on balenaOS"]
    - label: "Private network between devices"
      cells: ["Userspace WireGuard mesh (P2P direct traffic free & unmetered; TCP 443 DERP fallback; site LAN subnet routing)", "Not offered: balena's Cloudlink blocks device-to-device traffic"]
    - label: "Recorded browser terminal"
      cells: ["yes (outbound mTLS, role-gated, `asciicast v2` recording)", "yes"]
    - label: "Reach a device's web UI"
      cells: ["Proxy-Edge HTTPS URLs (public, workspace SSO, or email allowlist): temp ≤24h (2 ports) Free, permanent Starter+, custom domains (ACME/BYO TLS: 10 Business / 100 Enterprise)", "A public device URL for port 80"]
    - label: "Device telemetry, logs, offline spool & alerts"
      cells: ["CPU, memory, disk, and network (shortest interval: 60s Free, 30s Starter, 10s Pro+); 32 MiB offline spool; PromQL dashboards; journald/file logs; email, Slack, or webhook alerts", "CPU, temperature, memory, and disk; logs and diagnostics"]
    - label: "MCP AI Ops with human approval queue"
      cells: ["yes (all 38 tools via OAuth 2.1 on Free with human approval; autonomous policies Starter+)", "no"]
    - label: "Enterprise SSO, B2B2X customer portals & SIEM"
      cells: ["yes (Business+: OIDC & SAML 2.0 SSO, up to 25 custom RBAC roles, PG 16 RLS fleet-scoped portals, real-time SIEM streaming)", "SAML SSO and advanced access controls on higher plans"]
    - label: "Self-hosted option"
      cells: ["Enterprise on-premises commercial licensing", "openBalena: open source (AGPL-3.0), without the web dashboard or delta updates"]
    - label: "Pricing model"
      cells: ["Per active device: Free 10 active nodes (archived free, P2P free); Starter {price:starter:month}/mo (30, 5 seats); Pro {price:scale:month}/mo (100, 15 seats); Business {price:business:month}/mo (300, 40 seats); Enterprise {price:enterprise:year}/yr (1,000)", "Per device: a free tier for the first devices, then plans sized by fleet"]
  link:
    path: "/solutions"
    text: "What teams run with Atoloa"

sources:
  - { title: "balena pricing", url: "https://www.balena.io/pricing" }
  - { title: "balena: platform overview", url: "https://www.balena.io/overview" }
  - { title: "balena: release policy", url: "https://docs.balena.io/learn/deploy/release-strategy/release-policy/" }
  - { title: "balena: delta updates", url: "https://docs.balena.io/learn/deploy/delta/" }
  - { title: "balena: host OS update rollbacks", url: "https://docs.balena.io/reference/os/updates/rollbacks/" }
  - { title: "balena: SSH access", url: "https://docs.balena.io/learn/manage/ssh-access/" }
  - { title: "balena: device actions and public device URL", url: "https://docs.balena.io/learn/manage/actions/" }
  - { title: "balena: device metrics", url: "https://docs.balena.io/reference/supervisor/device-metrics/" }
  - { title: "balena: security (Cloudlink)", url: "https://docs.balena.io/learn/introduction/security/" }
  - { title: "openBalena on GitHub", url: "https://github.com/balena-io/open-balena" }
  - { title: "Mender: introduction", url: "https://docs.mender.io/overview/introduction" }
  - { title: "Mender pricing", url: "https://mender.io/pricing/plans" }
  - { title: "Mender: Troubleshoot add-on", url: "https://mender.io/pricing/add-ons/troubleshoot" }

faq:
  - q: "Should I switch from balena to Atoloa?"
    a: "Switch if your devices already run Ubuntu, Debian, Jetson, Raspberry Pi OS, or OpenWrt, you don't want to reflash balenaOS, and you want dual-enforced container Host Security Policies, a free-P2P WireGuard mesh, 38 MCP tools, or B2B2X customer portals. Stay with balena if you specifically need managed host OS updates with automatic rollback or cloud delta builds."
  - q: "Does Atoloa update the operating system or firmware?"
    a: "No. Atoloa deploys container images and upgrades its own agent; it never replaces the device's operating system or firmware. Agent self-upgrades are protected by a 180-second watchdog that restores the previous agent version if the new one fails to come up."
  - q: "How do Atoloa's Container Host Security Policies work for /dev, GPUs, or bind mounts?"
    a: "Host networking, host bind mounts, and `/dev` hardware paths are denied by default. Tenant admins can configure explicit allowlists at the tenant level and per application, and both the control plane and the on-device agent enforce the policy before starting a container — giving hardware and robotics workloads controlled access without disabling fleet security."
  - q: "Do I have to reflash my devices?"
    a: "No. One command installs the static agent binary on existing Linux and configures `systemd`, OpenWrt `procd`, SysV init, or `launchd` (`systemd` has the broadest production testing)."
  - q: "What about Mender?"
    a: "Mender focuses on over-the-air updates: full root filesystem A/B updates that roll back automatically on failure, plus application updates through update modules. Its client and server are open source (Apache 2.0), and a remote terminal and port forwarding come with its Troubleshoot add-on. Atoloa doesn't update OS images; it provides the WireGuard mesh, container deployments with Host Security Policies, 32 MiB offline telemetry spool, alerts, 38 MCP tools, and B2B2X portals, so the two cover different layers."
  - q: "How does pricing compare?"
    a: "Both charge per device. balena offers a free tier for the first devices, then plans sized by fleet. Atoloa Free covers 10 active devices (archived devices free, P2P direct traffic free) and 2 seats forever with no credit card (all 6 plugins + 38 MCP tools); Starter is {price:starter:month}/month for 30 devices and 5 seats, Pro is {price:scale:month}/month for 100 devices and 15 seats, Business is {price:business:month}/month for 300 devices and 40 seats (OIDC/SAML SSO, B2B2X customer portals, 10 custom Proxy-Edge domains, 3 SIEM sinks), and Enterprise is {price:enterprise:year}/year for 1,000 devices."
---

## The short version

balena and Atoloa both let you deploy containers and open browser terminals
across a fleet of edge machines from one console.

balena owns the whole stack. Every device is flashed with balenaOS, and balena
builds your `docker-compose` releases, ships binary deltas, and updates the host
OS with dual-path automatic rollback.

Atoloa never locks you into a vendor OS. It installs in one command on the Linux
your devices already run — Ubuntu, Debian, NVIDIA Jetson, Raspberry Pi OS, or
OpenWrt — adds dual-enforced Container Host Security Policies, puts machines on
a free-P2P WireGuard mesh, and scales into B2B2X customer portals with custom
Proxy-Edge domains, OIDC/SAML 2.0 SSO, and SIEM streaming.

## Where balena is ahead

- **Managed host OS updates.** balenaOS updates carry two automatic rollback
  paths. Atoloa leaves the underlying OS and firmware alone.
- **Cloud container pipeline.** Server-side image builds, multi-container
  `docker-compose` releases, binary delta updates, and release pinning.
- **Open-source self-hosted core.** `openBalena` (AGPL-3.0) can be hosted
  yourself, though without the web dashboard or delta updates.

## What Atoloa adds

- **No balenaOS lock-in or reflashing.** Keep your existing Linux image, vendor
  drivers, and BSP kernels across `amd64`, `arm64`, `armv7`, and `mips*`
  softfloat devices.
- **Dual-enforced Host Security Policies.** Host networking, bind mounts, and
  `/dev` entries are denied by default and explicitly allowlisted at both tenant
  and application levels — enforced on both backend and agent — so robotics,
  vision, and industrial apps get safe hardware access.
- **Private WireGuard mesh with free P2P traffic.** Connect devices and team
  members directly over userspace WireGuard (with TCP 443 DERP fallback and site
  LAN subnet routing); balena's Cloudlink blocks device-to-device traffic.
- **B2B2X customer portals, SSO Proxy-Edge & 38 MCP tools.** Publish SSO-gated
  or custom-domain HTTPS portals (10 Business / 100 Enterprise), isolate buyers
  to exact fleets via PostgreSQL 16 RLS, stream audit events to SIEM, buffer
  32 MiB of telemetry and logs through outages, and run all 38 MCP AI Ops tools
  with human approval starting on Free.
