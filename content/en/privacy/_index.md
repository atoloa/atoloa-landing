---
title: "Privacy Policy"
description: "Atoloa Privacy Policy — what data we collect, sub-processors, multi-region encryption boundaries, retention, and your privacy rights."
layout: "single"
---

**Last Updated: December 17, 2026**

Welcome to Atoloa ("Atoloa", "the Platform", or "we"). This Privacy Policy explains how we collect, use, store, share, and protect personal information when you visit `atoloa.com` or `docs.atoloa.com`, use `console.atoloa.com`, download software from `dl.atoloa.com`, or operate devices through the Atoloa managed service.

## 1. Information We Collect

### 1.1 Account, Organization & Security Data
- **Registration & Profile**: Email address, username, password hash (never stored in plaintext), display name, language, and timezone preferences.
- **OAuth Sign-In (Optional)**: If you sign in via Google or GitHub OAuth, we receive the basic profile fields authorized by that provider (email address, display name, and provider user ID).
- **Organization Data**: Organization name, description, team member roles, invitations, and RBAC permission assignments.
- **Multi-Factor Authentication (MFA)**: Encrypted TOTP secrets and hashed one-time recovery codes.

### 1.2 Billing & Payment Information
- When you subscribe to a paid plan, we store your subscription tier, billing cycle, Stripe customer and subscription identifiers, billing status, and invoice records.
- **Payment Card Details**: Full payment card numbers, CVCs, and bank credentials are collected and processed directly by **Stripe**. Atoloa does not receive or store your full card number or security code.

### 1.3 Contact & Support Communications
- Name, company/organization name, email address, organization ID, and message details you send to `contact@atoloa.com`.

### 1.4 Automatically Collected Network & Technical Information
- **Connection & Request Logs**: IP address, browser type, operating system, API request metadata, error diagnostics, and rate-limiting / abuse-prevention events.
- **Locale & Timezone Initialization**: At registration, we read your browser's language and timezone settings and look up approximate country/region and timezone from your IP address against an **offline GeoIP database (DB-IP City Lite)** hosted on our own servers. Your IP address is never sent to third-party GeoIP APIs.

### 1.5 IoT Device & Fleet Operational Data
- **Device Metadata**: Device name, OS/architecture, agent version, network/WireGuard endpoint addresses, on-device ML-DSA-65 public certificate fingerprint, and online status.
- **Telemetry & Logs**: System metrics (CPU, memory, disk, network) and device logs streamed under your plan's quota and retention window.
- **Shadow State & Rollouts**: Device desired/reported configuration shadows, container states, and rollout records.
- **Remote Access & Audit Records**: Remote terminal session metadata, opt-in `*.atoloa.dev` reverse-proxy grant metadata and byte egress counters, and append-only audit logs for tenant control-plane actions, device secret lookups, plugin configuration updates, proxy grants/revocations, and MCP tool calls.

### 1.6 What We Do Not Collect
- **No full payment card numbers or CVCs** (handled exclusively by Stripe).
- **No plaintext WireGuard mesh payloads**: Device-to-device WireGuard traffic — including packets forwarded through our DERP relays — is end-to-end encrypted with keys held solely on your devices.
- **No third-party GeoIP lookup calls** for user IP addresses.
- **No operational data or cloud analytics from Enterprise on-premises deployments**.

## 2. How We Use Information & Legal Bases

We use the information we collect to:
- Provide, authenticate, operate, and maintain the Platform, device mesh, telemetry, logs, remote terminal, rollouts, and MCP integrations
- Process subscriptions, invoices, proration, and payment lifecycle webhooks via Stripe
- Enforce finite plan quotas, rate limits, and anti-abuse controls (including protecting `*.atoloa.dev` proxy and DERP relay infrastructure)
- Send essential security alerts, billing notifications, and technical support responses
- Detect, investigate, and prevent unauthorized access, fraud, or violations of our [Terms of Service](/terms/)
- Measure aggregate website and product usage to improve reliability and onboarding (see Section 9)
- Comply with legal, tax, and accounting obligations

Where the EU GDPR, UK GDPR, or equivalent privacy law applies, we rely on the following **legal bases** (Article 6):
- **Performance of a contract**: Delivering the managed Service, authenticating accounts, managing devices, and processing billing.
- **Legitimate interests**: Securing infrastructure, preventing abuse and fraud, diagnosing errors, and improving Platform reliability (balanced against your privacy rights).
- **Legal obligation**: Retaining tax/invoice records and responding to valid legal process.
- **Consent**: Where you explicitly opt in (such as optional non-essential cookies where required by local law or optional communications).

## 3. Infrastructure Regions, Encryption Boundaries & Security

### 3.1 Deployment & Regional Architecture
- **Enterprise On-Premises**: All operational and device data stays strictly on your own infrastructure; Atoloa has no access to it.
- **Managed Cloud Control Plane & Storage**: Our primary control plane, PostgreSQL database (isolated per tenant via Row-Level Security / RLS), telemetry store, log store, and audit logs are hosted in the **United States**.
- **Global Edge Transport Nodes**: Edge device connectors, zero-decrypt WireGuard DERP relays, and opt-in `*.atoloa.dev` proxy nodes operate across the **United States, European Union (Frankfurt), and Japan (Tokyo)** to provide low-latency regional routing.

### 3.2 Cryptographic Boundaries & Security Controls
- **Control Plane (mTLS 1.3 + ML-DSA-65)**: Device connections authenticate via mutual TLS 1.3 using on-device ML-DSA-65 private keys and 90-day certificates.
- **WireGuard Mesh & DERP Relays (Zero-Decrypt)**: Peer-to-peer tunnels use Noise/WireGuard keys generated on your devices. Even when traffic traverses our DERP relays behind strict NAT, payloads remain end-to-end encrypted and unreadable by Atoloa.
- **Opt-In `*.atoloa.dev` Reverse Proxy**: If you explicitly create a public HTTPS proxy link for an internal device HTTP service, public HTTPS TLS is terminated transiently at the Atoloa proxy edge to forward HTTP requests into your device's authenticated tunnel. Request and response payloads are streamed transiently in memory and are not stored or logged; only grant metadata and egress byte counters are retained.
- **User & Access Security**: Short-lived JWT access tokens (15 minutes) with HttpOnly/SameSite session cookies and CSRF protection; mandatory TOTP MFA for administrators (and all members on Enterprise); least-privilege RBAC; AEAD-encrypted secrets at rest; and append-only audit logs.

See our [Security](/security/) page for detailed cryptographic and architectural documentation.

## 4. Sub-Processors & Data Sharing

We **never** sell, rent, or trade your personal information, and we do not share personal information for cross-context behavioral advertising.

### 4.1 Infrastructure & Service Sub-Processors
To operate the managed Service, we rely on the following sub-processors under data-protection commitments:

| Sub-processor | Processing Location | Role |
| :--- | :--- | :--- |
| **IONOS** | United States | Primary control plane hosting, PostgreSQL database, telemetry, log, and audit storage |
| **Google Cloud Platform (GCP)** | United States, EU (Frankfurt), Japan (Tokyo) | Multi-region edge device connectors, zero-decrypt DERP relays, and `*.atoloa.dev` proxy nodes |
| **Cloudflare** | Global edge network | DNS, WAF/DDoS protection, R2 client binary distribution (`dl.atoloa.com`), and static docs hosting (`docs.atoloa.com`) |
| **Stripe** | United States / Global | Subscription billing, payment card processing, invoicing, Checkout, and Billing Portal |
| **Resend** | United States (`us-east-1`) | Transactional email delivery (`noreply@atoloa.com`) for invitations, password resets, email verification, quota warnings, and alert notifications |
| **Google & GitHub** *(optional)* | United States / Global | OAuth single sign-on only if you choose to sign in with Google or GitHub |
| **pvuv.ai & Google Analytics / Tag Manager (`GTM-KK7WVSX6`)** | Global | Aggregate first-party web and product analytics (see Section 9; never loaded on Enterprise on-premises) |

### 4.2 Other Disclosures
- **Within Your Organization**: Organization Owners and authorized administrators can view members, device inventories, telemetry, logs, and audit trails within their workspace.
- **Legal Requirements & Safety**: When required by applicable law, subpoena, or court order, or when strictly necessary to prevent imminent harm, fraud, or abuse of the Service.
- **Business Transfers**: In connection with a merger, acquisition, or asset transfer, subject to equivalent privacy protections and advance notice where required.

## 5. International Data Transfers

Because our primary control plane is hosted in the United States and our edge transport nodes operate in the United States, European Union (Frankfurt), and Japan (Tokyo), your information may be transferred to and processed in countries outside your place of residence.

Where personal data originating in the European Economic Area (EEA), United Kingdom, or Switzerland is transferred to jurisdictions without an adequacy decision, Atoloa implements appropriate legal safeguards — such as Standard Contractual Clauses (SCCs) alongside technical encryption and tenant isolation controls. Enterprise customers may request a Data Processing Addendum (DPA) incorporating SCCs via [contact@atoloa.com](mailto:contact@atoloa.com).

## 6. Data Retention & Deletion

- **Account & Organization Data**: Retained for the duration of your active account or organization.
- **Authentication Sessions**: Access tokens expire in 15 minutes; refresh sessions expire after 7 days (or earlier upon sign-out or revocation).
- **Device Telemetry & Logs**: Retained automatically according to your subscription plan (**7 to 365 days** depending on tier), after which expired entries are purged automatically (logs also roll off via ring buffer if monthly volume caps are reached).
- **Audit Logs**: Retained according to your subscription plan (**7 days to 1,095 days / 3 years**).
- **Account / Organization Deletion**: Upon verified deletion request or self-service deletion, active personal and operational data is purged or irreversibly anonymized from production databases within **30 days**. Encrypted disaster-recovery backups expire automatically on their rolling retention cycle (up to an additional 30 days).
- **Statutory Billing & Tax Records**: Invoices, Stripe payment references, and accounting records are retained for up to **7 years** (or longer where required by applicable tax, financial, or anti-fraud laws).

## 7. Security Incident Notification

If Atoloa confirms a security breach resulting in unauthorized access to personal data under our control, we will notify affected organization administrators without undue delay — and within applicable regulatory timelines (such as 72 hours where required under GDPR) — describing the known scope, affected categories of data, and mitigation measures taken.

## 8. Your Privacy Rights

Depending on your jurisdiction (including the EEA/UK under GDPR/UK GDPR and California/US states under CCPA/CPRA and similar laws), you may have the right to:

- **Access** a copy of the personal information we hold about you
- **Correct** inaccurate or incomplete personal information
- **Delete** your personal information and close your account
- **Export / Portability** of your data in a structured, commonly used format
- **Restrict or Object** to certain processing activities (including processing based on legitimate interests)
- **Withdraw Consent** at any time where processing relies on consent
- **Lodge a Complaint** with your local data protection supervisory authority (for EEA, UK, or Swiss residents)
- **Non-Discrimination**: We will never discriminate against you for exercising any statutory privacy right

**California & US State Disclosures**: Atoloa does **not** "sell" personal information and does **not** "share" personal information for cross-context behavioral advertising as defined under the CCPA/CPRA. We honor browser **Global Privacy Control (GPC)** signals.

**Organization-Managed Workspaces**: If you use Atoloa as a member of an employer or customer organization, your organization is the Data Controller for workspace operational data; please direct workspace data requests to your Organization Owner, and we will assist them promptly.

**How to Exercise Rights**: Email [contact@atoloa.com](mailto:contact@atoloa.com). To protect your account, we may verify your identity before fulfilling a request. We respond to verifiable requests within **30 days** (or any shorter period mandated by local law).

## 9. Cookies & Analytics

- **Essential Console Cookies (`console.atoloa.com`)**: Strictly necessary HttpOnly session cookies, CSRF protection tokens, and local storage for UI preferences (language, timezone, theme).
- **Stripe Checkout & Billing Portal Cookies**: When you open Stripe Checkout or Stripe Billing Portal to subscribe or manage payment methods, **Stripe** sets strictly necessary security and fraud-prevention cookies governed by Stripe's privacy policy.
- **Web & Product Analytics (`atoloa.com`, `docs.atoloa.com`, `console.atoloa.com`)**: We use **pvuv.ai** (`analytics.auto7lab.com/f.js` reporting to `in-analytics.auto7lab.com`, with mobile motion sensors and ad scripts disabled) and **Google Analytics 4** (loaded via Google Tag `GTM-KK7WVSX6`) with first-party analytics cookies (such as `_pv_*` and `_ga`) to measure aggregate traffic, onboarding funnels, and feature usage. On `console.atoloa.com`, token-bearing authentication URLs (OAuth callbacks, password resets, invitations, email verification) and personal identifiers are excluded from analytics events, and Enterprise on-premises deployments never load cloud analytics. We honor browser **Global Privacy Control (GPC)** signals for `pvuv.ai`, do not use advertising cookies or cross-site ad retargeting, and you may block analytics cookies at any time via browser settings or content blockers.

## 10. Children's Privacy

The Platform is not intended for individuals under 16 years of age, and we do not knowingly collect personal information from minors. If you believe a minor has provided personal information to us, please email [contact@atoloa.com](mailto:contact@atoloa.com) and we will delete it promptly.

## 11. Policy Updates

We may update this Privacy Policy periodically to reflect service, infrastructure, or legal changes. Revised policies will be published on this page with an updated "Last Updated" date. For material changes affecting active users, we will provide advance notice via email or console notification.

## 12. Contact Us

For privacy questions, data-subject requests, sub-processor inquiries, or DPA requests:

- Email: [contact@atoloa.com](mailto:contact@atoloa.com)
- Full Contact Directory: [Contact Page](/contact/)
- Security Architecture: [Security Overview](/security/)
