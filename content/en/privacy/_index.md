---
title: "Privacy Policy"
description: "Atoloa Privacy Policy"
layout: "single"
---

**Last Updated: December 16, 2026**

Welcome to Atoloa ("the Platform" or "we"). We value your privacy. This Privacy Policy explains how we collect, use, store, and protect your personal information.

## 1. Information We Collect

### 1.1 Information You Provide
- **Account information**: Email address, username, and password during registration, or basic profile details (email, display name, provider user ID) when signing in via Google or GitHub OAuth
- **Contact information**: Name, company name, and contact details submitted via forms or email
- **Payment information**: Billing details for paid services (processed by third-party payment providers)

### 1.2 Automatically Collected Information
- **Device & network information**: Browser type, operating system, IP address, device identifiers
- **Locale & timezone defaults**: At registration, we read your browser language/timezone settings and look up approximate country/timezone from your IP address against an offline GeoIP database on our servers (your IP is not sent to third-party GeoIP APIs) to initialize your account language and timezone preferences
- **Usage data**: Page views, feature usage frequency, activity logs
- **Log data**: Server logs, error reports, performance metrics

### 1.3 IoT Device Data
- **Device metadata**: Device name, firmware version, network address, online status
- **Telemetry data**: CPU, memory, disk, and network performance metrics
- **Shadow state**: Device configuration and reported state data

## 2. How We Use Information

We use collected information to:

- Provide, maintain, and improve the Platform's features and services
- Process your registration, authentication, and account management
- Manage and monitor your IoT device fleet
- Send service notifications, security alerts, and technical support communications
- Analyze usage patterns to improve user experience
- Comply with legal and regulatory requirements

## 3. Data Storage & Security

### 3.1 Storage
- **Enterprise on-premises deployments**: Data is stored on your own infrastructure — we do not access or store your data
- **Managed service**: When using our managed service, device registration information is stored on our platform; device telemetry, business data, and other content remain under your control
- PostgreSQL Row-Level Security (RLS) enforces tenant data isolation

### 3.2 Security Measures
- Mutual TLS 1.3 (mTLS) with on-device ML-DSA-65 certificates for device communication
- Short-lived JWT and HttpOnly session cookie authentication for users, with mandatory TOTP MFA for administrators
- TLS/HTTPS encryption for all API communications
- Role-Based Access Control (RBAC) with least-privilege enforcement
- Append-only audit logs for tenant control-plane changes, device secret lookups, plugin configuration updates, public reverse-proxy grants/revocations, and MCP tool calls

## 4. Data Sharing

We do not sell, rent, or trade your personal information. Exceptions include:

- **With your consent**: When you explicitly authorize sharing
- **Service providers**: Necessary sharing with partners who assist in providing services
- **Legal requirements**: When required by law or government authority
- **Safety**: To protect the rights and safety of the Platform, users, or the public

## 5. Data Retention

- Account data is retained for the duration of your active account
- Device telemetry and log data are retained and cleaned automatically according to your subscription plan (7 to 365 days depending on tier)
- Audit logs are retained according to your subscription plan (7 days to 3 years)
- After account deletion, we will delete or anonymize your personal data within a reasonable timeframe

## 6. Your Rights

You have the right to:

- **Access** your personal information
- **Correct** inaccurate personal information
- **Delete** your personal information and account
- **Export** your data
- **Withdraw** consent to data processing

To exercise these rights, contact us at: contact@atoloa.com

## 7. Cookies & Analytics

- **Essential console cookies (`console.atoloa.com`)**: Uses strictly essential cookies and local storage to maintain authenticated sessions, protect against CSRF, and remember UI preferences (language, timezone, theme).
- **Product & web analytics (`atoloa.com`, `docs.atoloa.com`, `console.atoloa.com`)**: Use **pvuv.ai** (`analytics.auto7lab.com/f.js` reporting to `in-analytics.auto7lab.com`, with mobile motion sensors and ad scripts disabled) and **Google Analytics 4** (loaded via Google Tag `GTM-KK7WVSX6`) to measure aggregate traffic, onboarding flows, and feature usage using first-party analytics cookies (such as `_pv_*` and `_ga`). On `console.atoloa.com`, token-bearing authentication URLs (OAuth callbacks, password resets, invitations, email verification) and personal identifiers are excluded from analytics events, and self-hosted enterprise deployments never load cloud analytics. We honor browser **Global Privacy Control (GPC)** signals for `pvuv.ai`, do not use advertising cookies or cross-site ad retargeting, and you can block analytics cookies at any time using your browser settings or content blockers.

## 8. Children's Privacy

The Platform is not intended for individuals under 16 years of age. We do not knowingly collect personal information from minors.

## 9. Policy Updates

We may update this Privacy Policy from time to time. Updated policies will be posted on this page with a revised "Last Updated" date. We will notify you of significant changes via email or platform notification.

## 10. Contact Us

If you have questions about this Privacy Policy:

- Email: contact@atoloa.com
