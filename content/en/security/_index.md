---
title: "Security"
seoTitle: "Security — Zero-Trust Edge Fleet Architecture | Atoloa"
description: "Zero-inbound-port edge security: on-device ML-DSA-65 keys, TLS 1.3 X25519MLKEM768, WireGuard ML-KEM-768, PG 16 RLS tenant isolation, MFA, SIEM, and SHA-256."
lastmod: 2026-12-30
eyebrow: "Security"
heading: 'No inbound ports. <span class="gradient-text">Verifiable by design.</span>'
lead: "Every control on this page is how Atoloa works today, from the agent on your device to the database behind the console."
heroCTA:
  secondary:
    text: "Security FAQ"
    url: "#faq"

glance:
  title: "At a glance"
  rows:
    - { label: "Agents", text: "Outbound connections only (zero inbound ports)" }
    - { label: "Device keys & TLS", text: "On-device ML-DSA-65 (NIST FIPS 204), 90-day CRL-checked certs, TLS 1.3 X25519MLKEM768" }
    - { label: "Accounts & MFA", text: "TOTP MFA required for Tenant Admins (password or Enterprise SSO; passwordless consumer OAuth exempted below Enterprise) and all Enterprise members" }
    - { label: "Audit", text: "Append-only control-plane, proxy, and MCP audit log; real-time SIEM on Business+" }
    - { label: "Data", text: "PostgreSQL 16 RLS per tenant & fleet via non-owner role; secrets encrypted with AES-256-GCM" }

pillars:
  eyebrow: "Controls"
  title: "Defence in every layer"
  items:
    - icon: "shield"
      size: "wide"
      title: "Network: no open ports"
      text: "The agent only makes outbound connections, so devices never listen on a public address."
      points:
        - "WireGuard end to end between peers; relays forward ciphertext only"
        - "Relays admit only enrolled device and client keys, and fail closed"
        - "Hybrid post-quantum key exchange runs on both planes by default: MeshCore tunnels negotiate Noise_IKhfs (X25519 + ML-KEM-768) between peers, and control-plane, Proxy-Edge, and DERP mTLS 1.3 connections prioritize TLS 1.3 X25519MLKEM768."
        - "A TCP 443-only relay mode for networks that block everything else"
        - "The agent only dials out; you open no inbound port for it. On the private network, any member of your organization can reach the device's ports, including services bound to 127.0.0.1, unless you limit them with the agent setting ATOLOA_WG_MESHCORE_EXPORTS. There are no per-person or per-port rules yet."
    - icon: "key"
      size: "wide"
      title: "Device identity"
      text: "Each device proves who it is with a key that never leaves it."
      points:
        - "ML-DSA-65 (NIST FIPS 204) key generated on the device during enrollment"
        - "90-day certificates, renewed automatically with 30 days left"
        - "Revocation list reloaded every 5 minutes and checked on every connection"
        - "Enrollment tokens are single-use, or reusable for a set number of devices until they expire"
    - icon: "users"
      title: "Accounts, SSO & fleet-scoped RBAC"
      text: "Tenant Admins who sign in with a password or Enterprise OIDC/SAML SSO must enable TOTP two-factor authentication (only passwordless consumer Google/GitHub OAuth admins below Enterprise are exempted); Enterprise requires TOTP MFA for every member. Pro unlocks starter B2B2X (up to 3 custom RBAC roles and fleet-scoped customer portals); Business and Enterprise add OIDC & SAML 2.0 SSO (DNS-verified domains, JIT provisioning, optional strict SSO enforcement) and up to 25 custom roles enforced via PostgreSQL 16 RLS through a non-owner application role."
    - icon: "eye"
      title: "Audit & real-time SIEM streaming"
      text: "API keys are hashed, shown once, and bound to a role. Control-plane changes, Proxy-Edge grants, and MCP tool calls write to an append-only audit log that the database refuses to edit or delete. Business and Enterprise stream audit events live to Splunk HEC, Datadog, Elastic NDJSON, and HMAC-signed webhooks."
    - icon: "lock"
      title: "Data isolation, host policy & encryption"
      text: "Every organization's rows and B2B2X fleet scopes are separated by PostgreSQL 16 Row-Level Security (RLS) enforced via a non-owner database role. Container host networking, bind mounts, and /dev paths are denied by default unless allowlisted by dual tenant/app Host Security Policies. Stored secrets use AES-256-GCM."
    - icon: "box"
      size: "full"
      title: "Verifiable releases and guarded upgrades"
      text: "Every agent binary ships with published SHA-256 checksums at dl.atoloa.com/latest/checksums.txt and /api/v1/agent/checksum/{os}/{arch}, plus keyless Cosign OIDC signatures and CycloneDX/SPDX SBOMs on GitHub Releases. Both install.sh and install.ps1 verify checksums before installing. If a new agent version fails to come up within 180 seconds, the rollback watchdog restores the previous version."

how:
  eyebrow: "Data path"
  title: "What happens when you open a terminal on a device"
  steps:
    - title: "You sign in"
      text: "Your session is checked, and so is your role's permission to open a terminal."
    - title: "The agent already dialled out"
      text: "The device keeps a mutual-TLS 1.3 connection (with X25519MLKEM768) to the control plane, so the terminal rides an outbound connection — no port opened on the device or its router. The session is recorded as compressed asciicast v2."
    - title: "A port forward takes the mesh instead"
      text: "When you forward a port from your own laptop, that traffic is WireGuard-encrypted end to end; if it has to pass through a relay, the relay only ever sees ciphertext."

faq:
  - q: "Does Atoloa open any ports on my devices?"
    a: "No. The agent only dials out; you open no inbound port for it. On the private network, any member of your organization can reach the device's ports unless restricted via ATOLOA_WG_MESHCORE_EXPORTS. Proxy-Edge HTTPS links are opt-in and gated by public access, workspace SSO, or email allowlist."
  - q: "The Atoloa agent is closed-source and installs as root — how can our security team verify it independently?"
    a: "Every official release publishes SHA-256 digests at `dl.atoloa.com/latest/checksums.txt` and `/api/v1/agent/checksum/{os}/{arch}`, keyless Cosign OIDC signatures, and CycloneDX/SPDX SBOMs on GitHub Releases. Both `install.sh` and `install.ps1` are plain-text scripts you can inspect before running and automatically verify binary hashes. At runtime, `atoloa-agent` opens zero inbound ports, connects outbound only over mTLS 1.3 with an on-device ML-DSA-65 key, blocks privileged containers, host networking, bind mounts, and `/dev` paths by default, and lets you lock down mesh-reachable local ports via `ATOLOA_WG_MESHCORE_EXPORTS`."
  - q: "Can Atoloa's relays read my traffic?"
    a: "No. Relays never hold network private keys. They forward WireGuard ciphertext between enrolled peers and refuse any key that isn't enrolled."
  - q: "How are organizations and B2B2X customer fleets kept apart?"
    a: "In the database itself: PostgreSQL 16 Row-Level Security (RLS) policies scope rows to their organization and, for fleet-scoped customer users, to their assigned fleet IDs (`app.fleet_scoped` and `app.allowed_fleet_ids`). The application connects with a non-owner role that cannot bypass RLS."
  - q: "What is in the audit log?"
    a: "Control-plane changes — devices, members, roles, apps, rollouts, networks, alerts and more — plus device secret lookups, reverse-proxy grants/revocations and MCP tool calls, with who did it and when. The database rejects edits and deletions; entries are removed only by the retention job, after 7 days to 3 years depending on the plan."
  - q: "Is Atoloa SOC 2 or ISO 27001 certified?"
    a: "Not yet. This page lists the controls in place today."
  - q: "Does Atoloa support single sign-on?"
    a: "Yes. Self-serve sign-up uses Google or GitHub OAuth (email/password sign-in is available for invited members or accounts with a password configured). Business and Enterprise add Enterprise OIDC & SAML 2.0 SSO with DNS-verified email domains, JIT role provisioning, and optional strict enforce-SSO mode."
  - q: "What happens if an agent update goes wrong?"
    a: "If a new agent version doesn't come up within 180 seconds, the rollback watchdog restores the previous known-good binary and configuration automatically."
  - q: "Is it safer than port forwarding or a public tunnel?"
    a: "It removes the exposure those create. A forwarded port or tunnel keeps a service on a public address where anyone can probe it; with Atoloa no port is opened on the device and nothing listens on the public internet. Inside your organization the default is open: every member can reach a device's ports on the private network unless you set its port list."
---
