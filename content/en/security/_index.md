---
title: "Security"
description: "Enterprise-grade security built into every layer"
layout: "single"
sections:
  - title: "Device Authentication"
    icon: "shield"
    desc: "Every device authenticates with mutual TLS certificates issued during provisioning. The platform verifies the full certificate chain on every connection, ensuring only legitimately provisioned devices can communicate with the API. No shared secrets, no passwords, no API keys stored on devices."
  - title: "Tenant Isolation"
    icon: "lock"
    desc: "PostgreSQL Row-Level Security enforces complete data isolation between tenants at the database layer. Every query is automatically scoped to the caller's tenant context, making cross-tenant data access structurally impossible — even in the presence of application-level bugs."
  - title: "Access Control"
    icon: "users"
    desc: "Role-based access control with four hierarchy levels — Platform Admin, Org Admin, Project Manager, and Viewer. Every API endpoint enforces permission checks based on the caller's role and tenant membership. API keys with configurable scopes provide secure programmatic access."
  - title: "Audit Trail"
    icon: "log"
    desc: "Immutable audit log records every administrative action with actor identity, action type, target resource, and timestamp. Terminal sessions, device operations, configuration changes, and user management events are all captured for compliance and forensic analysis."
---
