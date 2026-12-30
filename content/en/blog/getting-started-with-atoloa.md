---
title: "Getting Started with Atoloa"
date: 2026-04-01
tags: ["getting-started", "tutorial"]
description: "Learn how to set up Atoloa and connect your first devices."
image: "/images/blog/getting-started.svg"
aliases:
  - "/blog/getting-started-with-weave/"
---

Atoloa is a zero-trust device network and fleet control plane delivered as a managed cloud service. The fastest way to get started is to sign up at [console.atoloa.com](https://console.atoloa.com) — no VPN server required. This guide walks through initial setup and your first device enrollment.

## Sign Up

Head to [console.atoloa.com](https://console.atoloa.com) and sign up with Google or GitHub to create a free account. The free tier includes 10 active devices (archived devices free, P2P direct free), all 6 built-in plugins, and all 38 MCP tools — no credit card required.

## Create Your First Organization

Atoloa is multi-tenant by design. On first sign-in your organization is created automatically, isolated by PostgreSQL row-level security with its own devices, groups, members, and configurations.

## Enroll Your First Device

Navigate to the Devices section and generate a claim token. On your Linux device, run the install command shown in the console as root:

```bash
curl -fsSL https://console.atoloa.com/api/v1/agent/install.sh | CLAIM_TOKEN=<claim-token> sh
```

The installer verifies the checksum, generates a local ML-DSA-65 key, receives a 90-day mTLS certificate, and dials out to register with the control plane. The device then appears online in your dashboard.

## What's Next

With your first device online, you can open a browser terminal, organize fleets, deploy containers to every device with a given tag, and set up telemetry dashboards and alerts. If the device page has no Terminal button, open Plugins and turn on Terminal, Containers, WireGuard, Telemetry and Logs. Check the [full documentation](https://docs.atoloa.com/) for detailed walkthroughs.

To reach a device from your laptop with the command-line tool, create a mesh network first: a new organization has none. If your account has a password, atoloa-cli can forward a local port from your laptop to the device over the private network, for your own SSH client. Accounts created by signing up with Google or GitHub can't use atoloa-cli yet; use the browser terminal.

## On-Premises Deployment (Enterprise)

Need Atoloa to run inside your own infrastructure? On-premises deployment is available for Enterprise customers under a separate agreement. [Contact us](/contact/) to discuss requirements.
