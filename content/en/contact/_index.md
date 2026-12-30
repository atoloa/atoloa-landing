---
title: "Contact"
seoTitle: "Contact Atoloa — 15-Min Fleet Pilot, Enterprise, Support & Security"
description: "Book a free 15-min Fleet Delivery Pilot, scope Enterprise or self-hosted on-premises licensing, or reach engineers directly for support, billing, privacy, and security."
eyebrow: "Contact"
heading: 'Talk directly to the <span class="gradient-text">Atoloa engineering team.</span>'
lead: "Whether you are rolling out a multi-customer hardware portal, scoping self-hosted on-premises licensing, or debugging a field device behind CGNAT, you reach engineers directly."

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
  lead: "All inquiries route to contact@atoloa.com — pre-filled subjects below help us prioritize and connect you directly with the right engineer."

channels:
  - id: "pilot"
    featured: true
    icon: "bolt"
    kicker: "Guided Onboarding · Free"
    title: "15-min Fleet Delivery Pilot"
    text: "Shipping edge boxes, robots, or industrial gateways to customers? In a focused 15-minute session our engineers help onboard 5 pilot nodes, set up your first B2B2X Fleet-Scoped customer portal, and test a custom Proxy-Edge domain or SSO login live."
    meta: "Typical response: within 1 business day · No obligation"
    subject: "Atoloa 15-min Fleet Delivery Pilot"
    cta: "Book Fleet Pilot"
    link: { label: "Compare plans", url: "/pricing/" }
  - id: "enterprise"
    icon: "server"
    kicker: "Sales & Self-Hosted"
    title: "Enterprise contracts & on-premises licensing"
    text: "Annual Enterprise plans (1,000+ active devices, 3-year audit retention, 100 custom domains, 20 SIEM sinks, dedicated relay capacity, custom SLA up to 99.95%), invoice billing, DPA, and self-hosted on-premises commercial licensing."
    meta: "Typical response: within 1 business day"
    subject: "Atoloa Enterprise & Self-Hosted Inquiry"
    cta: "Email sales"
    link: { label: "Compare plans", url: "/pricing/" }
  - id: "support"
    icon: "terminal"
    kicker: "Technical Support"
    title: "Fleet, mesh & agent troubleshooting"
    text: "Need help enrolling Linux, OpenWrt/MIPS, Jetson, or macOS nodes, tuning Container Host Security Policies, or connecting MCP AI Ops via OAuth 2.1? Include your Organization ID and agent version."
    meta: "Pro priority & Business / Enterprise SLA tiers routed first"
    subject: "Atoloa Technical Support"
    cta: "Email support"
    link: { label: "Read docs", type: "docs", path: "guide/getting-started" }
  - id: "security"
    icon: "shield"
    kicker: "Security & Abuse"
    title: "Vulnerability disclosure & abuse reports"
    text: "Report security vulnerabilities, certificate or credential issues, or suspected abuse of Atoloa relays or *.atoloa.dev / custom Proxy-Edge domains."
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
  - q: "What happens during the 15-min Fleet Delivery Pilot?"
    a: "We walk through your target hardware and customer isolation requirements, enroll up to 5 pilot nodes together, configure one B2B2X Fleet-Scoped customer portal, and validate Proxy-Edge custom domains or OIDC/SAML SSO."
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

- **Fleet Pilot / Enterprise / Self-Hosted**: expected active device count, number of customer portals, target regions (US, EU, Asia-Pacific, or self-hosted on-premises), required audit retention period, and SSO/SIEM needs.
- **Technical support**: Organization ID (`Settings → General`), `atoloa-agent` / `atoloa-cli` version, target OS/architecture, and a brief description of what you expected vs. observed.
- **Security disclosures**: affected hostname or component, reproduction steps, and potential impact. Please avoid accessing or modifying other tenants' data during testing.
- **Billing & privacy**: your account email, Organization ID, and (for billing) the merchant order number or Stripe invoice ID.
