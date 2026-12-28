---
title: "Homelab remote access without port forwarding"
linkTitle: "Homelab remote access"
seoTitle: "Homelab Remote Access Without Port Forwarding: Home Assistant, Jellyfin & Ollama | Atoloa"
description: "Reach your homelab — Home Assistant, Jellyfin, Ollama, Proxmox, NAS, and OpenClaw — from anywhere without opening router ports. Includes a WireGuard P2P mesh, container deployment, a browser terminal, and port forwarding from your laptop. Free for 5 devices."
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
    - { label: "Free tier", text: "5 devices + 5 personal machines, no credit card" }
    - { label: "Containers", text: "Deploy your own containers by device tag, with ports, environment variables and named volumes (the device needs Docker)" }
    - { label: "Web UIs from your laptop", text: "Forward the port with `atoloa-cli`. Public HTTPS links are not ready for use yet." }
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
      title: "Sharing with family is a different job"
      text: "They want to open Home Assistant or a dashboard from their own phones, without your tools. Atoloa doesn't solve this yet: there is no Atoloa app for their phones. For anything the public must reach, keep the tunnel you already have (frp, ngrok, Cloudflare Tunnel)."
  answer: "One Atoloa agent gives you private WireGuard networking, container deployment, and live health telemetry."

pillars:
  eyebrow: "What you get for your homelab"
  title: "From Raspberry Pi to GPU box in one console"
  items:
    - icon: "box"
      size: "wide"
      title: "Your containers, deployed by tag"
      text: "Give the image, its ports, environment variables and a named volume for its data, then deploy it from the console instead of copying docker commands between machines. The device needs Docker. Host folders and host networking aren't available to deployed containers yet, and you reach an app's ports through a port forward, not directly from other machines on your LAN."
      points:
        - "Deploy a container to every device with a given tag. A device pulls the new image before it stops the old container, and starts the old one again if the new one fails to start. Rollouts don't wait between batches, check app health or roll back the group, so check the result on the device."
        - "Works for one home server or several remote family or off-site nodes"
    - icon: "link"
      size: "wide"
      title: "Web UIs on your laptop, not on the internet"
      text: "Instead of publishing a web UI, forward its port to your laptop with `atoloa-cli` (it needs an account with a password; accounts created with Google or GitHub can't use it yet)."
      points:
        - "The agent only dials out; you open no inbound port for it. On the private network, any member of your organization can reach the device's ports, including services bound to 127.0.0.1, unless you limit them with the agent setting ATOLOA_WG_MESHCORE_EXPORTS. There are no per-person or per-port rules yet."
        - "Create a mesh network first: a new organization has none."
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
    - title: "Reach it from your laptop"
      text: "Create a mesh network (a new organization has none), then forward the app's port with `atoloa-cli` (it needs an account with a password; accounts created with Google or GitHub can't use it yet)."

faq:
  - q: "Is Atoloa Free really enough for a homelab?"
    a: "Yes. The Free plan includes 5 devices, 5 personal machines, browser terminal, container deployment, telemetry, and alerts — no credit card required. If your lab grows, Plus covers 15 devices for {price:plus:month}/month."
  - q: "How should I access Home Assistant vs Ollama?"
    a: "For either, create a mesh network and forward the port to your laptop with `atoloa-cli` (it needs an account with a password; accounts created with Google or GitHub can't use it yet). Ollama (`:11434`) has no built-in login, and on the private network every member of your organization can reach it unless you set the device's port list. Public HTTPS links are not ready for use yet."
  - q: "Does Atoloa work on Raspberry Pi and Proxmox?"
    a: "Yes. Static Go binaries ship for Linux `amd64`, `arm64`, and `armv7` (plus MIPS and macOS), with zero runtime dependencies. A Windows build is available; it has had less testing than the Linux builds."
  - q: "Can I deploy apps such as Node-RED or Home Assistant from the console?"
    a: "You can deploy containers that keep their data in named volumes and don't need host networking, extra privileges or the device's hardware. Apps that need any of those, such as Home Assistant with device discovery, are better started with Docker on the machine itself. Either way you reach them over the private network."
---

## One agent for access and operations

Most homelabs start with one Raspberry Pi and quickly accumulate a VPN daemon,
an SSH jump box, and a monitoring container. Atoloa folds private WireGuard
networking, browser terminal access, telemetry, and container deployment into
a single outbound-only binary.
