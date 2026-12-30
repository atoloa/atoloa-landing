---
title: "Secure remote access for AI agents"
linkTitle: "AI agents"
seoTitle: "AI Agent Remote Access — OpenClaw, Ollama & MCP | Atoloa"
description: "Run OpenClaw, Hermes Agent, Ollama, and ComfyUI with zero open ports. Recorded browser terminal, SSO Proxy-Edge, alerts, and 38 MCP tools free for 10 nodes."
icon: "ai"
weight: 2
date: 2026-09-15
lastmod: 2026-12-30
eyebrow: "AI agents & MCP AI Ops"
heading: 'Your AI agents, reachable from anywhere. <span class="gradient-text">Off the public internet.</span>'
lead: "OpenClaw, Hermes Agent, Ollama and ComfyUI are happiest on a machine you control — a Mac mini, a GPU box, a Raspberry Pi, or a VPS. Atoloa lets you operate that host from any browser with recorded terminals and 38 Model Context Protocol (MCP) tools — without exposing its gateway, model API, or dashboard to the internet."
heroCTA:
  secondary:
    text: "How it works"
    url: "#how-it-works"

glance:
  title: "At a glance"
  rows:
    - { label: "Runs with", text: "OpenClaw, Hermes Agent, Ollama, ComfyUI on Linux, macOS, and Windows" }
    - { label: "Open ports", text: "None on the public internet (outbound-only mTLS 1.3)" }
    - { label: "From any browser", text: "Recorded `asciicast v2` terminal, live logs, telemetry, container restarts" }
    - { label: "Web dashboards", text: "Publish SSO- or email-allowlist-gated Proxy-Edge HTTPS links (temp ≤24h on Free, permanent from Starter; custom device domains from Pro+), or forward the port with `atoloa-cli`." }
    - { label: "Free plan", text: "10 active devices (archived free) and 6 personal machines — all 38 MCP tools included" }

problem:
  eyebrow: "The problem"
  title: "Self-hosted agents need a front door that only you can open"
  lead: "An agent that reads your mail, runs shell commands and holds API keys is the last thing you want on a public address. Yet the usual ways to reach it from your phone or laptop do exactly that."
  items:
    - kicker: "Exposed"
      title: "Port forwards publish the gateway"
      text: "Forwarding a port, or pointing a public tunnel at the agent's web UI, makes it reachable by anyone who finds the address — and agent gateways are worth finding."
    - kicker: "Unreachable"
      title: "No public IP at home"
      text: "Behind CGNAT, Starlink or 4G there is often no port to forward at all, and a box at home or in the office simply can't be reached from outside."
    - kicker: "Blind"
      title: "You find out it's down when it doesn't answer"
      text: "A full disk, a crashed container or a stuck update stays invisible until the agent stops replying — usually when you're away from the machine."
  answer: "Atoloa's agent only dials out, and gives you recorded browser terminals, live logs, metrics, default alerts, and 38 approval-gated MCP tools — with zero inbound ports opened."

pillars:
  eyebrow: "What you get"
  title: "Operate the machine your agent runs on — from anywhere"
  lead: "Install one agent next to OpenClaw, Hermes Agent, Ollama or ComfyUI on Linux, macOS, or Windows. It only makes outbound connections, works behind any NAT, and opens no inbound port."
  items:
    - icon: "terminal"
      size: "wide"
      title: "A recorded terminal in any browser"
      text: "Open a shell on the host from your laptop or phone browser — check the agent's status, pull a model, watch the disk — over the agent's outbound mTLS connection, automatically recorded as compressed `asciicast v2`."
      points:
        - "No SSH port, no public IP, no VPN app needed for the browser terminal"
        - "Access is granted by role and every session is recorded for audit replay (7 days to 3 years by plan)"
        - "To open Open WebUI or another web UI, publish an SSO-gated Proxy-Edge HTTPS link or forward its port with `atoloa-cli` (sign in via browser OAuth with Google/GitHub, `--email`, or `--api-key`)"
    - icon: "chart"
      size: "wide"
      title: "Logs, metrics, 32 MiB spool & built-in alerts"
      text: "Tail journald and log files live with a 32 MiB on-disk offline spool, watch CPU, memory, disk and network telemetry (shortest interval: 60s on Free, 30s on Starter, 10s from Pro), and rely on built-in default alert rules (offline, CPU, memory, disk) sent to email, Slack, or webhooks."
    - icon: "box"
      title: "Containers and updates"
      text: "Start, stop and restart containers on Linux (or macOS with `DOCKER_HOST`). Deploy to a fleet or device tag: each device pulls the new image before stopping the old container and restarts the old one if startup fails. Dual-enforced tenant & app Host Security Policies guard `/dev` and bind mounts. Note that batch dwell and fleet-wide auto-rollback toggles are not yet exposed in the console UI, so verify results on target devices."
    - icon: "ai"
      title: "Let your assistant help via Model Context Protocol (MCP)"
      text: "Atoloa's built-in **Model Context Protocol (MCP)** server (`/api/v1/mcp`) lets Claude Code, Cursor, and other MCP clients inspect and operate devices over OAuth 2.1 (RFC 9728). All 38 built-in tools ship on every plan including Free: on **Free**, all mutating actions — **including API-key calls** — are hard-locked behind the console human approval queue (`map_...`). **Starter and above** unlock configurable autonomous write policies (where API-key clients bypass approval by default unless configured otherwise). PromQL queries are scoped to your tenant/fleet and every tool call lands in the append-only audit log (streamable to SIEM on Business+)."
    - icon: "mesh"
      title: "Reach the model API over MeshCore"
      text: "Need Ollama's API from your macOS, Linux, or Windows laptop? New workspaces auto-provision a Default Mesh (direct P2P traffic is 100% free) — sign in with `atoloa-cli login --server https://api.atoloa.com` and forward port 11434 privately."

how:
  eyebrow: "How it works"
  title: "Three steps to a private, reachable AI host"
  steps:
    - title: "Install the agent on the AI host"
      text: "On the Linux box, Raspberry Pi, Mac mini, or VPS that runs your agent or models, run the install command from the console (Windows hosts use `install.ps1`). New workspaces automatically enable all 6 built-in plugins and provision a `Default Mesh` — zero router rules required."
      codeTitle: "ai host · root"
      code:
        - '<span class="p">$</span> curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | <span class="nowrap">CLAIM_TOKEN=<span class="s">&lt;token&gt;</span> sh</span>'
    - title: "Keep the agent's ports private"
      text: "Leave OpenClaw's gateway, Ollama (port 11434) and ComfyUI (port 8188) bound to the machine itself. You no longer need to forward them on the router or tunnel them to a public address."
    - title: "Operate from any browser or MCP client"
      text: "Sign in to the console from your laptop or phone: open a recorded terminal, tail logs, publish an SSO-gated Proxy-Edge HTTPS link, restart a container, or wire Claude Code / Cursor to `/api/v1/mcp`. When you need local port forwarding, connect to your `Default Mesh` with `atoloa-cli` via browser OAuth."

checklist:
  eyebrow: "Why this is safer"
  title: "Nothing about your agent is published"
  items:
    - icon: "shield"
      title: "No inbound port"
      text: "The agent only dials out; you open no inbound port for it. On the private network, any member of your organization can reach the device's ports, including services bound to 127.0.0.1, unless you limit them with the agent setting ATOLOA_WG_MESHCORE_EXPORTS. There are no per-person or per-port rules yet."
    - icon: "key"
      title: "Sign-in, roles and two-factor"
      text: "Terminal access is granted by role. Tenant Admins who sign in with a password or Enterprise OIDC/SAML SSO must enable TOTP two-factor authentication (only passwordless consumer Google/GitHub OAuth admins below Enterprise are exempted); Enterprise requires TOTP MFA for every member."
    - icon: "eye"
      title: "Changes, terminals and AI calls audited"
      text: "Control-plane changes, recorded `asciicast v2` terminal sessions, Proxy-Edge grants, and every Model Context Protocol (MCP) tool call and approval decision are written to an append-only audit log."
  link:
    path: "/security"
    text: "How Atoloa secures your network"

compare:
  eyebrow: "Options compared"
  title: "Ways to reach a self-hosted agent"
  us: 1
  columns: ["", "Atoloa", "Port forwarding", "Public tunnel", "Mesh VPN only"]
  rows:
    - label: "Agent stays off the public internet"
      cells: ["yes", "no", "no", "yes"]
    - label: "Works behind CGNAT, Starlink or 4G"
      cells: ["yes", "no", "yes", "yes"]
    - label: "Recorded browser terminal, logs and metrics"
      cells: ["yes", "no", "no", "part"]
    - label: "Container deployment + Host Security Policy"
      cells: ["yes", "no", "no", "no"]
    - label: "38 MCP tools with human approval queue"
      cells: ["yes", "no", "no", "part"]

faq:
  - q: "How do I access OpenClaw remotely without exposing it to the internet?"
    a: "Keep OpenClaw's gateway bound to the machine it runs on and install `atoloa-agent` next to it. From any browser you can open a recorded terminal on that machine, tail its logs, watch its metrics, and restart its container from the console. Nothing is forwarded or tunnelled to a public address."
  - q: "Is it safe to put an AI agent's web UI on a public address?"
    a: "Be deliberate about it. Anything on a public address can be probed, and an agent typically holds API keys and can run commands on its host. Keep the agent on localhost or a private network. When you need a web UI from elsewhere, use an SSO- or email-allowlist-gated Proxy-Edge HTTPS link (temporary ≤24h on Free, permanent from Starter+, custom device domains from Pro+) or forward its port to your laptop with `atoloa-cli`."
  - q: "Can I reach Ollama's API from another computer?"
    a: "Yes. Sign in with `atoloa-cli login --server https://api.atoloa.com` (supports Google/GitHub browser OAuth, `--email`, and `--api-key` on macOS, Linux, and Windows) and forward port 11434 over your auto-provisioned Default Mesh. Nothing is opened to the internet. On the private network, every member of your organization can reach that port unless you restrict it via `ATOLOA_WG_MESHCORE_EXPORTS`."
  - q: "Should my agent run on a VPS, a Mac mini, or a Raspberry Pi at home?"
    a: "Any of them work. Because `atoloa-agent` only makes outbound connections, a Mac mini or Raspberry Pi behind your home router, a Windows box, and a cloud VPS are operated the same way — and none need an open port."
  - q: "Does Atoloa show GPU usage?"
    a: "Not yet. Telemetry covers CPU, memory, disk and network (shortest interval: 60s on Free, 30s on Starter, 10s from Pro); GPU metrics are not collected today. You can still inspect the GPU from the recorded browser terminal."
  - q: "Can an AI assistant operate my machines through Atoloa?"
    a: "Yes. Atoloa's built-in Model Context Protocol (MCP) server at `/api/v1/mcp` lets Claude Code, Cursor, and other MCP clients inspect and operate devices over OAuth 2.1 (RFC 9728). All 38 built-in tools are included on every plan including Free: on **Free**, all mutating actions (including API-key calls) require human approval in the console queue; **Starter and above** unlock configurable autonomous write policies (where API-key clients bypass approval by default). Every tool call is audited and PromQL queries are locked to your tenant and fleet scope."
  - q: "Is there a free plan?"
    a: "Yes. Free covers 10 active devices (archived free), 2 seats, 6 personal machines, all 6 built-in plugins, and all 38 MCP tools (human-approved writes) with no credit card. Need more? Starter covers 30 devices and 5 seats for {price:starter:month}/month with autonomous MCP write policies and permanent Proxy-Edge URLs. See [pricing](/pricing/)."
---

## A safer way to run OpenClaw, Hermes Agent and local models

Self-hosted agents and local models have moved from experiments to daily
tools. They also concentrate risk: an agent can read files, call APIs with
your keys and run commands on its host. The safest network posture is simple —
**the agent and its models listen only on the machine they run on**, and you
reach that machine over a private, authenticated channel.

### OpenClaw and Hermes Agent

Run the agent on a Mac mini, a Linux box, a Raspberry Pi, or a VPS and keep its
gateway on `localhost`. With Atoloa installed alongside it, you can check on
the agent and read its logs from a browser wherever you are, restart its
container from the console, and receive built-in offline and disk alerts.

### Ollama and Open WebUI

Ollama's API on port 11434 has no sign-in of its own, so it should never be
reachable from the internet. Keep it local; when you need it from another
computer, forward its port over your auto-provisioned Default Mesh with
`atoloa-cli`, and update the containers around it from the console.

### ComfyUI on a GPU box

A GPU workstation is usually at home or in the office, behind a router you
don't want to open. Atoloa reaches it behind CGNAT, lets you look into a stuck
queue from the recorded browser terminal, and alerts you on disk space before a
run of large models fills it.
