---
title: "B2B2X customer portals for hardware & OEM fleets"
linkTitle: "B2B2X customer portals"
seoTitle: "B2B2X Customer Portals for Hardware & Edge Fleets | Atoloa"
description: "Deliver isolated B2B2X customer portals for robots, AI boxes, and gateways using PG 16 RLS, custom device domains, OIDC/SAML SSO, and real-time SIEM."
icon: "users"
weight: 1
date: 2026-12-30
lastmod: 2026-12-30
eyebrow: "B2B2X Hardware & OEM Delivery"
heading: 'Ship isolated customer portals — <span class="gradient-text">without building a control plane.</span>'
lead: "Shipping industrial gateways, robots, or edge AI appliances to enterprise buyers? Isolate each buyer's fleet inside PostgreSQL 16 Row-Level Security on console.atoloa.com, bind individual device web UIs to custom domains, and check off OIDC/SAML SSO and SIEM in one afternoon."
heroCTA:
  secondary:
    text: "Book 15-min Fleet Pilot"
    url: "/contact/#pilot"

glance:
  title: "At a glance"
  rows:
    - { label: "Multi-device portals", text: "Fleet-Scoped portals on `console.atoloa.com` isolated by PostgreSQL 16 RLS (non-owner role)" }
    - { label: "Custom domains", text: "CNAME-verified Proxy-Edge HTTPS domains for single device web ports (`device_port`, ACME or BYO TLS)" }
    - { label: "Starter B2B2X (Pro)", text: "{price:scale:month}/mo — up to 3 custom RBAC roles & fleet portals + 2 custom domains (100 active devices)" }
    - { label: "Enterprise Delivery (Business)", text: "{price:business:month}/mo — up to 25 custom roles, 10 custom domains, OIDC/SAML 2.0 SSO, 3 SIEM sinks, 99.9% SLA" }
    - { label: "Enterprise / On-Prem", text: "{price:enterprise:year}/yr — 1,000 devices, 100 custom domains, 20 SIEM sinks, mandatory MFA, self-hosted option" }

problem:
  eyebrow: "The hardware OEM bottleneck"
  title: "Enterprise buyers ask for SSO, isolation, and audit logs before signing the PO"
  lead: "Your engineering team builds robots, vision boxes, or industrial gateways — not multi-tenant SaaS portals. Yet closing enterprise accounts stalls on the same three security questionnaires."
  items:
    - kicker: "Multi-tenant risk"
      title: "Shared dashboards leak across buyers"
      text: "Handing customers raw VPN credentials or app-level filters risks cross-customer exposure. One misconfigured ACL can expose another buyer's cameras, PLCs, or telemetry."
    - kicker: "Security review blockers"
      title: "Months burned on SSO, SIEM & custom TLS"
      text: "Buyers expect Okta or Microsoft Entra ID SSO, live Splunk or Datadog audit streams, and branded HTTPS URLs for local device interfaces — pulling backend engineers off product work."
    - kicker: "Field fragility"
      title: "On-site networks block inbound ports"
      text: "Factory floors, hospitals, and retail stores sit behind CGNAT and TCP-443-only firewalls, and you cannot ask customers to reflash hardware with a proprietary OS."
  answer: "Atoloa puts database-enforced PostgreSQL 16 RLS fleet portals, custom Proxy-Edge device domains, OIDC/SAML 2.0 SSO, and real-time SIEM on top of one outbound-only Linux/macOS/Windows agent."

pillars:
  eyebrow: "What ships in production today"
  title: "Clear isolation boundaries from database row to device port"
  lead: "No black-box magic or vague white-label promises — here is the exact architecture your security team and buyers can verify."
  items:
    - icon: "lock"
      size: "wide"
      title: "PostgreSQL 16 RLS Fleet-Scoped customer portals"
      text: "Multi-device customer portals run on `console.atoloa.com`. Every request sets session-scoped GUCs (`app.tenant_id`, `app.fleet_scoped`, and `app.allowed_fleet_ids`) enforced by PostgreSQL 16 Row-Level Security through a non-owner database role (`atoloa_app`)."
      points:
        - "Assign up to 3 custom RBAC roles on Pro ($119/mo) or up to 25 custom roles on Business+ (all capped strictly at `tenant_admin` ceiling)"
        - "Fleet-scoped members see only their assigned fleets across devices, shadows, terminal recordings, PromQL queries, logs, and alerts"
        - "Fail-closed isolation: application bugs cannot accidentally query another buyer's rows"
    - icon: "globe"
      size: "wide"
      title: "Custom Proxy-Edge domains for device web UIs"
      text: "Need to hand a buyer a branded HTTPS URL for a specific robot console, Grafana panel, or PLC HMI? Bind any single device's local web port (`device_port`, e.g. `robot07.acme-robots.com -> 127.0.0.1:8080`) after CNAME + TXT domain verification."
      points:
        - "Automatic ACME On-Demand TLS (TLS-ALPN-01 / HTTP-01) or AEAD-encrypted BYO TLS certificates"
        - "Three access gates per link: public, workspace members (SSO), or explicit email allowlist (up to 50 emails)"
        - "2 custom domains on Pro, 10 on Business, and 100 on Enterprise — zero inbound ports opened on the device"
    - icon: "key"
      title: "Enterprise OIDC & SAML 2.0 SSO (Business+)"
      text: "Integrate with Okta, Microsoft Entra ID, Google Workspace, or any standard IdP. Supports DNS-verified corporate email domain routing, signed SAML 2.0 assertions, AEAD-encrypted OIDC client secrets, JIT role provisioning, and optional strict enforce-SSO mode."
    - icon: "eye"
      title: "Append-only audit & real-time SIEM streaming"
      text: "Database triggers block updates or deletes on audit logs, capturing control-plane changes, recorded `asciicast v2` terminal sessions, Proxy-Edge grants, and MCP tool calls. Business (3 sinks) and Enterprise (20 sinks) stream events live to Splunk HEC, Datadog, Elastic NDJSON, and HMAC-signed webhooks."
    - icon: "box"
      title: "Existing Linux + Host Security Policies"
      text: "Deploy containers to customer fleets on Debian, Ubuntu, Jetson, or Raspberry Pi without OS reflashing. Dual-enforced tenant and application Host Security Policies deny privileged escapes by default while letting you allowlist specific `/dev` devices and bind mounts."

how:
  eyebrow: "Go live in one afternoon"
  title: "Four steps to onboard your first enterprise hardware customer"
  steps:
    - title: "Enroll devices into a dedicated customer fleet"
      text: "Create a Fleet per customer (e.g., `acme-eu-west`) and enroll field gateways, robots, or AI boxes with a reusable Fleet Enrollment Token — zero inbound ports or router changes."
      codeTitle: "customer edge box · root"
      code:
        - '<span class="p">$</span> curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | <span class="nowrap">ENROLL_TOKEN=<span class="s">&lt;fleet-token&gt;</span> sh</span>'
    - title: "Create a custom RBAC role & scope the buyer's portal"
      text: "On Pro (up to 3 custom roles) or Business+ (up to 25), create a least-privilege role (for example, viewer + terminal + container restart) and bind customer users to `acme-eu-west`. PostgreSQL 16 RLS locks them to those exact nodes on `console.atoloa.com`."
    - title: "Attach custom Proxy-Edge domains to device UIs"
      text: "Verify your CNAME + TXT record and map individual device local ports (such as `robot07.acme-robots.com -> 127.0.0.1:8080`) behind workspace SSO or an email allowlist — with automated ACME TLS or BYO certificates."
    - title: "Connect buyer SSO & SIEM as deals scale"
      text: "When enterprise buyers mandate corporate identity and SOC visibility, upgrade to Business ($349/mo) to enable OIDC/SAML 2.0 SSO, real-time Splunk/Datadog/Elastic SIEM streaming, dedicated relays, and 99.9% SLA — or choose Enterprise for self-hosted on-premises deployment."

checklist:
  eyebrow: "Transparent architecture boundaries"
  title: "Know the exact split before your security review"
  items:
    - icon: "shield"
      title: "Portal domain vs. custom device domains"
      text: "Multi-device customer fleet portals operate on `console.atoloa.com` (PG 16 RLS). Custom Proxy-Edge domains in v1 bind individual device local ports (`device_port`, e.g. `robot07.acme-robots.com -> 127.0.0.1:8080`) rather than rebranding the entire multi-device console URL."
    - icon: "users"
      title: "Start lean on Pro, scale to Business"
      text: "Seed hardware teams with 15–100 nodes don't have to pay enterprise minimums on day one: Pro ($119/mo) includes 3 custom roles/portals + 2 custom domains, while Business ($349/mo) unlocks 25 roles, 10 domains, OIDC/SAML SSO, and 3 SIEM sinks."
    - icon: "server"
      title: "Cloud-managed or self-hosted Enterprise"
      text: "Run managed cloud in USD on Stripe today, or license self-hosted on-premises deployments under an Enterprise annual contract ($11,988/yr) with 1,000 devices, 100 custom domains, 20 SIEM sinks, and mandatory MFA for all members."
  link:
    path: "/security"
    text: "Review the full security architecture"

compare:
  eyebrow: "Build vs. buy"
  title: "Shipping customer portals with Atoloa vs. DIY"
  us: 1
  columns: ["Capability", "Atoloa (Pro → Enterprise)", "In-house portal + VPN", "Plain mesh VPN (e.g. Tailscale)"]
  rows:
    - label: "Database-level PG 16 RLS customer fleet isolation"
      cells: ["yes", "part", "no"]
    - label: "Custom-domain HTTPS device UIs (ACME / BYO TLS)"
      cells: ["yes", "part", "no"]
    - label: "Recorded browser terminal (zero client install for buyers)"
      cells: ["yes", "no", "part"]
    - label: "OIDC & SAML 2.0 SSO + real-time SIEM streaming"
      cells: ["yes", "part", "part"]
    - label: "Container rollouts, Host Policy & 32 MiB offline spool"
      cells: ["yes", "part", "no"]
    - label: "Time to first customer portal"
      cells: ["Same day", "3–6 months", "Manual ACLs only"]
  link:
    path: "/compare/balena"
    text: "Compare Atoloa vs. balena for hardware fleets"

faq:
  - q: "How is a B2B2X Fleet-Scoped portal different from a Custom Proxy-Edge domain?"
    a: "A **Fleet-Scoped portal** runs on `console.atoloa.com` and lets a buyer view and operate all devices in their assigned fleet(s) — including status, metrics, logs, alerts, containers, and recorded terminals — isolated at the database layer by PostgreSQL 16 RLS. A **Custom Proxy-Edge domain** (v1 `device_port`) maps a branded HTTPS hostname like `robot07.acme-robots.com` straight to one device's local HTTP port (`127.0.0.1:8080`) behind workspace SSO or an email allowlist."
  - q: "Can we pilot B2B2X customer portals before buying Business?"
    a: "Yes. **Pro ({price:scale:month}/month)** includes starter B2B2X right out of the box: 100 active devices, up to **3 custom RBAC roles & Fleet-Scoped portals**, and **2 custom Proxy-Edge domains**. Upgrade to **Business ({price:business:month}/month)** when you need OIDC/SAML 2.0 SSO, real-time SIEM streaming, dedicated relays, 99.9% SLA, or up to 25 roles and 10 custom domains."
  - q: "Can a customer's custom role ever escalate privileges above tenant_admin?"
    a: "No. Database triggers enforce both the per-plan role count ceiling (3 on Pro, 25 on Business/Enterprise) and a strict permission ceiling capped at `tenant_admin`. Fleet-scoped users also cannot escape their assigned `app.allowed_fleet_ids` across REST, ConnectRPC, PromQL, or MCP calls."
  - q: "Do our customers' operators need to install a VPN app on their laptops?"
    a: "No. Buyers access their fleet portal and recorded browser terminals directly at `console.atoloa.com` and open device web panels through HTTPS Proxy-Edge URLs — zero client install required. Engineers who want local OpenSSH or port forwarding can optionally use `atoloa-cli`."
  - q: "Can we deploy Atoloa on-premises inside a buyer's VPC or air-gapped datacenter?"
    a: "Yes. Enterprise annual contracts ({price:enterprise:year}/yr baseline) include optional self-hosted on-premises commercial licensing alongside 1,000 active devices, 100 custom domains, 20 SIEM sinks, 3-year audit retention, and mandatory TOTP MFA for all members. [Book a 15-min Fleet Delivery Pilot](/contact/#pilot) to scope your architecture."

cta:
  title: "Deliver your first isolated customer portal this week."
  lead: "Test on 10 free active nodes today, launch starter B2B2X on Pro ($119/mo), or book a free 15-min Fleet Delivery Pilot with our engineers."
---

## Built for robotics, edge AI appliances, and industrial hardware OEMs

Every connected hardware company eventually hits the same inflection point: your first ten pilot boxes work over SSH, then customer #11 asks for a browser dashboard scoped strictly to their warehouse, Okta SAML login, and audit trails exported to their Datadog SIEM.

Building that control plane in-house diverts senior backend and security engineers for quarters. Atoloa gives you the complete B2B2X foundation out of the box — running on the Debian, Ubuntu, Jetson, Raspberry Pi, OpenWrt, macOS, or Windows machines you already ship.

- **Seed hardware teams (10–100 nodes)**: Start on **Free** (10 active nodes) to validate field connectivity behind CGNAT, then move to **Pro ($119/mo)** to launch your first 2–3 isolated customer portals and 2 custom device domains.
- **Scaling OEMs (100–300+ nodes)**: Upgrade to **Business ($349/mo)** for OIDC & SAML 2.0 SSO, up to 25 custom RBAC roles, 10 custom domains, 3 real-time SIEM sinks, dedicated relays, and a 99.9% uptime SLA.
- **Regulated & on-premises buyers**: License **Enterprise ($11,988/yr)** for 1,000 devices, 100 custom domains, 20 SIEM sinks, mandatory MFA for every user, 3-year compliance retention, and self-hosted on-premises deployment.

Explore [transparent USD pricing](/pricing/), review our [PostgreSQL 16 RLS & PQC security architecture](/security/), or [book a free 15-minute Fleet Delivery Pilot](/contact/#pilot).
