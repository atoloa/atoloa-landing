---
title: "Atoloa vs balena"
linkTitle: "Atoloa vs balena"
seoTitle: "Atoloa vs balena: Linux Fleet Ops Without Reflashing OS"
description: "Compare Atoloa vs balena: skip balenaOS reflashing on existing Linux. Get container host policies, free P2P WireGuard, 38 MCP tools, and B2B2X portals."
date: 2026-09-15
lastmod: 2026-12-30
icon: "chip"
weight: 3
aliases:
  - "/vs/balena/"
eyebrow: "Atoloa vs balena"
heading: 'Atoloa vs balena: <span class="gradient-text">a locked vendor OS, or the Linux you already run</span>'
lead: "balena manages the whole stack by flashing balenaOS onto every device, updating the host OS with rollback and building docker-compose delta releases. Atoloa never forces an OS reflash: install one outbound binary on existing Ubuntu, Debian, Jetson, Raspberry Pi, or OpenWrt Linux, enforce dual-layer container Host Security Policies, connect devices over a free-P2P WireGuard mesh, and deliver B2B2X customer portals from Pro up."
checked: 2026-12-30

glance:
  title: "At a glance"
  rows:
    - { label: "Host OS updates", verdict: "balena", side: "them", text: "Flashed balenaOS, updated with dual-path automatic OS rollback" }
    - { label: "No OS lock-in", verdict: "Atoloa", side: "us", text: "One binary on existing Linux (Debian, Ubuntu, Jetson, Pi, OpenWrt) — zero reflashing" }
    - { label: "Host security policy", verdict: "Atoloa", side: "us", text: "Dual-enforced tenant + app allowlists for `/dev`, bind mounts, and host networking" }
    - { label: "Container pipeline", verdict: "balena", side: "them", text: "Cloud builds, docker-compose multi-container releases, and delta updates" }
    - { label: "Device mesh & portals", verdict: "Atoloa", side: "us", text: "Free P2P WireGuard + SSO Proxy-Edge + B2B2X PG RLS portals (Pro: 3 roles, 2 domains; Business: 25 roles, 10 domains, SSO, SIEM, 99.9% SLA)" }
    - { label: "Pricing", verdict: "Per device", side: "even", text: "Atoloa: Free 10 active nodes (archived free), Starter {price:starter:month}/mo (30), Pro {price:scale:month}/mo (100); balena: Free 10, Prototype $159/mo (30), Pilot $329/mo, Production $1,439/mo" }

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
        - "Zero balenaOS lock-in: install one static binary on existing Linux (`amd64`, `arm64`, `armv7`, `mips*`/`mips64*` softfloat), plus native macOS and Windows agents for remote access & core ops"
        - "Dual-enforced Container Host Security Policies let admins explicitly allowlist `/dev` hardware paths, bind mounts, and host networking per tenant and per app on Linux"
        - "Userspace WireGuard mesh (free P2P direct traffic, TCP 443 DERP fallback) plus SSO Proxy-Edge HTTPS URLs and custom domains (Pro: 2 / Business: 10 / Enterprise: 100)"
        - "All 38 MCP AI Ops tools free with human approval, 32 MiB offline spool, starter B2B2X on Pro ({price:scale:month}/mo: 3 roles, 2 domains), and Business ({price:business:month}/mo: 25 roles, 10 domains, OIDC/SAML SSO, 3 SIEM sinks, dedicated relay, 99.9% SLA)"

compare:
  eyebrow: "Side by side"
  title: "Atoloa and balena, feature by feature"
  lead: "What balena offers comes from balena's own pages; the sources and the date they were checked are listed at the end of this page."
  us: 1
  columns: ["", "Atoloa", "balena"]
  rows:
    - label: "Operating system on the device"
      cells: ["Existing Linux (`amd64`, `arm64`, `armv7`, `mips*`/`mips64*`, full 6-plugin parity), Docker, plus native macOS & Windows agents (Windows excludes Docker containers & ConPTY resize today)", "balenaOS, flashed as a host OS image"]
    - label: "Host OS updates with automatic rollback"
      cells: ["No (agent upgrades carry an independent 180-second anti-brick automatic rollback watchdog)", "yes"]
    - label: "What you deploy & update behavior"
      cells: ["Container images deployed by tag on Linux (pre-pulls new image before stopping old container; restarts old on startup failure)", "Containers as `docker-compose` releases with cloud builds, delta updates, and release pinning"]
    - label: "Container Host Security Policies (/dev, bind mounts, host net)"
      cells: ["Yes (denied by default; dual-enforced tenant + app allowlists on both backend and agent)", "Configured per service in `docker-compose` on balenaOS"]
    - label: "Private network between devices"
      cells: ["Userspace WireGuard mesh (P2P direct traffic free & unmetered; TCP 443 DERP fallback; site LAN subnet routing)", "Not offered: balena's Cloudlink blocks device-to-device traffic"]
    - label: "Recorded browser terminal"
      cells: ["Yes (outbound mTLS, role-gated, `asciicast v2` session recording & replay)", "Browser SSH terminal (no built-in session recording/replay)"]
    - label: "Reach a device's web UI"
      cells: ["Proxy-Edge HTTPS URLs (public, workspace SSO, or email allowlist): temp ≤24h (2 ports) Free, permanent Starter+, custom ACME/BYO domains (2 Pro / 10 Business / 100 Enterprise)", "A public device URL for port 80"]
    - label: "Device telemetry, logs, offline spool & alerts"
      cells: ["CPU, memory, disk, and network (60s Free, 30s Starter, 10s Pro+); 32 MiB offline spool; PromQL dashboards; journald/file logs; email, Slack, or webhook alerts", "CPU, temperature, memory, and disk; logs and diagnostics"]
    - label: "MCP AI Ops with human approval queue"
      cells: ["Yes (all 38 tools via OAuth 2.1 on Free with human approval; autonomous policies Starter+)", "no"]
    - label: "Enterprise SSO, B2B2X customer portals & SIEM"
      cells: ["Pro ({price:scale:month}/mo): 3 custom RBAC roles, PG 16 RLS fleet portals & 2 custom domains; Business ({price:business:month}/mo): 25 roles, 10 domains, OIDC & SAML 2.0 SSO, 3 SIEM sinks, dedicated relay & 99.9% SLA", "SAML SSO from Prototype ($159/mo) upward; organization access controls on paid plans"]
    - label: "Self-hosted option"
      cells: ["Enterprise on-premises commercial licensing", "openBalena: open source (AGPL-3.0), without the web dashboard or delta updates"]
    - label: "Pricing model"
      cells: ["Per active device: Free 10 active nodes (archived free, P2P free); Starter {price:starter:month}/mo (30, 5 seats); Pro {price:scale:month}/mo (100, 15 seats); Business {price:business:month}/mo (300, 40 seats); Enterprise {price:enterprise:year}/yr (1,000)", "Per fleet tier: Free (10 devices); Prototype $159/mo (30 devices); Pilot $329/mo; Production $1,439/mo; Enterprise custom"]
  link:
    path: "/solutions"
    text: "What teams run with Atoloa"

sources:
  - { title: "balena pricing (Free, Prototype, Pilot, Production)", url: "https://www.balena.io/pricing" }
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

how:
  id: "evaluate"
  eyebrow: "How to evaluate"
  title: "Test Atoloa on one existing Linux board — no SD card reflash"
  lead: "Keep your current Ubuntu, Debian, Jetson, or Raspberry Pi OS image intact and compare container rollouts, recorded terminals, and P2P mesh in minutes."
  steps:
    - title: "Install the static binary on existing Linux"
      text: "Sign in with Google or GitHub OAuth (10 active devices free forever, no credit card) and enroll one board with a single claim token."
      codeTitle: "device · root"
      code:
        - '<span class="p">$</span> curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | <span class="nowrap">CLAIM_TOKEN=<span class="s">&lt;token&gt;</span> sh</span>'
    - title: "Deploy a container with Host Security Policies"
      text: "Allowlist only the `/dev` hardware paths or bind mounts your workload needs, roll out an image by tag, and watch pre-pull restart protection plus recorded terminal access."
    - title: "Test P2P mesh & B2B2X delivery"
      text: "Reach devices directly over free-P2P WireGuard, expose a local UI via SSO Proxy-Edge, or enable starter B2B2X portals (3 custom roles, 2 custom domains) on Pro ({price:scale:month}/mo)."

faq:
  - q: "Should I switch from balena to Atoloa?"
    a: "Switch if your devices already run Ubuntu, Debian, Jetson, Raspberry Pi OS, or OpenWrt, you don't want to reflash balenaOS, and you want dual-enforced container Host Security Policies, recorded browser terminals, a free-P2P WireGuard mesh, 38 MCP tools, or B2B2X customer portals. Stay with balena if you specifically need managed host OS updates with automatic rollback or cloud delta builds."
  - q: "Does Atoloa update the operating system or firmware?"
    a: "No. Atoloa deploys container images on Linux and never replaces the device's operating system or firmware. When the Atoloa agent itself is upgraded, the upgrade process is protected by a 180-second anti-brick automatic rollback watchdog that restores the last known-good version if startup fails."
  - q: "How do Atoloa's Container Host Security Policies work for /dev, GPUs, or bind mounts?"
    a: "Host networking, host bind mounts, and `/dev` hardware paths are denied by default. Tenant admins can configure explicit allowlists at the tenant level and per application, and both the control plane and the on-device agent enforce the policy before starting a container — giving hardware and robotics workloads controlled access without disabling fleet security."
  - q: "Do I have to reflash my devices, and what OS platforms are supported?"
    a: "No reflashing is required. On existing Linux, one command installs the static agent binary and configures `systemd`, OpenWrt `procd`, or SysV init (`systemd` has the broadest production testing and full 6-plugin parity). Native macOS (`launchd`) and Windows (`AtoloaAgent` service) agents also ship for remote access, WireGuard MeshCore, Proxy-Edge, telemetry, and file logs — note that Windows does not yet support Docker container management or ConPTY terminal resizing."
  - q: "What about Mender?"
    a: "Mender focuses on over-the-air updates: full root filesystem A/B updates that roll back automatically on failure, plus application updates through update modules. Its client and server are open source (Apache 2.0), and a remote terminal and port forwarding come with its Troubleshoot add-on. Atoloa doesn't update OS images; it provides the WireGuard mesh, container deployments with Host Security Policies, 32 MiB offline telemetry spool, alerts, 38 MCP tools, and B2B2X portals, so the two cover different layers."
  - q: "How does pricing compare?"
    a: "balena starts Free for 10 devices, then jumps to Prototype ($159/mo for 30 devices, adding SAML SSO), Pilot ($329/mo), and Production ($1,439/mo). Atoloa Free covers 10 active devices (archived free, P2P free) and 2 seats forever; Starter is {price:starter:month}/mo for 30 devices and 5 seats; Pro is {price:scale:month}/mo for 100 devices and 15 seats (including starter B2B2X: 3 custom roles & 2 custom Proxy-Edge domains); Business is {price:business:month}/mo for 300 devices and 40 seats (25 roles, 10 domains, OIDC/SAML SSO, 3 SIEM sinks, dedicated relay, 99.9% SLA); Enterprise is {price:enterprise:year}/yr for 1,000 devices."
---

## The short version

balena and Atoloa both let you deploy containers and open browser terminals
across a fleet of edge machines from one console.

balena owns the whole stack. Every device is flashed with balenaOS, and balena
builds your `docker-compose` releases, ships binary deltas, and updates the host
OS with dual-path automatic rollback. Paid tiers start at Prototype ($159/mo for
30 devices, including SAML SSO), moving to Pilot ($329/mo) and Production
($1,439/mo).

Atoloa never locks you into a vendor OS. It installs in one command on the Linux
your devices already run — Ubuntu, Debian, NVIDIA Jetson, Raspberry Pi OS, or
OpenWrt — adds dual-enforced Container Host Security Policies, recorded
`asciicast v2` browser terminals, a free-P2P WireGuard mesh, and B2B2X customer
portals starting on Pro ({price:scale:month}/mo) and scaling on Business
({price:business:month}/mo) with OIDC/SAML 2.0 SSO, SIEM, and 99.9% SLA.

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
  softfloat devices (with native macOS and Windows agents for remote access and
  core ops; Windows Docker containers and ConPTY resize are not supported yet).
- **Recorded terminals & dual-enforced Host Security Policies.** Unlike balena's
  unrecorded browser SSH terminal, Atoloa records every session in `asciicast v2`.
  Host networking, bind mounts, and `/dev` entries are denied by default and
  explicitly allowlisted at both tenant and application levels — enforced on
  both backend and agent.
- **Private WireGuard mesh with free P2P traffic.** Connect devices and team
  members directly over userspace WireGuard (with TCP 443 DERP fallback and site
  LAN subnet routing); balena's Cloudlink blocks device-to-device traffic.
- **B2B2X customer portals, SSO Proxy-Edge & 38 MCP tools.** Start B2B2X on Pro
  ({price:scale:month}/mo: 3 custom roles, PG 16 RLS fleet portals, 2 custom
  domains) and expand on Business ({price:business:month}/mo: 25 roles, 10
  domains, OIDC/SAML 2.0 SSO, 3 SIEM sinks, dedicated relay, 99.9% SLA), backed
  by a 32 MiB offline spool, a 180-second anti-brick upgrade rollback watchdog,
  and all 38 guardrailed MCP tools from Free.

## Safe Raspberry Pi rollouts: container swap recovery + 180s agent watchdog

A common edge-fleet fear is pushing an update that kills the application or
strands a remote Raspberry Pi behind NAT. Atoloa separates workload updates
from control-plane connectivity into two independent safeguards:

1. **Container swap protection + MCP rollout control (application layer).**
   Configure a dual-enforced Host Security Policy allowlisting only the exact
   `/dev` hardware paths or bind mounts your container needs. During rollout,
   `atoloa-agent` pre-pulls the new image before stopping the running container
   and automatically restarts the previous container if startup fails. Teams
   using Claude Code or Cursor over OAuth 2.1 MCP can queue `deployments.create`
   (held in the console human approval queue on Free), inspect errors with
   read-only `rollouts.failures` and `containers.inspect`, and halt a bad wave
   with `rollouts.pause` or `rollouts.cancel`.
2. **180-second anti-brick rollback watchdog (agent layer).** Because
   `atoloa-agent` runs outside application containers on the host OS, a broken
   workload never cuts off your outbound mTLS control channel or recorded
   browser terminal. When `atoloa-agent` itself upgrades, its independent
   180-second watchdog (checkable via `atoloa-agent watchdog-status`) restores
   the SHA-256 verified known-good binary and config automatically if the new
   version fails to complete a healthy sync within 180 seconds or fails 3 boots.
