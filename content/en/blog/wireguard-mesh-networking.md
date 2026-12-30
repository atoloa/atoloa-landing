---
title: "Userspace WireGuard Mesh for NAT-Restricted Edge Fleets"
date: 2026-03-25
lastmod: 2026-12-30
author: "Atoloa Engineering"
tags: ["networking", "wireguard", "security", "post-quantum"]
description: "How Atoloa MeshCore runs wireguard-go and gVisor netstack in userspace with free P2P, TCP 443 DERP fallback, Default Mesh, and ML-KEM-768 encryption."
image: "/images/blog/wireguard-mesh.svg"
---

Connecting edge devices spread across cellular modems, customer LANs, and locked-down factory networks is one of the hardest recurring problems in fleet operations. Traditional hub-and-spoke VPNs funnel all traffic through a single bottleneck, require manual key rotation, and break whenever a stripped-down Linux kernel lacks the WireGuard module or TUN permissions. Atoloa solves this by embedding **MeshCore** — a pure userspace WireGuard mesh engine — directly into `atoloa-agent` and `atoloa-cli`.

## Pure Userspace by Design (Zero Kernel Module or Host TUN)

Every new Atoloa workspace auto-provisions a `Default Mesh` (`100.64.0.0/16`) bound to the `Default` Fleet. Inside both `atoloa-agent` and `atoloa-cli`, MeshCore combines `wireguard-go`, `magicsock`, and an in-process `gVisor netstack` (`userspaceTUN`) listening on an ephemeral UDP port:

1. **On-Device Key Generation** — Each node generates its WireGuard keys locally; private keys never leave the device.
2. **Automatic IP & Peer Sync** — The control plane assigns non-overlapping overlay IPs from the fleet network CIDR and distributes peer public keys, allowed IPs, DISCO keys, and candidate endpoints automatically.
3. **Zero Kernel Dependency** — Because packet encapsulation and TCP/IP termination happen entirely in userspace, MeshCore runs identically on Ubuntu, Debian, Jetson, Raspberry Pi, OpenWrt MIPS routers, macOS, and Windows without kernel modules or OS TUN interfaces.

This userspace boundary also explains an important architectural fact: **ordinary processes running on Device A cannot open a socket directly to Device B's overlay IP**, because MeshCore intentionally does not create a host TUN network interface or mutate the host OS routing table. Instead, operators reach devices through `atoloa-cli ssh`, `atoloa-cli network connect` (local port forwarding or SOCKS5 proxy), Proxy-Edge HTTPS links, or the browser terminal — and Linux gateways can expose whole site LAN subnets via zero-root userspace SNAT (`AdvertisedRoutes`).

## Full-Stack Post-Quantum Cryptography

WireGuard mesh sessions in Atoloa are protected across all three planes by default:

- **Device & Control-Plane Identity**: On-device **NIST FIPS 204 `ML-DSA-65`** keys paired with 90-day short-lived mTLS certificates.
- **Control Plane & DERP TLS**: TLS 1.3 preferring **NIST FIPS 203 hybrid `X25519MLKEM768`** key exchange.
- **WireGuard Data Plane**: Hybrid **`Noise_IKhfs+psk2_25519+MLKEM768`** handshakes enabled by default on MeshCore peers (with optional extra symmetric pre-shared key layering), guarding long-lived edge deployments against harvest-now, decrypt-later threats.

## 100% Free Direct P2P + Encrypted TCP 443 DERP Relays

Most edge machines sit behind NAT or carrier-grade NAT (CGNAT). MeshCore discovers candidate paths via STUN, DISCO encrypted probes, and UPnP / NAT-PMP / PCP port mapping to punch direct peer-to-peer UDP tunnels whenever the network permits. **Direct P2P traffic never touches Atoloa servers and is 100% free with zero metering.**

When symmetric NAT or strict corporate firewalls block UDP altogether (or when an operator forces `ATOLOA_WG_MESHCORE_ONLY443=1`), MeshCore seamlessly falls back to Atoloa-operated **DERP relays over TLS on TCP 443**. Relays admit only enrolled peer public keys and forward WireGuard ciphertext exclusively — they never hold peer private keys and cannot inspect or modify traffic.

## Connecting with `atoloa-cli` and Scoped Port Exports

Signing in to `atoloa-cli` works seamlessly for Google, GitHub, and password accounts via browser OAuth 2.1 (RFC 8252 loopback + PKCE `S256`):

```bash
# Authenticate via Google/GitHub in your browser (add --no-browser on headless hosts)
atoloa-cli login --server https://api.atoloa.com

# Direct zero-root SSH over MeshCore (no port forwarding boilerplate required)
ssh -o ProxyCommand='atoloa-cli ssh %h' ops@<device-name>

# Or forward specific remote ports / start a local SOCKS5 proxy (default 127.0.0.1:1080)
atoloa-cli network connect <network-id> --forward 127.0.0.1:8080=<mesh-ip>:8080
```

Two transparent security notes to keep in mind when rolling out MeshCore:

- **Local port exposure (`ATOLOA_WG_MESHCORE_EXPORTS`)**: By default (`all`), incoming overlay connections to a device's MeshCore IP forward to host loopback (`127.0.0.1:<port>`) so SSH and local admin UIs work immediately. On hardened nodes, set `ATOLOA_WG_MESHCORE_EXPORTS=none` or an explicit allowlist such as `22=127.0.0.1:22,8080=127.0.0.1:8080`.
- **Current scope boundaries**: MeshCore does not yet ship per-user/per-port mesh ACLs or MagicDNS; organization members with mesh access share network-level reachability within their authorized scope (and B2B2X fleet-scoped portals restrict which fleets a customer member can see).

Ready to go deeper on hostile cellular networks and outage buffering? Read our architectural deep dive [Surviving 4G CGNAT: Userspace WireGuard & 32 MiB Spool](/blog/surviving-cgnat-userspace-wireguard-offline-spool/), explore [Mesh Networking](/solutions/mesh-networking/) and [CGNAT & Starlink](/solutions/cgnat-starlink/), compare [Atoloa vs Tailscale](/compare/tailscale/), or check [Pricing](/pricing/) and the [network documentation](https://docs.atoloa.com/guide/network).
