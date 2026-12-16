---
title: "Atoloa vs Tailscale"
linkTitle: "Atoloa vs Tailscale"
seoTitle: "Atoloa vs Tailscale: A Mesh VPN, or a Mesh VPN Plus Device Operations"
description: "Atoloa and Tailscale both connect machines over WireGuard through NAT. Tailscale is the more complete VPN for people's laptops and phones; Atoloa adds a terminal, rollouts, telemetry and alerts for the machines you run. Compared feature by feature, with sources."
icon: "mesh"
weight: 1
eyebrow: "Atoloa vs Tailscale"
heading: 'Atoloa vs Tailscale: <span class="gradient-text">the same kind of network, a different job</span>'
lead: "Both connect your machines over WireGuard through NAT and fall back to relays when a direct path fails. Tailscale is built around people and their devices: apps on every platform, MagicDNS, access policies and enterprise identity-provider sign-in. Atoloa is built around the machines you operate: the network comes with a terminal, rollouts, telemetry and alerts."
checked: 2026-12-10

glance:
  title: "At a glance"
  rows:
    - { label: "The network", verdict: "Same", side: "even", text: "WireGuard through NAT, relays when a direct path fails" }
    - { label: "Apps for people", verdict: "Tailscale", side: "them", text: "Clients on every major platform; Atoloa's are in development" }
    - { label: "Names and policy", verdict: "Tailscale", side: "them", text: "MagicDNS, ACLs and grants, identity-provider sign-in" }
    - { label: "Operating machines", verdict: "Atoloa", side: "us", text: "Terminal, rollouts, telemetry, logs and alerts" }
    - { label: "Pricing", verdict: "Different", side: "even", text: "Atoloa per device; Tailscale per user" }

pillars:
  eyebrow: "Which one fits"
  title: "Choose by what is on the network"
  lead: "The two overlap on the network itself. They differ in who the network is for."
  items:
    - icon: "laptop"
      size: "wide"
      title: "Tailscale fits better when…"
      text: "…the network is mainly for people and the laptops and phones they carry."
      points:
        - "Everyone needs an app today: Tailscale has clients for macOS, Windows, Linux, iOS, Android and more"
        - "You want devices reachable by name (MagicDNS) and access written as a policy of ACLs or grants"
        - "People should sign in through your enterprise identity provider, such as Microsoft Entra ID, Okta, OneLogin or custom OIDC"
    - icon: "server"
      size: "wide"
      title: "Atoloa fits better when…"
      text: "…the network is for machines you operate: servers, gateways, AI hosts and devices in the field."
      points:
        - "You want a browser terminal, health-gated container rollouts, telemetry, logs and alerts next to the network"
        - "Machines enroll unattended with claim or fleet tokens, and buffer telemetry and logs through outages"
        - "Your bill should follow the number of machines, not the number of people"

compare:
  eyebrow: "Side by side"
  title: "Atoloa and Tailscale, feature by feature"
  lead: "What Tailscale offers comes from Tailscale's own pages; the sources and the date they were checked are listed at the end of this page."
  us: 1
  columns: ["", "Atoloa", "Tailscale"]
  rows:
    - label: "WireGuard mesh through NAT, with relays when a direct path fails"
      cells: ["yes", "yes"]
    - label: "Relays run by the vendor, nothing to host"
      cells: ["yes", "yes"]
    - label: "Apps for laptops and phones"
      cells: ["In development; today the browser console, and `atoloa-cli` on Linux and macOS", "macOS, Windows, Linux, iOS, Android and more"]
    - label: "How people sign in"
      cells: ["Atoloa account or Google / GitHub sign-in; two-factor authentication required for admins; enterprise IdP single sign-on (OIDC/SAML) not available yet", "Through an identity provider (Google, Microsoft, GitHub, Apple, Okta, OneLogin or OIDC); there are no Tailscale passwords"]
    - label: "Automatic DNS names (MagicDNS)"
      cells: ["no", "yes"]
    - label: "Network access policy"
      cells: ["Roles for people; each device opens ports to the mesh one by one (advanced)", "ACLs and grants in a policy file, with tags"]
    - label: "Unattended enrollment"
      cells: ["Claim and fleet enrollment tokens", "Auth keys"]
    - label: "Terminal in the browser"
      cells: ["From any browser, by role, over the agent's outbound connection", "An SSH console in the admin console, for admins, on machines set up for Tailscale SSH"]
    - label: "Share a local web service at a public address"
      cells: ["Public reverse proxy: random HTTPS link (preset, custom up to 365d, or permanent), revocable anytime, included on Free", "Funnel publishes it to anyone; Serve shares it inside your tailnet"]
    - label: "Deploy containers with health-gated rollouts"
      cells: ["yes", "Not on Tailscale's feature list; the Tailscale client can update itself"]
    - label: "Device telemetry, logs and alerts"
      cells: ["CPU, memory, disk and network (30s default; 60s min on Free, down to 10s on Pro+); journald and file logs; alerts to email, Slack or webhooks", "Network metrics, flow logs and audit logs; webhooks for tailnet events"]
    - label: "Pricing model"
      cells: ["Per device: Free for 5 devices; Plus {price:plus:month}/mo (15 devices, 2 seats); Starter {price:starter:month}/mo (25 devices, 5 seats)", "Per user (seat): user devices unlimited; tagged servers and devices beyond an included number are charged each"]
  link:
    path: "/solutions/mesh-networking"
    text: "Atoloa's mesh networking in detail"

sources:
  - { title: "Tailscale pricing", url: "https://tailscale.com/pricing" }
  - { title: "Tailscale: install on each platform", url: "https://tailscale.com/docs/install" }
  - { title: "Tailscale: supported identity providers", url: "https://tailscale.com/docs/integrations/identity" }
  - { title: "Tailscale: MagicDNS", url: "https://tailscale.com/docs/features/magicdns" }
  - { title: "Tailscale: access control with ACLs", url: "https://tailscale.com/docs/features/access-control/acls" }
  - { title: "Tailscale: grants", url: "https://tailscale.com/docs/features/access-control/grants" }
  - { title: "Tailscale: auth keys", url: "https://tailscale.com/docs/features/access-control/auth-keys" }
  - { title: "Tailscale SSH Console", url: "https://tailscale.com/docs/features/tailscale-ssh/tailscale-ssh-console" }
  - { title: "Tailscale: client metrics", url: "https://tailscale.com/docs/reference/tailscale-client-metrics" }
  - { title: "Tailscale: network flow logs", url: "https://tailscale.com/docs/features/logging/network-flow-logs" }
  - { title: "Tailscale: configuration audit logs", url: "https://tailscale.com/docs/features/logging/audit-logging" }
  - { title: "Tailscale: webhooks", url: "https://tailscale.com/docs/features/webhooks" }
  - { title: "Tailscale: DERP relay servers", url: "https://tailscale.com/docs/reference/derp-servers" }
  - { title: "Tailscale: peer relays", url: "https://tailscale.com/docs/features/peer-relay" }
  - { title: "Tailscale Funnel", url: "https://tailscale.com/docs/features/tailscale-funnel" }
  - { title: "Tailscale: custom coordination servers (Headscale)", url: "https://tailscale.com/docs/how-to/set-up-custom-coordination-server" }
  - { title: "Tailscale: exit nodes", url: "https://tailscale.com/docs/features/exit-nodes" }

faq:
  - q: "Should I switch from Tailscale to Atoloa?"
    a: "Switch if your network is mostly machines you operate and you would otherwise add separate tools for terminal access, rollouts and monitoring. Stay with Tailscale if it is mainly a VPN for people's laptops and phones: Atoloa's desktop and mobile apps are still in development. See [Atoloa as a Tailscale alternative](/solutions/mesh-networking/)."
  - q: "Does Atoloa use Tailscale?"
    a: "Not the service: Atoloa runs its own control plane and relays, and you don't need a Tailscale account. Its network engine does build on open-source components that Tailscale publishes — wireguard-go and the NAT-traversal code — which is why the two networks behave alike."
  - q: "Does Atoloa have MagicDNS or exit nodes?"
    a: "Atoloa supports exit nodes (`0.0.0.0/0` and `::/0`) on its WireGuard mesh, controlled per network and peer in the console. It does not yet offer OS-level automatic DNS name resolution (MagicDNS) — you reference devices by name inside the console and `atoloa-cli`. If you need MagicDNS across every laptop and phone today, Tailscale is the better choice."
  - q: "Does Atoloa support enterprise single sign-on, such as Okta or Microsoft Entra ID?"
    a: "Not yet: Google and GitHub sign-in are supported today, while enterprise single sign-on (Okta, Microsoft Entra ID, custom OIDC/SAML) is not available yet, and two-factor authentication is required for admins. Tailscale works the other way round — every sign-in goes through an identity provider, and it keeps no passwords of its own."
  - q: "Can I self-host Atoloa, the way people self-host Headscale?"
    a: "Atoloa is a managed service; on-premises deployment is available to Enterprise customers under a separate agreement. Tailscale's own coordination server is closed source. Headscale is an independent, community-maintained implementation of it, which Tailscale documents but doesn't support as part of its product."
  - q: "How does pricing compare?"
    a: "Tailscale charges per user (seat): people's own devices are unlimited, and machines you tag as resources — servers and the like — are counted separately beyond an included number. Atoloa charges per device, with members included in each plan: Free covers 5 devices and 2 members, Plus starts at {price:plus:month} a month for 15 devices and 2 seats, and Starter is {price:starter:month} a month for 25 devices and 5 seats. If the network is all you need, compare on your own numbers; Atoloa's price also covers the terminal, rollouts, telemetry and alerts."
---

## The short version

Tailscale and Atoloa build the same kind of network: WireGuard between your
machines, hole punching through NAT and CGNAT, and relays when a direct path
fails. Neither asks you to run a server.

Tailscale is the more complete VPN for people. It has apps on every major
platform, names for every device, a policy language for access, and sign-in
through your identity provider.

Atoloa is narrower as a VPN today, but it also operates the machines on the
network: a terminal in any browser, container rollouts gated by
health checks, telemetry, logs and alerts, under one set of roles and one
audit log of control-plane changes.

## Where Tailscale is ahead

- **Apps.** Clients for macOS, Windows, Linux, iOS, Android and more. Atoloa's
  desktop and mobile apps are in development; today you work from the browser
  console, and from Linux and macOS with `atoloa-cli`.
- **Names.** MagicDNS gives every device a name. Atoloa has no automatic name
  resolution yet.
- **Policy.** ACLs and grants in a policy file, with tags. Atoloa gives people
  roles, and each device opens its ports to the mesh one by one.
- **Enterprise identity.** Sign-in goes through your enterprise identity provider.
  Atoloa supports Atoloa accounts plus Google and GitHub sign-in with mandatory
  admin MFA; enterprise BYO-IdP single sign-on is not available yet.
- **More network features.** Peer relays let your own devices relay traffic
  for others, and Serve shares HTTPS services inside your tailnet with automatic
  certificates.

## What Atoloa adds

- **A terminal from any browser,** over the agent's outbound connection, with
  no SSH setup on the device.
- **App rollouts.** Container images released in batches or as a
  canary, each batch gated by TCP or HTTP health checks on the device.
- **Telemetry, logs and alerts.** Configurable CPU, memory, disk and network
  telemetry (30s default; 60s min on Free, down to 10s on Pro+); journald and
  file logs with live tail; dashboards; alerts to email, Slack or webhooks when
  a device goes offline or a disk fills up.
- **Fleet plumbing.** One-time claim tokens and reusable fleet tokens, device
  groups, desired and reported state, a 32 MiB buffer that keeps telemetry
  and logs through an outage, and a 180-second watchdog that restores the
  previous agent if an upgrade fails.

## Using both

Because the two overlap only on the network, a team can keep Tailscale for
people's laptops and phones and use Atoloa for the machines it operates.
