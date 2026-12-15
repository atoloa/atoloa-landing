---
title: "Atoloa vs balena"
linkTitle: "Atoloa vs balena"
seoTitle: "Atoloa vs balena: Fleet Operations on the Linux You Already Run"
description: "balena runs your containers on balenaOS, a host OS you flash onto each device. Atoloa installs on the Linux you already run and adds a private network between devices, health-gated rollouts, telemetry and alerts. Compared feature by feature, with Mender in the FAQ and sources."
icon: "chip"
weight: 4
eyebrow: "Atoloa vs balena"
heading: 'Atoloa vs balena: <span class="gradient-text">a managed OS, or the Linux you already run</span>'
lead: "balena is a full platform for container fleets: every device runs balenaOS, which balena updates and can roll back. Atoloa installs on the Linux your devices already run, connects them over a private WireGuard network, and rolls out containers and scripts behind health checks."
checked: 2026-12-10

glance:
  title: "At a glance"
  rows:
    - { label: "Host OS updates", verdict: "balena", side: "them", text: "Flashed balenaOS, updated with automatic rollback" }
    - { label: "Existing Linux", verdict: "Atoloa", side: "us", text: "One command to install, no reflashing" }
    - { label: "Container pipeline", verdict: "balena", side: "them", text: "Cloud builds, docker-compose releases, delta updates" }
    - { label: "Device network", verdict: "Atoloa", side: "us", text: "A private WireGuard mesh; balena blocks device-to-device traffic" }
    - { label: "Pricing", verdict: "Same model", side: "even", text: "Both per device, with a free tier" }

pillars:
  eyebrow: "Which one fits"
  title: "Choose by who owns the operating system"
  lead: "If you want the vendor to manage the OS image too, balena fits. If your devices keep their own Linux, Atoloa fits."
  items:
    - icon: "chip"
      size: "wide"
      title: "balena fits better when…"
      text: "…you build a product on supported boards and want the whole stack managed."
      points:
        - "You can flash balenaOS onto every device and want host OS updates with automatic rollback"
        - "Your apps are containers, shipped as docker-compose releases with delta updates"
        - "A public URL for a device's web server is useful"
        - "You want an open-source server you can host yourself (openBalena), with fewer features"
    - icon: "server"
      size: "wide"
      title: "Atoloa fits better when…"
      text: "…your devices already run Linux, or macOS, and need to keep it."
      points:
        - "No reflashing: one command installs the agent on amd64, arm64 or armv7 Linux"
        - "Devices and people need a private network between them, not only a link to the cloud"
        - "You want canary or rolling rollouts, each batch gated by health checks on the device"
        - "Alerts should reach email, Slack or webhooks when a device goes offline"

compare:
  eyebrow: "Side by side"
  title: "Atoloa and balena, feature by feature"
  lead: "What balena offers comes from balena's own pages; the sources and the date they were checked are listed at the end of this page."
  us: 1
  columns: ["", "Atoloa", "balena"]
  rows:
    - label: "Operating system on the device"
      cells: ["The Linux you already run (amd64, arm64, armv7), or macOS", "balenaOS, flashed as an image"]
    - label: "Host OS updates with automatic rollback"
      cells: ["no", "yes"]
    - label: "What you deploy"
      cells: ["Container images or scripts", "Containers, as docker-compose releases with delta updates"]
    - label: "Rollout control"
      cells: ["Rolling or canary batches, each gated by health checks", "Release pinning per fleet or per device; update locks"]
    - label: "Network between devices"
      cells: ["A private WireGuard mesh between devices and people", "Not offered: balena's Cloudlink blocks device-to-device traffic"]
    - label: "Terminal from the browser"
      cells: ["yes", "yes"]
    - label: "Reach a device's web UI"
      cells: ["Public reverse proxy: random HTTPS link for any port (preset, custom up to 365d, or permanent), revocable anytime", "A public device URL for port 80"]
    - label: "Device metrics and logs"
      cells: ["CPU, memory, disk and network every 30 seconds; journald and file logs", "CPU, temperature, memory and disk; logs and diagnostics"]
    - label: "Self-hosted option"
      cells: ["Enterprise on-premises deployment, by agreement", "openBalena: open source (AGPL-3.0), without the web dashboard or delta updates"]
    - label: "Pricing model"
      cells: ["Per device: Free for 5 devices; Plus {price:plus:month}/mo (15 devices, 2 seats); Starter {price:starter:month}/mo (25 devices, 5 seats)", "Per device: a free tier for the first devices, then plans sized by fleet"]
  link:
    path: "/solutions"
    text: "What people connect with Atoloa"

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
    a: "Switch if your devices run their own Linux, you deploy containers or scripts, and you want a private network and alerts alongside. Stay with balena if you want the OS image managed for you, with host OS updates and rollback: Atoloa doesn't update the operating system."
  - q: "Does Atoloa update the operating system or firmware?"
    a: "No. Atoloa rolls out containers, scripts and its own agent; it doesn't replace the device's operating system or firmware. Agent upgrades are protected by a 180-second watchdog that restores the previous version if the new one fails."
  - q: "Do I have to reflash my devices?"
    a: "No. One command installs the agent on the Linux that is already there and sets it up as a systemd, OpenWrt procd, SysV init or launchd service."
  - q: "What about Mender?"
    a: "Mender focuses on over-the-air updates: full root filesystem A/B updates that roll back automatically on failure, plus application updates through update modules. Its client and server are open source (Apache 2.0), and a remote terminal and port forwarding come with its Troubleshoot add-on. Atoloa doesn't update OS images; it adds the private network, container and script rollouts, telemetry and alerts, so the two cover different layers."
  - q: "How does pricing compare?"
    a: "Both charge per device. balena has a free tier for the first devices, then plans sized by fleet. Atoloa Free covers 5 devices and 2 members with no credit card; Plus starts at {price:plus:month} a month for 15 devices and 2 seats, and Starter is {price:starter:month} a month for 25 devices and 5 team seats."
---

## The short version

balena and Atoloa both help you run software on a fleet of devices from one
dashboard, with a terminal in the browser.

balena manages the whole stack. Each device runs balenaOS, a host OS you flash
onto it, and balena builds your containers, ships them as releases with delta
updates, and updates the host OS with automatic rollback.

Atoloa leaves the operating system alone. It installs on the Linux your devices
already run, puts devices and people on a private WireGuard network, and rolls
out containers or scripts in batches that each pass a health check.

## Where balena is ahead

- **The operating system.** Host OS updates with two automatic rollback paths.
  Atoloa doesn't update the OS or firmware.
- **The container pipeline.** Builds on balena's servers, docker-compose
  releases, delta updates and release pinning.
- **Public device URLs.** A device's web server on port 80 can be given a public
  address.
- **An open-source server.** openBalena (AGPL-3.0) can be self-hosted, without
  the web dashboard and some other features.

## What Atoloa adds

- **No reflashing.** One command on amd64, arm64 or armv7 Linux, or macOS.
- **A network between devices.** Devices and people meet on an encrypted
  WireGuard mesh; balena's Cloudlink only connects each device to the cloud.
- **Health-gated rollouts.** Rolling or canary batches, each gated by TCP or
  HTTP health checks on the device. balena's documented way to run a canary
  is to pin selected devices to a release.
