---
title: "Secure remote access for AI agents"
linkTitle: "AI agents"
seoTitle: "Self-Hosted AI Agent Remote Access & Security: OpenClaw, Hermes Agent VPS & Ollama | Atoloa"
description: "Run self-hosted AI agents (OpenClaw, Hermes Agent on a VPS or home Mac mini, Ollama, ComfyUI) with zero open ports. Browser terminal, live logs, container rollouts, revocable HTTPS proxy and 33 MCP AI Ops tools — free for 5 devices."
icon: "ai"
weight: 1
eyebrow: "AI agents"
heading: 'Your AI agents, reachable from anywhere. <span class="gradient-text">Private by default.</span>'
lead: "OpenClaw, Hermes Agent, Ollama and ComfyUI are happiest on a machine you control — a Mac mini, a GPU box, a VPS. Atoloa lets you operate that machine from any browser without putting its gateway, its model API or its dashboard on the internet."
heroCTA:
  secondary:
    text: "How it works"
    url: "#how-it-works"

glance:
  title: "At a glance"
  rows:
    - { label: "Runs with", text: "OpenClaw, Hermes Agent, Ollama, ComfyUI" }
    - { label: "Open ports", text: "None" }
    - { label: "From any browser", text: "Terminal, live logs, telemetry, container restarts" }
    - { label: "Web dashboards", text: "Public reverse proxy: random HTTPS link (preset, custom up to 365d, or permanent), revocable anytime" }
    - { label: "Free plan", text: "5 devices and 5 personal machines (Plus: 15 devices at {price:plus:month}/mo)" }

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
  answer: "Atoloa keeps the machine on a private, encrypted network and gives you its terminal, logs, metrics and updates from any browser — no open ports, and nothing public unless you publish it."

pillars:
  eyebrow: "What you get"
  title: "Operate the machine your agent runs on — from anywhere"
  lead: "Install one agent next to OpenClaw, Hermes Agent, Ollama or ComfyUI. It only makes outbound connections, so it works behind any NAT and opens nothing."
  items:
    - icon: "terminal"
      size: "wide"
      title: "A terminal in any browser"
      text: "Open a shell on the host from your laptop or phone browser — check the agent's status, pull a model, restart a service — over the agent's outbound connection."
      points:
        - "No SSH port, no public IP, no VPN app needed for the browser terminal"
        - "Access is granted by role"
        - "Reach Open WebUI or another web UI with its own sign-in from anywhere through public reverse-proxy access: a random HTTPS link (preset, custom up to 365d, or permanent) revocable in one click, while the port stays bound to the machine"
    - icon: "chart"
      size: "wide"
      title: "Logs, metrics and alerts"
      text: "Tail journald and log files live, watch CPU, memory, disk and network telemetry (30s default; 60s minimum on Free, down to 10s on Pro+), and get an alert by email, Slack or webhook when the host goes offline or the disk fills up."
    - icon: "box"
      title: "Containers and updates"
      text: "Start, stop and restart the containers your stack runs in, pull new images, or roll out a new version with a health check that halts the update if it fails."
    - icon: "ai"
      title: "Let your assistant help (MCP)"
      text: "Atoloa's built-in MCP server gives Claude Code, Cursor and MCP-capable assistants 33 tools to inspect and operate devices, logs and rollouts. Read tools are on every plan; all 13 write tools unlock from Plus upward, with every call audited."
    - icon: "mesh"
      title: "Reach the model API (advanced)"
      text: "Need Ollama's API from your laptop? Export the port on that device's agent and forward it locally with `atoloa-cli` — the API never leaves the encrypted mesh."

how:
  eyebrow: "How it works"
  title: "Three steps to a private, reachable AI host"
  steps:
    - title: "Install the agent on the AI host"
      text: "On the Linux box, Mac mini or VPS that runs your agent or models, run the install command from the console. It enrolls with its own certificate and connects out — nothing to open on the router."
      codeTitle: "ai host · root"
      code:
        - '<span class="p">$</span> curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | <span class="nowrap">CLAIM_TOKEN=<span class="s">&lt;token&gt;</span> sh</span>'
    - title: "Keep the agent's ports private"
      text: "Leave OpenClaw's gateway, Ollama (port 11434) and ComfyUI (port 8188) bound to the machine itself. You no longer need to forward or tunnel them."
    - title: "Operate from any browser"
      text: "Sign in to the console from your laptop or phone: open a terminal, tail logs, restart a container or roll out an update. Add alert rules so you hear about problems first."

checklist:
  eyebrow: "Why this is safer"
  title: "Nothing about your agent is published"
  items:
    - icon: "shield"
      title: "No inbound port"
      text: "The Atoloa agent only dials out; the AI host keeps listening on localhost and nowhere else."
    - icon: "key"
      title: "Sign-in, roles and MFA"
      text: "Only members of your organization can open the terminal; administrators must use TOTP MFA."
    - icon: "eye"
      title: "Changes and AI calls audited"
      text: "Configuration changes and every MCP tool call are written to an append-only audit log."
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
    - label: "Container updates with health checks"
      cells: ["yes", "no", "no", "no"]
    - label: "Alerts when the host goes offline"
      cells: ["yes", "no", "part", "part"]

faq:
  - q: "How do I access OpenClaw remotely without exposing it to the internet?"
    a: "Keep OpenClaw's gateway bound to the machine it runs on and install the Atoloa agent next to it. From any browser you can then open a terminal on that machine, read its logs, watch its metrics and restart it. Nothing is forwarded or tunnelled to a public address."
  - q: "Is it safe to put an AI agent's web UI on a public address?"
    a: "Be deliberate about it. Anything on a public address can be probed, and an agent typically holds API keys and can run commands on its host. Keep the agent on localhost or a private network by default. When you need a web UI from elsewhere, public reverse-proxy access gives it a random HTTPS link — temporary, custom (up to 365 days) or permanent — that you can revoke at any time; use it for UIs that have their own sign-in."
  - q: "Can I reach Ollama's API from another computer?"
    a: "Yes, as an advanced setting: export port 11434 on that device's agent, then forward it to your laptop with `atoloa-cli`. The API is reachable only from inside your encrypted mesh, never from the internet."
  - q: "Should my agent run on a VPS or at home?"
    a: "Either works. Because the Atoloa agent only makes outbound connections, a Mac mini behind your home router and a VPS in a data centre are operated the same way — and neither needs an open port."
  - q: "Does Atoloa show GPU usage?"
    a: "Not yet. Telemetry covers CPU, memory, disk and network (30s default; 60s minimum on Free, down to 10s on Pro+); GPU metrics are not collected today. You can still check the GPU from the browser terminal."
  - q: "Can an AI assistant operate my machines through Atoloa?"
    a: "Yes. Atoloa's built-in MCP server (/api/v1/mcp) is enabled by default and exposes 33 tools — 20 read-only on Free, and all 33 read & write tools on every paid plan from Plus upward — to Claude Code, Cursor and any MCP-capable assistant. Queries are confined to your organization and every call is audited."
  - q: "Is there a free plan?"
    a: "Yes. Free covers 5 devices and 5 personal machines (plus public reverse-proxy URLs) with no credit card — enough for an AI host, a GPU box and a Raspberry Pi. Need more? Plus covers 15 devices and 2 seats for {price:plus:month}/month. See [pricing](/pricing/)."
---

## A safer way to run OpenClaw, Hermes Agent and local models

Self-hosted agents and local models have moved from experiments to daily
tools. They also concentrate risk: an agent can read files, call APIs with
your keys and run commands on its host. The safest network posture is simple —
**the agent and its models listen only on the machine they run on**, and you
reach that machine over a private, authenticated channel.

### OpenClaw and Hermes Agent

Run the agent on a Mac mini, a Linux box or a VPS and keep its gateway on
`localhost`. With Atoloa installed alongside it, you can check on the agent,
read its logs and restart it from a browser wherever you are, and get an alert
if the host goes offline.

### Ollama and Open WebUI

Ollama's API on port 11434 has no sign-in of its own, so it should never be
reachable from the internet. Keep it local; reach it over the mesh with a
local forward when you need it from another computer, and update the
containers around it with health-checked rollouts.

### ComfyUI on a GPU box

A GPU workstation is usually at home or in the office, behind a router you
don't want to open. Atoloa reaches it behind CGNAT, lets you restart a stuck
queue from the terminal, and watches disk space before a run of large models
fills it.
