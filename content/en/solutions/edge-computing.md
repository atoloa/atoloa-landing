---
title: "Edge Computing"
description: "Deploy and orchestrate containers and applications at the edge with confidence"
noindex: true  # stale: rewrite pending (STRATEGY.md §4)
build:
  list: never
sitemap:
  disable: true
icon: "edge"
challenges:
  - title: "Distributed Deployment"
    description: "Pushing application updates to hundreds of edge devices across unreliable networks is error-prone and difficult to coordinate."
  - title: "Container Orchestration"
    description: "Managing Docker containers on resource-constrained edge devices requires tooling that Kubernetes was not designed to provide."
  - title: "Version Management"
    description: "Tracking which application version runs on which device — and rolling back when problems arise — is nearly impossible without centralized control."
solutions:
  - title: "Container Management Plugin"
    description: "Manage the full Docker lifecycle on edge devices from the Weave dashboard. Pull images, start containers, view logs, and monitor resource usage without SSH access."
    icon: "container"
  - title: "App Deployment Engine"
    description: "Define applications as deployment targets with versioned configurations. Weave tracks deployment state per device, handles retries over intermittent connections, and reports progress in real time."
    icon: "deploy"
  - title: "Rollout Strategies"
    description: "Choose from rolling, canary, blue-green, or percentage-based rollouts. Pause deployments when error thresholds are hit, inspect individual device status, and roll back with a single action."
    icon: "rollout"
results:
  - value: "4"
    label: "rollout strategies"
  - value: "Zero"
    label: "downtime deployments"
  - value: "Instant"
    label: "rollback capability"
---
