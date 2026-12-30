---
title: "Getting Started with Atoloa: Enroll Your First Edge Fleet"
date: 2026-04-01
lastmod: 2026-12-30
author: "Atoloa Engineering"
tags: ["getting-started", "tutorial", "edge-fleet"]
description: "Enroll Linux, macOS, or Windows devices with zero inbound ports, Default Mesh, 6 built-in plugins, and OAuth CLI login on Atoloa's 10-device free tier."
image: "/images/blog/getting-started.svg"
aliases:
  - "/blog/getting-started-with-weave/"
---

Atoloa is a zero-trust edge and Linux fleet control plane delivered as a managed cloud service. Every enrolled machine runs a single outbound binary (`atoloa-agent`) that dials out over mutual TLS — no VPN server to manage and zero inbound firewall ports to open. This guide walks through signing in, enrolling your first Linux, macOS, or Windows node, and reaching it from either the browser console or `atoloa-cli`.

## 1. Sign In and Receive Your Workspace

Head to [console.atoloa.com](https://console.atoloa.com) and sign in with Google or GitHub to create a permanent free account — no credit card required. The Free tier includes:

- **10 active devices** (archived devices are free and do not count toward quota; direct P2P WireGuard traffic is 100% free)
- **All 6 built-in plugins** enabled by default (`terminal`, `container`, `wireguard`, `telemetry`, `logs`, and `proxy`)
- **All 38 MCP AI Ops tools** protected by a mandatory Human-in-the-Loop approval queue (`map_*`)

On first sign-in, Atoloa automatically provisions your multi-tenant workspace isolated by PostgreSQL 16 Row-Level Security (RLS), binds a `Default` Fleet, seeds default alert rules and an owner email notification channel, and auto-provisions a `Default Mesh` WireGuard network (`100.64.0.0/16`) so you do not need to enable plugins or wire up a network manually before connecting.

## 2. Enroll Your First Device

In the console, open **Devices**, generate a claim token, and run the platform installer on your target machine.

### Linux and macOS (`install.sh`)

Run the installer as `root` (supports Linux `amd64`, `arm64`, `armv7`, OpenWrt `mips*`/`mips64*`, and macOS):

```bash
curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | CLAIM_TOKEN=<claim-token> sh
```

The POSIX installer downloads the architecture-matched binary, verifies its SHA-256 checksum against the control plane, registers the native service (`systemd`, SysV init, OpenWrt `procd`, or macOS `launchd`), generates an on-device **NIST FIPS 204 `ML-DSA-65`** key pair, receives a 90-day mTLS certificate over TLS 1.3 (`X25519MLKEM768`), and joins your `Default` Fleet and `Default Mesh` automatically.

### Windows (`install.ps1`)

On Windows (`amd64` or `arm64`), open an elevated PowerShell prompt (**Run as Administrator**) and run:

```powershell
$env:CLAIM_TOKEN="<claim-token>"; irm https://api.atoloa.com/api/v1/agent/install.ps1 | iex
```

`install.ps1` verifies the binary SHA-256 checksum, installs `atoloa-agent` as the native `AtoloaAgent` Windows Service, and completes outbound mTLS enrollment. Because MeshCore runs purely in userspace (`wireguard-go` + `gVisor netstack`), no kernel TUN driver is required. Note that container orchestration and subnet routing target Linux hosts, while Windows and macOS agents provide remote access and core device operations.

## 3. Connect from Browser Console or `atoloa-cli`

Once the device shows online in **Devices**, you can act on it immediately without any extra plugin toggle:

- **Recorded browser terminal**: Click **Terminal** to open an interactive shell with `asciicast v2` session recording.
- **Zero-config SSH from your laptop**: Install `atoloa-cli` from the [Download page](/download/), authenticate via your browser (RFC 8252 loopback + PKCE `S256` works directly with Google and GitHub accounts — pass `--no-browser` on headless machines, `--email` for password accounts, or `ATOLOA_API_KEY=skd_... atoloa-cli login --server https://api.atoloa.com --api-key` for CI/automation):

```bash
atoloa-cli login --server https://api.atoloa.com
ssh -o ProxyCommand='atoloa-cli ssh %h' ops@<device-name>
```

Because `Default Mesh` is already active, `atoloa-cli ssh` resolves the target device by name, ID, or overlay IP and opens an end-to-end encrypted userspace WireGuard stream (preferring free direct P2P via DISCO hole punching, with automatic TCP 443 DERP ciphertext fallback when UDP is blocked).

## 4. What to Explore Next

With your first node reporting telemetry and ready for commands, pick the workflow that matches your fleet:

- **AI-assisted fleet operations**: Connect Claude Code or Cursor to `/api/v1/mcp` over OAuth 2.1 — read our deep dive on [38 MCP Fleet Ops Tools Behind a Human Approval Queue](/blog/mcp-ai-ops-human-approval-queue/) or the [AI Agents solution](/solutions/ai-agents/).
- **Container deployments without reflashing Linux**: Push Docker/Podman workloads with dual-enforced `/dev` host security policies and pull-before-stop swaps — see [Zero-Reflash Edge Containers & 180s Anti-Brick Rollback](/blog/zero-reflash-edge-containers-host-policy/).
- **Multi-customer OEM delivery**: Isolate customer fleets inside PostgreSQL 16 RLS portals (starting on Pro at $119/mo with 3 custom roles and 2 custom Proxy-Edge domains, scaling on Business at $349/mo with OIDC/SAML 2.0 SSO and SIEM streaming) — explore [B2B2X Customer Portals](/solutions/b2b2x-customer-portals/).
- **Full remote access workflows & pricing**: Check [Remote Access](/solutions/remote-access/), [Pricing](/pricing/), the [official documentation](https://docs.atoloa.com/), or [book a 15-minute Fleet Pilot](/contact/#pilot) if you need on-premises Enterprise licensing.
