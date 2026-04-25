---
title: "Getting Started with Weave"
date: 2026-04-01
tags: ["getting-started", "tutorial"]
description: "Learn how to set up Weave and manage your first IoT devices in minutes."
image: "/images/blog/getting-started.svg"
---

Weave is an enterprise IoT device management platform delivered as a managed cloud service. The fastest way to get started is to sign up at [console.weave.yun](https://console.weave.yun) — no installation required. This guide walks through the initial setup and your first device enrollment.

## Sign Up

Head to [console.weave.yun](https://console.weave.yun) and create a free account. The free tier includes up to 5 devices and all core features — no credit card required.

## Create Your First Tenant

Weave is multi-tenant by design. After signing up, create a new organization. Each organization is a fully isolated tenant with its own devices, groups, users, and configurations.

## Enroll Your First Device

Navigate to the Devices section and generate a claim token. On your edge device, download the Weave agent binary and run:

```bash
weave-agent --server https://console.weave.yun:8443 --token <claim-token>
```

The agent presents the claim token, receives its mTLS certificates, and registers with the platform. Within seconds, the device appears in your dashboard with its reported state.

## What's Next

With your first device online, you can explore device groups for organizing your fleet, shadow state for pushing configuration, and the monitoring dashboard for real-time telemetry. Check the [full documentation](/docs/guide/getting-started.html) for detailed walkthroughs of every feature.

## On-Premises Deployment (Enterprise)

Need Weave to run inside your own network? On-premises deployment is available for Enterprise customers. [Contact us](/contact/) to discuss requirements and licensing.
