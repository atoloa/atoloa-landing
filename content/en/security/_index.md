---
title: "Security"
seoTitle: "Security — Zero-Trust Remote Access by Design | Atoloa"
description: "How Atoloa protects your network: outbound-only agents, per-device keys and certificates, end-to-end WireGuard, relays that can't read traffic, database-level tenant isolation, MFA, audit logs and signed releases."
eyebrow: "Security"
heading: 'Private by default. <span class="gradient-text">Verifiable by design.</span>'
lead: "Every control on this page is how Atoloa works today, from the agent on your device to the database behind the console."
heroCTA:
  secondary:
    text: "Security FAQ"
    url: "#faq"

glance:
  title: "At a glance"
  rows:
    - { label: "Agents", text: "Outbound connections only" }
    - { label: "Device keys", text: "ML-DSA-65 (NIST FIPS 204 post-quantum), generated on the device; 90-day certificates" }
    - { label: "Accounts", text: "Two-factor authentication required for admins" }
    - { label: "Audit", text: "Append-only log of control-plane changes" }
    - { label: "Data", text: "Row-level security per organization; stored secrets encrypted with AES-256-GCM" }

pillars:
  eyebrow: "Controls"
  title: "Defence in every layer"
  items:
    - icon: "shield"
      size: "wide"
      title: "Network: no open ports"
      text: "The agent only makes outbound connections, so devices never listen on a public address."
      points:
        - "WireGuard end to end between peers with hybrid post-quantum key exchange (X25519 + ML-KEM-768); relays forward ciphertext only"
        - "Relays admit only enrolled device and client keys, and fail closed"
        - "Control-plane connections use mutual TLS 1.3 with hybrid post-quantum key exchange (X25519MLKEM768)"
        - "A TCP 443-only relay mode for networks that block everything else"
        - "Public reverse-proxy access is opt-in: only operators and admins can publish a device's web port, each link uses a random hostname with a preset, custom (up to 365 days) or permanent lifetime, links can be revoked at any time, and every grant is recorded in the audit log"
    - icon: "key"
      size: "wide"
      title: "Device identity"
      text: "Each device proves who it is with a key that never leaves it."
      points:
        - "Post-quantum ML-DSA-65 (NIST FIPS 204) key generated on the device during enrollment"
        - "90-day certificates, renewed automatically with 30 days left"
        - "Revocation list reloaded every 5 minutes and checked on every connection"
        - "Certificates revoked as soon as a device is deleted; enrollment tokens are single-use or scoped to a fleet"
    - icon: "users"
      title: "Accounts and access"
      text: "TOTP MFA is mandatory for administrators. Accounts lock after 5 failed sign-ins in 5 minutes, with per-IP limits on top. Access tokens last 15 minutes; a reused refresh token revokes the whole session family."
    - icon: "eye"
      title: "Roles and audit"
      text: "Built-in admin, operator and viewer roles; API keys are hashed, shown once and bound to a role. Control-plane changes are written to an audit log that the database refuses to edit or delete."
    - icon: "lock"
      title: "Data isolation and encryption"
      text: "Every organization's rows are separated by PostgreSQL row-level security, enforced through a non-owner database role. Stored tenant secrets, platform secrets and MFA secrets are encrypted with AES-256-GCM."
    - icon: "box"
      size: "full"
      title: "Signed, inspectable releases"
      text: "GitHub Releases are signed with cosign and published with SBOMs, so you can check what you deploy. The Linux installer verifies the agent's SHA-256 checksum, and every agent upgrade arms a 180-second watchdog that restores the last known-good binary if the device can't reconnect."

how:
  eyebrow: "Data path"
  title: "What happens when you open a terminal on a device"
  steps:
    - title: "You sign in"
      text: "Your session is checked, and your role is checked for terminal access on that device."
    - title: "The agent already dialled out"
      text: "The device keeps a mutual-TLS connection to the control plane, so the terminal rides an outbound connection — no port opened on the device or its router."
    - title: "Mesh traffic stays encrypted"
      text: "Traffic between peers is WireGuard-encrypted end to end; if it has to pass through a relay, the relay only ever sees ciphertext."

faq:
  - q: "Does Atoloa open any ports on my devices?"
    a: "No. The agent only makes outbound connections. Services on a device are reachable only when you choose to open them: to your organization, or, through public reverse-proxy access, to anyone with a random HTTPS link that an operator or admin creates (temporary, custom up to 365 days, or permanent) and can revoke at any time."
  - q: "Can Atoloa's relays read my traffic?"
    a: "No. Relays never hold network private keys. They forward WireGuard ciphertext between enrolled peers and refuse any key that isn't enrolled."
  - q: "How are organizations kept apart?"
    a: "In the database itself: PostgreSQL row-level security policies scope every row to its organization, and the application connects with a role that cannot bypass them."
  - q: "What is in the audit log?"
    a: "Control-plane changes — devices, members, roles, apps, rollouts, networks, alerts and more — plus device secret lookups, plugin configuration changes, public reverse-proxy grants/revocations and MCP tool calls, with who did it and when. The database rejects edits and deletions; entries are removed only by the retention job, after 7 days to 3 years depending on the plan."
  - q: "Is Atoloa SOC 2 or ISO 27001 certified?"
    a: "Not yet. This page lists the controls in place today."
  - q: "Does Atoloa support single sign-on?"
    a: "Social sign-in with Google and GitHub is supported; enterprise SSO with your own identity provider (OIDC or SAML) is not available yet. Every account can — and every administrator must — use TOTP multi-factor authentication."
  - q: "What happens if an agent update goes wrong?"
    a: "Each upgrade arms a 180-second watchdog. If the device can't reconnect with the new agent, it restores the last known-good binary, verified by its SHA-256 checksum."
  - q: "Is it safer than port forwarding or a public tunnel?"
    a: "It removes the exposure those create. A forwarded port or tunnel keeps a service on a public address where anyone can probe it; with Atoloa no port is opened on the device, and nothing is public unless an operator or admin explicitly publishes a port through public reverse-proxy access — a random HTTPS link (preset, custom up to 365 days, or permanent) that is revocable anytime and recorded in the audit log."
---
