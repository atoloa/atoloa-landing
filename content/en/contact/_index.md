---
title: "Contact"
seoTitle: "Contact Atoloa — Enterprise Sales, Support & Security"
description: "Reach the Atoloa team for Enterprise annual contracts, on-premises deployments, technical support, billing, privacy requests, and security disclosures."
eyebrow: "Contact"
heading: 'Talk directly to the <span class="gradient-text">Atoloa team.</span>'
lead: "Whether you are scoping an Enterprise deployment, troubleshooting a device behind NAT, or submitting a privacy or security inquiry, you will reach engineers directly."

glance:
  title: "Direct contact"
  rows:
    - { label: "Email", text: "[contact@atoloa.com](mailto:contact@atoloa.com)" }
    - { label: "Languages", text: "English & 中文" }
    - { label: "Documentation", text: "[docs.atoloa.com](https://docs.atoloa.com/)" }
    - { label: "Console", text: "[console.atoloa.com](https://console.atoloa.com/)" }
    - { label: "Security", text: "Coordinated disclosure via [contact@atoloa.com](mailto:contact@atoloa.com)" }

channelsIntro:
  eyebrow: "Channels"
  title: "Choose the right path"
  lead: "All inquiries route to contact@atoloa.com — pre-filled subjects below help us prioritize and route directly to the right engineer."

channels:
  - id: "enterprise"
    icon: "server"
    kicker: "Sales & Enterprise"
    title: "Enterprise contracts & on-premises"
    text: "Annual Enterprise plans (1,000+ devices, 3-year audit retention, dedicated relay capacity, custom SLA up to 99.95%), invoice billing, DPA, and self-hosted on-premises licensing."
    meta: "Typical response: within 1 business day"
    subject: "Atoloa Enterprise Inquiry"
    cta: "Email sales"
    link: { label: "Compare plans", url: "/pricing/" }
  - id: "support"
    icon: "terminal"
    kicker: "Technical Support"
    title: "Fleet, mesh & agent troubleshooting"
    text: "Need help enrolling Linux, OpenWrt/MIPS, or macOS nodes, configuring WireGuard MeshCore, or setting up MCP AI Ops? Reach out with your Organization ID and agent version."
    meta: "Priority & Business/Enterprise SLA tiers routed first"
    subject: "Atoloa Technical Support"
    cta: "Email support"
    link: { label: "Read docs", type: "docs", path: "guide/getting-started" }
  - id: "security"
    icon: "shield"
    kicker: "Security & Abuse"
    title: "Vulnerability disclosure & abuse reports"
    text: "Report security vulnerabilities, certificate or credential issues, or suspected abuse of Atoloa relays or *.atoloa.dev public reverse-proxy links."
    meta: "Coordinated disclosure · Security reports prioritized"
    subject: "[Security] Atoloa Report"
    cta: "Report security issue"
    link: { label: "Security controls", url: "/security/" }
  - id: "billing-privacy"
    icon: "lock"
    kicker: "Billing, Privacy & Legal"
    title: "Invoices, GDPR/CCPA & legal requests"
    text: "Questions about Stripe billing, duplicate-charge refunds, tax receipts, Data Processing Agreements (DPA), or account data export and deletion requests."
    meta: "Privacy requests handled within 30 days"
    subject: "Atoloa Billing / Privacy Request"
    cta: "Email billing & privacy"
    link: { label: "Privacy Policy", url: "/privacy/" }

faq:
  - q: "What should I include in a technical support email?"
    a: "Include your Organization ID (visible under Settings → General in the console), the affected device OS/architecture (e.g. linux/arm64, OpenWrt mipsle), `atoloa-agent --version` output, and relevant log lines or timestamps."
  - q: "How do I manage or cancel a paid Stripe subscription?"
    a: "Organization administrators can upgrade, switch billing periods, download invoices, update cards, or cancel at period end directly inside **Usage & Billing → Manage in Stripe** at [console.atoloa.com](https://console.atoloa.com/billing). Email us if you need invoice billing or a duplicate-charge review."
  - q: "How do I request data export or account deletion?"
    a: "Send an email from your registered account address to [contact@atoloa.com](mailto:contact@atoloa.com) with your Organization ID. We verify ownership and fulfill export or deletion requests within 30 days in line with our [Privacy Policy](/privacy/)."
  - q: "Do you offer a Data Processing Agreement (DPA) or security questionnaire?"
    a: "Yes. Enterprise customers can request a signed DPA and architecture documentation via [contact@atoloa.com](mailto:contact@atoloa.com). Public controls are documented on our [Security](/security/) page."
---

## Before you email

To help us resolve your inquiry on the first reply, include whichever details apply:

- **Enterprise & quoting**: expected device count, target regions (US, EU, Asia-Pacific, or self-hosted on-premises), required audit retention period, and SLA target.
- **Technical support**: Organization ID (`Settings → General`), `atoloa-agent` / `atoloa-cli` version, target OS/architecture, and a brief description of what you expected vs. observed.
- **Security disclosures**: affected hostname or component, reproduction steps, and potential impact. Please avoid accessing or modifying other tenants' data during testing.
- **Billing & privacy**: your account email, Organization ID, and (for billing) the merchant order number or Stripe invoice ID.
