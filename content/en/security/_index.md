---
title: "Security"
seoTitle: "Security — Zero-Trust Remote Access by Design | Atoloa"
description: "How Atoloa protects your network: outbound-only agents, per-device keys and certificates, end-to-end WireGuard, relays that can't read traffic, database-level tenant isolation, two-factor sign-in, audit logs and checksummed releases."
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
    - { label: "Agents", text: "Outbound connections only" }
    - { label: "Device keys", text: "ML-DSA-65 (NIST FIPS 204), generated on the device; 90-day certificates" }
    - { label: "Accounts", text: "Two-factor sign-in required for admins who sign in with a password" }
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
        - "WireGuard end to end between peers; relays forward ciphertext only"
        - "Relays admit only enrolled device and client keys, and fail closed"
        - "By default the mesh negotiates a hybrid key exchange (X25519 with ML-KEM-768) between a device and the machines that connect to it. Between a device and the service the connection is TLS."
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
      text: "Admins who sign in with a password must set up two-factor sign-in; Enterprise requires TOTP MFA for every member. Business and Enterprise add OIDC & SAML 2.0 SSO (DNS-verified domains, JIT provisioning, optional strict SSO enforcement), custom RBAC roles (up to 25), and B2B2X Fleet-Scoped customer portals enforced by PostgreSQL 16 FORCE RLS."
    - icon: "eye"
      title: "Audit & real-time SIEM streaming"
      text: "API keys are hashed, shown once, and bound to a role. Control-plane changes, Proxy-Edge grants, and MCP tool calls write to an append-only audit log that the database refuses to edit or delete. Business and Enterprise stream audit events live to Splunk HEC, Datadog, Elastic NDJSON, and HMAC-signed webhooks."
    - icon: "lock"
      title: "Data isolation, host policy & encryption"
      text: "Every organization's rows and B2B2X fleet scopes are separated by PostgreSQL 16 row-level security via a non-owner database role. Container host networking, bind mounts, and /dev paths are denied by default unless allowlisted by dual tenant/app Host Security Policies. Stored secrets use AES-256-GCM."
    - icon: "box"
      size: "full"
      title: "Checksummed releases and guarded upgrades"
      text: "Every agent binary has a published SHA-256 checksum at dl.atoloa.com/latest/checksums.txt, and the Linux installer verifies it before it installs. If a new agent version doesn't come up within 180 seconds, the device goes back to the previous one."

how:
  eyebrow: "Data path"
  title: "What happens when you open a terminal on a device"
  steps:
    - title: "You sign in"
      text: "Your session is checked, and so is your role's permission to open a terminal."
    - title: "The agent already dialled out"
      text: "The device keeps a mutual-TLS connection to the control plane, so the terminal rides an outbound connection — no port opened on the device or its router. The session is recorded."
    - title: "A port forward takes the mesh instead"
      text: "When you forward a port from your own laptop, that traffic is WireGuard-encrypted end to end; if it has to pass through a relay, the relay only ever sees ciphertext."

faq:
  - q: "Does Atoloa open any ports on my devices?"
    a: "No. The agent only dials out; you open no inbound port for it. On the private network, any member of your organization can reach the device's ports unless restricted via ATOLOA_WG_MESHCORE_EXPORTS. Proxy-Edge HTTPS links are opt-in and gated by public access, workspace SSO, or email allowlist."
  - q: "Can Atoloa's relays read my traffic?"
    a: "No. Relays never hold network private keys. They forward WireGuard ciphertext between enrolled peers and refuse any key that isn't enrolled."
  - q: "How are organizations kept apart?"
    a: "In the database itself: PostgreSQL row-level security policies scope every row to its organization, and the application connects with a role that cannot bypass them."
  - q: "What is in the audit log?"
    a: "Control-plane changes — devices, members, roles, apps, rollouts, networks, alerts and more — plus device secret lookups, public reverse-proxy grants/revocations and MCP tool calls, with who did it and when. The database rejects edits and deletions; entries are removed only by the retention job, after 7 days to 3 years depending on the plan."
  - q: "Is Atoloa SOC 2 or ISO 27001 certified?"
    a: "Not yet. This page lists the controls in place today."
  - q: "Does Atoloa support single sign-on?"
    a: "Yes. Self-serve sign-up supports Google, GitHub, and email/password. Business and Enterprise add Enterprise OIDC & SAML 2.0 SSO with DNS-verified email domains, JIT role provisioning, and optional strict enforce-SSO mode."
  - q: "What happens if an agent update goes wrong?"
    a: "If a new agent version doesn't come up within 180 seconds, the device goes back to the previous one."
  - q: "Is it safer than port forwarding or a public tunnel?"
    a: "It removes the exposure those create. A forwarded port or tunnel keeps a service on a public address where anyone can probe it; with Atoloa no port is opened on the device and nothing listens on the public internet. Inside your organization the default is open: every member can reach a device's ports on the private network unless you set its port list."
---
