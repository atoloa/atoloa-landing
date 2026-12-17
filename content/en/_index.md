---
title: "Atoloa"
seoTitle: "Atoloa — Outbound-Only Mesh Network & Fleet Control Plane"
description: "Invisible to the internet, reachable from anywhere. Outbound-only WireGuard mesh, browser terminal, health-gated rollouts and MCP ops. 5 devices free."
aliases:
  - "/features/"

llmsFacts:
  - "Atoloa is a zero-trust private network and fleet control plane for devices, servers and self-hosted AI agents wherever they run, operated as a managed cloud service at atoloa.com (USD)."
  - "One outbound-only agent per machine (Linux amd64, arm64, armv7, mipsle, mips, mips64le, mips64 softfloat; macOS arm64, amd64) makes only outbound mTLS connections — zero inbound ports, no public IP and no router port forwarding. Official binaries and SHA-256 manifests are served directly from dl.atoloa.com/latest/."
  - "MeshCore runs WireGuard fully in userspace (wireguard-go + userspace network stack): no kernel module, no TUN device and no root for the data plane. Peers connect directly via NAT hole punching and fall back to Atoloa-operated DERP relays over TLS on TCP 443."
  - "Relays are operated by Atoloa (no third-party coordination server), forward WireGuard ciphertext only, admit only enrolled keys, and meter egress per organization. One Linux gateway can route an entire site LAN (cameras, PLCs, ESP32s) onto the mesh."
  - "Self-hosted AI agents and local models (OpenClaw, Hermes Agent, Ollama, ComfyUI) stay bound to localhost with zero open ports; operate them from any browser with terminal, live logs, telemetry and container rollouts."
  - "Public reverse-proxy access publishes a device's local HTTP/WebSocket port at a random public HTTPS link — preset, custom duration (up to 365 days), or permanent, direct access by default (no SSO bounce), revocable at any time, included on every plan including Free, operator/admin only, audited, with zero ports opened on the device."
  - "Fleet operations on the Linux you already run (no OS reflashing): one-shot claim and reusable fleet enrollment tokens, device shadow desired/reported state, rolling or canary container rollouts gated on per-device TCP/HTTP health probes (plus opt-in script execution where explicitly enabled)."
  - "Field resilience: 32 MiB on-disk offline spool buffers telemetry and logs during outages; a 180-second anti-brick watchdog restores the last known-good agent automatically if an upgrade cannot reconnect."
  - "Observability: configurable 10s–60s CPU, memory, disk and network telemetry (30s default; 60s minimum on Free, down to 10s on Pro+), live journald and file log tail, PromQL dashboards, and alert routing to email, Slack, webhooks, DingTalk and Feishu."
  - "MCP AI Ops: 33 built-in tools enabled by default at /api/v1/mcp (20 read-only on Free, all 33 read & write on every paid plan from Plus upward); PromQL queries are rewritten to the caller's organization and every tool call is written to the append-only audit log."
  - "Security: outbound-only mTLS 1.3 (X25519MLKEM768) with on-device post-quantum ML-DSA-65 (NIST FIPS 204) keys and 90-day certificates checked against a CRL on every connection; hybrid X25519+ML-KEM-768 WireGuard handshakes; PostgreSQL row-level security (RLS) tenant isolation; mandatory TOTP MFA for admins; append-only audit log; AES-256-GCM secret encryption; cosign-signed releases with SBOMs."
  - "Plans: Free forever (5 devices, 2 seats, 5 personal machines, no credit card), Plus {price:plus:month}/month (15 devices, 2 seats, 15 personal machines), Starter {price:starter:month}/month (25 devices, 5 seats, 25 personal machines), Pro {price:scale:month}/month (90 devices), Business {price:business:month}/month (300 devices), Enterprise {price:enterprise:year}/year (1,000 devices). Single-device add-ons: {addon:starter} / {addon:scale} / {addon:business}."

hero:
  eyebrow: "ATOLL PROTOCOL // OUTBOUND-ONLY CONTROL PLANE"
  title: 'Invisible to the internet.<br>Reachable from <span class="gradient-text">anywhere</span>.'
  lead: "Like a coral atoll with a single outbound channel — <strong>Atoloa agents dial out only, leaving zero listening ports on the public internet.</strong> Stop juggling Tailscale, frp, balena and Prometheus: one userspace WireGuard process gives you CGNAT-piercing mesh networking, a browser terminal, health-gated rollouts and zero-exposure AI agent ops."
  primary: "Start free · 5 devices"
  secondary:
    text: "See 4 field stress tests"
    url: "#stress"
  pillars:
    - code: "01 // ZERO EXPOSED PORTS"
      text: "OpenClaw & Ollama stay on 127.0.0.1; publish temporary, custom or permanent revocable HTTPS links on demand"
    - code: "02 // ZERO BRICKED UPGRADES"
      text: "Canary TCP/HTTP health gates + 180s anti-brick watchdog + 32 MiB offline disk spool"
    - code: "03 // ONE BILL, NOT FOUR"
      text: "Transparent per-device pricing covering mesh, terminal, rollouts, telemetry and MCP"
  sonar:
    header: "ATOLL_SONAR // NE OUTBOUND CHANNEL"
    status: "ONLINE · 0 OPEN PORTS"
    ariaLabel: "Inspect protected nodes inside the Atoloa mesh"
    svgAria: "Bathymetric Atoll Sonar topology: inbound scans are dropped at the outer NAT reef while enrolled devices dial out through a single encrypted Northeast outbound channel"
    scanLabel: "INBOUND SCAN · DROPPED"
    natLabel: "CGNAT / NO PUBLIC IP"
    channelTitle: "NE OUTBOUND CHANNEL"
    channelSub: "Console · CLI · MCP(33)"
    hint: "Select any node below to inspect link path and fleet ops ↓"
    nodes:
      - name: "openclaw-home"
        meta: "Mac mini · AI"
        badge: "P2P · 0 PORTS"
        badgeTone: ""
        text: "<strong>openclaw-home:</strong> Gateway and model APIs stay bound to 127.0.0.1. Open a terminal or tail logs from any phone browser, or publish a revocable HTTPS link (temporary, custom up to 365d, or permanent) on demand."
      - name: "gw-saopaulo"
        meta: "ARM64 · 4G"
        badge: "TCP 443 DERP · SUBNET"
        badgeTone: "amber"
        text: "<strong>gw-saopaulo:</strong> Carrier CGNAT blocks UDP; MeshCore falls back to Atoloa-operated DERP over TCP 443 (ciphertext only) and subnet-routes site PLCs &amp; ESP32s onto the mesh."
      - name: "rpi-berlin-12"
        meta: "Fleet · Canary"
        badge: "CANARY · 180S WD"
        badgeTone: "cyan"
        text: "<strong>rpi-berlin-12:</strong> Runs on existing Linux (no OS reflashing) via fleet enrollment token. Canary waves pass local HTTP health probes; agent self-updates arm a 180s rollback watchdog."
      - name: "gpu-box-01"
        meta: "Ollama · MCP"
        badge: "TELEMETRY · MCP"
        badgeTone: ""
        text: "<strong>gpu-box-01:</strong> Streams configurable 10s–60s metrics (30s default) with a 32 MiB disk buffer through outages; exposes 33 tenant-scoped MCP tools so AI assistants can inspect and operate fleets safely under audit."

incidents:
  eyebrow: "FIELD STRESS TEST · WHY OUR ARCHITECTURE HOLDS"
  title: "Four real field failures where single-purpose tools break — and Atoloa holds."
  lead: "Every tool looks fine on office Wi-Fi. The difference shows up behind carrier NAT, during a midnight bad rollout, or when an AI gateway can't be exposed."
  items:
    - id: "INCIDENT 01 // CGNAT + STRIPPED LINUX + 443 ONLY"
      title: "Your edge box sits behind 4G CGNAT, UDP is blocked, and the old Linux kernel has no WireGuard module"
      failLabel: "Where port forwarding & kernel VPNs fail"
      failText: "CGNAT has no public IP to forward; kernel WireGuard won't install without kernel modules or TUN; reverse-SSH jump hosts drop silently."
      winLabel: "Atoloa MeshCore advantage"
      winText: "MeshCore runs WireGuard entirely in userspace (wireguard-go + userspace netstack), punches direct paths first and falls back to Atoloa-operated DERP relays over TCP 443 — forwarding ciphertext only. One Linux gateway can subnet-route the entire site LAN."
    - id: "INCIDENT 02 // AI AGENT EXPOSURE RISK"
      title: "You run OpenClaw, Hermes or Ollama at home and need remote control without exposing a gateway with shell access"
      failLabel: "Where frp, ngrok & plain VPNs fall short"
      failText: "Public tunnels expose agent gateways and unauthenticated model APIs to scanners; plain VPNs still require installing a client on every phone or borrowed laptop and offer no terminal or crash alerts."
      winLabel: "Atoloa zero-exposure + on-demand HTTPS link advantage"
      winText: "Zero open ports by default — open a browser terminal, tail container logs and get disk/offline alerts from any browser. When you want to share a web UI or receive webhooks, publish a random HTTPS link with a preset, custom (up to 365d) or permanent TTL and revoke it in one click."
    - id: "INCIDENT 03 // REMOTE UPDATE BRICKS A SITE"
      title: "You push an update to 80 field gateways across countries and a broken config knocks them offline"
      failLabel: "Where VPN + SSH / Ansible scripts fail"
      failText: "A mesh VPN moves packets, not rollouts. Pushing a bad change across the fleet kills connectivity at once — forcing an on-site visit to pull power."
      winLabel: "Atoloa health-gate + 180s watchdog advantage"
      winText: "Canary and rolling batches halt automatically if on-device TCP/HTTP health probes fail. Every agent upgrade arms a 180-second watchdog that restores the last known-good binary if the box fails to reconnect."
    - id: "INCIDENT 04 // 3-HOUR OUTAGE + SAFE AI OPS"
      title: "A cellular gateway loses signal for three hours — and your team wants AI assistants to help triage without root SSH keys"
      failLabel: "Where stitched monitoring stacks fail"
      failText: "Metrics and logs vanish during the outage, leaving blind spots during postmortems. Giving an LLM raw SSH credentials across production hosts is a non-starter."
      winLabel: "Atoloa 32 MiB spool + 33-tool MCP advantage"
      winText: "Each agent spools up to 32 MiB of telemetry and logs on disk and flushes on reconnect. Built-in MCP AI Ops exposes 33 scoped tools (20 read on Free, all 33 read & write on every paid plan) with PromQL forced to your org and every call logged."

agent:
  eyebrow: "ONE AGENT · SIX BUILT-IN PLUGINS"
  title: "One state-machine agent per machine.<br>Mesh, terminal, rollouts, telemetry, logs and proxy built in."
  lead: "No custom OS reflashing like balena, and no juggling four separate daemons. Install on the Linux or macOS machines you already operate in one command."
  plugins:
    - code: "01 // plugin.wireguard"
      stat: "USERSPACE"
      title: "MeshCore private network"
      text: "Pure userspace WireGuard + NAT hole punching + Atoloa-operated TCP 443 ciphertext relays + subnet routing."
    - code: "02 // plugin.terminal"
      stat: "RBAC"
      title: "Outbound browser terminal"
      text: "Included on every plan over the outbound mTLS stream — zero port 22. Supports OpenSSH via atoloa-cli."
    - code: "03 // plugin.container"
      stat: "CANARY"
      title: "Health-gated container rollouts"
      text: "Rolling or canary container batches reconciled via device shadow and gated on per-device TCP/HTTP health probes."
    - code: "04 // plugin.telemetry"
      stat: "10S–60S · 32MIB"
      title: "Metrics & multi-channel alerts"
      text: "Configurable CPU, memory, disk and network telemetry (30s default; 60s min on Free, down to 10s on Pro+), PromQL dashboards, and multi-channel alerts."
    - code: "05 // plugin.logs"
      stat: "LIVE TAIL"
      title: "Live log streaming"
      text: "Streams journald and file logs straight to the browser with 32 MiB on-disk buffering through outages."
    - code: "06 // plugin.proxy"
      stat: "PUBLIC HTTPS"
      title: "Public reverse-proxy access"
      text: "Publishes a local HTTP/WebSocket port at a random HTTPS link — temporary, custom (up to 365d) or permanent, revocable anytime, included on Free."
  deployTag: "DEPLOY IN 1 COMMAND"
  deployTitle: "Runs on the hardware you already own"
  deployText: "Linux (amd64 · arm64 · armv7 · mips/mipsle · mips64/mips64le softfloat — systemd, OpenWrt procd, SysV) and macOS: Raspberry Pi, NVIDIA Jetson, OpenWrt MIPS/ARM routers, industrial PCs, Mac mini and cloud servers."
  install:
    label: "INSTALL // CLAIM OR FLEET ENROLLMENT TOKEN"
    copy: "Copy"
    copied: "Copied ✓"
    comment: "# SHA-256 verified · local ML-DSA-65 key · 0 open ports"
  interfaces:
    - title: "REST & ConnectRPC"
      text: "Role-scoped API keys"
    - title: "atoloa-cli"
      text: "Mesh SSH / SOCKS5 proxy"
    - title: "Webhook Alerts"
      text: "Slack, email & ops tools"
    - title: "MCP Server"
      text: "33 audited AI ops tools"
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
  downloadLink: "Download Atoloa Agent, CLI & desktop/mobile clients"

workbench:
  eyebrow: "LIVE CONSOLE · REAL WORKFLOWS"
  title: "Every reachable machine is immediately operable."
  lead: "Switch through the four built-in workflows — no separate logins, no glued-together scripts, all running over the same outbound-only agent."
  ariaLabel: "Atoloa console workflow previews"
  tabs:
    - tab: "Browser terminal & Mesh SSH"
      title: "Open a shell from any browser — no port 22, no jump host"
      text: "Every plan includes an RBAC-gated browser terminal riding the agent's existing outbound mTLS stream. Prefer local tooling? Use <code>atoloa-cli</code> as your OpenSSH ProxyCommand over the encrypted WireGuard mesh once a device exports sshd."
      facts:
        - "Included on every plan, including the permanent Free tier"
        - "One Linux gateway routes whole site LANs (PLCs, cameras, ESP32s) onto the mesh"
        - "Local SOCKS5 proxy and TCP port forwarding via <code>atoloa-cli</code> (advanced)"
      link:
        path: "/solutions/remote-access"
        text: "Remote access without port forwarding"
      simHead: "CONSOLE // TERMINAL · rpi-berlin-12 (arm64)"
      simBadge: "OUTBOUND mTLS · DIRECT P2P"
      simBadgeClass: "tag-ok"
      rows:
        - { key: "Data path", val: "Userspace WireGuard P2P · 0 inbound ports", color: "#34d399" }
        - { key: "Device identity", val: "ML-DSA-65 90d cert · CRL verified on handshake", color: "#9aa7ba" }
      code:
        - '<span class="c"># Instant shell in browser, or plain OpenSSH over the mesh:</span>'
        - '<span class="p">$</span> ssh -o ProxyCommand="atoloa-cli ssh %h" root@rpi-berlin-12'
        - '<span class="c"># No public IP · no port 22 · role-gated access</span>'
    - tab: "Canary rollouts & 180s watchdog"
      title: "Health-gated rollouts on the Linux you already run"
      text: "Deploy container images in rolling batches or canary waves. Each wave must pass on-device TCP or HTTP health checks before continuing, while agent self-updates carry a <strong>180-second anti-brick watchdog</strong>."
      facts:
        - "Zero OS reflashing — runs on systemd, OpenWrt procd, SysV init or launchd"
        - "Desired / reported device shadow reconciles automatically when offline nodes return"
        - "Halts automatically on failed health probes before a bad release spreads"
      link:
        path: "/compare/balena"
        text: "Compare Atoloa vs balena & Mender"
      simHead: "ROLLOUT // edge-collector v2.4.1 · CANARY WAVE"
      simBadge: "HEALTH-GATED"
      simBadgeClass: "tag-sky"
      rows:
        - { key: "Wave 1 · Canary (10% · 8 devices)", badge: "HTTP /healthz PASSED 8/8", badgeClass: "tag-ok" }
        - { key: "Wave 2 · Production batch (40% · 30 devices)", val: "Verifying probes", progress: 68 }
        - { key: "Agent self-upgrade guard", badge: "180s WATCHDOG ARMED", badgeClass: "tag-warn" }
    - tab: "Zero-exposure AI & HTTPS proxy"
      title: "Keep OpenClaw and Ollama private — publish a revocable HTTPS link on demand"
      text: "Self-hosted agents hold your files, shell access and API keys. Keep them bound to <code>127.0.0.1</code> and manage the host from your browser; when you need remote web UI or webhook access, publish a random HTTPS link with a preset, custom (up to 365d) or permanent lifetime."
      facts:
        - "Included on every plan including Free; direct access by default, operator/admin audited"
        - "Choose 5m–30d presets, any custom duration up to 365 days, or permanent — revocable in one click"
        - "Live container logs, restarts and disk-full alerts before large model runs stall"
      link:
        path: "/solutions/ai-agents"
        text: "Secure remote access for AI agents"
      simHead: "PUBLIC PROXY ACCESS // openclaw-home :3000"
      simBadge: "CUSTOM / PERMANENT · REVOCABLE"
      simBadgeClass: "tag-warn"
      rows:
        - { key: "Local target", val: "127.0.0.1:3000 (0 open ports on device)", color: "#34d399" }
        - { key: "Random HTTPS URL", val: "https://<random>.edge.atoloa.com", color: "#22d3ee" }
        - { key: "Governance", badge: "OPERATOR ONLY · AUDITED", badgeClass: "tag-ok" }
    - tab: "33-tool MCP & live telemetry"
      title: "Live observability plus audited AI-assisted fleet ops"
      text: "Every device streams CPU, memory, disk and network telemetry (30s default; 60s minimum on Free, down to 10s on Pro+) alongside live journald and file logs, PromQL dashboards and email/Slack/webhook alerts. Atoloa's built-in <strong>33-tool MCP server</strong> lets Claude Code, Cursor and AI assistants inspect and operate fleets safely."
      facts:
        - "20 read-only tools on Free; all 33 read & write tools unlocked from Plus upward"
        - "PromQL is rewritten to the caller's organization — no cross-tenant leaks"
        - "Every MCP tool call is recorded in the append-only audit log"
      link:
        path: "/security"
        text: "Inspect Atoloa's security architecture"
      simHead: "OBSERVABILITY + MCP SERVER · 33 TOOLS"
      simBadge: "TENANT-SCOPED"
      simBadgeClass: "tag-ok"
      rows:
        - { key: "Telemetry & resilience", val: "10s–60s interval (30s default) · 32 MiB offline disk spool", color: "#22d3ee" }
        - { key: "Alert routing", val: "Email · Slack · Webhooks · DingTalk · Feishu", color: "#cbd5e1" }
        - { key: "MCP scope", badge: "20 READ · 13 WRITE · ALL AUDITED", badgeClass: "tag-sky" }

security:
  eyebrow: "VERIFIABLE ZERO TRUST · RUNNING IN CODE"
  title: "Private by default. Verifiable down to the database."
  lead: "No invented uptime numbers, no unshipped compliance badges. Every safeguard below is enforced in production code today."
  items:
    - code: "01 // ZERO INBOUND"
      title: "Zero open inbound ports"
      text: "Agents dial out only over mTLS. Machines expose no public listening address, leaving internet scanners blind."
    - code: "02 // DEVICE IDENTITY"
      title: "90-day certs + CRL on every handshake"
      text: "Post-quantum ML-DSA-65 keys are generated on-device during enrollment and never leave it; every mTLS 1.3 connection checks the revocation list."
    - code: "03 // E2E CIPHERTEXT"
      title: "Relays forward WireGuard ciphertext only"
      text: "Atoloa-operated DERP relays admit enrolled keys only and cannot inspect your private application traffic."
    - code: "04 // POSTGRESQL RLS"
      title: "Database-level tenant isolation"
      text: "Organizations are separated by PostgreSQL row-level security via a non-owner role, not application filters alone."
    - code: "05 // MFA + APPEND-ONLY"
      title: "Mandatory admin MFA & audit trail"
      text: "TOTP MFA is required for admins; every control-plane action and MCP tool call is written to an append-only audit log."
    - code: "06 // SUPPLY CHAIN"
      title: "cosign signatures, SBOMs & AES-256-GCM"
      text: "Agent releases ship with cosign signatures and SBOMs; stored secrets are encrypted with AES-256-GCM."
  link:
    path: "/security"
    text: "Read the full security architecture"

pricing:
  eyebrow: "ONE BILL FOR NETWORK + OPS"
  title: "Start free. Scale per device, not across four subscriptions."
  lead: "Every plan includes the WireGuard mesh, browser terminal, rollouts, telemetry and alerts — with clear limits and single-device add-ons instead of surprise overage bills."
  estimator:
    kicker: "INTERACTIVE FLEET ESTIMATOR (1 – 300 DEVICES · USD / MONTH)"
    subtitle: "Slide to your fleet size — calculated directly from Atoloa's live catalog"
    unit: "devices"
    ariaLabel: "Select number of devices"
    defaultPlan: "PLUS · PERSONAL"
    defaultPrice: "{price:plus:month} <small>/ month</small>"
    defaultDetail: "Personal & homelab plan — 15 devices, 2 seats, 15 personal machines, 15 GB egress/mo, 14-day retention, public proxy URLs and full 33-tool MCP ({per}/device/month). Need 5 team seats? Starter is {price:starter:month}/mo."
    freePlan: "FREE · PERMANENT FREE TIER"
    freeDetail: "Free forever for up to 5 devices, 2 seats, 5 personal machines, 2 GB egress/mo, 7-day retention and public proxy URLs — no credit card required."
    plusPlan: "PLUS · PERSONAL"
    plusDetail: "Personal & homelab plan — 15 devices, 2 seats, 15 personal machines, 15 GB egress/mo, 14-day retention, public proxy URLs and full 33-tool MCP ({per}/device/month). Need 5 team seats? Starter is {price:starter:month}/mo."
    starterPlan: "STARTER"
    starterDetail: "Includes 25 devices, 5 seats, 25 personal machines, 40 GB egress/mo, 30-day retention and full 33-tool MCP ({per}/device/month, ops included)."
    starterAddonPlan: "STARTER + {add} EXTRA DEVICES ({rate}/EA)"
    starterAddonDetail: "Starter {price:starter:month} + {add} add-on devices — 5 seats, 30-day retention and full 33-tool MCP ({per}/device/month). Need >5 seats or 90-day audit exports? Upgrade directly to Pro ({price:scale:month})."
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
      - "Health-gated canary rollouts + 180s watchdog"
      - "10s–60s telemetry · 32 MiB offline spool · alerts"

faq:
  - q: "How is Atoloa different from Tailscale, ZeroTier or NetBird?"
    a: "Those are networking tools built mainly for people's laptops and phones. Atoloa includes the post-quantum userspace WireGuard mesh — with Atoloa-operated encrypted relays — and builds full machine operations right on top: browser terminal, health-gated container rollouts, 180-second anti-brick watchdog, 32 MiB offline spool, telemetry, logs, alerts and audited MCP ops under one RBAC model. See [Atoloa vs Tailscale](/compare/tailscale/), [NetBird vs Tailscale vs Headscale vs Atoloa](/compare/netbird-headscale/) and [Atoloa vs ZeroTier](/compare/zerotier/)."
  - q: "How is it safer than frp, ngrok or port forwarding for OpenClaw and Ollama?"
    a: "Tunnels keep a local service exposed at a public URL where scanners can probe it. Atoloa keeps AI agent gateways and model APIs bound to localhost with zero open ports, giving you a browser terminal and live logs over an authenticated outbound channel. When you do want to publish a web UI or webhook endpoint, public reverse-proxy access issues a random HTTPS link — temporary, custom (up to 365 days) or permanent — that you can revoke in one click on any plan including Free. See [Atoloa vs ngrok & frp](/compare/frp-ngrok/)."
  - q: "Do I have to flash a custom OS like balenaOS?"
    a: "No. One command installs the agent on the Linux you already run (amd64, arm64, armv7, mipsle, mips, mips64le, mips64 softfloat — systemd, OpenWrt procd or SysV) or macOS. MeshCore runs WireGuard in userspace, so you don't even need a WireGuard kernel module. See [Atoloa vs balena](/compare/balena/)."
  - q: "Which hardware and networks are supported?"
    a: "Linux (amd64, arm64, armv7, mipsle, mips, mips64le, mips64 softfloat — servers, Raspberry Pi, NVIDIA Jetson, OpenWrt routers, industrial gateways) and macOS (arm64, amd64). Microcontrollers like ESP32, PLCs and IP cameras join via a Linux subnet-router gateway. Because agents only dial out and fall back to encrypted TCP 443 relays, machines work behind CGNAT, Starlink, 4G/5G and locked-down corporate firewalls."
  - q: "How does MCP AI Ops work?"
    a: "Atoloa's built-in MCP server (/api/v1/mcp) gives Claude Code, Cursor and any MCP-capable AI assistant 33 scoped tools — 20 read-only on Free and all 33 read & write tools on every paid plan from Plus upward. PromQL queries are automatically rewritten to your organization's boundary, and every tool invocation is recorded in the append-only audit log."
  - q: "Is there a free plan, and can we deploy on-premises?"
    a: "Yes. Free is permanent for 5 devices, 2 seats, 5 personal machines, 7-day retention and public proxy links — no credit card required. For larger personal labs, Plus covers 15 devices and 2 seats for {price:plus:month}/month. On-premises deployment is available for Enterprise customers under a separate annual contract ([contact us](/contact/))."

cta:
  title: "Put your hardest-to-reach machine on the mesh in 60 seconds."
  lead: "5 devices free forever. No credit card, no open ports, no OS reflashing — from a home AI host to a production fleet."
---
