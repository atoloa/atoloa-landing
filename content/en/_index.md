---
title: "Atoloa"
seoTitle: "Atoloa — Edge Fleet Management, MCP AI Ops & B2B2X Portals"
description: "Zero-port edge fleet management for Linux, macOS, and Windows. 10 free active nodes, 38 guardrailed MCP tools, browser terminals, and B2B2X customer portals."
lastmod: 2026-12-30
aliases:
  - "/features/"

llmsFacts:
  - "Atoloa is a zero-inbound-port edge fleet management control plane for Linux fleets, Model Context Protocol (MCP) AI ops, and B2B2X hardware delivery — operated as a managed cloud service at atoloa.com (USD) with optional self-hosted on-premises commercial licensing on Enterprise."
  - "One outbound-only agent per machine (Linux amd64, arm64, armv7, mipsle, mips, mips64le, mips64 softfloat; macOS arm64, amd64; Windows amd64, arm64 via native Windows Service AtoloaAgent and install.ps1; Linux has full 6-plugin parity while macOS launchd and Windows support core management, MeshCore, Proxy-Edge, telemetry, file logs, and remote shell) makes only outbound mTLS connections — zero inbound ports, no public IP, and no OS reflashing. Official binaries and SHA-256 manifests are served from dl.atoloa.com/latest/."
  - "New workspaces auto-provision a Default Mesh bound to the Default Fleet and enable all 6 built-in plugins. MeshCore runs WireGuard fully in userspace (wireguard-go + userspace netstack) with NAT hole punching and Atoloa-operated TCP 443 DERP relay fallback. Direct P2P mesh traffic is 100% free and unmetered."
  - "Proxy-Edge publishes revocable HTTPS links to single device-local web ports (device_port, e.g. 127.0.0.1:8080) with three access gates (public, workspace members, or email allowlist): temporary URLs (≤24h, max 2 binds) on Free, permanent unlimited URLs from Starter up, and CNAME-verified custom Proxy-Edge domains (ACME On-Demand TLS or BYO certs) on Pro (2), Business (10), and Enterprise (100)."
  - "Model Context Protocol (MCP) AI Ops ships all 38 built-in tools on every plan including Free via OAuth 2.1 (RFC 9728). On Free, all mutating actions — including API-key calls — require human approval in the console queue (approval ID prefix map_); Starter and above unlock configurable autonomous write policies. PromQL queries are scoped to the caller's tenant/fleet and every tool call is logged."
  - "B2B2X customer delivery & enterprise governance: Multi-device Fleet-Scoped customer portals run on console.atoloa.com enforced by PostgreSQL 16 Row-Level Security (RLS) via a non-owner application role. Pro ($119/mo) unlocks starter B2B2X (up to 3 custom RBAC roles & fleet portals + 2 custom Proxy-Edge domains). Business ($349/mo) and Enterprise ($11,988/yr) scale to up to 25 custom RBAC roles (capped at tenant_admin), 10/100 custom domains, Enterprise OIDC & SAML 2.0 SSO (DNS-verified domains, JIT provisioning, optional strict SSO enforcement), and real-time SIEM audit streaming (3/20 sinks: Splunk HEC, Datadog, Elastic NDJSON, HMAC-signed Webhook)."
  - "Container deployments support dual-enforced tenant & application Host Security Policy allowlists (host networking, bind-mount paths, and /dev device paths) with image pre-pull and automatic old-container restart on failure. Agent upgrades are guarded by a 180-second anti-brick rollback watchdog."
  - "Field resilience & observability: 32 MiB on-disk offline spool buffers telemetry and logs during outages; PromQL dashboards, live journald/file log tail, gzip-compressed asciicast v2 terminal recordings, and email/Slack/webhook alerts."
  - "Security: outbound-only mTLS 1.3 with TLS 1.3 X25519MLKEM768, on-device ML-DSA-65 (NIST FIPS 204) keys, 90-day CRL-checked certificates, and hybrid X25519 + ML-KEM-768 MeshCore tunnels; PostgreSQL 16 RLS tenant & fleet isolation via non-owner role; AES-256-GCM secret encryption; append-only audit logs; published SHA-256 checksums, Cosign OIDC signatures, and SBOMs. Desktop/mobile apps are in development (browser console and atoloa-cli with browser OAuth ship today)."
  - "Published USD plans: Free forever (10 active devices, archived free, 2 seats, 6 personal machines, all 6 plugins, 38 MCP tools w/ human approval), Starter {price:starter:month}/mo (30 devices, 5 seats, permanent Proxy-Edge, autonomous MCP), Pro {price:scale:month}/mo (100 devices, 15 seats, starter B2B2X w/ 3 custom roles & fleet portals + 2 custom domains, 90d audit, log/audit export), Business {price:business:month}/mo (300 devices, 40 seats, OIDC/SAML SSO, 25 custom roles & B2B2X portals, 10 custom domains, 3 SIEM sinks, dedicated relay, 99.9% SLA), Enterprise {price:enterprise:year}/yr (1,000 devices, 100 seats, mandatory MFA for all members, 3y audit, 100 custom domains, 20 SIEM sinks, self-hosted option). Extra devices: {addon:starter} / {addon:scale} / {addon:business}."

hero:
  eyebrow: "EDGE FLEET MANAGEMENT // MCP AI OPS & B2B2X PORTALS"
  title: 'Run Linux fleets with <span class="gradient-text">AI guardrails</span> — or ship isolated customer portals.'
  lead: "<strong>Zero-inbound-port edge fleet management with one lightweight binary and zero OS reflashing.</strong> Start free on 10 active Linux, macOS, or Windows nodes with recorded browser terminals and 38 approval-gated <strong>Model Context Protocol (MCP)</strong> tools — or deliver <strong>B2B2X</strong> fleet-scoped customer portals with custom Proxy-Edge domains, OIDC/SAML SSO, and SIEM."
  primary: "Start free · 10 active nodes"
  secondary:
    text: "Book 15-min Fleet Pilot"
    url: "/contact/#pilot"
  pillars:
    - code: "01 // ZERO EXPOSED PORTS"
      text: "Recorded browser terminal, free P2P WireGuard, and SSO-gated Proxy-Edge HTTPS URLs"
    - code: "02 // AI OPS WITH APPROVAL"
      text: "All 38 MCP tools free via OAuth 2.1 — mutations queue for human approval"
    - code: "03 // B2B2X CUSTOMER PORTALS"
      text: "Fleet-scoped PG 16 RLS portals, custom domains from Pro, OIDC/SAML SSO & SIEM"
  sonar:
    header: "ATOLL_SONAR // NE OUTBOUND CHANNEL"
    status: "ONLINE · 0 OPEN PORTS"
    ariaLabel: "Inspect protected nodes inside the Atoloa control plane"
    svgAria: "Bathymetric Atoll Sonar topology: inbound scans are dropped at the outer NAT reef while enrolled devices dial out through a single encrypted Northeast outbound channel"
    scanLabel: "INBOUND SCAN · DROPPED"
    natLabel: "CGNAT / NO PUBLIC IP"
    channelTitle: "NE OUTBOUND CHANNEL"
    channelSub: "Portals · CLI · 38 MCP"
    hint: "Select any node below to inspect link path, AI ops, and portal isolation ↓"
    nodes:
      - name: "ai-box-01"
        meta: "Ollama · MCP"
        badge: "38 MCP · HITL"
        badgeTone: ""
        text: "<strong>ai-box-01:</strong> Local LLMs stay bound to 127.0.0.1. Claude Code or Cursor connects via OAuth 2.1 MCP — reads run instantly, writes queue for human approval (<code>map_...</code>), and every call is audited."
      - name: "gw-saopaulo"
        meta: "ARM64 · 4G"
        badge: "TCP 443 DERP · SUBNET"
        badgeTone: "amber"
        text: "<strong>gw-saopaulo:</strong> Carrier CGNAT blocks UDP; MeshCore falls back to Atoloa-operated DERP over TCP 443 (ciphertext only) and subnet-routes site PLCs &amp; cameras onto the mesh without root SNAT."
      - name: "robot-cust-07"
        meta: "B2B2X · Portal"
        badge: "RLS · CUSTOM TLS"
        badgeTone: "cyan"
        text: "<strong>robot-cust-07:</strong> Scoped to Acme's fleet in <code>console.atoloa.com</code> via PostgreSQL 16 RLS. Acme signs in with Okta SSO and opens its local panel on <code>robot07.acme-robots.com</code> with zero visibility into other buyers."
      - name: "edge-berlin-12"
        meta: "Fleet · Policy"
        badge: "HOST POLICY · 180S WD"
        badgeTone: ""
        text: "<strong>edge-berlin-12:</strong> Runs existing Linux with dual-enforced container host security allowlists, 32 MiB offline spool (telemetry + logs), and a 180-second upgrade rollback watchdog."

audiences:
  eyebrow: "TWO WORKFLOWS · ONE CONTROL PLANE"
  title: "Built for builders shipping fast — and teams delivering fleets to paying customers."
  lead: "Start free in minutes with zero credit card, or scale straight into multi-customer hardware portals without switching platforms or writing multi-tenant glue."
  ariaLabel: "Choose your Atoloa workflow"
  tracks:
    - code: "01 // FOR DEVELOPERS & AI OPS"
      tab: "Developers & AI Ops"
      tabSub: "10 active devices free · 38 MCP tools · zero-client terminal"
      kicker: "FOR DEVELOPERS & AI OPS // ZERO TO LIVE IN 5 MINUTES"
      title: "Stop duct-taping Tailscale, ngrok, Portainer, and SSH scripts"
      text: "New workspaces auto-provision a <code>Default Mesh</code> and enable all 6 plugins. Install one binary on existing Linux, macOS, or Windows hosts, open recorded browser terminals, publish SSO-gated HTTPS links, and wire Claude Code or Cursor to all 38 Model Context Protocol (MCP) tools with a built-in human approval queue."
      points:
        - title: "10 active nodes free forever"
          text: "Archived devices never burn quota and P2P direct traffic is 100% free."
        - title: "All 38 MCP tools included"
          text: "OAuth 2.1 integration with console approval queue for mutating actions."
        - title: "Instant SSO Proxy-Edge URLs"
          text: "Expose Grafana, Ollama, or robot UIs behind public, member, or email gates."
        - title: "Recorded browser terminal"
          text: "Role-gated asciicast v2 shells and live journald log tail from any browser."
      cta: "Start free · 10 active nodes"
      ctaType: "login"
      ctaTone: "bone"
      secondary:
        text: "See MCP & Proxy workflows"
        url: "#workbench"
      simHead: "MCP APPROVAL QUEUE // OAUTH 2.1 (RFC 9728)"
      simBadge: "HUMAN GATE ACTIVE"
      simBadgeClass: "tag-warn"
      rows:
        - { key: "Client", val: "Claude Code · Workspace Operator", color: "#9aa7ba" }
        - { key: "Requested action", val: 'deployments.create(app_id="app_edge01", version_id="ver_241", group_id="flt_prod")', color: "#22d3ee" }
        - { key: "Tenant PromQL scope", badge: "ORG LOCKED", badgeClass: "tag-ok" }
        - { key: "Execution state", badge: "AWAITING APPROVE / DENY", badgeClass: "tag-warn" }
      codeBlock:
        - '<span class="c"># Zero root SSH keys given to the LLM:</span>'
        - '<span class="k">POST</span> /api/v1/mcp -> queued <span class="s">map_8xk2...</span> -> audit_logs'
    - code: "02 // FOR HARDWARE & OEM DELIVERY"
      tab: "Hardware, Robotics & On-Prem"
      tabSub: "Customer portals · Custom domains · OIDC/SAML SSO · SIEM"
      kicker: "FOR HARDWARE & OEM DELIVERY // MULTI-CUSTOMER ISOLATION"
      title: "Deliver isolated customer portals without building your own control plane"
      text: "Shipping gateways, AI boxes, or robots to enterprise buyers? Start on Pro with <strong>3 custom RBAC roles, Fleet-Scoped portals on console.atoloa.com, and 2 custom device domains</strong> — then scale on Business to 25 custom roles, 10 custom domains, Okta/Entra SSO, and real-time SIEM streaming."
      points:
        - title: "B2B2X Fleet-Scoped portals"
          text: "Multi-device portals on console.atoloa.com isolated by PostgreSQL 16 RLS (3 roles on Pro; 25 on Business+)."
        - title: "Custom Proxy-Edge domains"
          text: "Bind device web UIs (127.0.0.1:8080) to CNAME-verified domains with ACME or BYO TLS (2 Pro · 10 Biz · 100 Ent)."
        - title: "OIDC & SAML 2.0 SSO"
          text: "DNS-verified email domains, JIT provisioning, and optional strict SSO enforcement on Business+."
        - title: "Real-time SIEM & self-hosted"
          text: "Splunk, Datadog, Elastic, Webhook sinks on Business+; Enterprise adds on-premises licensing."
      cta: "Book 15-min Fleet Pilot"
      ctaType: "contact"
      ctaHash: "#pilot"
      ctaTone: "bone"
      secondary:
        text: "Explore B2B2X customer portals"
        url: "/solutions/b2b2x-customer-portals/"
      simHead: "B2B2X PORTAL // CUSTOMER: ACME ROBOTICS"
      simBadge: "PG 16 RLS ISOLATED"
      simBadgeClass: "tag-ok"
      rows:
        - { key: "Fleet portal", val: "console.atoloa.com · fleet:acme-eu-west (42 nodes)", color: "#34d399" }
        - { key: "Device custom domain", val: "https://robot07.acme-robots.com -> :8080 (ACME TLS)", color: "#22d3ee" }
        - { key: "Identity provider", badge: "SAML 2.0 · OKTA VERIFIED", badgeClass: "tag-ok" }
        - { key: "Audit streaming", badge: "DATADOG + SPLUNK HEC", badgeClass: "tag-sky" }
      codeBlock:
        - '<span class="c">-- Enforced by PostgreSQL 16 RLS (non-owner role):</span>'
        - '<span class="k">app.fleet_scoped</span> = <span class="s">true</span> · <span class="k">app.allowed_fleet_ids</span> = <span class="s">''flt_acme_eu''</span>'

incidents:
  eyebrow: "IN THE FIELD · 5 STITCHED TOOLS VS 1 BINARY"
  title: "Four production scenarios where stitched tools crack — and Atoloa holds."
  lead: "Every tool looks fine on office Wi-Fi. The difference hits behind carrier NAT, when an enterprise buyer asks for SSO and isolated access, or when an LLM wants to touch production."
  items:
    - id: "SCENARIO 01 // CGNAT + STRIPPED LINUX + 443 ONLY"
      title: "Field boxes sit behind 4G CGNAT, UDP is blocked, and the old kernel lacks WireGuard"
      failLabel: "Where port forwarding & kernel VPNs fail"
      failText: "CGNAT has no public IP to forward; kernel WireGuard won't load on stripped vendor kernels; reverse-SSH jump hosts die silently."
      winLabel: "Atoloa MeshCore advantage"
      winText: "Userspace wireguard-go + netstack punches P2P direct first (100% free & unmetered) and falls back to Atoloa TCP 443 DERP relays forwarding ciphertext only. One gateway subnet-routes the site LAN in userspace."
    - id: "SCENARIO 02 // EXPOSING WEB UIS & BUYER HANDOFF"
      title: "You need to share a device dashboard or customer portal — safely, under your brand"
      failLabel: "Where ngrok, frp & raw VPNs fall short"
      failText: "Public tunnels leak unauthenticated panels to scanners; plain VPNs force non-technical buyers to install clients and juggle fragile ACL files."
      winLabel: "Atoloa Proxy-Edge + B2B2X advantage"
      winText: "Publish instant HTTPS links to device web ports behind workspace SSO or email allowlists (temp ≤24h free; permanent from Starter). Starting on Pro, bind device panels to custom domains (ACME/BYO TLS) and give buyers PG 16 RLS fleet portals on console.atoloa.com — adding OIDC/SAML SSO on Business+."
    - id: "SCENARIO 03 // HARDWARE APPS & RISKY UPGRADES"
      title: "Field containers need controlled /dev access — and a bad release can't strand 80 sites"
      failLabel: "Where all-or-nothing platforms fail"
      failText: "DIY SSH/Ansible leaves half-pulled apps down; rigid platforms either force a full vendor OS reflash (balenaOS) or refuse hardware paths altogether."
      winLabel: "Atoloa Host Policy + 180s Watchdog"
      winText: "Keep your own Linux and allowlist exact host networks, bind paths, and /dev entries with dual tenant/app enforcement. Agents pull the new image before stopping the old one, and roll back failed agent upgrades after 180 seconds."
    - id: "SCENARIO 04 // 3-HOUR OUTAGE + GUARDRAILED AI OPS"
      title: "A cellular site drops for 3 hours — and you want AI assistants triaging without root SSH keys"
      failLabel: "Where stitched observability fails"
      failText: "Metrics vanish in outages, leaving postmortem blind spots; pasting SSH keys into an LLM agent creates un-audited blast radius across every host."
      winLabel: "Atoloa 32 MiB Spool + 38 MCP Tools"
      winText: "Every agent buffers up to 32 MiB of telemetry and logs on disk and flushes on reconnect. All 38 MCP tools ship free via OAuth 2.1 with human approval queues, org-scoped PromQL, and real-time SIEM audit streaming on Business+."

agent:
  eyebrow: "ONE AGENT · SIX BUILT-IN PLUGINS"
  title: "One state-machine binary per machine.<br>Mesh, terminal, containers, telemetry, logs & proxy built in."
  lead: "No custom OS reflashing like balena, and no five separate daemons to upgrade. Install in one command on the Linux, macOS, or Windows hosts you already operate."
  plugins:
    - code: "01 // plugin.wireguard"
      stat: "P2P FREE"
      title: "MeshCore private network"
      text: "Userspace WireGuard + auto-provisioned Default Mesh + free P2P direct traffic + TCP 443 DERP fallback."
    - code: "02 // plugin.terminal"
      stat: "RECORDED"
      title: "Zero-port browser terminal"
      text: "Role-gated WebSocket shell over outbound mTLS — no port 22 open, compressed asciicast v2 recordings."
    - code: "03 // plugin.container"
      stat: "HOST POLICY"
      title: "Containers & host allowlists"
      text: "Deploy to fleets or by tag with pre-pull restart protection and dual-enforced tenant/app /dev & host-path policies."
    - code: "04 // plugin.telemetry"
      stat: "32MIB SPOOL"
      title: "Metrics & multi-channel alerts"
      text: "CPU/memory/disk/network metrics (down to 10s on Pro+), PromQL dashboards, and email/Slack/webhook alerts."
    - code: "05 // plugin.logs"
      stat: "LIVE TAIL"
      title: "Live log streaming"
      text: "Streams journald and file logs straight to the browser with 32 MiB on-disk buffering through outages."
    - code: "06 // plugin.proxy"
      stat: "SSO + CUSTOM DOMAINS"
      statTone: "cyan"
      title: "Proxy-Edge HTTPS tunnels"
      text: "Instant HTTPS URLs gated by public, member SSO, or email allowlist; ACME/BYO custom device domains from Pro+."
  deployTag: "DEPLOY IN 1 COMMAND"
  deployTitle: "Runs on the hardware you already own"
  deployText: "Static Go binaries for Linux (amd64 · arm64 · armv7 · mips/mipsle · mips64/mips64le softfloat), macOS (arm64 · amd64), Windows (amd64 · arm64), and Docker. Installers configure systemd, SysV, OpenWrt procd, macOS launchd, or native Windows Service (AtoloaAgent). Linux has full 6-plugin parity; Windows Docker named-pipe and ConPTY resize are on the roadmap."
  install:
    label: "INSTALL // CLAIM OR FLEET ENROLLMENT TOKEN"
    copy: "Copy"
    copied: "Copied ✓"
    comment: "# Run as root · SHA-256 verified · on-device ML-DSA-65 key · 0 open ports"
  interfaces:
    - title: "MCP Server (38 Tools)"
      text: "OAuth 2.1 + approval queue"
    - title: "atoloa-cli"
      text: "Browser OAuth · SSH & SOCKS5"
    - title: "REST & ConnectRPC"
      text: "Scoped API keys & RBAC"
    - title: "SIEM & Webhooks"
      text: "Splunk, Datadog, Elastic"
  platformsLabel: "COMPATIBLE HARDWARE & OS"
  platforms:
    - { icon: "linux", name: "Ubuntu / Debian", arch: "amd64 · arm64" }
    - { icon: "chip", name: "NVIDIA Jetson", arch: "arm64" }
    - { icon: "chip", name: "Raspberry Pi", arch: "armv7 · arm64" }
    - { icon: "globe", name: "OpenWrt", arch: ".ipk · mips" }
    - { icon: "box", name: "Docker", arch: "multi-arch" }
    - { icon: "apple", name: "macOS", arch: "arm64 · amd64 · launchd" }
    - { icon: "windows", name: "Windows", arch: "amd64 · arm64 · svc" }
  replaces:
    - name: "Tailscale / ZeroTier"
      tag: "NO OPS"
      text: "Connects packets, then leaves you building terminals, rollouts, portals, and alerts."
    - name: "ngrok / frp"
      tag: "NO GOVERNANCE"
      text: "Lacks fleet RBAC, SSO-gated device portals, custom BYO certs, and container ops."
    - name: "balena / Mender"
      tag: "CUSTOM OS"
      text: "Forces vendor OS reflashing instead of installing directly on existing fleet Linux."
    - name: "Teleport / Bastion"
      tag: "NO FLEET OPS"
      text: "Strong access gateway, but lacks containers, telemetry, 32 MiB spool, and P2P mesh."
  downloadLink: "Download the Atoloa agent and CLI"

workbench:
  eyebrow: "LIVE CONSOLE · CORE OPERATIONS WORKFLOWS"
  title: "Every connected machine, ready to operate from one console."
  lead: "Switch through the four flagship workflows — all running over the same outbound-only agent, unified identity, and append-only audit log."
  ariaLabel: "Atoloa console workflow previews"
  tabs:
    - tab: "MCP AI Ops + Approval Queue"
      title: "Give AI assistants 38 operational tools — never root SSH keys"
      text: "Connect Claude Code, Cursor, or any MCP client via OAuth 2.1 (RFC 9728). Every plan including Free unlocks all 38 diagnostic and operational tools. On Free, every mutating action (including API-key calls) pauses in the <strong>console human approval queue</strong>; Starter and above unlock configurable autonomous write policies."
      facts:
        - "All 38 MCP tools included on Free forever (zero paywall on core safety)"
        - "PromQL queries are rewritten inside the caller's tenant & fleet boundary"
        - "Every tool call and approval decision lands in append-only audit logs & SIEM"
      link:
        path: "/solutions/ai-agents"
        text: "Explore MCP AI Ops workflows"
      simHead: "MCP SERVER // /api/v1/mcp · OAUTH 2.1"
      simBadge: "38 TOOLS · AUDITED"
      simBadgeClass: "tag-ok"
      rows:
        - { key: "Tool call", val: 'commands.send(device_id="dev_gpu01", command_type="reboot")', color: "#22d3ee" }
        - { key: "Free tier policy", badge: "HUMAN APPROVAL LOCKED", badgeClass: "tag-warn" }
        - { key: "Starter+ policy", badge: "AUTONOMOUS RULES AVAILABLE", badgeClass: "tag-sky" }
      code:
        - '<span class="c"># Queued as map_8xk2... -> approved by alice@acme.com</span>'
        - '<span class="s">✓</span> audit_logs.append(actor=oauth:claude, approval=map_8xk2..., result=ok)'
    - tab: "Custom-Domain Proxy & B2B2X Portal"
      title: "Isolate each customer fleet — and brand individual device web UIs"
      text: "Give each buyer a <strong>Fleet-Scoped portal on console.atoloa.com</strong> isolated by PostgreSQL 16 RLS, and bind individual device web UIs (127.0.0.1:8080) to CNAME-verified <strong>custom Proxy-Edge domains</strong> with ACME On-Demand TLS or BYO certs. Start on Pro (3 custom roles + 2 domains) and expand on Business+ (25 roles, 10 domains, OIDC/SAML SSO, 3 SIEM sinks)."
      facts:
        - "Free includes temporary Proxy-Edge URLs (≤24h · 2 active ports) + SSO gate"
        - "Starter unlocks permanent URLs; Pro adds 3 custom roles/portals & 2 custom device domains"
        - "Business scales to 25 custom roles, 10 custom domains, OIDC/SAML SSO & 3 SIEM sinks"
      link:
        path: "/solutions/b2b2x-customer-portals"
        text: "Explore B2B2X customer portals"
      simHead: "PROXY-EDGE // robot07.acme-robots.com"
      simBadge: "ACME TLS · VERIFIED"
      simBadgeClass: "tag-ok"
      rows:
        - { key: "Device port bind", val: "robot-cust-07 -> 127.0.0.1:8080", color: "#34d399" }
        - { key: "Multi-device portal", val: "console.atoloa.com · PG 16 RLS (Acme fleet)", color: "#22d3ee" }
        - { key: "Access gate", badge: "SSO / EMAIL ALLOWLIST · OIDC/SAML ON BIZ+", badgeClass: "tag-sky" }
    - tab: "Container Rollouts & Host Policy"
      title: "Ship containers on existing Linux with hardware guardrails"
      text: "Roll out container images to fleets or by device tag on Debian, Ubuntu, Jetson, or Raspberry Pi — zero OS reflashing. When edge apps need host networking, bind mounts, or <code>/dev</code> paths, <strong>dual-enforced Host Security Policies</strong> let tenant admins explicitly allowlist safe paths per tenant and per app, enforced on both backend and agent."
      facts:
        - "Pre-pulls new image before stopping the old container; restarts old on failure"
        - "Tenant policy + per-app allowlist block unauthorized privileged escapes"
        - "Agent upgrades carry an independent 180-second anti-brick rollback watchdog"
      link:
        path: "/compare/balena"
        text: "Compare Atoloa vs balena"
      simHead: "ROLLOUT // vision-worker v3.2.0 · TAG site=berlin"
      simBadge: "HOST POLICY ENFORCED"
      simBadgeClass: "tag-sky"
      rows:
        - { key: "Allowlisted device path", val: "/dev/video0 (approved in tenant + app)", color: "#34d399" }
        - { key: "Devices updated", val: "5 of 8", progress: 62 }
        - { key: "Agent upgrade guard", badge: "180S WATCHDOG ARMED", badgeClass: "tag-warn" }
    - tab: "Browser Terminal & Telemetry"
      title: "Zero-port shell recordings plus 32 MiB outage-proof metrics"
      text: "Open a WebSocket shell from any browser over the agent's outbound mTLS stream — recorded automatically as compressed <code>asciicast v2</code>. Pair it with CPU, memory, disk, and network telemetry (down to 10s on Pro+), live journald/file log tail, and alerts to email, Slack, or webhooks."
      facts:
        - "Direct P2P WireGuard traffic is 100% free and unmetered across all plans"
        - "32 MiB on-disk offline spool preserves metrics & logs through 4G/Starlink drops"
        - "Prefer local SSH? Connect via <code>atoloa-cli</code> with browser OAuth (Google/GitHub)"
      link:
        path: "/solutions/remote-access"
        text: "Remote access without open ports"
      simHead: "CONSOLE // TERMINAL · edge-berlin-12 (arm64)"
      simBadge: "OUTBOUND mTLS · RECORDED"
      simBadgeClass: "tag-ok"
      rows:
        - { key: "Telemetry interval", val: "Down to 10s (Pro+) · 32 MiB offline spool", color: "#22d3ee" }
        - { key: "Session recording", val: "asciicast v2 · retention 7d–3yr by plan", color: "#9aa7ba" }
      code:
        - '<span class="c"># Or connect directly with local OpenSSH over MeshCore:</span>'
        - '<span class="p">$</span> ssh -o ProxyCommand=''atoloa-cli ssh %h'' pi@edge-berlin-12'

compareMatrix:
  eyebrow: "HEAD-TO-HEAD · WHY TEAMS SWITCH"
  title: "One control plane instead of stitching four single-purpose tools."
  lead: "Honest comparison against the tools engineering teams evaluate most often — with full dated breakdowns linked below."
  us: 1
  columns: ["Capability", "Atoloa", "Tailscale", "balena", "Teleport"]
  rows:
    - label: "Keep existing Linux (no OS reflash)"
      cells: ["yes", "yes", "no", "yes"]
    - label: "Recorded browser terminal (0 open ports)"
      cells: ["yes", "part", "part", "yes"]
    - label: "38 MCP AI Ops tools + human approval queue"
      cells: ["yes", "part", "no", "part"]
    - label: "B2B2X Fleet-Scoped customer portals (PG RLS)"
      cells: ["yes", "no", "part", "no"]
    - label: "Custom-domain SSO Proxy-Edge (ACME / BYO)"
      cells: ["yes", "no", "no", "part"]
    - label: "Containers + Host Policy + 32 MiB spool"
      cells: ["yes", "no", "part", "no"]
    - label: "Entry pricing (USD)"
      cells: ["Free 10 nodes · {price:starter:month}/mo", "Per-user seat pricing", "Free 10 · Prototype $159/mo", "Enterprise / usage tiers"]
  links:
    - { path: "/compare/tailscale" }
    - { path: "/compare/balena" }
    - { path: "/compare/teleport" }
    - { path: "/compare/cloudflare-tunnel" }
    - { path: "/compare/netbird-headscale" }
    - { path: "/compare/zerotier" }
    - { path: "/compare/frp-ngrok" }
    - { path: "/compare/ewon-teltonika" }
    - { path: "/compare" }

security:
  eyebrow: "VERIFIABLE ZERO TRUST · RUNNING IN PRODUCTION CODE"
  title: "No inbound ports. Isolated down to PostgreSQL row level."
  lead: "No invented uptime claims, no unshipped compliance badges. Every safeguard below ships and is tested in production code today."
  items:
    - code: "01 // ZERO INBOUND + PQC"
      title: "ML-DSA-65 + TLS 1.3 X25519MLKEM768"
      text: "Agents dial out only with on-device post-quantum keys, 90-day certs, and CRL verification on every handshake."
    - code: "02 // PG 16 RLS"
      title: "Tenant & B2B2X fleet isolation"
      text: "Both organization boundaries and customer fleet scopes are enforced inside PostgreSQL 16 RLS via a non-owner application role."
    - code: "03 // OIDC & SAML 2.0 SSO"
      title: "Enterprise identity & JIT roles"
      text: "DNS-verified email domains, AEAD-encrypted OIDC secrets, signed SAML 2.0 assertions, and optional enforce-SSO mode."
    - code: "04 // APPEND-ONLY + SIEM"
      title: "Real-time audit streaming"
      text: "Database triggers block edits/deletes on audit logs; Business+ streams live to Splunk HEC, Datadog, Elastic, and Webhooks."
    - code: "05 // CONTAINER HOST POLICY"
      title: "Dual-enforced hardware allowlists"
      text: "Host networking, bind mounts, and /dev paths are denied by default and double-checked against tenant + app policies."
    - code: "06 // E2E CIPHERTEXT + SHA-256"
      title: "Verifiable supply chain"
      text: "DERP relays forward WireGuard ciphertext only; releases include SHA-256 checksums, Cosign OIDC signatures, and SBOMs; secrets use AES-256-GCM."
  link:
    path: "/security"
    text: "Read the full security architecture"

pricing:
  eyebrow: "TRANSPARENT USD PRICING"
  title: "Free for 10 active nodes. Scale cleanly into B2B2X customer portals."
  lead: "One bill covering MeshCore, recorded terminals, Proxy-Edge, containers, telemetry, and 38 MCP tools — with zero bandwidth tax on P2P direct traffic and zero charge for archived devices."
  estimator:
    kicker: "INTERACTIVE FLEET ESTIMATOR (1 – 300 ACTIVE DEVICES · USD / MONTH)"
    subtitle: "Slide to your active fleet size — calculated directly from published USD plans"
    unit: "active devices"
    ariaLabel: "Select number of active devices"
    defaultPlan: "STARTER · SMALL FLEETS"
    defaultPrice: "{price:starter:month} <small>/ month</small>"
    defaultDetail: "30 active devices, 5 seats, 25 personal machines, 50 GB relay/proxy egress, permanent Proxy-Edge URLs, and 38 MCP tools with autonomous policies ({per}/device/month)."
    freePlan: "FREE · PERMANENT FREE TIER"
    freeDetail: "Free forever for up to 10 active devices (archived free), 2 seats, 6 personal machines, 5 GB egress/mo, all 6 plugins, and all 38 MCP tools with human approval."
    starterPlan: "STARTER · SMALL FLEETS"
    starterDetail: "30 active devices, 5 seats, 25 personal machines, 50 GB relay/proxy egress, permanent Proxy-Edge URLs, and 38 MCP tools with autonomous policies ({per}/device/month)."
    starterAddonPlan: "STARTER + {add} EXTRA DEVICES ({rate}/EA)"
    starterAddonDetail: "Starter {price:starter:month} + {add} add-on devices — 5 seats, 30-day retention, permanent Proxy-Edge, and autonomous MCP ({per}/device/month). Need starter B2B2X portals, custom domains, or 90-day audit exports? Upgrade to Pro ({price:scale:month})."
    proPlan: "PRO · RECOMMENDED"
    proDetail: "100 active devices, 15 seats, 250 GB egress/mo, starter B2B2X (3 custom RBAC roles & fleet portals + 2 custom device domains), log & audit export, 90-day audit, and priority support ({per}/device/month)."
    proAddonPlan: "PRO + {add} EXTRA DEVICES ({rate}/EA)"
    proAddonDetail: "Pro {price:scale:month} + {add} add-on devices — 15 seats, 3 custom roles & 2 custom domains, 90-day audit exports, and autonomous MCP ({per}/device/month). Need OIDC/SAML SSO, 10 domains, 25 roles, or SIEM? Choose Business ({price:business:month})."
    bizPlan: "BUSINESS · B2B2X & COMPLIANCE"
    bizDetail: "300 active devices, 40 seats, 1 TB egress/mo, OIDC/SAML SSO, 25 custom roles & B2B2X Fleet Portals, 10 custom Proxy-Edge domains, 3 SIEM sinks, dedicated relays, 365d audit & 99.9% SLA ({per}/device/month)."
    foreverUnit: "/ forever"
    monthUnit: "/ month"
    includes:
      - "P2P direct mesh traffic 100% free & unlimited"
      - "Archived devices free forever (no quota burn)"
      - "All 6 plugins + 38 MCP tools included"
      - "Zero surprise overage bills · explicit add-ons"

faq:
  - q: "Why choose Atoloa over Tailscale, ZeroTier, or NetBird?"
    a: "Tailscale is a connectivity layer; Atoloa is a full edge fleet management control plane. Alongside userspace WireGuard networking (with free P2P direct traffic and TCP 443 DERP fallback), Atoloa puts recorded browser terminals, SSO Proxy-Edge with custom domains, container rollouts with host security policies, 32 MiB offline telemetry & log spool, 38 guardrailed MCP tools, and B2B2X customer portals in one control plane. Desktop and mobile client apps are still in development — keep Tailscale for employee laptops/phones and run your Linux fleets here."
  - q: "Can we deliver isolated dashboards to multiple paying customers (B2B2X)?"
    a: "Yes. Multi-device Fleet-Scoped customer portals run on `console.atoloa.com` isolated by PostgreSQL 16 Row-Level Security, while custom Proxy-Edge domains bind individual device web ports (such as `robot07.acme-robots.com -> 127.0.0.1:8080`). Start on Pro ({price:scale:month}/month) with up to 3 custom RBAC roles and 2 custom domains, or scale to Business ({price:business:month}/month) and Enterprise for up to 25 custom roles, 10/100 custom domains, OIDC/SAML 2.0 SSO, and 3/20 SIEM sinks. See [B2B2X Customer Portals](/solutions/b2b2x-customer-portals/)."
  - q: "Do I have to reflash my OS like balenaOS, and can containers access /dev?"
    a: "No reflashing needed — install one binary on existing Ubuntu, Debian, Jetson, Raspberry Pi, OpenWrt, Docker, macOS, or Windows hosts. Unlike rigid platforms that block all hardware access, dual-enforced Container Host Security Policies let admins explicitly allowlist host networking, bind paths, and /dev entries per tenant and per app."
  - q: "How does MCP AI Ops work on the Free tier?"
    a: "Every plan including Free (10 active devices) unlocks all 38 built-in Model Context Protocol (MCP) tools via OAuth 2.1 (RFC 9728). On Free, all mutating actions — including API-key calls — are hard-locked behind the console human approval queue so AI can safely inspect and propose fixes while humans click Approve. Starter and above add configurable autonomous write policies."
  - q: "Is Atoloa really free for 10 active devices, and what happens to archived devices?"
    a: "Yes — Free has no time limit and requires no credit card: 10 active devices, 2 seats, 6 personal machines, all 6 built-in plugins, temporary SSO-gated Proxy-Edge URLs (≤24h · 2 ports), and all 38 MCP tools with human approval. Archived devices never count toward your active quota, and direct P2P WireGuard traffic is completely free and unmetered."
  - q: "Do you offer self-hosted / on-premises deployments or a guided pilot?"
    a: "Yes. Enterprise includes optional self-hosted on-premises commercial licensing alongside 1,000 active devices, mandatory MFA for all members, 3-year compliance audit retention, 100 custom domains, 20 SIEM sinks, and custom SLA up to 99.95%. You can also book a free [15-minute Fleet Delivery Pilot](/contact/#pilot) where our engineers help onboard 5 pilot nodes and configure your first customer portal."

cta:
  title: "Run your fleet in 5 minutes — or launch isolated customer portals."
  lead: "10 active devices free forever (archived devices free, P2P direct free) with all 6 plugins and 38 MCP tools. Hardware or on-prem team? Book a 15-min Fleet Delivery Pilot."
---
