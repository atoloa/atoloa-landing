---
title: "Surviving 4G CGNAT: Userspace WireGuard & 32 MiB Spool"
draft: true
date: 2026-12-08
lastmod: 2026-12-30
author: "Atoloa Engineering"
tags: ["cgnat", "wireguard", "post-quantum", "telemetry", "edge-fleet"]
description: "Inside Atoloa MeshCore: pure userspace WireGuard, hybrid ML-KEM-768, TCP 443 DERP relays, and a 32 MiB integrity-checked offline disk spool."
image: "/images/blog/surviving-cgnat-userspace-wireguard-offline-spool.svg" # staged in draft-assets/blog/; move to static/images/blog/ only when publishing
---

Deploy a fleet of Linux gateways onto 4G/5G cellular modems, Starlink terminals, or customer factory LANs and three hostile realities hit on day one:

1. **Double-NAT and carrier-grade NAT (CGNAT)** wipe out inbound reachability — there is no public IP to forward SSH or Prometheus scrapes to.
2. **Enterprise OT firewalls drop UDP**, turning classic WireGuard tunnels into silent black holes — while stripped-down OpenWrt MIPS kernels and non-root containers refuse to create OS TUN devices.
3. **Cellular backhaul drops for hours at a time**, causing naive agents to throw away telemetry and diagnostic logs right before a crash, and then stampede the control plane when 500 gateways reconnect simultaneously after a carrier outage.

This post explains how Atoloa's userspace WireGuard engine (**MeshCore**) and bounded **32 MiB offline disk spool** survive hostile edge networks without losing packets, security guarantees, or telemetry visibility.

## MeshCore: Pure Userspace WireGuard (No Kernel Module or Host TUN)

Traditional WireGuard daemons expect `CAP_NET_ADMIN`, `/dev/net/tun`, and permission to rewrite the host OS routing table. On industrial routers, locked-down customer VMs, or unprivileged appliances, those assumptions break deployment automation.

Atoloa embeds **MeshCore** completely in userspace inside both `atoloa-agent` and `atoloa-cli`:

- **Userspace cryptographic data plane**: Runs the WireGuard protocol in-process on an ephemeral local UDP port, avoiding root privileges and port collisions.
- **In-process TCP/IP stack**: Terminates IPv4, IPv6, TCP, UDP, and ICMP inside the agent without touching the host kernel network stack or `iptables`.
- **Adaptive NAT path discovery**: Combines STUN, encrypted NAT traversal probes, and UPnP / NAT-PMP / PCP port mapping to establish direct tunnels whenever possible.

### Zero-Root Userspace Subnet Routing (and the Honest Trade-Off)

Because overlay flows terminate inside the userspace engine, a Linux gateway can advertise site LAN CIDRs (for example `192.168.10.0/24`) and forward TCP/UDP traffic to local PLCs or cameras with **automatic userspace SNAT** — no `iptables` scripts, no `ip_forward` kernel tweaks, bounded concurrent forwarding limits, and built-in cloud metadata service protection.

Equally important is being candid about the flip side of zero host TUN: because MeshCore never installs an OS TUN interface or host kernel route, **an arbitrary process on Device A cannot dial Device B's mesh IP directly**. Connectivity flows from operator laptops (`atoloa-cli ssh`, `atoloa-cli network connect --forward` / `--socks5`), Proxy-Edge HTTPS links, or the recorded browser terminal. On devices, `ATOLOA_WG_MESHCORE_EXPORTS` defaults to `all` (forwarding overlay ports to host `127.0.0.1`) and can be locked down to `none` or an explicit allowlist such as `22=127.0.0.1:22,8080=127.0.0.1:8080`.

## Full-Stack Post-Quantum Cryptography Across All Three Planes

Hardware deployed in solar fields, factories, and medical carts often stays in service for seven to ten years — well inside the risk window for harvest-now, decrypt-later attacks. Rather than bolting PQ onto a single hop, Atoloa enforces post-quantum primitives across every plane by default:

| Plane | Default Algorithm / Standard |
| :--- | :--- |
| **Device Identity & Auth** | **NIST FIPS 204 `ML-DSA-65`** on-device keys + 90-day CRL-checked mTLS certs |
| **Control Plane & DERP TLS** | **TLS 1.3 `X25519MLKEM768`** (NIST FIPS 203 hybrid KEX) |
| **WireGuard Mesh Data Plane** | Hybrid **`X25519 + ML-KEM-768`** WireGuard handshakes enabled by default |

Optional static 32-byte WireGuard pre-shared key layering remains available alongside ephemeral `ML-KEM-768` for extra symmetric defense-in-depth.

## 100% Free Direct P2P + Encrypted TCP 443 DERP Relays

When two peers can punch through NAT via STUN, NAT traversal probes, or port mapping, MeshCore upgrades the session to a **direct UDP tunnel**. Direct P2P traffic never touches Atoloa infrastructure and is **100% free with zero bandwidth metering**.

When symmetric CGNAT or a strict plant firewall blocks all UDP — or when an engineer sets `ATOLOA_WG_MESHCORE_ONLY443=1` — MeshCore routes seamlessly through Atoloa-operated **DERP relays over TLS on TCP 443**. Relays admit only enrolled peer public keys and forward WireGuard ciphertext blindly; they never possess peer private keys and cannot inspect or alter a single payload byte.

## Surviving Multi-Hour Outages: The 32 MiB Integrity-Checked Offline Disk Spool

On 4G/Starlink sites, links don't merely jitter — they vanish for hours right when an anomalous temperature spike or OOM kill occurs. If your agent holds telemetry only in RAM, either it drops the crucial pre-crash metrics or it OOMs the gateway trying to buffer unboundedly.

Atoloa's offline spool is a crash-safe, disk-backed FIFO ring buffer designed specifically for flash-constrained edge nodes:

- **Hard 32 MiB disk cap**: Rotated in bounded on-disk segments with oldest-segment FIFO eviction once disk usage hits 32 MiB, so flash storage can never fill up and wedge Linux.
- **Per-record integrity checks**: Every stored record is verified on replay. If power cuts mid-write, corrupt trailing records are skipped cleanly without stalling replay.
- **Unified coverage**: Persists **telemetry reports, device logs, and app health updates** whenever the outbound mTLS stream drops.
- **Anti-thundering-herd paced replay**: Upon reconnect, buffered data replays FIFO in paced batches, advancing the persistent cursor only after confirmed delivery — preventing both data loss on flapping links and backend storms when an entire cell tower recovers.

## Telemetry Cadence Floors & Graceful 5-Minute Overage Degradation

At the ingestion side, Atoloa balances metric granularity against runaway billing:

- **Configurable per-device cadence floors**: Minimum collection interval is **60s on Free**, **30s on Starter**, and **10s on Pro, Business, and Enterprise** (up to 600s), collecting CPU, memory, disk, network, and runtime metrics.
- **No blind-alert cliff on quota overage**: Many SaaS monitoring platforms hard-drop 100% of incoming points the instant you cross a monthly allowance, leaving operators blind for the rest of the month. When a workspace exceeds its monthly telemetry point quota, Atoloa drops high-frequency points while **preserving core health metrics (CPU, memory, disk, load, uptime, online heartbeat) at a 5-minute cadence per device**. Dashboards stay alive and critical outage alerts keep firing without surprise overage invoices.

### Hardening and Inspecting Live Gateways

Every node's live transport state is observable in both the console and the MCP `mesh.status` tool (`direct` vs. `derp`, relay region, post-quantum handshake status, traffic counters, and last handshake). On locked-down industrial networks, two documented agent environment variables give operators deterministic control without kernel changes:

```bash
# Force TCP 443 DERP immediately on UDP-blocked corporate/OT firewalls
export ATOLOA_WG_MESHCORE_ONLY443=1

# Lock down local loopback forwarding to explicit SSH + web UI ports only
export ATOLOA_WG_MESHCORE_EXPORTS="22=127.0.0.1:22,8080=127.0.0.1:8080"
```

From an operator laptop, connecting over that same userspace tunnel requires zero VPN daemon installation or root privileges:

```bash
atoloa-cli login --server https://api.atoloa.com
ssh -o ProxyCommand='atoloa-cli ssh %h' ops@lte-gw-04
# Or open a local SOCKS5 proxy into an advertised factory subnet
atoloa-cli network connect <network-id> --socks5 127.0.0.1:1080
```

## How This Stack Compares Under Hostile Cellular Conditions

| Capability | Classic Kernel WireGuard / VPN | Cellular Hardware Gateways (Ewon / Teltonika) | Atoloa MeshCore + Offline Spool |
| :--- | :--- | :--- | :--- |
| **Zero Kernel Module / Non-Root TUN** | No (kernel module + `CAP_NET_ADMIN`) | Vendor hardware only | **Yes (pure userspace WireGuard)** |
| **UDP-Blocked Firewall Traversal** | Fails without custom wrapper | Proprietary cloud relay | **Automatic TCP 443 DERP ciphertext fallback** |
| **Direct P2P Metering** | Self-managed | Often metered or tied to hardware credits | **100% free direct P2P** |
| **Post-Quantum Coverage** | Classical Curve25519 only | Classical TLS / VPN | **Full-stack `ML-DSA-65` + `X25519MLKEM768` + `ML-KEM-768`** |
| **Offline Metric + Log Buffering** | None (separate stack needed) | Limited device-specific logging | **Built-in 32 MiB integrity-checked spool · paced batch replay** |

## Test It Behind Your Toughest Cellular Modem

The best way to trust an edge transport layer is to pull the Ethernet cable or force `ATOLOA_WG_MESHCORE_ONLY443=1` yourself. Enroll up to 10 devices on Atoloa's permanent Free tier, disconnect a node for an hour, reconnect it, and watch buffered logs and metrics backfill in order.

- Explore real-world cellular setups on [CGNAT & Starlink Remote Access](/solutions/cgnat-starlink/) and [Mesh Networking](/solutions/mesh-networking/).
- Compare against industrial hardware VPNs and mesh overlays in [Atoloa vs Ewon & Teltonika](/compare/ewon-teltonika/), [Atoloa vs Tailscale](/compare/tailscale/), and [Atoloa vs ZeroTier](/compare/zerotier/).
- Review relay quotas and retention windows on [Pricing](/pricing/), or [book a 15-minute Fleet Pilot](/contact/#pilot) to benchmark against your own SIM/Starlink hardware.
