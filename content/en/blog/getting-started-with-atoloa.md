---
title: "Getting Started with Atoloa"
date: 2026-04-01
tags: ["getting-started", "tutorial"]
description: "Learn how to set up Atoloa and connect your first devices in minutes."
image: "/images/blog/getting-started.svg"
aliases:
  - "/blog/getting-started-with-weave/"
---

Atoloa is a zero-trust device network and fleet control plane delivered as a managed cloud service. The fastest way to get started is to sign up at [console.atoloa.com](https://console.atoloa.com) — no VPN server required. This guide walks through initial setup and your first device enrollment.

## Sign Up

Head to [console.atoloa.com](https://console.atoloa.com) and create a free account. The free tier includes 5 devices and core fleet operations — no credit card required.

## Create Your First Organization

Atoloa is multi-tenant by design. On first sign-in your organization is created automatically, isolated by PostgreSQL row-level security with its own devices, groups, members, and configurations.

## Enroll Your First Device

Navigate to the Devices section and generate a claim token. On your Linux device, run the install command shown in the console:

```bash
curl -fsSL https://console.atoloa.com/api/v1/agent/install.sh | CLAIM_TOKEN=<claim-token> sh
```

The installer verifies the checksum, generates a local post-quantum ML-DSA-65 key, receives a 90-day mTLS certificate, and dials out to register with the control plane. Within seconds, the device appears online in your dashboard.

## What's Next

With your first device online, you can open a browser terminal, organize fleets, push container or script rollouts with health checks, and set up telemetry dashboards and alerts. Check the [full documentation](https://console.atoloa.com/docs/en/) for detailed walkthroughs.

## On-Premises Deployment (Enterprise)

Need Atoloa to run inside your own infrastructure? On-premises deployment is available for Enterprise customers under a separate agreement. [Contact us](/contact/) to discuss requirements.
