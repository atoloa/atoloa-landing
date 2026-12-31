---
title: "Surviving 4G CGNAT: Userspace WireGuard & 32 MiB Spool"
draft: true
date: 2026-12-08
lastmod: 2026-12-30
author: "Atoloa Engineering"
tags: ["cgnat", "wireguard", "post-quantum", "telemetry", "edge-fleet"]
description: "Inside Atoloa MeshCore: userspace wireguard-go + gVisor netstack, hybrid ML-KEM-768, TCP 443 DERP relays, and a 32 MiB CRC32 offline disk spool."
image: "/images/blog/surviving-cgnat-userspace-wireguard-offline-spool.svg"
---

Deploy a fleet of Linux gateways onto 4G/5G cellular modems, Starlink terminals, or customer factory LANs and three hostile realities hit on day one:

1. **Double-NAT and carrier-grade NAT (CGNAT)** wipe out inbound reachability — there is no public IP to forward SSH or Prometheus scrapes to.
2. **Enterprise OT firewalls drop UDP**, turning classic WireGuard tunnels into silent black holes — while stripped-down OpenWrt MIPS kernels and non-root containers refuse to create OS TUN devices.
3. **Cellular backhaul drops for hours at a time**, causing naive agents to throw away telemetry and diagnostic logs right before a crash, and then stampede the control plane when 500 gateways reconnect simultaneously after a carrier outage.

This post walks straight through the code we wrote in `pkg/meshcore/`, `internal/agent/plugins/wireguard/meshcore_mode.go`, `internal/agent/localstore/offline_spool.go`, `internal/agent/connection/client.go`, and `internal/backend/plugins/telemetry/plugin.go` to make Atoloa survive hostile edge networks without losing packets, security guarantees, or telemetry visibility.

## MeshCore: Pure Userspace `wireguard-go` + `gVisor netstack` + `magicsock`

Traditional WireGuard daemons expect `CAP_NET_ADMIN`, `/dev/net/tun`, and permission to rewrite the host OS routing table. On industrial routers, locked-down customer VMs, or unprivileged appliances, those assumptions break deployment automation.

Atoloa embeds **MeshCore** completely in userspace inside both `atoloa-agent` and `atoloa-cli`:

- **Cryptographic data plane**: `wireguard-go` with ephemeral local UDP binding (`ListenPort: 0`) to avoid root privileges and port collisions.
- **In-process TCP/IP stack**: `gVisor netstack` wrapped as `userspaceTUN` (`pkg/meshcore/netstack_tun.go`), handling IPv4, IPv6, TCP (with SACK), UDP, and ICMP inside the Go process.
- **Adaptive path discovery**: `magicsock` combining STUN, encrypted DISCO path probes, and UPnP / NAT-PMP / PCP port mapping.

### Zero-Root Userspace Subnet Routing (and the Honest Trade-Off)

Because `userspaceTUN` terminates overlay flows inside the process, a Linux gateway can advertise site LAN CIDRs (`AdvertisedRoutes`, e.g., `192.168.10.0/24`) and forward TCP/UDP traffic to local PLCs or cameras with **automatic userspace SNAT** — no `iptables` scripts, no `ip_forward` kernel tweaks, and built-in bounds (`maxTCPForwardInFlight = 256`, `maxUDPForwardSessions = 512`, plus explicit cloud IMDS blocking for `169.254.169.254` and `fd00:ec2::254`).

Equally important is being candid about the flip side of zero host TUN: because MeshCore never installs an OS TUN interface or host kernel route, **an arbitrary process on Device A cannot dial Device B's mesh IP directly**. Connectivity flows from operator laptops (`atoloa-cli ssh`, `atoloa-cli network connect --forward` / `--socks5`), Proxy-Edge HTTPS links, or the recorded browser terminal. On devices, `ATOLOA_WG_MESHCORE_EXPORTS` defaults to `all` (forwarding overlay ports to host `127.0.0.1`) and can be locked down to `none` or an explicit allowlist such as `22=127.0.0.1:22,8080=127.0.0.1:8080`.

## Full-Stack Post-Quantum Cryptography Across All Three Planes

Hardware deployed in solar fields, factories, and medical carts often stays in service for seven to ten years — well inside the risk window for harvest-now, decrypt-later attacks. Rather than bolting PQ onto a single hop, Atoloa enforces post-quantum primitives across every plane by default:

| Plane | Algorithm / Standard | Source Anchor |
| :--- | :--- | :--- |
| **Device Identity & JWT Auth** | **NIST FIPS 204 `ML-DSA-65`** on-device keys + 90-day mTLS certs (`2160h`) | `internal/agent/bootstrap/client.go`, `internal/pkg/security/keys.go`, `internal/backend/domain/jwt.go` |
| **Control Plane & DERP TLS** | **TLS 1.3 `X25519MLKEM768`** (NIST FIPS 203 hybrid KEX) | `internal/pkg/security/tls_config.go`, `pkg/meshcore/derprelay/server.go` |
| **WireGuard Mesh Data Plane** | Hybrid **`Noise_IKhfs+psk2_25519+MLKEM768`** enabled by default (`DisablePostQuantum: false`) | `pkg/meshcore/types.go`, `pkg/meshcore/engine_test.go` |

Optional static 32-byte WireGuard `PresharedKey` layering remains available alongside ephemeral `ML-KEM-768` for extra symmetric defense-in-depth.

## 100% Free Direct P2P + Encrypted TCP 443 DERP Relays

When two peers can punch through NAT via STUN/DISCO or port mapping, `magicsock` upgrades the session to a **direct UDP tunnel** (`PathDirect`). Direct P2P traffic never touches Atoloa infrastructure and is **100% free with zero bandwidth metering**.

When symmetric CGNAT or a strict plant firewall blocks all UDP — or when an engineer sets `ATOLOA_WG_MESHCORE_ONLY443=1` — MeshCore routes seamlessly through Atoloa-operated **DERP relays over TLS on TCP 443** (`PathDERP`). Relays admit only enrolled peer public keys and forward WireGuard ciphertext blindly; they never possess peer private keys and cannot inspect or alter a single payload byte.

## Surviving Multi-Hour Outages: The 32 MiB CRC32 Offline Disk Spool

On 4G/Starlink sites, links don't merely jitter — they vanish for hours right when an anomalous temperature spike or OOM kill occurs. If your agent holds telemetry only in RAM, either it drops the crucial pre-crash metrics or it OOMs the gateway trying to buffer unboundedly.

Atoloa's `OfflineSpool` (`internal/agent/localstore/offline_spool.go`) is a crash-safe, disk-backed FIFO ring buffer designed specifically for flash-constrained edge nodes:

```text
<dataDir>/spool/
├── seg-0000000000000001.bin   (256 KiB rotated segments; oldest evicted first > 32 MiB)
├── seg-0000000000000002.bin   [ 4B BigEndian Len | 4B CRC32 IEEE | Protobuf Envelope ] ...
└── cursor.json                (persisted ONLY after Send() confirms delivery)
```

Exact parameters verified in source (`offline_spool.go` and `internal/agent/connection/client.go`):

- **Hard disk cap**: `DefaultSpoolMaxBytes = 32 MiB` (`32 * 1024 * 1024`), split into **`256 KiB` segments** (`DefaultSpoolSegmentBytes`) with a `512 KiB` single-record cap (`maxSpoolRecordBytes`). When prolonged outages push disk usage past 32 MiB, `enforceCapLocked` evicts whole oldest segment files FIFO so flash storage can never fill up and wedge Linux.
- **Per-record integrity**: Every framed record carries an 8-byte header (`4-byte length + 4-byte IEEE CRC32`). If power cuts mid-write, corrupt trailing records are skipped cleanly (`corruptSkipped`) without stalling the rest of the queue.
- **Unified coverage**: `isSpoolableTopic` persists **both telemetry reports (`TopicTelemetryReport`) and device logs (`TopicLogsLine`, `TopicLogsBatch`) as well as app health events (`TopicDeviceAppHealthPrefix`)** whenever the outbound mTLS stream is disconnected or `Send()` fails.
- **Anti-thundering-herd paced replay**: Upon reconnect, `drainOfflineSpool` replays buffered envelopes FIFO in batches of **50 envelopes** (`spoolReplayBatchSize = 50`) separated by a **25 ms pace delay** (`spoolReplayPaceDelay = 25ms`). The persisted `cursor.json` advances only after the backend accepts each envelope, preventing both data loss on flapping links and backend storms when an entire cell tower comes back online.

## Telemetry Cadence Floors & Graceful 5-Minute Overage Degradation

At the ingestion side (`internal/backend/plugins/telemetry/plugin.go`), Atoloa balances metric granularity against runaway billing:

- **Configurable per-device cadence floors**: Minimum collection interval is **60s on Free**, **30s on Starter**, and **10s on Pro, Business, and Enterprise** (up to `600s`), collecting `cpu`, `memory`, `disk`, `network`, and `runtime` metrics.
- **No blind-alert cliff on quota overage**: Many SaaS monitoring platforms hard-drop 100% of incoming points the instant you cross a monthly allowance, leaving operators blind for the rest of the month. When a tenant exceeds its monthly telemetry point quota (`domain.ErrQuotaExceeded`), Atoloa's `handleOverQuotaDegraded` drops high-frequency points but **preserves core health metrics (`cpu`, `memory`, `disk`, `load`, `uptime`, `online`/`heartbeat`) at a 5-minute cadence per device**. Dashboards stay alive and critical outage alerts keep firing without surprise overage invoices.

### Tracing a Real 3-Hour Cellular Outage End to End

Walk through what actually happens on an LTE gateway when the carrier tower drops for three hours during a thermal incident:

1. **Stream drops (`forwardOutgoing`)**: The outbound mTLS stream fails `c.Send(env)`. For every envelope matching `isSpoolableTopic` (`TopicTelemetryReport`, `TopicLogsLine`, `TopicLogsBatch`, and `TopicDeviceAppHealthPrefix.*`), `client.go` marshals the Protobuf envelope and calls `c.spool.Enqueue(raw)` rather than returning a dropped-data error up the bus.
2. **Bounded segment rotation (`OfflineSpool.Enqueue`)**: Each envelope is framed with its 4-byte length and 4-byte IEEE CRC32 checksum and appended with `0o600` permissions to `seg-0000000000000001.bin`. Every `256 KiB`, `OfflineSpool` rotates to the next numbered segment. If the outage lasts long enough to exceed `32 MiB`, `enforceCapLocked` deletes the oldest segment files cleanly and increments `SpoolStats.EvictedSegments` and `EvictedBytes` while keeping the newest diagnostic window intact.
3. **Reconnect and paced backfill (`drainOfflineSpool`)**: Once LTE recovers and the `ML-DSA-65` + `X25519MLKEM768` mTLS stream re-establishes, `drainOfflineSpool` replays up to `50` buffered envelopes per batch, sleeping `25 ms` between batches. `cursor.json` advances only after `c.Send(&env)` confirms delivery; if the cellular modem flaps again mid-replay, `Drain` stops immediately and resumes from the exact persisted offset on the next reconnect.

### Hardening and Inspecting Live Gateways

Every node's live transport state is observable in both the console and the MCP `mesh.status` tool via MeshCore's `PeerStatus` snapshot (`Path: "direct" | "derp"`, `DirectAddr`, `RelayRegion`, `PostQuantum: true`, `RxBytes`, `TxBytes`, `LastHandshake`). On locked-down industrial networks, two environment variables in `internal/agent/plugins/wireguard/meshcore_mode.go` give operators deterministic control without kernel changes:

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
| **Zero Kernel Module / Non-Root TUN** | No (kernel module + `CAP_NET_ADMIN`) | Vendor hardware only | **Yes (userspace `wireguard-go` + `gVisor netstack`)** |
| **UDP-Blocked Firewall Traversal** | Fails without custom wrapper | Proprietary cloud relay | **Automatic TCP 443 DERP ciphertext fallback** |
| **Direct P2P Metering** | Self-managed | Often metered or tied to hardware credits | **100% free direct P2P** |
| **Post-Quantum Coverage** | Classical Curve25519 only | Classical TLS / VPN | **Full-stack `ML-DSA-65` + `X25519MLKEM768` + `ML-KEM-768`** |
| **Offline Metric + Log Buffering** | None (separate stack needed) | Limited device-specific logging | **Built-in 32 MiB CRC32 spool · 50-batch paced replay** |

## Test It Behind Your Toughest Cellular Modem

The best way to trust an edge transport layer is to pull the Ethernet cable or force `ATOLOA_WG_MESHCORE_ONLY443=1` yourself. Enroll up to 10 devices on Atoloa's permanent Free tier, disconnect a node for an hour, reconnect it, and watch buffered logs and metrics backfill in order.

- Explore real-world cellular setups on [CGNAT & Starlink Remote Access](/solutions/cgnat-starlink/) and [Mesh Networking](/solutions/mesh-networking/).
- Compare against industrial hardware VPNs and mesh overlays in [Atoloa vs Ewon & Teltonika](/compare/ewon-teltonika/), [Atoloa vs Tailscale](/compare/tailscale/), and [Atoloa vs ZeroTier](/compare/zerotier/).
- Review relay quotas and retention windows on [Pricing](/pricing/), or [book a 15-minute Fleet Pilot](/contact/#pilot) to benchmark against your own SIM/Starlink hardware.
