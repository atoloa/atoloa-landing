---
title: "Homelab remote access without port forwarding"
linkTitle: "Homelab remote access"
seoTitle: "Homelab Remote Access Without Port Forwarding: Home Assistant, Jellyfin & Ollama | Atoloa"
description: "Reach your homelab — Home Assistant, Jellyfin, Ollama, Proxmox, NAS, and OpenClaw — from anywhere without opening router ports. Includes WireGuard P2P mesh, 1-click container App Catalog templates, browser terminal, and SSO-protected HTTPS Share Links. Free for 5 devices."
icon: "server"
weight: 5
eyebrow: "Homelab & Self-Hosting"
heading: 'Reach your homelab anywhere. <span class="gradient-text">Zero open ports, one-click apps.</span>'
lead: "Keep Home Assistant, Jellyfin, Ollama, OpenClaw, and your NAS off the public internet. Atoloa gives your homelab a direct WireGuard mesh, a 1-click container App Catalog, browser terminal access, and instant HTTPS Share Links protected by workspace SSO or an email allowlist."
heroCTA:
  secondary:
    text: "How it works"
    url: "#how-it-works"

glance:
  title: "At a glance"
  rows:
    - { label: "Free tier", text: "5 devices + 5 personal machines + HTTPS Share Links, no credit card" }
    - { label: "1-click App Catalog", text: "Home Assistant, Jellyfin, Ollama, OpenClaw, Node-RED, Grafana, Uptime Kuma & more" }
    - { label: "Share Links v2", text: "Public, workspace SSO, or email-allowlist HTTPS links to any local web port" }
    - { label: "Platforms", text: "Linux, Raspberry Pi, Proxmox LXC/VM, OpenWrt .ipk, Windows Service, macOS" }
    - { label: "Direct media & LLM speed", text: "WireGuard P2P hole-punching avoids proxy bottlenecks for Jellyfin & Ollama" }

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
      title: "Family members shouldn't need a VPN app"
      text: "You want private mesh access for admin tools, and a simple HTTPS link gated by email or login when sharing Home Assistant or a dashboard."
  answer: "One Atoloa agent gives you private WireGuard networking, curated container deployments, live health telemetry, and revocable SSO Share Links."

pillars:
  eyebrow: "What you get for your homelab"
  title: "From Raspberry Pi to GPU box in one console"
  items:
    - icon: "box"
      size: "wide"
      title: "Curated 1-click App Catalog"
      text: "Skip hunting down Docker flags. Pick from pre-configured container templates — Home Assistant (:8123), Jellyfin (:8096), Ollama (:11434), OpenClaw (:18789), Node-RED (:1880), Grafana (:3000), Uptime Kuma (:3001), AdGuard Home, and Nginx Proxy Manager — tweak host ports or env vars, and roll out cleanly."
      points:
        - "Versioned container specs with health-gated rollouts and instant rollback"
        - "Deploy across one home server or multiple remote family/off-site nodes"
    - icon: "link"
      size: "wide"
      title: "Share Links v2: public, SSO, or email allowlist"
      text: "Turn any localhost web UI into a revocable HTTPS URL with zero DNS setup. Keep sensitive tools like OpenClaw or Grafana restricted to your workspace members or an explicit list of allowed emails."
      points:
        - "Choose 5m–30d presets, custom TTL up to 365 days, or permanent"
        - "Revoke any link immediately from the console or via MCP AI tools"
    - icon: "terminal"
      title: "Browser terminal + session history"
      text: "Fix a misbehaving Docker container or check Proxmox logs from your phone or work laptop without installing an SSH client."
    - icon: "chart"
      title: "Disk, CPU, and offline alerts included"
      text: "Get notified via email, Slack, or webhook before a full boot drive or power outage takes your homelab offline."

how:
  eyebrow: "How it works"
  title: "Deploy and reach Home Assistant or Ollama in three minutes"
  steps:
    - title: "Enroll your homelab host"
      text: "Run the one-line installer on your Ubuntu server, Raspberry Pi, Proxmox VM, Windows PC, or OpenWrt router."
      codeTitle: "homelab server"
      code:
        - '<span class="p">$</span> curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | <span class="nowrap">CLAIM_TOKEN=<span class="s">&lt;token&gt;</span> sh</span>'
    - title: "Pick an app from the App Catalog"
      text: "Open **Applications → Templates**, choose Home Assistant, Jellyfin, Ollama, or OpenClaw, review the port and volume path, and roll it out to your device."
    - title: "Connect privately or create an SSO Share Link"
      text: "Keep raw APIs like Ollama `:11434` private on your WireGuard mesh, or open a Share Link with Workspace SSO / Email Allowlist for web dashboards."

faq:
  - q: "Is Atoloa Free really enough for a homelab?"
    a: "Yes. The Free plan includes 5 devices, 5 personal machines, browser terminal, container rollouts, telemetry, alerts, and revocable HTTPS Share Links — no credit card required. If your lab grows, Plus covers 15 devices for {price:plus:month}/month."
  - q: "How should I access Home Assistant vs Ollama?"
    a: "For Home Assistant (`:8123`), you can either reach it over the private WireGuard mesh or publish an HTTPS Share Link (with optional workspace SSO or email allowlist). For Ollama (`:11434`), which has no built-in login, keep it private on the WireGuard mesh or put an authenticated UI like Open WebUI in front of it."
  - q: "Does Atoloa work on Raspberry Pi, Proxmox, and TrueNAS / NAS hosts?"
    a: "Yes. Static Go binaries ship for Linux `amd64`, `arm64`, and `armv7` (plus Windows, macOS, and OpenWrt MIPS), with zero runtime dependencies."
  - q: "Where can I find step-by-step guides for specific apps?"
    a: "See our app deployment and remote access recipes in the documentation for Home Assistant, Jellyfin, Ollama, OpenClaw, Node-RED, and Grafana."
---

## One agent instead of five sidecars

Most homelabs start with one Raspberry Pi and quickly accumulate a VPN daemon,
a reverse proxy, a dynamic DNS updater, an SSH jump box, and a monitoring
container. Atoloa folds private WireGuard networking, revocable SSO HTTPS links,
browser terminal access, telemetry, and curated container rollouts into a single
outbound-only binary.
