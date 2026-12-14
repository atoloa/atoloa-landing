---
title: "IoT Device Management"
description: "Provision, organize, and manage your entire IoT fleet from a single platform"
noindex: true  # stale: rewrite pending (STRATEGY.md §4)
build:
  list: never
sitemap:
  disable: true
icon: "devices"
challenges:
  - title: "Manual Provisioning"
    description: "Onboarding new devices requires manual configuration, SSH access, and custom scripts for each device type — a process that does not scale."
  - title: "Fleet Visibility"
    description: "With devices spread across sites and networks, teams lack a unified view of device status, health, and connectivity."
  - title: "Configuration Drift"
    description: "Without centralized state management, devices gradually diverge from their intended configuration, causing unpredictable behavior and outages."
solutions:
  - title: "Claim Token Provisioning"
    description: "Generate claim tokens and let devices self-register. Each device receives mTLS certificates and joins its assigned tenant automatically — no manual SSH or per-device scripting required."
    icon: "token"
  - title: "Real-time Dashboard"
    description: "View every device in your fleet from a single dashboard. Filter by group, status, or tenant. See connectivity, last check-in time, and shadow state at a glance."
    icon: "dashboard"
  - title: "Shadow State Sync"
    description: "Define the desired configuration in the shadow state document. Weave pushes changes to devices and tracks reported state, so you always know whether a device has converged or drifted."
    icon: "sync"
results:
  - value: "Minutes"
    label: "to onboard new devices"
  - value: "100%"
    label: "fleet visibility"
  - value: "Zero"
    label: "configuration drift"
---
