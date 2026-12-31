---
title: "Homelab remote access without port forwarding"
linkTitle: "Homelab remote access"
seoTitle: "Homelab Remote Access Without Port Forwarding | Atoloa"
description: "Reach Home Assistant, Jellyfin, Ollama, Proxmox, and NAS with zero open ports. Free P2P WireGuard mesh, container deployment, Proxy-Edge, and 38 MCP tools."
icon: "server"
weight: 6
date: 2026-09-15
lastmod: 2026-12-30
eyebrow: "Homelab & Self-Hosting"
heading: 'Reach your homelab anywhere. <span class="gradient-text">Zero open ports, one console.</span>'
lead: "Keep Home Assistant, Jellyfin, Ollama, OpenClaw, and your NAS off the public internet. Atoloa gives your homelab a free P2P WireGuard mesh, container deployment, recorded browser terminals, SSO Proxy-Edge, and 38 MCP tools."
heroCTA:
  secondary:
    text: "How it works"
    url: "#how-it-works"

glance:
  title: "At a glance"
  rows:
    - { label: "Free tier", text: "10 active devices (archived free, P2P direct free) + 6 personal machines, no credit card" }
    - { label: "Containers", text: "Deploy directly to your `Default` fleet or by device tag (Docker required on Linux, or macOS with `DOCKER_HOST`)" }
    - { label: "Web UIs", text: "Publish SSO- or email-allowlist-gated Proxy-Edge HTTPS links (temp ≤24h on Free, permanent from Starter; custom device domains from Pro+), or forward ports with `atoloa-cli`." }
    - { label: "Platforms", text: "Linux (Raspberry Pi, Proxmox LXC/VM), macOS (`launchd`), Windows (`install.ps1` native service `AtoloaAgent`), and OpenWrt `.ipk`." }
    - { label: "Direct media & LLM speed", text: "When NAT allows, a free direct P2P WireGuard path avoids proxy bottlenecks for Jellyfin & Ollama" }

problem:
  eyebrow: "The homelab dilemma"
  title: "Self-hosting shouldn't require duct-taping five tools together"
  items:
    - kicker: "Exposure risk"
      title: "Port forwarding invites scanners"
      text: "Forwarding ports 8123, 8096, or 22 exposes your home IP to credential stuffing and zero-day bots within minutes."
    - kicker: "Tool sprawl"
      title: "VPN + reverse proxy + monitoring + SSH"
      text: "Running WireGuard, Caddy/Nginx, dynamic DNS, Uptime Kuma, and a bastion host separately means five things to keep updated."
    - kicker: "Sharing with family"
      title: "Sharing dashboards without VPN client sprawl"
      text: "Family members want to open Home Assistant or a status panel from their phone browser without installing VPN clients or managing ACLs. Plain mesh VPNs force everyone to install an app, while unauthenticated tunnels expose panels to scanners."
  answer: "One Atoloa agent gives you private WireGuard networking (P2P direct free), SSO- or email-gated Proxy-Edge HTTPS links, container deployment, recorded browser terminals, and built-in alerts."

pillars:
  eyebrow: "What you get for your homelab"
  title: "From Raspberry Pi to GPU box in one console"
  items:
    - icon: "box"
      size: "wide"
      title: "Your containers, deployed to fleets or tags"
      text: "Define the image, ports, environment variables, and named volumes, then deploy directly to your static `Default` fleet or a tag-based dynamic group from the console. The target Linux host needs Docker (or macOS with `DOCKER_HOST`). Host networking, bind-mount paths, and `/dev` hardware paths are denied by default and can be allowlisted via dual-enforced tenant & app Host Security Policies."
      points:
        - "Each device pulls the new image before stopping the old container and restarts the old one if startup fails; batch dwell and fleet auto-rollback toggles are not yet exposed in the UI, so verify the result on the device."
        - "Works for one home server or several remote family or off-site nodes"
    - icon: "link"
      size: "wide"
      title: "SSO-gated Proxy-Edge links & port forwarding"
      text: "Publish a revocable HTTPS URL via Proxy-Edge gated by workspace SSO or an email allowlist (temp ≤24h / 2 ports on Free; permanent unlimited ports from Starter; custom device domains from Pro+), or forward the port privately on macOS, Linux, or Windows with `atoloa-cli` via browser OAuth (Google/GitHub)."
      points:
        - "The agent only dials out; you open no inbound port for it. On the private network, any member of your organization can reach the device's ports (including `127.0.0.1` services) unless limited via `ATOLOA_WG_MESHCORE_EXPORTS`."
        - "New workspaces auto-provision a `Default Mesh` bound to your `Default` fleet, and direct P2P traffic is 100% free."
    - icon: "terminal"
      title: "A recorded terminal in any browser"
      text: "Look into a misbehaving app from your phone or work laptop without installing an SSH client — every session is recorded as compressed `asciicast v2`, and containers can be restarted right from the console. Prefer local OpenSSH? Run `atoloa-cli login --server https://api.atoloa.com` and connect via `atoloa-cli ssh`."
    - icon: "chart"
      title: "32 MiB spool + built-in disk, CPU & offline alerts"
      text: "New workspaces come with built-in default alert rules (offline, CPU, memory, disk) and email notifications ready out of the box (plus Slack and webhooks), backed by a 32 MiB on-disk offline spool for telemetry and logs."

how:
  eyebrow: "How it works"
  title: "Deploy an app and reach it from anywhere"
  steps:
    - title: "Enroll your homelab host"
      text: "Run the one-line installer as root on your Ubuntu server, Raspberry Pi, Proxmox VM, or Mac (Windows uses `install.ps1`). New workspaces automatically enable all 6 built-in plugins and provision a `Default Mesh`."
      codeTitle: "homelab server · root"
      code:
        - '<span class="p">$</span> curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | <span class="nowrap">CLAIM_TOKEN=<span class="s">&lt;token&gt;</span> sh</span>'
    - title: "Create an app and deploy it"
      text: "In the console, create an application and version with its image, ports, and a named volume. Deploy directly to your static `Default` fleet — or tag devices and target a dynamic group if you want selective rollouts. Linux hosts require Docker."
    - title: "Open over Proxy-Edge or your laptop"
      text: "Open the app from any phone or browser over an SSO- or email-allowlist-gated Proxy-Edge HTTPS link, or sign in with `atoloa-cli login --server https://api.atoloa.com` (Google/GitHub browser OAuth on macOS, Linux, or Windows) to forward the port over your `Default Mesh`."

faq:
  - q: "Is Atoloa Free really enough for a homelab?"
    a: "Yes. The Free plan includes 10 active devices (archived free, P2P direct free), 6 personal machines, all 6 plugins, recorded browser terminal, container deployment, telemetry, built-in alerts, temporary SSO Proxy-Edge links, and all 38 MCP tools — no credit card required. If your lab grows past 10 active devices, Starter covers 30 devices for {price:starter:month}/month."
  - q: "How should I access Home Assistant vs Ollama?"
    a: "For either, publish an SSO-gated Proxy-Edge HTTPS link or forward the port to your macOS, Linux, or Windows laptop with `atoloa-cli`. Ollama (`:11434`) has no built-in login, so always keep Proxy-Edge access restricted to workspace members or your email allowlist rather than public."
  - q: "Does Atoloa work on Raspberry Pi, Proxmox, and Windows?"
    a: "Yes. Single static binaries ship for Linux `amd64`, `arm64`, `armv7`, and MIPS, plus macOS (`launchd`) and Windows (`amd64`/`arm64` native Windows Service `AtoloaAgent` via `install.ps1`). Container deployment ships on Linux (and macOS with `DOCKER_HOST`); Windows Docker named-pipe and ConPTY resize are on the roadmap."
  - q: "Can I deploy apps such as Node-RED or Home Assistant from the console?"
    a: "Yes. Standard containers run with named volumes by default. For apps that need host networking, bind-mount host folders, or `/dev` hardware paths (such as Home Assistant device discovery or USB Zigbee dongles), tenant admins can explicitly allowlist those exact paths via dual-enforced tenant & app Host Security Policies — or run the container directly with Docker on the host and manage it over the same private network."
---

## One agent for access and operations

Most homelabs start with one Raspberry Pi and quickly accumulate a VPN daemon,
an SSH jump box, a reverse proxy, and a monitoring container. Atoloa folds
private WireGuard networking, SSO Proxy-Edge links, recorded browser terminals,
32 MiB offline-spooled telemetry, and container deployment into a single
outbound-only binary.
