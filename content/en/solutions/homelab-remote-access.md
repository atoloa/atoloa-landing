---
title: "Homelab remote access without port forwarding"
linkTitle: "Homelab remote access"
seoTitle: "Homelab Remote Access Without Port Forwarding: Home Assistant, Jellyfin & Ollama | Atoloa"
description: "Reach your homelab — Home Assistant, Jellyfin, Ollama, Proxmox, NAS, and OpenClaw — from anywhere without opening router ports. Includes a WireGuard P2P mesh, container deployment, a browser terminal, SSO Proxy-Edge, and 38 MCP tools. Free for 10 active devices."
icon: "server"
weight: 5
eyebrow: "Homelab & Self-Hosting"
heading: 'Reach your homelab anywhere. <span class="gradient-text">Zero open ports, one console.</span>'
lead: "Keep Home Assistant, Jellyfin, Ollama, OpenClaw, and your NAS off the public internet. Atoloa gives your homelab a direct WireGuard mesh, container deployment, browser terminal access, and port forwarding from your laptop."
heroCTA:
  secondary:
    text: "How it works"
    url: "#how-it-works"

glance:
  title: "At a glance"
  rows:
    - { label: "Free tier", text: "10 active devices (archived free) + 6 personal machines, no credit card" }
    - { label: "Containers", text: "Deploy your own containers by device tag, with ports, environment variables and named volumes (the device needs Docker)" }
    - { label: "Web UIs", text: "Publish SSO- or email-allowlist-gated Proxy-Edge HTTPS links (temp ≤24h on Free, permanent from Starter; custom domains on Business+), or forward the port with `atoloa-cli`." }
    - { label: "Platforms", text: "Linux (including Raspberry Pi and Proxmox LXC/VM) and macOS. An OpenWrt .ipk package is available; it has had less testing, and on OpenWrt the port list can't be set yet." }
    - { label: "Direct media & LLM speed", text: "When NAT allows, a direct WireGuard path avoids proxy bottlenecks for Jellyfin & Ollama" }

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
  answer: "One Atoloa agent gives you private WireGuard networking (P2P direct free), SSO- or email-gated Proxy-Edge HTTPS links, container deployment, and live health telemetry."

pillars:
  eyebrow: "What you get for your homelab"
  title: "From Raspberry Pi to GPU box in one console"
  items:
    - icon: "box"
      size: "wide"
      title: "Your containers, deployed by tag"
      text: "Give the image, its ports, environment variables and named volumes, then deploy from the console instead of copying docker commands between machines. The device needs Docker. Host networking, bind-mount paths and /dev hardware paths are denied by default and can be explicitly allowlisted via dual-enforced tenant & app Host Security Policies."
      points:
        - "Deploy a container to every device with a given tag. A device pulls the new image before it stops the old container, and starts the old one again if the new one fails to start. Rollouts don't wait between batches, check app health or roll back the group, so check the result on the device."
        - "Works for one home server or several remote family or off-site nodes"
    - icon: "link"
      size: "wide"
      title: "SSO-gated Proxy-Edge links & port forwarding"
      text: "Publish a revocable HTTPS URL via Proxy-Edge gated by workspace SSO or an email allowlist (temp ≤24h / 2 ports on Free; permanent unlimited ports from Starter; custom domains on Business+), or forward the port privately to your laptop with `atoloa-cli` (it needs an account with a password; accounts created with Google or GitHub can't use it yet)."
      points:
        - "The agent only dials out; you open no inbound port for it. On the private network, any member of your organization can reach the device's ports, including services bound to 127.0.0.1, unless you limit them with the agent setting ATOLOA_WG_MESHCORE_EXPORTS. There are no per-person or per-port rules yet."
        - "New workspaces auto-provision a Default Mesh bound to your Default Fleet, and direct P2P traffic is 100% free."
    - icon: "terminal"
      title: "A terminal in any browser"
      text: "Look into a misbehaving app from your phone or work laptop without installing an SSH client, and restart its container from the console. If your account has a password, atoloa-cli can forward a local port from your laptop to the device over the private network, for your own SSH client. Accounts created by signing up with Google or GitHub can't use atoloa-cli yet; use the browser terminal."
    - icon: "chart"
      title: "Disk, CPU, and offline alerts included"
      text: "Get notified via email, Slack, or webhook when a boot drive is filling up or your homelab goes offline."

how:
  eyebrow: "How it works"
  title: "Deploy an app and reach it from your laptop"
  steps:
    - title: "Enroll your homelab host"
      text: "Run the one-line installer as root on your Ubuntu server, Raspberry Pi, or Proxmox VM. If the device page has no Terminal button, open Plugins and turn on Terminal, Containers, WireGuard, Telemetry and Logs."
      codeTitle: "homelab server · root"
      code:
        - '<span class="p">$</span> curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | <span class="nowrap">CLAIM_TOKEN=<span class="s">&lt;token&gt;</span> sh</span>'
    - title: "Create an app and deploy it"
      text: "In the console, create an application, then create a version with its image, its ports and a named volume for its data. Tag the device, create a dynamic group that matches the tag, and deploy the version to that group. The device needs Docker."
    - title: "Open over Proxy-Edge or your laptop"
      text: "Open the app over an SSO- or email-gated Proxy-Edge HTTPS link from any browser, or connect to your auto-provisioned Default Mesh and forward the app's port with `atoloa-cli` (it needs an account with a password; accounts created with Google or GitHub can't use it yet)."

faq:
  - q: "Is Atoloa Free really enough for a homelab?"
    a: "Yes. The Free plan includes 10 active devices (archived free), 6 personal machines, browser terminal, container deployment, telemetry, alerts, temporary SSO Proxy-Edge links, and all 38 MCP tools — no credit card required. If your lab grows past 10 active devices, Starter covers 30 devices for {price:starter:month}/month."
  - q: "How should I access Home Assistant vs Ollama?"
    a: "For either, use an SSO-gated Proxy-Edge HTTPS link or forward the port to your laptop with `atoloa-cli`. Ollama (`:11434`) has no built-in login, so always keep Proxy-Edge access restricted to workspace members or your email allowlist rather than public."
  - q: "Does Atoloa work on Raspberry Pi and Proxmox?"
    a: "Yes. Static Go binaries ship for Linux `amd64`, `arm64`, and `armv7` (plus MIPS and macOS), with zero runtime dependencies. A Windows build is available; it has had less testing than the Linux builds."
  - q: "Can I deploy apps such as Node-RED or Home Assistant from the console?"
    a: "Yes. Standard containers run with named volumes by default. For apps that need host networking, bind-mount host folders, or /dev hardware paths (such as Home Assistant device discovery or USB Zigbee dongles), tenant admins can explicitly allowlist those exact paths via dual-enforced tenant & app Host Security Policies — or run the container directly with Docker on the host and manage it over the same private network."
---

## One agent for access and operations

Most homelabs start with one Raspberry Pi and quickly accumulate a VPN daemon,
an SSH jump box, and a monitoring container. Atoloa folds private WireGuard
networking, browser terminal access, telemetry, and container deployment into
a single outbound-only binary.
