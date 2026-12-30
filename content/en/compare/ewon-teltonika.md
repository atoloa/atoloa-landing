---
title: "Atoloa vs Ewon Flexy & Teltonika RMS"
linkTitle: "Atoloa vs Ewon & Teltonika RMS"
seoTitle: "Ewon Flexy & Teltonika RMS Alternative for Industrial Edge & PLC Remote Access | Atoloa"
description: "Compare Atoloa with Ewon Flexy (Talk2M) and Teltonika RMS for remote PLC, HMI, and industrial edge access. Run one outbound binary on any Linux IPC, OpenWrt/MIPS router, or Raspberry Pi with subnet routing, recorded terminals, host security policies, and B2B2X customer portals."
icon: "chip"
weight: 8
aliases:
  - "/vs/ewon-teltonika/"
eyebrow: "Industrial & OT Remote Access"
heading: 'Atoloa vs Ewon &amp; Teltonika RMS: <span class="gradient-text">open hardware, modern WireGuard ops</span>'
lead: "Ewon Flexy (Talk2M) and Teltonika RMS solve remote PLC and site-LAN access by bundling proprietary hardware gateways with vendor cloud VPNs. Atoloa brings outbound-only remote access, site LAN subnet routing, recorded browser terminals, container host security policies, 32 MiB offline spool, and B2B2X customer portals to any Linux IPC, Raspberry Pi, OpenWrt/MIPS router, macOS, or Windows host."
checked: 2026-12-30

glance:
  title: "At a glance"
  rows:
    - { label: "Hardware lock-in", verdict: "Atoloa", side: "us", text: "Hardware-agnostic: Linux IPCs, OpenWrt/MIPS routers, Raspberry Pi, Jetson, macOS, or Windows" }
    - { label: "Proprietary PLC serial/fieldbus cards", verdict: "Ewon Flexy", side: "them", text: "Built-in DIN-rail hardware with optional MPI, PROFIBUS, and serial expansion cards" }
    - { label: "Transport protocol", verdict: "Atoloa", side: "us", text: "Direct P2P WireGuard (100% free) + TCP 443 DERP ciphertext relay fallback (vs OpenVPN hub)" }
    - { label: "B2B2X portals & compliance", verdict: "Atoloa", side: "us", text: "PG 16 RLS customer portals, OIDC/SAML 2.0 SSO, custom Proxy-Edge domains, SIEM & asciicast v2 recordings" }
    - { label: "Edge containers & spool", verdict: "Atoloa", side: "us", text: "Container deployments by tag with `/dev` host security allowlists + 32 MiB offline telemetry & log spool" }
    - { label: "Pricing", verdict: "Software vs hardware", side: "even", text: "Atoloa: Free 10 active nodes (archived free), Starter {price:starter:month}/mo; Ewon/Teltonika: hardware + cloud/credits" }

pillars:
  eyebrow: "Which one fits"
  title: "Dedicated PLC appliance, or software-defined edge fleet"
  lead: "Both eliminate on-site truck rolls. They differ in whether you want a single-vendor hardware box or one software control plane across every gateway, IPC, and customer site."
  items:
    - icon: "chip"
      size: "wide"
      title: "Ewon or Teltonika RMS fits better when…"
      text: "…your deployment standardizes exclusively on their DIN-rail hardware."
      points:
        - "Ewon Flexy: you need legacy fieldbus cards (MPI, PROFIBUS, RS-232/485) built directly into the VPN appliance"
        - "Teltonika RMS: your entire fleet consists of Teltonika RUT/TRB routers and you want router-firmware-specific RMS credit billing"
        - "Your commissioning engineers already standardize on eCatcher desktop workflows"
    - icon: "server"
      size: "wide"
      title: "Atoloa fits better when…"
      text: "…you run mixed edge hardware or ship equipment to multiple industrial buyers who each need isolated access."
      points:
        - "One Linux or OpenWrt gateway subnet-routes the site LAN (`192.168.x.0/24`) so engineers reach PLCs, cameras, and HMIs without touching OT firmware"
        - "Install one static binary on Linux IPCs, Raspberry Pi, Jetson, or OpenWrt/MIPS routers (note: `systemd` Linux has the widest production testing)"
        - "Record browser terminal sessions (`asciicast v2`), publish SSO or email-allowlisted Proxy-Edge HMI links, and hand each factory buyer an isolated B2B2X portal (PG 16 RLS + custom domain + SIEM on Business+)"
        - "Deploy containerized edge collectors by tag with dual-enforced Host Security Policies allowing controlled `/dev` and host-network access, plus 32 MiB offline spool and 38 MCP tools"

compare:
  eyebrow: "Side by side"
  title: "Atoloa, Ewon (Talk2M), and Teltonika RMS compared"
  lead: "Ewon and Teltonika details are based on published vendor documentation as of the date checked."
  us: 1
  columns: ["", "Atoloa", "Ewon Flexy / Cosy (Talk2M)", "Teltonika RMS"]
  rows:
    - label: "Works behind 4G/5G CGNAT & factory outbound-only firewalls"
      cells: ["yes", "yes", "yes"]
    - label: "Hardware requirement"
      cells: ["Hardware-agnostic (Linux `amd64`/`arm64`/`armv7`/`mips*`, OpenWrt `.ipk`, macOS, Docker, Windows cli/agent)", "Requires Ewon Flexy/Cosy hardware", "Primarily Teltonika RUT/TRB/RUTM routers"]
    - label: "Site LAN subnet routing for PLCs, HMIs, and IP cameras"
      cells: ["yes (Linux / OpenWrt subnet router)", "yes", "yes (RMS VPN Hubs / Connect)"]
    - label: "Direct peer-to-peer WireGuard mesh"
      cells: ["yes (P2P direct traffic free; TCP 443 DERP ciphertext fallback)", "no (OpenVPN via Talk2M servers)", "OpenVPN / WireGuard via RMS VPN Hub"]
    - label: "Browser terminal with RBAC & session recording"
      cells: ["yes (`xterm.js` + `asciicast v2` replay, zero SSH setup)", "no (desktop eCatcher / M2Web)", "Web CLI for Teltonika devices"]
    - label: "HTTPS access to local web HMIs"
      cells: ["Proxy-Edge HTTPS URLs (workspace SSO or email allowlist): temp ≤24h (2 ports) Free, permanent Starter+, custom ACME/BYO domains Business+", "M2Web portal", "RMS Connect (credit/pack metered)"]
    - label: "Container deployments & host security policies (/dev, host net)"
      cells: ["yes (deploy by tag, pre-pull restart protection, dual-enforced tenant+app allowlists)", "no (BASIC/Java scripting on Flexy)", "no"]
    - label: "Offline telemetry & log buffering during cellular dropouts"
      cells: ["yes (32 MiB on-disk spool flushes on reconnect + PromQL dashboards + alerts)", "DataMailbox / Flexy tag logging", "RMS monitoring"]
    - label: "B2B2X multi-customer portals, Enterprise SSO & SIEM"
      cells: ["yes (Business+: PG 16 RLS fleet-scoped portals, OIDC/SAML 2.0 SSO, custom domains, SIEM streaming; plus 38 MCP tools from Free)", "Talk2M user groups / eCatcher", "RMS Companies & role permissions"]
    - label: "Pricing model"
      cells: ["Per active device: Free 10 active nodes (archived free, P2P free); Starter {price:starter:month}/mo (30); Pro {price:scale:month}/mo (100); Business {price:business:month}/mo (300); Enterprise {price:enterprise:year}/yr (1,000 + self-hosted option)", "Hardware purchase + Talk2M Free+ (single concurrent user) or Talk2M Pro subscription", "Hardware purchase + per-device RMS credits / management packs"]
  link:
    path: "/solutions/remote-access"
    text: "How outbound-only remote access works"

sources:
  - { title: "HMS Networks: Ewon Flexy & Talk2M", url: "https://www.hms-networks.com/ewon" }
  - { title: "Teltonika Networks: RMS overview", url: "https://teltonika-networks.com/products/remote-management-system" }

faq:
  - q: "Can Atoloa reach PLCs that cannot run an agent?"
    a: "Yes. Install `atoloa-agent` on a single Linux IPC, Raspberry Pi, or OpenWrt router on the machine LAN and advertise the site subnet (for example `192.168.10.0/24`). Authorized engineers can reach PLCs, Modbus gateways, and HMIs behind that router without touching PLC firmware."
  - q: "Does Atoloa support OpenWrt and low-memory MIPS industrial routers?"
    a: "Yes. Atoloa publishes static softfloat MIPS (`mipsle`, `mips`, `mips64`, `mips64le`), ARMv7, ARM64, and x86_64 binaries plus an OpenWrt `.ipk` package with `procd` setup (note: OpenWrt builds have had less production testing than `systemd` Linux, and per-device port filtering via `ATOLOA_WG_MESHCORE_EXPORTS` is not yet configurable on OpenWrt)."
  - q: "How do we isolate and audit contractor or factory-buyer access?"
    a: "For temporary contractor access, generate a revocable Proxy-Edge HTTPS URL gated by workspace SSO or an email allowlist (temp ≤24h on Free, permanent or custom-TTL on Starter+). For OEMs delivering equipment to multiple paying factories, Business and Enterprise add PostgreSQL 16 RLS Fleet-Scoped customer portals, OIDC/SAML 2.0 SSO, custom Proxy-Edge domains, and real-time SIEM audit streaming alongside `asciicast v2` terminal recordings."
  - q: "What happens if a site runs on 4G/5G cellular with intermittent connectivity?"
    a: "The agent maintains an outbound-only mTLS 1.3 control connection with automatic reconnect, buffers up to 32 MiB of telemetry and logs on disk during outages and flushes them on reconnect, and negotiates WireGuard over UDP or TCP 443 DERP relays across cellular CGNAT."
---

## The short version

Traditional industrial remote-access platforms tie cloud connectivity to
single-vendor DIN-rail hardware. That works when every panel carries the same
gateway, but breaks down once a fleet mixes industrial Linux PCs, Raspberry Pi
gateways, Jetson edge nodes, OpenWrt 4G/5G routers, and Windows HMI hosts — or
when an OEM needs isolated customer portals across dozens of factories.

Atoloa decouples the control plane from the hardware: one lightweight Go binary
gives any Linux box or edge gateway free-P2P WireGuard subnet routing, recorded
browser terminals, SSO-gated Proxy-Edge HMI links, container deployments with
dual-enforced host security policies, a 32 MiB offline telemetry spool, 38 MCP
tools, and Business+ B2B2X customer portals with custom domains, OIDC/SAML SSO,
and SIEM streaming.
