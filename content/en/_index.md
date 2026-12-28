---
title: "Atoloa"
seoTitle: "Atoloa — Outbound-Only Mesh Network & Fleet Control Plane"
description: "Reach your Linux devices from any browser. An outbound-only agent gives you a recorded terminal, a private WireGuard network, container deployment, metrics, logs and alerts. 5 devices free."
aliases:
  - "/features/"

llmsFacts:
  - "Atoloa is a zero-trust private network and fleet control plane for devices, servers and self-hosted AI agents wherever they run, operated as a managed cloud service at atoloa.com (USD)."
  - "One outbound-only agent per machine (Linux amd64, arm64, armv7, mipsle, mips, mips64le, mips64 softfloat; macOS arm64, amd64) makes only outbound mTLS connections — zero inbound ports, no public IP and no router port forwarding. Official binaries and SHA-256 manifests are served directly from dl.atoloa.com/latest/."
  - "MeshCore runs WireGuard fully in userspace (wireguard-go + userspace network stack): no kernel module and no TUN device. Peers connect directly via NAT hole punching and fall back to Atoloa-operated DERP relays over TLS on TCP 443."
  - "Relays are operated by Atoloa (no third-party coordination server), forward WireGuard ciphertext only, admit only enrolled keys, and meter egress per organization. One Linux gateway can route an entire site LAN (cameras, PLCs, ESP32s) onto the mesh."
  - "Self-hosted AI agents and local models (OpenClaw, Hermes Agent, Ollama, ComfyUI) stay bound to localhost with no port open to the internet; operate them from any browser with a terminal, live logs, metrics and container deployment."
  - "Reaching a device's ports from a laptop: atoloa-cli forwards local ports over the private network and needs an account with a password (accounts created with Google or GitHub can't use it yet). By default any member of an organization can reach every local port of its devices, including services bound to 127.0.0.1, unless a port list is set on the device; there are no rules per person or per port. Public HTTPS links are not ready for use yet."
  - "Fleet operations on the Linux you already run (no OS reflashing): one-shot claim and reusable fleet enrollment tokens, device shadow desired/reported state, and container deployment to every device with a given tag. A device pulls the new image before it stops the old container, and starts the old one again if the new one fails to start. Rollouts don't wait between batches, check app health or roll back the group."
  - "Field resilience: a 32 MiB on-disk offline spool buffers telemetry and logs during outages. If a new agent version doesn't come up within 180 seconds, the device goes back to the previous one."
  - "Observability: CPU, memory, disk and network telemetry (shortest interval: 60s on Free, 30s on Plus and Starter, 10s from Pro), live journald and file log tail, PromQL dashboards, and alerts by email, Slack and webhooks."
  - "MCP: a built-in MCP server at /api/v1/mcp lets AI assistants inspect and operate devices. By default, changes requested by an assistant signed in through OAuth wait for a person's approval; clients using an API key are not held for approval by default. Read tools are on every plan, write tools from Plus up. PromQL queries are rewritten to the caller's organization and every tool call is written to the append-only audit log."
  - "Security: outbound-only mTLS 1.3 with ML-DSA-65 (NIST FIPS 204) keys generated on the device and 90-day certificates checked against a CRL on every connection; PostgreSQL row-level security (RLS) tenant isolation; two-factor sign-in required for admins who sign in with a password; append-only audit log; AES-256-GCM secret encryption; a published SHA-256 checksum for every agent binary."
  - "Plans: Free forever (5 devices, 2 seats, 5 personal machines, no credit card), Plus {price:plus:month}/month (15 devices, 2 seats, 15 personal machines), Starter {price:starter:month}/month (25 devices, 5 seats, 25 personal machines), Pro {price:scale:month}/month (90 devices), Business {price:business:month}/month (300 devices), Enterprise {price:enterprise:year}/year (1,000 devices). Single-device add-ons: {addon:starter} / {addon:scale} / {addon:business}. Plans include the seats shown; adding teammates from the console doesn't work yet, so write to us and we add them."

hero:
  eyebrow: "ATOLL PROTOCOL // OUTBOUND-ONLY CONTROL PLANE"
  title: 'Invisible to the internet.<br>Reachable from <span class="gradient-text">anywhere</span>.'
  lead: "Like a coral atoll with a single outbound channel — <strong>Atoloa agents dial out only, leaving zero listening ports on the public internet.</strong> Stop juggling Tailscale, frp, balena and Prometheus to run your devices: one agent gives you a private WireGuard network that works behind CGNAT, a recorded browser terminal, container deployment, metrics, logs and alerts."
  primary: "Start free · 5 devices"
  secondary:
    text: "See 4 field scenarios"
    url: "#stress"
  pillars:
    - code: "01 // ZERO EXPOSED PORTS"
      text: "OpenClaw & Ollama stay on 127.0.0.1; reach them from the browser terminal or a forward from your laptop"
    - code: "02 // UPGRADE WATCHDOG"
      text: "Agent upgrade watchdog (180 s) and 32 MiB offline spool"
    - code: "03 // ONE BILL, NOT FOUR"
      text: "Transparent per-device pricing covering mesh, terminal, container deployment, telemetry and MCP"
  sonar:
    header: "ATOLL_SONAR // NE OUTBOUND CHANNEL"
    status: "ONLINE · 0 OPEN PORTS"
    ariaLabel: "Inspect protected nodes inside the Atoloa mesh"
    svgAria: "Bathymetric Atoll Sonar topology: inbound scans are dropped at the outer NAT reef while enrolled devices dial out through a single encrypted Northeast outbound channel"
    scanLabel: "INBOUND SCAN · DROPPED"
    natLabel: "CGNAT / NO PUBLIC IP"
    channelTitle: "NE OUTBOUND CHANNEL"
    channelSub: "Console · CLI · MCP"
    hint: "Select any node below to inspect link path and fleet ops ↓"
    nodes:
      - name: "openclaw-home"
        meta: "Mac mini · AI"
        badge: "P2P · 0 PORTS"
        badgeTone: ""
        text: "<strong>openclaw-home:</strong> Gateway and model APIs stay bound to 127.0.0.1. Open a terminal or tail logs from any phone browser; to use the web UI, forward its port to your laptop with atoloa-cli."
      - name: "gw-saopaulo"
        meta: "ARM64 · 4G"
        badge: "TCP 443 DERP · SUBNET"
        badgeTone: "amber"
        text: "<strong>gw-saopaulo:</strong> Carrier CGNAT blocks UDP; MeshCore falls back to Atoloa-operated DERP over TCP 443 (ciphertext only) and subnet-routes site PLCs &amp; ESP32s onto the mesh."
      - name: "rpi-berlin-12"
        meta: "Fleet · Deploy"
        badge: "DEPLOY · 180S WD"
        badgeTone: "cyan"
        text: "<strong>rpi-berlin-12:</strong> Runs on existing Linux (no OS reflashing) via fleet enrollment token. Containers are deployed to devices by tag; if a new agent version doesn't come up within 180 seconds, the device goes back to the previous one."
      - name: "gpu-box-01"
        meta: "Ollama · MCP"
        badge: "TELEMETRY · MCP"
        badgeTone: ""
        text: "<strong>gpu-box-01:</strong> Streams metrics as often as every 10 seconds (from Pro up), with a 32 MiB disk buffer through outages; an MCP server lets AI assistants inspect and operate devices, with every tool call written to the audit log."

incidents:
  eyebrow: "IN THE FIELD · WHERE THINGS GO WRONG"
  title: "Four field scenarios where single-purpose tools break — and Atoloa holds."
  lead: "Every tool looks fine on office Wi-Fi. The difference shows up behind carrier NAT, during a midnight bad rollout, or when an AI gateway can't be exposed."
  items:
    - id: "INCIDENT 01 // CGNAT + STRIPPED LINUX + 443 ONLY"
      title: "Your edge box sits behind 4G CGNAT, UDP is blocked, and the old Linux kernel has no WireGuard module"
      failLabel: "Where port forwarding & kernel VPNs fail"
      failText: "CGNAT has no public IP to forward; kernel WireGuard can't run without its module; reverse-SSH jump hosts drop silently."
      winLabel: "Atoloa MeshCore advantage"
      winText: "MeshCore runs WireGuard entirely in userspace (wireguard-go + userspace netstack), punches direct paths first and falls back to Atoloa-operated DERP relays over TCP 443 — forwarding ciphertext only. One Linux gateway can subnet-route the entire site LAN."
    - id: "INCIDENT 02 // AI AGENT EXPOSURE RISK"
      title: "You run OpenClaw, Hermes or Ollama at home and need remote control without exposing a gateway with shell access"
      failLabel: "Where frp, ngrok & plain VPNs fall short"
      failText: "Public tunnels expose agent gateways and unauthenticated model APIs to scanners; plain VPNs still require installing a client on every phone or borrowed laptop and offer no terminal or crash alerts."
      winLabel: "Atoloa zero-exposure advantage"
      winText: "No port open to the internet — open a browser terminal, tail container logs and get disk/offline alerts from any browser. To use a web UI from your laptop, forward its port with atoloa-cli (it needs an account with a password; accounts created with Google or GitHub can't use it yet)."
    - id: "INCIDENT 03 // AN UPDATE THAT WON'T START"
      title: "You push a container update to 80 field gateways, and on some of them the new version won't start"
      failLabel: "Where VPN + SSH / Ansible scripts fail"
      failText: "A mesh VPN moves packets; it doesn't deploy anything. With hand-written scripts, a half-pulled image or a container that won't start leaves the device without its app until someone logs in."
      winLabel: "Atoloa container deployment advantage"
      winText: "A device pulls the new image before it stops the old container, and starts the old one again if the new one fails to start. Rollouts don't wait between batches, check app health or roll back the group, so check the result on the device."
    - id: "INCIDENT 04 // 3-HOUR OUTAGE + SAFE AI OPS"
      title: "A cellular gateway loses signal for three hours — and your team wants AI assistants to help triage without root SSH keys"
      failLabel: "Where stitched monitoring stacks fail"
      failText: "Metrics and logs vanish during the outage, leaving blind spots during postmortems. Giving an LLM raw SSH credentials across production hosts is a non-starter."
      winLabel: "Atoloa 32 MiB spool + MCP server advantage"
      winText: "Each agent spools up to 32 MiB of telemetry and logs on disk and flushes on reconnect. A built-in MCP server lets AI assistants inspect and operate devices: read tools on every plan, write tools from Plus up, PromQL forced to your org and every call logged. By default, changes requested by an assistant signed in through OAuth wait for a person's approval; clients using an API key are not held for approval by default."

agent:
  eyebrow: "ONE AGENT · SIX BUILT-IN PLUGINS"
  title: "One state-machine agent per machine.<br>Mesh, terminal, containers, telemetry, logs and proxy built in."
  lead: "No custom OS reflashing like balena, and no juggling four separate daemons. Install on the Linux or macOS machines you already operate in one command."
  plugins:
    - code: "01 // plugin.wireguard"
      stat: "USERSPACE"
      title: "MeshCore private network"
      text: "Pure userspace WireGuard + NAT hole punching + Atoloa-operated TCP 443 ciphertext relays + subnet routing."
    - code: "02 // plugin.terminal"
      stat: "RBAC"
      title: "Outbound browser terminal"
      text: "Included on every plan over the agent's outbound connection — no port 22 open to the internet. Sessions are recorded."
    - code: "03 // plugin.container"
      stat: "BY TAG"
      title: "Container deployment"
      text: "Deploy a container to every device with a given tag. A device pulls the new image before it stops the old container, and starts the old one again if the new one fails to start."
    - code: "04 // plugin.telemetry"
      stat: "32MIB SPOOL"
      title: "Metrics & multi-channel alerts"
      text: "CPU, memory, disk and network telemetry (shortest interval: 60s on Free, 30s on Plus and Starter, 10s from Pro), PromQL dashboards, and multi-channel alerts."
    - code: "05 // plugin.logs"
      stat: "LIVE TAIL"
      title: "Live log streaming"
      text: "Streams journald and file logs straight to the browser with 32 MiB on-disk buffering through outages."
    - code: "06 // plugin.proxy"
      stat: "NOT READY"
      title: "Public HTTPS links"
      text: "A revocable public HTTPS link to a web port on the device. Not ready for use yet."
  deployTag: "DEPLOY IN 1 COMMAND"
  deployTitle: "Runs on the hardware you already own"
  deployText: "Linux (amd64 · arm64 · armv7 · mips/mipsle · mips64/mips64le softfloat) and macOS: Raspberry Pi, NVIDIA Jetson, industrial PCs, Mac mini and cloud servers. The installer sets up a systemd, SysV, OpenWrt procd or launchd service, and an OpenWrt .ipk package is available; systemd installs have had the most testing."
  install:
    label: "INSTALL // CLAIM OR FLEET ENROLLMENT TOKEN"
    copy: "Copy"
    copied: "Copied ✓"
    comment: "# Run as root · SHA-256 verified · local ML-DSA-65 key · 0 open ports"
  interfaces:
    - title: "REST & ConnectRPC"
      text: "Role-scoped API keys"
    - title: "atoloa-cli"
      text: "Port forwards & SOCKS5 from a laptop"
    - title: "Webhook Alerts"
      text: "Slack, email & ops tools"
    - title: "MCP Server"
      text: "Audited AI ops tools"
  replaces:
    - name: "Tailscale / ZeroTier"
      tag: "NO OPS"
      text: "Connects machines, then leaves you building SSH, rollouts, logs & alerts yourself."
    - name: "frp / ngrok"
      tag: "EXPOSED"
      text: "Puts agent gateways and APIs on public URLs; frp adds public relays to patch."
    - name: "balena / Mender"
      tag: "CUSTOM OS"
      text: "Forces vendor OS reflashing or stacks pricey add-ons for terminals & access."
    - name: "DIY Prometheus + scripts"
      tag: "BLIND SPOTS"
      text: "Drops field data during cellular outages and splits alerts from the control plane."
  downloadLink: "Download the Atoloa agent and CLI"

workbench:
  eyebrow: "LIVE CONSOLE · REAL WORKFLOWS"
  title: "Every reachable machine is immediately operable."
  lead: "Switch through the four built-in workflows — no separate logins, no glued-together scripts, all running over the same outbound-only agent."
  ariaLabel: "Atoloa console workflow previews"
  tabs:
    - tab: "Browser terminal & laptop access"
      title: "Open a shell from any browser — no port 22, no jump host"
      text: "Every plan includes a role-gated, recorded browser terminal riding the agent's existing outbound mTLS stream. Prefer your own tools? If your account has a password, <code>atoloa-cli</code> can forward a local port from your laptop to the device over the private network, for your own SSH client. Accounts created by signing up with Google or GitHub can't use <code>atoloa-cli</code> yet; use the browser terminal."
      facts:
        - "Included on every plan, including the permanent Free tier"
        - "One Linux gateway routes whole site LANs (PLCs, cameras, ESP32s) onto the mesh"
        - "Local SOCKS5 proxy and TCP port forwarding via <code>atoloa-cli</code>; by default every member of your organization can reach a device's ports on the private network, so set each device's port list"
      link:
        path: "/solutions/remote-access"
        text: "Remote access without port forwarding"
      simHead: "CONSOLE // TERMINAL · rpi-berlin-12 (arm64)"
      simBadge: "OUTBOUND mTLS · RECORDED"
      simBadgeClass: "tag-ok"
      rows:
        - { key: "Data path", val: "Browser: outbound mTLS · laptop: WireGuard", color: "#34d399" }
        - { key: "Device identity", val: "ML-DSA-65 90d cert · CRL verified on handshake", color: "#9aa7ba" }
      code:
        - '<span class="c"># Shell in the browser, or your own SSH client through a forward:</span>'
        - '<span class="p">$</span> atoloa-cli network connect &lt;network-id&gt; --forward 127.0.0.1:2222=&lt;mesh-ip&gt;:22'
        - '<span class="p">$</span> ssh -p 2222 root@127.0.0.1'
        - '<span class="c"># No public IP · no inbound port on the device</span>'
    - tab: "Container deployment & agent watchdog"
      title: "Deploy containers on the Linux you already run"
      text: "Deploy a container to every device with a given tag. A device pulls the new image before it stops the old container, and starts the old one again if the new one fails to start. Rollouts don't wait between batches, check app health or roll back the group, so check the result on the device. Agent upgrades are guarded separately: <strong>if a new agent version doesn't come up within 180 seconds, the device goes back to the previous one</strong>."
      facts:
        - "No OS reflashing — the installer sets up a systemd, SysV, OpenWrt procd or launchd service (systemd has had the most testing)"
        - "Desired / reported device shadow reconciles automatically when offline nodes return"
        - "An app is an image with its ports, environment variables and named volumes; the device needs Docker"
      link:
        path: "/compare/balena"
        text: "Compare Atoloa vs balena & Mender"
      simHead: "ROLLOUT // edge-collector v2.4.1 · TAG site=berlin"
      simBadge: "BY TAG"
      simBadgeClass: "tag-sky"
      rows:
        - { key: "Target", val: "Devices tagged site=berlin · 8", color: "#22d3ee" }
        - { key: "Devices updated", val: "5 of 8", progress: 62 }
        - { key: "Agent self-upgrade guard", badge: "180s WATCHDOG ARMED", badgeClass: "tag-warn" }
    - tab: "AI hosts without open ports"
      title: "Keep OpenClaw and Ollama off the public internet"
      text: "Self-hosted agents hold your files, shell access and API keys. Keep them bound to <code>127.0.0.1</code> and manage the host from your browser. To use a web UI or a model API yourself, forward its port to your laptop with <code>atoloa-cli</code> (it needs an account with a password; accounts created with Google or GitHub can't use it yet). Public HTTPS links are not ready for use yet."
      facts:
        - "The agent only dials out; you open no inbound port for it"
        - "By default every member of your organization can reach a device's ports on the private network, including services bound to 127.0.0.1, unless you set its port list"
        - "Live container logs, restarts and disk-full alerts before large model runs stall"
      link:
        path: "/solutions/ai-agents"
        text: "Secure remote access for AI agents"
      simHead: "LAPTOP FORWARD // openclaw-home :18789"
      simBadge: "PRIVATE NETWORK"
      simBadgeClass: "tag-ok"
      rows:
        - { key: "Service on the device", val: "127.0.0.1:18789 (no inbound port opened)", color: "#34d399" }
        - { key: "On your laptop", val: "http://127.0.0.1:18789 through atoloa-cli", color: "#22d3ee" }
        - { key: "Who can connect", badge: "MEMBERS OF YOUR ORGANIZATION", badgeClass: "tag-ok" }
    - tab: "MCP server & live telemetry"
      title: "Live observability plus audited AI-assisted fleet ops"
      text: "Every device streams CPU, memory, disk and network telemetry (shortest interval: 60s on Free, 30s on Plus and Starter, 10s from Pro) alongside live journald and file logs, PromQL dashboards and email/Slack/webhook alerts. Atoloa's built-in <strong>MCP server</strong> lets Claude Code, Cursor and other AI assistants inspect and operate devices. By default, changes requested by an assistant signed in through OAuth wait for a person's approval; clients using an API key are not held for approval by default."
      facts:
        - "Read tools on every plan; write tools from Plus up"
        - "PromQL queries are rewritten to the caller's organization"
        - "Every MCP tool call is recorded in the append-only audit log"
      link:
        path: "/security"
        text: "Inspect Atoloa's security architecture"
      simHead: "OBSERVABILITY + MCP SERVER"
      simBadge: "TENANT-SCOPED"
      simBadgeClass: "tag-ok"
      rows:
        - { key: "Telemetry & resilience", val: "As often as every 10s (Pro) · 32 MiB offline disk spool", color: "#22d3ee" }
        - { key: "Alert routing", val: "Email · Slack · Webhooks", color: "#cbd5e1" }
        - { key: "MCP scope", badge: "READ · WRITE FROM PLUS · AUDITED", badgeClass: "tag-sky" }

security:
  eyebrow: "VERIFIABLE ZERO TRUST · RUNNING IN CODE"
  title: "No inbound ports. Verifiable down to the database."
  lead: "No invented uptime numbers, no unshipped compliance badges. Every safeguard below is enforced in production code today."
  items:
    - code: "01 // ZERO INBOUND"
      title: "Zero open inbound ports"
      text: "Agents dial out only over mTLS. Machines expose no public listening address, leaving internet scanners blind."
    - code: "02 // DEVICE IDENTITY"
      title: "90-day certs + CRL on every handshake"
      text: "ML-DSA-65 keys are generated on-device during enrollment and never leave it; every mTLS 1.3 connection checks the revocation list."
    - code: "03 // E2E CIPHERTEXT"
      title: "Relays forward WireGuard ciphertext only"
      text: "Atoloa-operated DERP relays admit enrolled keys only and cannot inspect your private application traffic."
    - code: "04 // POSTGRESQL RLS"
      title: "Database-level tenant isolation"
      text: "Organizations are separated by PostgreSQL row-level security via a non-owner role, not application filters alone."
    - code: "05 // MFA + APPEND-ONLY"
      title: "Two-factor sign-in & audit trail"
      text: "Admins who sign in with a password must set up two-factor sign-in. Owners who sign in with Google or GitHub are not required to, but can turn it on. Changes to devices, members, roles, apps, rollouts, networks and alerts, and every MCP tool call, are written to an append-only audit log."
    - code: "06 // SUPPLY CHAIN"
      title: "SHA-256 checksums & AES-256-GCM"
      text: "Every agent binary has a published SHA-256 checksum, which the installer checks before it installs; stored secrets are encrypted with AES-256-GCM."
  link:
    path: "/security"
    text: "Read the full security architecture"

pricing:
  eyebrow: "ONE BILL FOR NETWORK + OPS"
  title: "Start free. Scale per device, not across four subscriptions."
  lead: "Every plan includes the WireGuard mesh, browser terminal, container deployment, telemetry and alerts — with clear limits and single-device add-ons instead of surprise overage bills. Plans include the seats shown; adding teammates from the console doesn't work yet, so write to us and we add them."
  estimator:
    kicker: "INTERACTIVE FLEET ESTIMATOR (1 – 300 DEVICES · USD / MONTH)"
    subtitle: "Slide to your fleet size — calculated directly from Atoloa's live catalog"
    unit: "devices"
    ariaLabel: "Select number of devices"
    defaultPlan: "PLUS · PERSONAL"
    defaultPrice: "{price:plus:month} <small>/ month</small>"
    defaultDetail: "Personal & homelab plan — 15 devices, 2 seats, 15 personal machines, 15 GB egress/mo, 14-day retention and MCP read and write tools ({per}/device/month). Need 5 team seats? Starter is {price:starter:month}/mo."
    freePlan: "FREE · PERMANENT FREE TIER"
    freeDetail: "Free forever for up to 5 devices, 2 seats, 5 personal machines, 2 GB egress/mo and 7-day retention — no credit card required."
    plusPlan: "PLUS · PERSONAL"
    plusDetail: "Personal & homelab plan — 15 devices, 2 seats, 15 personal machines, 15 GB egress/mo, 14-day retention and MCP read and write tools ({per}/device/month). Need 5 team seats? Starter is {price:starter:month}/mo."
    starterPlan: "STARTER"
    starterDetail: "Includes 25 devices, 5 seats, 25 personal machines, 40 GB egress/mo, 30-day retention and MCP read and write tools ({per}/device/month, ops included)."
    starterAddonPlan: "STARTER + {add} EXTRA DEVICES ({rate}/EA)"
    starterAddonDetail: "Starter {price:starter:month} + {add} add-on devices — 5 seats, 30-day retention and MCP read and write tools ({per}/device/month). Need >5 seats or 90-day audit exports? Upgrade directly to Pro ({price:scale:month})."
    proPlan: "PRO · RECOMMENDED"
    proDetail: "Includes 90 devices, 15 seats, 60 personal machines, 250 GB relay/mo, 90-day audit exports and MCP write tools ({per}/device/month)."
    proAddonPlan: "PRO + {add} EXTRA DEVICES ({rate}/EA)"
    proAddonDetail: "Pro {price:scale:month} + {add} add-on devices — 15 seats, 90-day audit exports and MCP write tools ({per}/device/month, network + full ops included)."
    bizPlan: "BUSINESS"
    bizDetail: "Includes 300 devices, 40 seats, 150 personal machines, 1 TB relay/mo, 365-day compliance audit and dedicated relay routing ({per}/device/month)."
    foreverUnit: "/ forever"
    monthUnit: "/ month"
    includes:
      - "Userspace WireGuard mesh + TCP 443 relay fallback"
      - "Role-gated browser terminal (0 open ports)"
      - "Container deployment by tag + 180s agent upgrade watchdog"
      - "Telemetry · 32 MiB offline spool · alerts"

faq:
  - q: "How is Atoloa different from Tailscale, ZeroTier or NetBird?"
    a: "Those are networking tools built mainly for people's laptops and phones. Atoloa includes a userspace WireGuard network — with Atoloa-operated encrypted relays — and builds machine operations on top: a recorded browser terminal, container deployment, a 180-second agent upgrade watchdog, a 32 MiB offline spool, telemetry, logs, alerts and audited MCP ops under one RBAC model. Atoloa has no desktop or mobile app yet, so keep your VPN for laptops and phones and run the devices here."
  - q: "How is it safer than frp, ngrok or port forwarding for OpenClaw and Ollama?"
    a: "Tunnels keep a local service exposed at a public URL where scanners can probe it. Atoloa keeps AI agent gateways and model APIs bound to localhost with no port open to the internet, and gives you a browser terminal and live logs over an authenticated outbound channel. To use a web UI yourself, forward its port to your laptop with atoloa-cli. Members of your organization can reach a device's ports on the private network unless you set its port list. Public HTTPS links are not ready for use yet, so keep frp or ngrok for anything the public must reach."
  - q: "Do I have to flash a custom OS like balenaOS?"
    a: "No. One command installs the agent on the Linux you already run (amd64, arm64, armv7, mipsle, mips, mips64le, mips64 softfloat) or macOS. The installer sets up a systemd, SysV, OpenWrt procd or launchd service; systemd installs have had the most testing. MeshCore runs WireGuard in userspace, so you don't even need a WireGuard kernel module."
  - q: "Which hardware and networks are supported?"
    a: "Linux (amd64, arm64, armv7, mipsle, mips, mips64le, mips64 softfloat — servers, Raspberry Pi, NVIDIA Jetson, industrial gateways) and macOS (arm64, amd64). An OpenWrt .ipk package is available; it has had less testing, and on OpenWrt the port list can't be set yet. Microcontrollers like ESP32, PLCs and IP cameras join via a Linux subnet-router gateway. Because agents only dial out and fall back to encrypted TCP 443 relays, machines work behind CGNAT, Starlink, 4G/5G and locked-down corporate firewalls."
  - q: "How does MCP AI Ops work?"
    a: "Atoloa's built-in MCP server (/api/v1/mcp) lets Claude Code, Cursor and any MCP-capable AI assistant inspect and operate devices. By default, changes requested by an assistant signed in through OAuth wait for a person's approval; clients using an API key are not held for approval by default. Read tools are on every plan, write tools from Plus up. PromQL queries are automatically rewritten to your organization's boundary, and every tool call is recorded in the append-only audit log."
  - q: "Is there a free plan, and can we deploy on-premises?"
    a: "Yes. Free is permanent for 5 devices, 2 seats, 5 personal machines and 7-day retention — no credit card required. For larger personal labs, Plus covers 15 devices and 2 seats for {price:plus:month}/month. On-premises deployment is available for Enterprise customers under a separate annual contract ([contact us](/contact/))."

cta:
  title: "Reach your hardest-to-reach machine from a browser."
  lead: "Install the agent and reach your first device from the browser. If the device page has no Terminal button, open Plugins and turn on Terminal, Containers, WireGuard, Telemetry and Logs. 5 devices free forever, no credit card, no OS reflashing."
---
