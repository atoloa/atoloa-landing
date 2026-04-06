---
title: "Getting Started with Umoo"
date: 2026-04-01
tags: ["getting-started", "tutorial"]
description: "Learn how to set up Umoo and manage your first IoT devices in minutes."
image: "/images/blog/getting-started.svg"
---

Umoo is an open-source IoT device management platform that you can deploy on your own infrastructure in minutes. This guide walks through the initial setup and your first device enrollment.

## Prerequisites

Before you begin, make sure you have the following installed on your server or workstation:

- **Docker** (20.10 or later) and **Docker Compose** (v2)
- A Linux, macOS, or WSL2 environment
- At least 2 GB of available RAM

## Deploy the Platform

Clone the Umoo repository and start the platform with Docker Compose:

```bash
git clone https://github.com/umoo-yun/umoo.git
cd umoo
docker compose up -d
```

This starts the Umoo API server, PostgreSQL database, and the web dashboard. Once the containers are running, open your browser and navigate to `http://localhost:8080` to access the dashboard.

## Create Your First Tenant

Umoo is multi-tenant by design. Log in with the default admin credentials, then create a new organization. Each organization is a fully isolated tenant with its own devices, groups, users, and configurations.

## Enroll Your First Device

Navigate to the Devices section and generate a claim token. On your edge device, download the Umoo agent binary and run:

```bash
umoo-agent --server https://your-server:8443 --token <claim-token>
```

The agent presents the claim token, receives its mTLS certificates, and registers with the platform. Within seconds, the device appears in your dashboard with its reported state.

## What's Next

With your first device online, you can explore device groups for organizing your fleet, shadow state for pushing configuration, and the monitoring dashboard for real-time telemetry. Check the [full documentation](/docs/guide/getting-started.html) for detailed walkthroughs of every feature.
