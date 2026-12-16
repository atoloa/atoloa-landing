---
title: "Download"
seoTitle: "Download Atoloa — Desktop & Mobile Clients, CLI and Outbound Agent"
description: "Download Atoloa CLI and outbound-only Atoloa Agent binaries for Linux and macOS with SHA-256 verification, and track upcoming desktop and mobile apps."
eyebrow: "DOWNLOAD CENTER // CLIENTS · CLI · AGENT"
heading: 'Get Atoloa on <span class="gradient-text">every machine</span>.'
lead: "Install the outbound-only agent on servers, edge gateways and AI hosts in one command, download atoloa-cli for your laptop, or join early access for the 5-OS desktop and mobile apps."
heroCTA:
  secondary:
    text: "Jump to CLI & Agent ↓"
    url: "#cli"
glance:
  title: "Release overview"
  rows:
    - { label: "Browser console", text: "Works today with zero client install — terminal, logs, rollouts & alerts" }
    - { label: "atoloa-cli", text: "macOS (`arm64 · amd64`) & Linux (`amd64 · arm64 · armv7`) — direct downloads below" }
    - { label: "atoloa-agent", text: "Linux (`amd64 · arm64 · armv7`) & macOS — 1-command installer + SHA-256" }
    - { label: "Desktop & mobile", text: "macOS, Windows, Linux, Android & iOS apps — currently in development" }
    - { label: "Integrity", text: "SHA-256 checksums via /api/v1/agent/checksum/<os>/<arch>; cosign signatures & SBOMs on GitHub Releases" }

clients:
  eyebrow: "DESKTOP & MOBILE APPS · PERSONAL MACHINES"
  title: "One client app across five operating systems."
  lead: "Native VPN integration powered by MeshCore (embedded atoloa-netd on desktop, NetworkExtension on Apple, VpnService on Android). Public installers are currently in development."
  downloadBtn: "Download"
  previewBtn: "Request early access"
  platforms:
    - icon: "apple"
      name: "macOS"
      arch: "Apple Silicon & Intel · .zip"
      status: "IN DEV"
      desc: "Menu-bar app with embedded atoloa-netd daemon, direct MeshCore routing and built-in terminal."
      cta: "Request macOS preview"
    - icon: "windows"
      name: "Windows"
      arch: "Windows x64 · Installer & ZIP"
      status: "IN DEV"
      desc: "Desktop client with bundled atoloa-netd.exe service, tray status and local SOCKS5/SSH forwarding."
      cta: "Request Windows preview"
    - icon: "linux"
      name: "Linux Desktop"
      arch: "Linux x64 · .deb & .tar.gz"
      status: "IN DEV"
      desc: "Portable desktop app and Debian package with GTK tray indicator and local IPC integration."
      cta: "Request Linux preview"
    - icon: "android"
      name: "Android"
      arch: "ARM64 · ARMv7 · x86_64 APK"
      status: "IN DEV"
      desc: "In-process MeshCore runtime using Android VpnService with 16 KB page alignment and mobile terminal."
      cta: "Request Android APK"
    - icon: "phone"
      name: "iOS"
      arch: "iPhone & iPad · TestFlight"
      status: "IN DEV"
      desc: "Low-memory NEPacketTunnelProvider extension engineered for iOS background memory caps."
      cta: "Join iOS waitlist"
  note:
    title: "Need remote access from a laptop or phone today?"
    text: 'Every plan already includes the <a href="https://console.atoloa.com/login">web console</a> (browser terminal, live logs, rollouts, telemetry and on-demand public HTTPS proxy links) with zero client install — and <code>atoloa-cli</code> below connects your terminal directly over the mesh.'

cli:
  eyebrow: "ATOLOA-CLI · WORKSTATION & AUTOMATION"
  title: "Command-line client for Mesh SSH, SOCKS5 and CI automation."
  lead: "Drop a single static binary into your PATH to script fleets, open OpenSSH sessions over MeshCore without port 22, or expose local port forwards (advanced)."
  colPlatform: "Operating system"
  colArch: "Architecture"
  colDownload: "Direct binary"
  binaries:
    - { os: "darwin", arch: "arm64", osLabel: "macOS", archLabel: "arm64 (Apple Silicon)", file: "atoloa-cli-darwin-arm64" }
    - { os: "darwin", arch: "amd64", osLabel: "macOS", archLabel: "amd64 (Intel)", file: "atoloa-cli-darwin-amd64" }
    - { os: "linux", arch: "amd64", osLabel: "Linux", archLabel: "amd64 (x86_64)", file: "atoloa-cli-linux-amd64" }
    - { os: "linux", arch: "arm64", osLabel: "Linux", archLabel: "arm64 (ARM64)", file: "atoloa-cli-linux-arm64" }
    - { os: "linux", arch: "armv7", osLabel: "Linux", archLabel: "armv7 (32-bit ARM)", file: "atoloa-cli-linux-armv7" }
  quickTag: "QUICK INSTALL (MACOS / LINUX)"
  quickTitle: "Download and make executable"
  quickText: "Adjust darwin/linux and arm64/amd64/armv7 to match your workstation (use ~/.local/bin if you prefer no sudo), then authenticate with your workspace token or API key."
  cmdLabel: "SHELL // INSTALL ATOLOA-CLI"
  copy: "Copy"
  copied: "Copied ✓"
  copyText: "curl -fsSL -o /tmp/atoloa-cli https://console.atoloa.com/api/v1/cli/download/$(uname -s | tr '[:upper:]' '[:lower:]')/$(uname -m | sed 's/x86_64/amd64/;s/aarch64/arm64/;s/armv7l/armv7/') && chmod +x /tmp/atoloa-cli && sudo mv /tmp/atoloa-cli /usr/local/bin/atoloa-cli"
  cmdHtml: |
    <span class="p">$</span> curl -fsSL -o /tmp/atoloa-cli \
      https://console.atoloa.com/api/v1/cli/download/darwin/arm64 \
      &amp;&amp; chmod +x /tmp/atoloa-cli \
      &amp;&amp; sudo mv /tmp/atoloa-cli /usr/local/bin/atoloa-cli
  sshLabel: "MESH SSH // NO PORT 22 REQUIRED"
  sshComment: "# Plain OpenSSH over encrypted userspace WireGuard:"

agent:
  eyebrow: "ATOLOA-AGENT · SERVERS, EDGE & AI HOSTS"
  title: "One outbound-only agent for every machine you operate."
  lead: "Generate a one-shot claim token or reusable fleet enrollment token in the console, then run one command. No WireGuard kernel module, no TUN device and no OS reflashing required."
  installLabel: "RECOMMENDED // AUTO-DETECT OS & ARCH · VERIFIES SHA-256"
  copy: "Copy"
  copied: "Copied ✓"
  installComment: "# Installs systemd / OpenWrt procd / SysV / launchd service · generates local ML-DSA-65 key · 0 open ports"
  colPlatform: "OS"
  colArch: "Architecture"
  colTargets: "Typical hardware"
  colBinary: "Direct binary"
  colChecksum: "Integrity"
  binaries:
    - { os: "linux", arch: "amd64", osLabel: "Linux", archLabel: "amd64", targets: "Cloud VMs, bare-metal servers, x86 industrial PCs, GPU boxes" }
    - { os: "linux", arch: "arm64", osLabel: "Linux", archLabel: "arm64", targets: "Raspberry Pi 4/5, NVIDIA Jetson, AWS Graviton, ARM64 routers" }
    - { os: "linux", arch: "armv7", osLabel: "Linux", archLabel: "armv7", targets: "Raspberry Pi 2/3, 32-bit ARM edge gateways, OpenWrt routers" }
    - { os: "darwin", arch: "arm64", osLabel: "macOS", archLabel: "arm64", targets: "Apple Silicon Mac mini / Mac Studio AI agent hosts" }
    - { os: "darwin", arch: "amd64", osLabel: "macOS", archLabel: "amd64", targets: "Intel Mac hosts and CI runners" }
  verifyNote: 'Every agent binary has a matching SHA-256 digest at <code>/api/v1/agent/checksum/&lt;os&gt;/&lt;arch&gt;</code>. GitHub Releases also ship with cosign signatures and SBOMs — see <a href="/security/">Security architecture</a>.'

faq:
  - q: "What is the difference between Atoloa Agent, atoloa-cli and the desktop/mobile apps?"
    a: "Install **Atoloa Agent** (`atoloa-agent`) on the machines you operate — servers, edge gateways, Raspberry Pi or Mac mini AI hosts. Use the **browser console** or **atoloa-cli** on your laptop to connect, run Mesh SSH and automate fleets. The **desktop and mobile apps** (currently in development) add a native system VPN client and tray UI for everyday laptops and phones."
  - q: "Do I need to install anything on my phone or borrowed laptop to access my machines?"
    a: "No. Sign in to `console.atoloa.com` from any modern browser to open a role-gated terminal, tail live logs, check telemetry or push rollouts — zero local client required."
  - q: "How do I connect ESP32 microcontrollers, IP cameras or PLCs?"
    a: "You do not install an agent on them. Install `atoloa-agent` on one Linux box on the same site LAN and enable subnet routing to reach the entire local network over the encrypted mesh."
  - q: "How do I verify the integrity of downloaded agent binaries?"
    a: "The one-line installer automatically fetches `/api/v1/agent/checksum/<os>/<arch>` and checks the SHA-256 digest before installing. Manual downloads can compare against that same checksum URL or verify the cosign signatures and SBOMs published on GitHub Releases."

cta:
  title: "Ready to enroll your first machine?"
  lead: "Create a free workspace for 5 devices, grab a claim token and connect in under a minute — no credit card required."
---
