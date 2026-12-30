---
title: "Secure remote access for AI agents"
linkTitle: "AI agents"
seoTitle: "Self-Hosted AI Agent Remote Access & Security: OpenClaw, Hermes Agent VPS & Ollama | Atoloa"
description: "Run self-hosted AI agents (OpenClaw, Hermes Agent on a VPS or home Mac mini, Ollama, ComfyUI) with no port open to the internet. Browser terminal, live logs, container deployment, alerts, SSO Proxy-Edge, and 38 MCP tools — free for 10 active devices."
icon: "ai"
weight: 1
eyebrow: "AI agents"
heading: 'Your AI agents, reachable from anywhere. <span class="gradient-text">Off the public internet.</span>'
lead: "OpenClaw, Hermes Agent, Ollama and ComfyUI are happiest on a machine you control — a Mac mini, a GPU box, a VPS. Atoloa lets you operate that machine from any browser without putting its gateway, its model API or its dashboard on the internet."
heroCTA:
  secondary:
    text: "How it works"
    url: "#how-it-works"

glance:
  title: "At a glance"
  rows:
    - { label: "Runs with", text: "OpenClaw, Hermes Agent, Ollama, ComfyUI" }
    - { label: "Open ports", text: "None on the public internet" }
    - { label: "From any browser", text: "Terminal, live logs, telemetry, container restarts" }
    - { label: "Web dashboards", text: "Publish SSO- or email-allowlist-gated Proxy-Edge HTTPS links (temp ≤24h on Free, permanent from Starter; custom domains on Business+), or forward the port with `atoloa-cli`." }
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
  answer: "Atoloa's agent only dials out, and gives you the machine's terminal, logs, metrics and container deployment from any browser — no inbound port to open."

pillars:
  eyebrow: "What you get"
  title: "Operate the machine your agent runs on — from anywhere"
  lead: "Install one agent next to OpenClaw, Hermes Agent, Ollama or ComfyUI. It only makes outbound connections, so it works behind any NAT and opens no inbound port."
  items:
    - icon: "terminal"
      size: "wide"
      title: "A terminal in any browser"
      text: "Open a shell on the host from your laptop or phone browser — check the agent's status, pull a model, watch the disk — over the agent's outbound connection."
      points:
        - "No SSH port, no public IP, no VPN app needed for the browser terminal"
        - "Access is granted by role"
        - "To open Open WebUI or another web UI, publish an SSO-gated Proxy-Edge HTTPS link or forward its port with `atoloa-cli` (it needs an account with a password; accounts created with Google or GitHub can't use it yet)"
    - icon: "chart"
      size: "wide"
      title: "Logs, metrics and alerts"
      text: "Tail journald and log files live, watch CPU, memory, disk and network telemetry (shortest interval: 60s on Free, 30s on Starter, 10s from Pro), and get an alert by email, Slack or webhook when the host goes offline or the disk fills up."
    - icon: "box"
      title: "Containers and updates"
      text: "Start, stop and restart the containers your stack runs in. Deploy a container to every device with a given tag. A device pulls the new image before it stops the old container, and starts the old one again if the new one fails to start. Rollouts don't wait between batches, check app health or roll back the group, so check the result on the device."
    - icon: "ai"
      title: "Let your assistant help (MCP)"
      text: "An MCP server lets AI assistants inspect and operate devices over OAuth 2.1 (RFC 9728). All 38 built-in tools are included on every plan including Free: on Free, all mutating actions require human approval in the console queue; Starter and above unlock configurable autonomous write policies (clients using an API key are not held for approval by default). Every tool call goes to the append-only audit log (streamable to SIEM on Business+). Built into Atoloa at /api/v1/mcp and works with Claude Code, Cursor and other MCP-capable assistants."
    - icon: "mesh"
      title: "Reach the model API (advanced)"
      text: "Need Ollama's API from your laptop? New workspaces auto-provision a Default Mesh (direct P2P traffic is free) — forward port 11434 with `atoloa-cli` (it needs an account with a password; accounts created with Google or GitHub can't use it yet)."

how:
  eyebrow: "How it works"
  title: "Three steps to a private, reachable AI host"
  steps:
    - title: "Install the agent on the AI host"
      text: "On the Linux box, Mac mini or VPS that runs your agent or models, run the install command from the console. It enrolls with its own certificate and connects out — nothing to open on the router. If the device page has no Terminal button, open Plugins and turn on Terminal, Containers, WireGuard, Telemetry and Logs."
      codeTitle: "ai host · root"
      code:
        - '<span class="p">$</span> curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | <span class="nowrap">CLAIM_TOKEN=<span class="s">&lt;token&gt;</span> sh</span>'
    - title: "Keep the agent's ports private"
      text: "Leave OpenClaw's gateway, Ollama (port 11434) and ComfyUI (port 8188) bound to the machine itself. You no longer need to forward them on the router or tunnel them to a public address."
    - title: "Operate from any browser"
      text: "Sign in to the console from your laptop or phone: open a terminal, tail logs, publish an SSO-gated Proxy-Edge HTTPS link, restart a container or deploy a container update. Add alert rules so you hear about problems first. When you need local port forwarding, connect to your auto-provisioned Default Mesh with `atoloa-cli`."

checklist:
  eyebrow: "Why this is safer"
  title: "Nothing about your agent is published"
  items:
    - icon: "shield"
      title: "No inbound port"
      text: "The agent only dials out; you open no inbound port for it. On the private network, any member of your organization can reach the device's ports, including services bound to 127.0.0.1, unless you limit them with the agent setting ATOLOA_WG_MESHCORE_EXPORTS. There are no per-person or per-port rules yet."
    - icon: "key"
      title: "Sign-in, roles and two-factor"
      text: "Terminal access is granted by role. Admins who sign in with a password must set up two-factor sign-in. Owners who sign in with Google or GitHub are not required to, but can turn it on."
    - icon: "eye"
      title: "Changes and AI calls audited"
      text: "Changes to devices, members, roles, apps, rollouts, networks and alerts, and every MCP tool call, are written to an append-only audit log."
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
    - label: "Browser terminal, logs and metrics for the host"
      cells: ["yes", "no", "no", "part"]
    - label: "Container deployment to devices by tag"
      cells: ["yes", "no", "no", "no"]
    - label: "Alerts when the host goes offline"
      cells: ["yes", "no", "part", "part"]

faq:
  - q: "How do I access OpenClaw remotely without exposing it to the internet?"
    a: "Keep OpenClaw's gateway bound to the machine it runs on and install the Atoloa agent next to it. From any browser you can then open a terminal on that machine, read its logs, watch its metrics, and restart its container from the console if it runs in one. Nothing is forwarded or tunnelled to a public address."
  - q: "Is it safe to put an AI agent's web UI on a public address?"
    a: "Be deliberate about it. Anything on a public address can be probed, and an agent typically holds API keys and can run commands on its host. Keep the agent on localhost or a private network. When you need a web UI from elsewhere, use an SSO-gated Proxy-Edge HTTPS link (temporary ≤24h on Free, permanent from Starter+) or forward its port to your laptop with `atoloa-cli`."
  - q: "Can I reach Ollama's API from another computer?"
    a: "Yes. Use your auto-provisioned Default Mesh and forward port 11434 to your laptop with `atoloa-cli` (it needs an account with a password; accounts created with Google or GitHub can't use it yet). Nothing is opened to the internet. On the private network, every member of your organization can reach that port unless you set the device's port list."
  - q: "Should my agent run on a VPS or at home?"
    a: "Either works. Because the Atoloa agent only makes outbound connections, a Mac mini behind your home router and a VPS in a data centre are operated the same way — and neither needs an open port."
  - q: "Does Atoloa show GPU usage?"
    a: "Not yet. Telemetry covers CPU, memory, disk and network (shortest interval: 60s on Free, 30s on Starter, 10s from Pro); GPU metrics are not collected today. You can still check the GPU from the browser terminal."
  - q: "Can an AI assistant operate my machines through Atoloa?"
    a: "Yes. An MCP server lets AI assistants inspect and operate devices over OAuth 2.1 (RFC 9728). All 38 built-in tools are included on every plan including Free: on Free, all mutating actions require human approval in the console queue; Starter and above unlock configurable autonomous write policies (clients using an API key are not held for approval by default). Every tool call goes to the append-only audit log. Atoloa's server is built in at /api/v1/mcp and works with Claude Code, Cursor and any MCP-capable assistant. Queries are confined to your organization."
  - q: "Is there a free plan?"
    a: "Yes. Free covers 10 active devices (archived free), 2 seats, 6 personal machines, all 6 built-in plugins, and all 38 MCP tools (human-approved writes) with no credit card. Need more? Starter covers 30 devices and 5 seats for {price:starter:month}/month with autonomous MCP write policies and permanent Proxy-Edge URLs. Inviting teammates works directly from the console. See [pricing](/pricing/)."
---

## A safer way to run OpenClaw, Hermes Agent and local models

Self-hosted agents and local models have moved from experiments to daily
tools. They also concentrate risk: an agent can read files, call APIs with
your keys and run commands on its host. The safest network posture is simple —
**the agent and its models listen only on the machine they run on**, and you
reach that machine over a private, authenticated channel.

### OpenClaw and Hermes Agent

Run the agent on a Mac mini, a Linux box or a VPS and keep its gateway on
`localhost`. With Atoloa installed alongside it, you can check on the agent and
read its logs from a browser wherever you are, restart its container from the
console, and get an alert if the host goes offline.

### Ollama and Open WebUI

Ollama's API on port 11434 has no sign-in of its own, so it should never be
reachable from the internet. Keep it local; when you need it from another
computer, forward its port over the private network, and update the containers
around it with container deployment by tag.

### ComfyUI on a GPU box

A GPU workstation is usually at home or in the office, behind a router you
don't want to open. Atoloa reaches it behind CGNAT, lets you look into a stuck
queue from the terminal, and watches disk space before a run of large models
fills it.
