---
title: "Download"
seoTitle: "Download Atoloa Agent & CLI — Linux, macOS & Windows"
description: "Download the outbound-only Atoloa Agent and atoloa-cli for Linux (amd64, arm64, armv7, MIPS), macOS, and Windows with SHA-256 verification and 0 open ports."
lastmod: 2026-12-30
eyebrow: "DOWNLOAD CENTER // AGENT · CLI"
heading: 'Get Atoloa on <span class="gradient-text">every machine</span>.'
lead: "Install the outbound-only agent on servers, edge gateways and AI hosts in one command, and download atoloa-cli for your laptop with browser OAuth sign-in. Desktop and mobile apps are in development."
heroCTA:
  secondary:
    text: "Jump to Agent & CLI ↓"
    url: "#agent"
glance:
  title: "Release overview"
  rows:
    - { label: "Browser console", text: "Works today with zero client install — recorded terminal, live logs, container deployment & alerts" }
    - { label: "atoloa-agent", text: "Linux (`amd64 · arm64 · armv7 · mips/mipsle · mips64/mips64le`), macOS (`launchd`) & Windows (`AtoloaAgent` service via `install.ps1`) — 1-command installer + SHA-256" }
    - { label: "atoloa-cli", text: "macOS (`arm64 · amd64`), Linux (`amd64 · arm64 · armv7`) & Windows (`amd64 · arm64`) — browser OAuth (Google/GitHub), `--email`, and `--api-key`" }
    - { label: "Desktop & mobile", text: "macOS, Windows, Linux, Android & iOS apps — currently in development" }
    - { label: "Integrity", text: "SHA-256 checksums at `dl.atoloa.com/latest/checksums.txt` and `/api/v1/agent/checksum/{os}/{arch}`" }

clients:
  eyebrow: "DESKTOP & MOBILE APPS · PERSONAL MACHINES"
  title: "One client app across five operating systems."
  lead: "Native VPN integration powered by MeshCore (built-in background tunnel service on desktop, native system tunnel frameworks on Apple and Android). Public installers are currently in development."
  downloadBtn: "Download"
  previewBtn: "Request early access"
  platforms:
    - icon: "apple"
      name: "macOS"
      arch: "Apple Silicon & Intel · .zip"
      status: "IN DEV"
      desc: "Menu-bar app with built-in background tunnel service, direct MeshCore routing and built-in terminal."
      cta: "Request macOS preview"
    - icon: "windows"
      name: "Windows"
      arch: "Windows x64 · Installer & ZIP"
      status: "IN DEV"
      desc: "Desktop client with built-in background tunnel service, tray status and local SOCKS5/SSH forwarding."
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
      desc: "Low-memory built-in background tunnel service engineered for iOS background memory caps."
      cta: "Join iOS waitlist"
  note:
    title: "Need remote access from a laptop or phone today?"
    text: 'Every plan already includes the <a href="https://console.atoloa.com/login">web console</a> (recorded browser terminal, live logs, container deployment and telemetry) with zero client install. On macOS, Linux, or Windows laptops, <code>atoloa-cli</code> connects over your Default Mesh for OpenSSH, port forwarding, and SOCKS5 using browser OAuth (Google/GitHub), email/password, or API keys.'

cli:
  eyebrow: "ATOLOA-CLI · FOR YOUR LAPTOP"
  title: "Command-line client for SSH, port forwards, and SOCKS5."
  lead: "Drop a single static binary into your PATH on macOS, Linux, or Windows. Run atoloa-cli login --server https://api.atoloa.com to sign in through your browser with Google or GitHub (or pass --email for password accounts and --api-key for CI/automation)."
  colPlatform: "Operating system"
  colArch: "Architecture"
  colDownload: "Direct binary"
  binaries:
    - { os: "darwin", arch: "arm64", osLabel: "macOS", archLabel: "arm64 (Apple Silicon)", file: "atoloa-cli-darwin-arm64" }
    - { os: "darwin", arch: "amd64", osLabel: "macOS", archLabel: "amd64 (Intel)", file: "atoloa-cli-darwin-amd64" }
    - { os: "linux", arch: "amd64", osLabel: "Linux", archLabel: "amd64 (x86_64)", file: "atoloa-cli-linux-amd64" }
    - { os: "linux", arch: "arm64", osLabel: "Linux", archLabel: "arm64 (ARM64)", file: "atoloa-cli-linux-arm64" }
    - { os: "linux", arch: "armv7", osLabel: "Linux", archLabel: "armv7 (32-bit ARM)", file: "atoloa-cli-linux-armv7" }
    - { os: "windows", arch: "amd64", osLabel: "Windows", archLabel: "amd64 (x64)", file: "atoloa-cli-windows-amd64.exe" }
    - { os: "windows", arch: "arm64", osLabel: "Windows", archLabel: "arm64", file: "atoloa-cli-windows-arm64.exe" }
  quickTag: "QUICK INSTALL (MACOS / LINUX)"
  quickTitle: "Download and make executable"
  quickText: "The command shown is for Macs with Apple Silicon; the Copy button detects your OS and architecture automatically. Verify SHA-256 against dl.atoloa.com/latest/checksums.txt (use ~/.local/bin if you prefer no sudo), then sign in via browser OAuth."
  cmdLabel: "SHELL // INSTALL ATOLOA-CLI"
  copy: "Copy"
  copied: "Copied ✓"
  copyText: "( set -e; OS=$(uname -s | tr '[:upper:]' '[:lower:]'); ARCH=$(uname -m | sed 's/x86_64/amd64/;s/aarch64/arm64/;s/armv7l/armv7/;s/armhf/armv7/'); BIN=\"atoloa-cli-${OS}-${ARCH}\"; tmp=\"$(mktemp)\"; trap 'rm -f \"$tmp\"' EXIT; curl -fsSL -o \"$tmp\" \"https://dl.atoloa.com/latest/atoloa-cli-${OS}-${ARCH}\"; expected=\"$(curl -fsSL https://dl.atoloa.com/latest/checksums.txt | awk -v f=\"$BIN\" '{sub(/^\\*/,\"\",$2); if($2==f){print $1; exit}}')\"; [ -n \"$expected\" ]; actual=\"$( (sha256sum \"$tmp\" 2>/dev/null || shasum -a 256 \"$tmp\") | awk '{print $1}' )\"; [ \"$actual\" = \"$expected\" ]; sudo install -m 0755 \"$tmp\" /usr/local/bin/atoloa-cli )"
  cmdHtml: |
    <span class="p">$</span> tmp="$(mktemp)" &amp;&amp; trap 'rm -f "$tmp"' EXIT
    <span class="p">$</span> curl -fsSL -o "$tmp" https://dl.atoloa.com/latest/atoloa-cli-darwin-arm64
    <span class="p">$</span> curl -fsSL https://dl.atoloa.com/latest/checksums.txt \
      | awk -v f="$tmp" '$2=="atoloa-cli-darwin-arm64"{print $1 "  " f}' \
      | shasum -a 256 -c -
    <span class="p">$</span> sudo install -m 0755 "$tmp" /usr/local/bin/atoloa-cli
  sshLabel: "LOGIN & SSH // BROWSER OAUTH · NO PORT 22 OPEN"
  sshCopyText: "atoloa-cli login --server https://api.atoloa.com\nssh -o ProxyCommand='atoloa-cli ssh %h' user@<device-name>\n# Or forward any TCP port / SOCKS5 over your Default Mesh:\natoloa-cli network list\natoloa-cli network peers <network-id>\natoloa-cli network connect <network-id> --forward 127.0.0.1:8080=<mesh-ip>:8080"
  sshHtml: |
    <span class="c"># Browser OAuth login (Google / GitHub; use --email for password or --api-key for CI):</span>
    <span class="p">$</span> atoloa-cli login --server https://api.atoloa.com
    <span class="c"># Connect with your local OpenSSH client directly by device name:</span>
    <span class="p">$</span> ssh -o ProxyCommand='atoloa-cli ssh %h' user@&lt;device-name&gt;
    <span class="c"># Or forward any TCP port / SOCKS5 over your auto-provisioned Default Mesh:</span>
    <span class="p">$</span> atoloa-cli network list
    <span class="p">$</span> atoloa-cli network peers &lt;network-id&gt;
    <span class="p">$</span> atoloa-cli network connect &lt;network-id&gt; \
        --forward 127.0.0.1:8080=&lt;mesh-ip&gt;:8080
  sshNote: "Default atoloa-cli login --server https://api.atoloa.com opens browser OAuth for Google and GitHub accounts (add --no-browser on headless hosts, --email for password accounts, or --api-key for CI/automation; workspaces enforcing Enterprise OIDC/SAML SSO should use the browser terminal or an API key for now). New workspaces auto-provision a Default Mesh and enable all 6 built-in plugins — single-organization accounts select their workspace automatically (run atoloa-cli config set-tenant <org-id> only if you belong to multiple organizations). By default every workspace member can reach a device's ports on the mesh unless limited via ATOLOA_WG_MESHCORE_EXPORTS."

agent:
  eyebrow: "ATOLOA-AGENT · SERVERS, EDGE & AI HOSTS"
  title: "One outbound-only agent for every machine you operate."
  lead: "Generate a one-shot claim token or reusable fleet enrollment token in the console, then run one command. No WireGuard kernel module, no TUN device and no OS reflashing required."
  installLabel: "LINUX & MACOS // AUTO-DETECT OS & ARCH · VERIFIES SHA-256"
  copy: "Copy"
  copied: "Copied ✓"
  installComment: "# Run as root · installs systemd / OpenWrt procd / SysV / launchd service · generates local ML-DSA-65 key · 0 open ports"
  ps1Label: "WINDOWS (ADMIN POWERSHELL) // NATIVE WINDOWS SERVICE (ATOLOAAGENT) · VERIFIES SHA-256"
  ps1Comment: "# Run as Administrator · verifies SHA-256 · installs native Windows Service AtoloaAgent · userspace WireGuard (no TUN) · 0 open ports"
  colPlatform: "OS"
  colArch: "Architecture"
  colTargets: "Typical hardware"
  colBinary: "Direct binary"
  colChecksum: "Integrity"
  binaries:
    - { os: "linux", arch: "amd64", osLabel: "Linux", archLabel: "amd64", targets: "Cloud VMs, bare-metal servers, x86 industrial PCs, GPU boxes" }
    - { os: "linux", arch: "arm64", osLabel: "Linux", archLabel: "arm64", targets: "Raspberry Pi 4/5, NVIDIA Jetson, AWS Graviton, ARM64 gateways" }
    - { os: "linux", arch: "armv7", osLabel: "Linux", archLabel: "armv7", targets: "Raspberry Pi 2/3, 32-bit ARM edge gateways" }
    - { os: "linux", arch: "mipsle", osLabel: "Linux", archLabel: "mipsle (softfloat)", targets: "Boards with MediaTek MT7620/MT7621/MT7628 chips" }
    - { os: "linux", arch: "mips", osLabel: "Linux", archLabel: "mips (softfloat)", targets: "Boards with Qualcomm Atheros AR71xx/AR93xx/QCA95xx chips" }
    - { os: "linux", arch: "mips64le", osLabel: "Linux", archLabel: "mips64le (softfloat)", targets: "Loongson 3A4000 and earlier, other 64-bit little-endian MIPS boards" }
    - { os: "linux", arch: "mips64", osLabel: "Linux", archLabel: "mips64 (softfloat)", targets: "Boards with 64-bit big-endian MIPS chips such as Cavium Octeon" }
    - { os: "darwin", arch: "arm64", osLabel: "macOS", archLabel: "arm64", targets: "Apple Silicon Mac mini / Mac Studio AI agent hosts" }
    - { os: "darwin", arch: "amd64", osLabel: "macOS", archLabel: "amd64", targets: "Intel Mac hosts and CI runners" }
    - { os: "windows", arch: "amd64", ext: ".exe", osLabel: "Windows", archLabel: "amd64 (x64)", targets: "Industrial PCs, retail kiosks, Windows servers (native Windows Service)" }
    - { os: "windows", arch: "arm64", ext: ".exe", osLabel: "Windows", archLabel: "arm64", targets: "ARM64 Windows edge & desktop hosts (native Windows Service)" }
  verifyNote: 'Every agent binary has a matching SHA-256 digest at <code>/api/v1/agent/checksum/{os}/{arch}</code> and in <a href="https://dl.atoloa.com/latest/checksums.txt">checksums.txt</a>, plus keyless Cosign OIDC signatures and SBOMs on GitHub Releases. <code>install.sh</code> configures systemd, SysV, OpenWrt procd, or macOS launchd; <code>install.ps1</code> registers the native Windows Service <code>AtoloaAgent</code>. Linux (systemd) has the widest production testing and full 6-plugin parity (including Docker/Podman containers, journald, full PTY, and 180s rollback watchdog). macOS supports core management, MeshCore, Proxy-Edge, native PTY terminal, telemetry, and file logs (set <code>DOCKER_HOST</code> for Docker Desktop). Windows supports core management, MeshCore, Proxy-Edge, telemetry, file logs, and a pipe-backed PowerShell/CMD terminal (Windows Docker named-pipe and ConPTY resize are on the roadmap). An OpenWrt .ipk package is available; it has had less testing, and on OpenWrt the port list can''t be set yet. See <a href="/security/">Security architecture</a>.'

faq:
  - q: "What is the difference between Atoloa Agent, atoloa-cli and the desktop and mobile apps?"
    a: "Install **Atoloa Agent** (`atoloa-agent`) on the machines you operate — Linux servers, edge gateways, Raspberry Pi, Mac mini AI hosts running OpenClaw/Ollama, or Windows PCs and kiosks. Use the **browser console**, or **atoloa-cli** on your macOS, Linux, or Windows laptop for direct OpenSSH, port forwarding, and SOCKS5 (supports browser OAuth with Google/GitHub, `--email`, and `--api-key`). The **desktop and mobile apps** are in development."
  - q: "Do I need to install anything on my phone or borrowed laptop to access my machines?"
    a: "No. Sign in to `console.atoloa.com` from any modern browser to open a role-gated recorded terminal, tail live logs, check telemetry or deploy containers — zero local client required."
  - q: "How do I connect ESP32 microcontrollers, IP cameras or PLCs?"
    a: "You do not install an agent on them. Install `atoloa-agent` on one host on the same site LAN (Linux gateway recommended) and enable userspace subnet routing to reach the entire local network over the encrypted mesh."
  - q: "How do I verify the integrity of downloaded agent binaries?"
    a: "The one-line installers (`install.sh` and `install.ps1`) automatically fetch `/api/v1/agent/checksum/{os}/{arch}` and verify the SHA-256 digest before installing. Manual downloads can compare against that same checksum URL, `dl.atoloa.com/latest/checksums.txt`, or the keyless Cosign OIDC signatures on GitHub Releases."

cta:
  title: "Ready to enroll your first machine?"
  lead: "Create a free workspace for 10 active devices (archived free, P2P direct free), grab a claim token and install the agent — no credit card required. All 6 built-in plugins and 38 MCP tools are included."
---
