---
title: "Terms of Service"
seoTitle: "Terms of Service — Plans, Quotas & Acceptable Use | Atoloa"
description: "Atoloa Terms of Service covering published USD plans, predictable quotas, Stripe billing, refunds, acceptable use, client software licenses, and liability."
lastmod: 2026-12-30
layout: "single"
---

**Last Updated: December 30, 2026**

Welcome to Atoloa ("Atoloa", "the Platform", or "the Service"). Please read these Terms of Service ("Terms") carefully before accessing or using `atoloa.com`, `console.atoloa.com`, `docs.atoloa.com`, `dl.atoloa.com`, `*.atoloa.dev`, or any Atoloa client software (`atoloa-agent`, `atoloa-cli`). By creating an account, deploying an agent, or using the Service, you agree to be bound by these Terms. If you accept these Terms on behalf of a company or other legal entity, you represent that you have authority to bind that entity.

## 1. Service Overview

Atoloa is a proprietary zero-trust device network and fleet operations platform providing:

- Device enrollment, identity lifecycle (on-device ML-DSA-65 keys and 90-day mutual TLS 1.3 certificates), shadow state, and fleet grouping
- Encrypted WireGuard mesh networking backed by global edge connectors and zero-decrypt DERP relays (United States, European Union, and Japan)
- Opt-in `*.atoloa.dev` public HTTPS reverse-proxy links (and CNAME-verified custom Proxy-Edge domains on Pro, Business, and Enterprise) for authorized device web and HTTP services
- Recorded browser terminal (`asciicast v2`) and CLI remote terminal access
- Application and container rollouts by fleet or device tag (with dual-enforced tenant and application Host Security Policies)
- Real-time telemetry, device logs, alerting, and append-only audit logs
- Model Context Protocol (MCP) AI Ops integration (all 38 built-in tools on every plan including Free with human-approved writes; configurable autonomous write policies from Starter up)
- Multi-tenant organization management, RBAC (custom RBAC roles & B2B2X Fleet-Scoped portals from Pro up; Enterprise OIDC/SAML 2.0 SSO and real-time SIEM audit streaming on Business/Enterprise), and downloadable client binaries (`atoloa-agent`, `atoloa-cli`)

The Service is delivered as a managed cloud platform at `atoloa.com` and `console.atoloa.com`. Optional on-premises deployment is available for Enterprise customers under a separate written agreement.

## 2. Accounts, Workspaces & Security

### 2.1 Eligibility & Registration
- You must provide truthful, accurate, and complete registration information and keep it current.
- You must be at least 16 years old (and have the legal capacity to enter a binding contract in your jurisdiction to purchase paid plans).
- Self-serve registration is available via supported OAuth providers (Google or GitHub). Email/password sign-in is available for invited members or accounts with a password configured, and Business/Enterprise workspaces also support Enterprise OIDC/SAML 2.0 SSO JIT provisioning.
- Each individual may hold one personal user account. A personal user account may own up to **2 self-serve organizations (workspaces)** by default and join additional organizations by invitation. Creating multiple accounts or workspaces to circumvent Free-tier quotas, rate limits, or enforcement actions is prohibited.

### 2.2 Organization Authority & Account Security
- Authorized Tenant Admins control organization settings, member roles, billing, and data deletion for their workspace.
- You are responsible for safeguarding passwords, OAuth credentials, API/CLI tokens, device enrollment tokens, and device private keys, as well as all activity occurring under your account or organization.
- Tenant Admins signing in with a password or Enterprise SSO must enable TOTP multi-factor authentication (MFA) as required by platform security policy (only passwordless consumer Google/GitHub OAuth admins below Enterprise are exempted); Enterprise workspaces require TOTP MFA for all members.
- You must notify us immediately at [contact@atoloa.com](mailto:contact@atoloa.com) upon discovering unauthorized access or credential compromise. We are not liable for losses caused by compromise of credentials or device keys under your control.

## 3. Acceptable Use Policy

### 3.1 Permitted Use
You may use the Service solely for lawful device management, mesh networking, observability, remote administration, and documented API, CLI, or MCP automation in accordance with these Terms and your subscription quotas.

### 3.2 Prohibited Conduct
You may not, and may not permit any end user, device, or automated agent to:
- Use the Service for any unlawful purpose or in violation of applicable laws, regulations, or third-party rights
- Access, probe, or control any device, network, or tenant without explicit authorization from its owner
- Abuse `*.atoloa.dev` public reverse-proxy links, custom Proxy-Edge domains, or DERP relays to host or distribute phishing pages, malware, spam, illegal content, infringing media, cryptocurrency mining, open or commercial proxy/VPN resale, denial-of-service traffic, or unauthorized network scanning
- Circumvent or evade plan quotas, bandwidth limits, API rate limits, or tenant isolation controls, including by creating multiple Free accounts or organizations
- Run automated scripts or AI/MCP workflows in a manner that intentionally degrades shared infrastructure or executes unauthorized mutations against third-party systems
- Reverse-engineer, decompile, disassemble, or attempt to derive source code from the Platform or its proprietary binaries, except to the extent expressly permitted by mandatory applicable law
- Copy, resell, sublicense, or redistribute Platform code or binaries except as explicitly permitted in Section 6

### 3.3 Abuse Enforcement
To protect platform stability and third parties, we may immediately revoke public `*.atoloa.dev` or custom Proxy-Edge reverse-proxy links, throttle or block abusive relay/proxy traffic, or suspend accounts involved in acute security, abuse, or legal violations.

## 4. Service Tiers & Quota Enforcement

Every plan on `atoloa.com` carries finite, published quotas for devices, team seats, personal machines, data retention, and monthly data-plane egress. There are no hidden "unlimited" quotas and no automatic surprise overage charges; extra device capacity on supported team plans is purchased explicitly as an add-on.

### 4.1 Published Plans
- **Free ($0)**: up to 10 active devices (archived devices free), 2 seats, 6 personal machines; 7-day telemetry, log, alert, and audit retention; 10M monthly telemetry points, 256 MB monthly logs, 5 GB monthly relay & proxy egress (P2P direct traffic free); all 6 built-in plugins, recorded browser terminal, rollouts, temporary Proxy-Edge links (≤24h · 2 active binds) with SSO gate, all 38 MCP tools (human-approved writes); community support.
- **Starter ($29/mo or $290/yr)**: up to 30 active devices (+$1.50/mo per extra device), 5 seats, 25 personal machines; 30-day retention; 50M telemetry points, 2 GB logs, 50 GB monthly egress; permanent Proxy-Edge links (unlimited binds); autonomous MCP write policies; email support.
- **Pro ($119/mo or $1,190/yr)**: up to 100 active devices (+$1.20/mo per extra device), 15 seats, 60 personal machines; 30-day telemetry/log retention and 90-day audit retention; 250M telemetry points, 20 GB logs, 250 GB monthly egress; starter B2B2X (up to 3 custom RBAC roles & Fleet-Scoped customer portals, up to 2 custom Proxy-Edge domains); log & audit export; priority support.
- **Business ($349/mo or $3,490/yr)**: up to 300 active devices (+$1.00/mo per extra device), 40 seats, 150 personal machines; 90-day telemetry/log retention and 365-day audit retention; 1B telemetry points, 100 GB logs, 1 TB monthly egress; Enterprise OIDC & SAML 2.0 SSO, up to 25 custom RBAC roles & B2B2X Fleet-Scoped customer portals, up to 10 custom Proxy-Edge domains, up to 3 real-time SIEM sinks, dedicated relay routing; **99.9% uptime SLA**.
- **Enterprise ($11,988/yr baseline, annual contract)**: 1,000 active devices, 100 seats, 500 personal machines; 365-day telemetry/log retention and 1,095-day audit retention; 5B telemetry points, 500 GB logs, 5 TB monthly egress with uncapped bandwidth; mandatory TOTP MFA for all members; OIDC & SAML 2.0 SSO, up to 25 custom RBAC roles & B2B2X Fleet-Scoped customer portals, up to 100 custom Proxy-Edge domains, up to 20 SIEM sinks; dedicated relay capacity; custom SLA up to **99.95%**; optional self-hosted on-premises commercial licensing under a separate written agreement.

Current prices, annual billing savings, add-on rates, and complete per-plan limits are published on the [Pricing](/pricing/) page.

### 4.2 Predictable Quota Enforcement
When an organization reaches a monthly quota, the Platform enforces published boundaries deterministically rather than charging surprise overages:
- **Telemetry**: Core health metrics automatically degrade to a 5-minute reporting cadence once monthly telemetry points reach 100% of plan quota.
- **Logs**: When the monthly log volume cap is reached, new log ingestion continues without blocking; query visibility is enforced to your plan's retention window and expired partitions roll off automatically on the log store's retention schedule.
- **Relay & Proxy Egress**: Public `*.atoloa.dev` and custom Proxy-Edge reverse-proxy traffic hard-blocks at 100% of monthly egress; DERP relay traffic soft-throttles (to 128 kbps) between 100% and 105% and hard-blocks at 105%.
- **Bandwidth & Concurrency**: Concurrent terminal sessions, API request rates, and relay/proxy peak bandwidth are bounded by the published ceilings for your plan.

## 5. Billing, Subscriptions, Taxes & Refunds

### 5.1 Payment Processing & Currency
Self-serve paid plans (Starter, Pro, Business) are billed in **US Dollars (USD)** and processed through **Stripe** (via Stripe Checkout and Stripe Billing Portal). Enterprise contracts are billed annually under an invoice or written order form. By providing a payment method, you authorize Stripe and Atoloa to charge applicable subscription fees and explicit add-ons.

### 5.2 Taxes
All published prices exclude sales tax, value-added tax (VAT), goods and services tax (GST), withholding taxes, or similar governmental levies. You are responsible for paying all applicable taxes associated with your purchases (other than taxes based on Atoloa's net income).

### 5.3 Automatic Renewal & Cancellation
Paid subscriptions automatically renew at the end of each monthly or annual billing cycle for a successive term of the same duration unless canceled prior to the renewal date. You may cancel anytime from the console's **Usage & Billing** page via **Manage in Stripe** (Stripe Billing Portal), or by written notice as specified in an Enterprise contract. Cancellation takes effect at the end of the current paid billing period, and your paid entitlements remain active through that date.

### 5.4 Plan Changes & Add-Ons
Upgrades, downgrades, and extra-device add-ons take effect according to the summary displayed in Stripe Checkout or the Billing Portal. Eligible mid-cycle upgrades and add-ons are prorated automatically; downgrades apply either at period end or via prorated invoice credits as shown during confirmation.

### 5.5 Failed Payments & Grace Period
If a recurring charge fails, Stripe automatically retries collection and your subscription enters a past-due grace period. If payment remains unresolved after the grace period expires, your organization may enter a **restricted** state in which new cost-bearing operations (such as enrolling additional devices, opening new relay/proxy grants, or increasing capacity) are blocked while bounded access to existing devices and billing settings remains available so you can update your payment method or export data. Prolonged non-payment may result in downgrade to the Free plan or account suspension.

### 5.6 Refund Policy
Subscription fees are generally **non-refundable** once a billing period has started, and we do not issue cash refunds or partial credits for unused time, partial billing periods, or mid-period downgrades (other than automatic Stripe proration credits applied toward future invoices on eligible plan changes).

**Billing Error & Duplicate Charge Exception**: If you were charged in error (such as a duplicate transaction, technical billing error, or accidental renewal reported promptly), email [contact@atoloa.com](mailto:contact@atoloa.com) within **14 days** of the charge with your organization ID and invoice number. Verified billing errors and duplicate charges will be refunded in full to the original payment method.

Nothing in this section limits any mandatory statutory cancellation, withdrawal, or refund rights granted by applicable local consumer protection law.

### 5.7 Price Changes
We may update subscription or add-on prices from time to time. For existing active paid subscriptions, we will provide at least **30 days' advance notice** (via email or console notification) before any material price increase takes effect at your next renewal cycle.

## 6. Intellectual Property & Client Software License

### 6.1 Platform Ownership
The Platform, its control plane, web console, documentation, designs, and proprietary binaries are owned by Atoloa and protected by intellectual property laws. Except for the limited rights expressly granted in these Terms, all rights are reserved.

### 6.2 Limited License for Client Binaries
Subject to your compliance with these Terms, Atoloa grants you a limited, non-exclusive, non-transferable, revocable license to download, install, and execute `atoloa-agent` and `atoloa-cli` solely on devices and workstations that you own or are authorized to administer, strictly for connecting to and operating the Atoloa Service. Third-party open-source components bundled with the binaries remain governed by their respective open-source licenses.

### 6.3 Trademarks
"Atoloa" and the Atoloa logo are trademarks of Atoloa. You may not use them to imply affiliation, sponsorship, or endorsement without prior written permission.

### 6.4 Customer Content & Processing License
You retain all ownership rights in your device data, telemetry, logs, shadow state, configurations, and other content submitted to or managed through the Service ("Customer Content"). You grant Atoloa a limited, worldwide, royalty-free license solely to host, transmit, store, process, and display Customer Content as necessary to provide, secure, maintain, and support the Service.

### 6.5 Feedback
If you voluntarily provide suggestions, feature requests, or other feedback about the Service, you grant Atoloa a royalty-free, perpetual right to use and incorporate that feedback without restriction or obligation.

## 7. Data Protection, Privacy & Published Proxy Services

- Our collection and handling of personal information are governed by our [Privacy Policy](/privacy/).
- For Customer Content managed within your organization workspace, you act as the Data Controller and Atoloa acts as the Data Processor operating on your documented instructions. Enterprise customers requiring a signed Data Processing Addendum (DPA) may request one via [contact@atoloa.com](mailto:contact@atoloa.com).
- **Opt-in Proxy-Edge Public Links**: When you intentionally publish an internal device HTTP service to a public `*.atoloa.dev` URL or custom Proxy-Edge domain, you are solely responsible for authentication, access control, content legality, and compliance of that exposed service.
- Enterprise on-premises deployments store operational data exclusively on customer-controlled infrastructure.

## 8. Disclaimers, Service Levels & Operational Risk

### 8.1 Service Availability & SLA Carve-Out
Except for the uptime commitments expressly provided for **Business** (99.9% uptime SLA) and **Enterprise** (custom SLA up to 99.95% under a signed agreement), the Service is provided **"as is"** and **"as available"**. To the maximum extent permitted by law, Atoloa disclaims all implied warranties, including merchantability, fitness for a particular purpose, title, non-infringement, and uninterrupted or error-free operation.

### 8.2 Device Management & Rollout Risk
Operations executed on edge or IoT devices through the Platform — including container deployments, software rollouts, shadow/configuration changes, and remote terminal commands — are performed solely at your direction and risk. You are responsible for testing changes on staging or tagged pilot devices first and maintaining independent backups and recovery plans for critical hardware.

### 8.3 AI & MCP Automation Risk
If you connect AI assistants or automated clients to Atoloa's MCP server, you remain solely responsible for configuring permissions, reviewing and approving tool executions (including human-approved write operations on Free and configurable autonomous write policies on Starter and above), and verifying any resulting changes across your fleet.

### 8.4 High-Risk & Life-Safety Exclusion
The Service is **not** designed, certified, or intended for use in hazardous or fail-safe environments where failure or interruption could lead directly to death, personal injury, or severe physical or environmental damage — including nuclear facilities, aircraft navigation or air traffic control, direct life-support or medical devices, autonomous vehicle safety controls, or weapons systems. You agree not to deploy Atoloa in such high-risk environments.

## 9. Limitation of Liability & Indemnification

### 9.1 Limitation of Liability
To the maximum extent permitted by applicable law:
- Neither Atoloa nor its suppliers shall be liable for any indirect, incidental, special, consequential, exemplary, or punitive damages, or for loss of profits, revenue, goodwill, data, or business interruption, even if advised of the possibility of such damages.
- Atoloa's total aggregate liability arising out of or relating to these Terms or the Service in any 12-month period shall not exceed the **total fees actually paid by you to Atoloa during the 12 months immediately preceding the event giving rise to liability**, or **$100 USD** if you are using the Free plan (where applicable law prohibits a zero-liability limit).
- Nothing in these Terms limits or excludes liability for fraud, willful misconduct, or any liability that cannot legally be excluded or limited under applicable law.

### 9.2 Indemnification
You agree to defend, indemnify, and hold harmless Atoloa from and against third-party claims, damages, liabilities, and reasonable legal expenses arising out of: (a) your breach of these Terms or the Acceptable Use Policy; (b) Customer Content or any service you publish via `*.atoloa.dev` or a custom Proxy-Edge domain; or (c) unauthorized access to or operation of third-party devices or networks.

## 10. Changes, Suspension & Termination

### 10.1 Service Evolution
We may update, enhance, or modify Platform features over time. We will provide reasonable advance notice before making material deprecations or backwards-incompatible changes that materially reduce core paid functionality.

### 10.2 Termination & Suspension
- **By You**: You may stop using the Service, cancel a paid subscription via Stripe Billing Portal, or request organization/account deletion at any time.
- **By Atoloa**: We may suspend or terminate your access upon material breach of these Terms, violation of the Acceptable Use Policy, credible security risk, legal requirement, or prolonged non-payment.

### 10.3 Effect of Termination & Data Deletion
Upon termination, your license to use the Service and client binaries ends, and you must disconnect and uninstall `atoloa-agent` from your devices. Unless terminated for unlawful abuse or legal prohibition, you may export available data prior to deletion. Following confirmed deletion of your account or organization, active operational and personal data is removed from production systems within **30 days** (encrypted backups expire on their rolling schedule, and statutory billing records are retained as described in our [Privacy Policy](/privacy/)). Sections 5, 6, 7, 8, 9, 10.3, 11, and 12 survive termination.

## 11. Compliance, Export Controls & General Provisions

- **Export Controls & Sanctions**: You represent that you are not subject to U.S. or international trade sanctions or located in an embargoed jurisdiction, and you will not export, re-export, or use the Service or client binaries in violation of applicable export-control or sanctions laws.
- **Force Majeure**: Neither party is liable for delays or failures in performance (excluding payment obligations) caused by events beyond reasonable control, including natural disasters, armed conflict, widespread telecommunications or internet disruptions, cloud-region outages, or governmental orders.
- **Order of Precedence**: If you have a signed Enterprise agreement or Order Form with Atoloa, its specific terms prevail over these Terms to the extent of any conflict.
- **General**: If any provision is held unenforceable, the remaining provisions stay in effect. Failure to enforce a right is not a waiver. You may not assign these Terms without our written consent, except to a successor in a merger or asset sale; Atoloa may assign these Terms in connection with a corporate reorganization or acquisition.

## 12. Governing Law & Dispute Resolution

These Terms are governed by and construed in accordance with the laws of the **State of Wyoming, United States**, without regard to its conflict-of-laws principles (and excluding the UN Convention on Contracts for the International Sale of Goods).

Before initiating formal proceedings, both parties agree to attempt to resolve any dispute through good-faith negotiation for **30 days** by sending written notice to [contact@atoloa.com](mailto:contact@atoloa.com). If unresolved, any legal action or proceeding arising out of these Terms shall be brought exclusively in the state or federal courts located in the **State of Wyoming, United States**, and you consent to the personal jurisdiction of those courts — except to the extent mandatory applicable consumer or local law entitles you to bring a claim in your local jurisdiction.

## 13. Changes to These Terms & Contact

We may revise these Terms from time to time. Updated Terms will be posted on this page with a revised "Last Updated" date. For material changes affecting active users, we will provide advance notice via email or console notification where practicable. Continued use of the Service after the effective date of updated Terms constitutes acceptance.

If you have questions about these Terms of Service, please contact us:

- Email: [contact@atoloa.com](mailto:contact@atoloa.com)
- Support & Inquiry Directory: [Contact Page](/contact/)
