---
title: "下载"
seoTitle: "下载 Atoloa — Agent 与 CLI 全平台安装包"
description: "下载适用于 Linux、macOS 与 Windows 的只出不进 Atoloa Agent 与 CLI 二进制包，附 SHA-256 完整性校验。"
lastmod: 2026-12-30
eyebrow: "DOWNLOAD CENTER // AGENT · CLI"
heading: '把 Atoloa 装到你的<span class="gradient-text">每一台机器</span>。'
lead: "一条命令把只出不进的 Agent 装到服务器、边缘盒子与 AI 主机；在自己的笔记本上下载支持浏览器 OAuth 登录的 atoloa-cli。桌面与移动客户端正在开发中。"
heroCTA:
  secondary:
    text: "直达 Agent 与 CLI ↓"
    url: "#agent"
glance:
  title: "客户端与安装包一览"
  rows:
    - { label: "浏览器控制台", text: "免装客户端立即可用——录制浏览器终端、实时日志、容器部署与告警" }
    - { label: "atoloa-agent", text: "Linux（`amd64 · arm64 · armv7 · mips/mipsle · mips64/mips64le`）、macOS（`launchd`）与 Windows（通过 `install.ps1` 注册原生服务 `AtoloaAgent`）——一条命令安装 + SHA-256 校验" }
    - { label: "atoloa-cli", text: "macOS（`arm64 · amd64`）、Linux（`amd64 · arm64 · armv7`）与 Windows（`amd64 · arm64`）——支持浏览器 OAuth（Google/GitHub）、`--email` 与 `--api-key`" }
    - { label: "桌面 / 移动 App", text: "macOS、Windows、Linux、Android 与 iOS 客户端正在开发中" }
    - { label: "完整性校验", text: "SHA-256 校验值见 `dl.atoloa.com/latest/checksums.txt` 和 `/api/v1/agent/checksum/{os}/{arch}`" }

clients:
  eyebrow: "DESKTOP & MOBILE APPS · 个人电脑与手机客户端"
  title: "一套原生客户端，覆盖五大操作系统。"
  lead: "基于 MeshCore 的原生网络集成（桌面端采用内置后台隧道服务，移动端采用系统原生隧道框架）。公开安装包目前正在开发打磨中。"
  downloadBtn: "立即下载"
  previewBtn: "申请内测体验"
  platforms:
    - icon: "apple"
      name: "macOS"
      arch: "Apple Silicon & Intel · .zip"
      status: "开发中"
      desc: "菜单栏常驻应用，采用内置后台隧道服务、MeshCore 路由与内建终端。"
      cta: "申请 macOS 预览版"
    - icon: "windows"
      name: "Windows"
      arch: "Windows x64 · 安装包 & 绿色 ZIP"
      status: "开发中"
      desc: "桌面客户端采用内置后台隧道服务，支持托盘状态切换与本地 SOCKS5 / SSH 转发。"
      cta: "申请 Windows 预览版"
    - icon: "linux"
      name: "Linux 桌面版"
      arch: "Linux x64 · .deb & .tar.gz"
      status: "开发中"
      desc: "提供便携压缩包与 Debian 安装包，支持 GTK 托盘指示器与本地 IPC 通信。"
      cta: "申请 Linux 预览版"
    - icon: "android"
      name: "Android"
      arch: "ARM64 · ARMv7 · x86_64 APK"
      status: "开发中"
      desc: "基于 Android VpnService 的进程内 MeshCore 核心，支持 16 KB 页对齐与移动端终端。"
      cta: "申请 Android APK"
    - icon: "phone"
      name: "iOS"
      arch: "iPhone & iPad · TestFlight"
      status: "开发中"
      desc: "专为 iOS 后台内存上限优化的低开销内置后台隧道服务。"
      cta: "加入 iOS 等候名单"
  note:
    title: "现在就想从电脑或手机远程管理机器？"
    text: '所有套餐均已内置<a href="https://console.atoloa.com/login">浏览器控制台</a>（打开浏览器即可进录制终端、看实时日志、部署容器、看监控），无需在手机或借用电脑上安装客户端。在 macOS、Linux 或 Windows 笔记本上，可用 <code>atoloa-cli</code> 经 Default Mesh 进行 OpenSSH 连接、端口转发或 SOCKS5，原生支持浏览器 OAuth（Google/GitHub）、邮箱密码或 API Key 登录。'

cli:
  eyebrow: "ATOLOA-CLI · 装在你的笔记本上"
  title: "单文件 CLI：直连 SSH、端口转发与 SOCKS5。"
  lead: "把单个静态二进制放到 macOS、Linux 或 Windows 的 PATH 中即可。默认执行 atoloa-cli login --server https://api.atoloa.com 通过浏览器用 Google 或 GitHub 登录（密码账号可选 --email，CI/自动化可选 --api-key）。"
  colPlatform: "操作系统"
  colArch: "架构"
  colDownload: "直接下载"
  binaries:
    - { os: "darwin", arch: "arm64", osLabel: "macOS", archLabel: "arm64（Apple Silicon）", file: "atoloa-cli-darwin-arm64" }
    - { os: "darwin", arch: "amd64", osLabel: "macOS", archLabel: "amd64（Intel）", file: "atoloa-cli-darwin-amd64" }
    - { os: "linux", arch: "amd64", osLabel: "Linux", archLabel: "amd64（x86_64）", file: "atoloa-cli-linux-amd64" }
    - { os: "linux", arch: "arm64", osLabel: "Linux", archLabel: "arm64（ARM64）", file: "atoloa-cli-linux-arm64" }
    - { os: "linux", arch: "armv7", osLabel: "Linux", archLabel: "armv7（32 位 ARM）", file: "atoloa-cli-linux-armv7" }
    - { os: "windows", arch: "amd64", osLabel: "Windows", archLabel: "amd64（x64）", file: "atoloa-cli-windows-amd64.exe" }
    - { os: "windows", arch: "arm64", osLabel: "Windows", archLabel: "arm64", file: "atoloa-cli-windows-arm64.exe" }
  quickTag: "快速安装（MACOS / LINUX）"
  quickTitle: "下载并赋予可执行权限"
  quickText: "这里显示的是 Apple Silicon 版 Mac 的命令；点“复制命令”拿到的那条会自动识别系统。直接从 dl.atoloa.com 下载（无需 sudo 也可放到 ~/.local/bin；SHA-256 校验值见 dl.atoloa.com/latest/checksums.txt），随后通过浏览器 OAuth 完成登录。"
  cmdLabel: "SHELL // 安装 ATOLOA-CLI"
  copy: "复制命令"
  copied: "已复制 ✓"
  copyText: "( set -e; OS=$(uname -s | tr '[:upper:]' '[:lower:]'); ARCH=$(uname -m | sed 's/x86_64/amd64/;s/aarch64/arm64/;s/armv7l/armv7/;s/armhf/armv7/'); BIN=\"atoloa-cli-${OS}-${ARCH}\"; tmp=\"$(mktemp)\"; trap 'rm -f \"$tmp\"' EXIT; curl -fsSL -o \"$tmp\" \"https://dl.atoloa.com/latest/atoloa-cli-${OS}-${ARCH}\"; expected=\"$(curl -fsSL https://dl.atoloa.com/latest/checksums.txt | awk -v f=\"$BIN\" '{sub(/^\\*/,\"\",$2); if($2==f){print $1; exit}}')\"; [ -n \"$expected\" ]; actual=\"$( (sha256sum \"$tmp\" 2>/dev/null || shasum -a 256 \"$tmp\") | awk '{print $1}' )\"; [ \"$actual\" = \"$expected\" ]; sudo install -m 0755 \"$tmp\" /usr/local/bin/atoloa-cli )"
  cmdHtml: |
    <span class="p">$</span> tmp="$(mktemp)" &amp;&amp; trap 'rm -f "$tmp"' EXIT
    <span class="p">$</span> curl -fsSL -o "$tmp" https://dl.atoloa.com/latest/atoloa-cli-darwin-arm64
    <span class="p">$</span> curl -fsSL https://dl.atoloa.com/latest/checksums.txt \
      | awk -v f="$tmp" '$2=="atoloa-cli-darwin-arm64"{print $1 "  " f}' \
      | shasum -a 256 -c -
    <span class="p">$</span> sudo install -m 0755 "$tmp" /usr/local/bin/atoloa-cli
  sshLabel: "登录与 SSH // 浏览器 OAUTH · 不向公网开放 22 端口"
  sshCopyText: "atoloa-cli login --server https://api.atoloa.com\nssh -o ProxyCommand='atoloa-cli ssh %h' user@<device-name>\n# 或经自动预置的 Default Mesh 转发任意 TCP 端口 / SOCKS5：\natoloa-cli network list\natoloa-cli network peers <network-id>\natoloa-cli network connect <network-id> --forward 127.0.0.1:8080=<mesh-ip>:8080"
  sshHtml: |
    <span class="c"># 默认浏览器 OAuth 登录（支持 Google/GitHub；密码用 --email，CI 用 --api-key）：</span>
    <span class="p">$</span> atoloa-cli login --server https://api.atoloa.com
    <span class="c"># 直接按设备名使用本地 OpenSSH 客户端连接：</span>
    <span class="p">$</span> ssh -o ProxyCommand='atoloa-cli ssh %h' user@&lt;device-name&gt;
    <span class="c"># 或经自动预置的 Default Mesh 转发任意端口 / SOCKS5：</span>
    <span class="p">$</span> atoloa-cli network list
    <span class="p">$</span> atoloa-cli network peers &lt;network-id&gt;
    <span class="p">$</span> atoloa-cli network connect &lt;network-id&gt; \
        --forward 127.0.0.1:8080=&lt;mesh-ip&gt;:8080
  sshNote: "atoloa-cli login --server https://api.atoloa.com 默认拉起浏览器 OAuth 登录，原生支持 Google 与 GitHub 账号（无桌面环境可加 --no-browser，密码账号用 --email，CI/自动化用 --api-key；开启强制企业 SSO 的工作区暂请使用浏览器终端或 API Key）。新工作区已自动启用全部 6 大内置插件并创建 Default Mesh，单组织用户登录后自动选中工作区（仅多组织时需要执行 atoloa-cli config set-tenant <org-id>）。默认情况下，组织成员可在组网内访问设备端口，亦可通过 ATOLOA_WG_MESHCORE_EXPORTS 限制暴露端口。"

agent:
  eyebrow: "ATOLOA-AGENT · 服务器、边缘盒子与 AI 主机"
  title: "一条命令，在现有 Linux、macOS 或 Windows 上装好只出不进的 Agent。"
  lead: "在控制台生成一次性认领令牌或可复用的集群注册令牌，直接执行安装脚本即可。不依赖 WireGuard 内核模块或 TUN，无需重刷操作系统。"
  installLabel: "LINUX 与 MACOS // 自动识别系统与架构 · 自动校验 SHA-256"
  copy: "复制命令"
  copied: "已复制 ✓"
  installComment: "# 以 root 运行 · 自动配置 systemd / OpenWrt procd / SysV / launchd 服务 · 本机生成 ML-DSA-65 密钥 · 0 开放端口"
  ps1Label: "WINDOWS（管理员 PowerShell）// 注册原生 Windows 服务（AtoloaAgent）· 自动校验 SHA-256"
  ps1Comment: "# 以管理员身份运行 · 校验 SHA-256 · 注册原生服务 AtoloaAgent · 纯用户态 WireGuard（无需 TUN）· 0 开放端口"
  colPlatform: "系统"
  colArch: "架构"
  colTargets: "典型硬件"
  colBinary: "二进制下载"
  colChecksum: "校验值"
  binaries:
    - { os: "linux", arch: "amd64", osLabel: "Linux", archLabel: "amd64", targets: "云服务器、裸金属服务器、x86 工控机、GPU 主机" }
    - { os: "linux", arch: "arm64", osLabel: "Linux", archLabel: "arm64", targets: "树莓派 4/5、NVIDIA Jetson、ARM64 网关与边缘盒" }
    - { os: "linux", arch: "armv7", osLabel: "Linux", archLabel: "armv7", targets: "树莓派 2/3、32 位 ARM 网关" }
    - { os: "linux", arch: "mipsle", osLabel: "Linux", archLabel: "mipsle（softfloat）", targets: "使用联发科 MT7620/MT7621/MT7628 芯片的设备" }
    - { os: "linux", arch: "mips", osLabel: "Linux", archLabel: "mips（softfloat）", targets: "使用高通 Atheros AR71xx/AR93xx/QCA95xx 芯片的设备" }
    - { os: "linux", arch: "mips64le", osLabel: "Linux", archLabel: "mips64le（softfloat）", targets: "龙芯 3A4000 及更早型号，以及其他 64 位小端 MIPS 设备" }
    - { os: "linux", arch: "mips64", osLabel: "Linux", archLabel: "mips64（softfloat）", targets: "使用 Cavium Octeon 等 64 位大端 MIPS 芯片的设备" }
    - { os: "darwin", arch: "arm64", osLabel: "macOS", archLabel: "arm64", targets: "Apple Silicon Mac mini / Mac Studio AI 主机" }
    - { os: "darwin", arch: "amd64", osLabel: "macOS", archLabel: "amd64", targets: "Intel Mac 主机与构建节点" }
    - { os: "windows", arch: "amd64", ext: ".exe", osLabel: "Windows", archLabel: "amd64（x64）", targets: "Windows 工控机、门店终端与服务器（原生 Windows 服务）" }
    - { os: "windows", arch: "arm64", ext: ".exe", osLabel: "Windows", archLabel: "arm64", targets: "ARM64 Windows 边缘与桌面主机（原生 Windows 服务）" }
  verifyNote: '每个 Agent 二进制都提供对应的 SHA-256 校验值：<code>/api/v1/agent/checksum/{os}/{arch}</code> 和 <a href="https://dl.atoloa.com/latest/checksums.txt">checksums.txt</a>，并在 GitHub Release 附带 Keyless Cosign OIDC 签名与 SBOM。<code>install.sh</code> 自动配置 systemd、SysV、OpenWrt procd 或 macOS launchd 服务；<code>install.ps1</code> 注册原生 Windows 服务 <code>AtoloaAgent</code>。Linux（systemd）为一等全功能支持且生产验证最充分（含 Docker/Podman 容器、journald、完整 PTY 与 180 秒回滚看门狗）。macOS 支持核心管控、MeshCore 组网、Proxy-Edge、原生 PTY 终端、遥测与文件日志（Docker Desktop 请设置 <code>DOCKER_HOST</code>）。Windows 支持核心管控、MeshCore 组网、Proxy-Edge、遥测、文件日志与管道版 PowerShell/CMD 终端（Windows Docker 命名管道与 ConPTY 缩放持续完善中）。另提供 OpenWrt 的 .ipk 安装包，测试不如其他 Linux 版本充分，且 OpenWrt 上暂时不能设置端口清单。详见<a href="/zh/security/">安全架构</a>。'

faq:
  - q: "Atoloa Agent、atoloa-cli 和桌面/移动客户端分别装在哪里？"
    a: "**Atoloa Agent**（`atoloa-agent`）装在你运维的目标机器上——Linux 服务器、边缘网关、树莓派、跑 OpenClaw/Ollama 的 Mac mini，以及 Windows 工控机或门店终端。你在自己电脑上可以直接用**浏览器控制台**，或者在 macOS、Linux、Windows 上用 **atoloa-cli** 做直连 OpenSSH、端口转发和 SOCKS5（支持 Google/GitHub 浏览器 OAuth、`--email` 与 `--api-key`）。**桌面与移动客户端**正在开发中。"
  - q: "出门在外用手机或借别人的电脑，必须装客户端才能连吗？"
    a: "不需要。用任意现代浏览器登录 `console.atoloa.com`，就能打开按角色授权的录制浏览器终端、看实时日志、监控指标或部署容器，全程零客户端安装。"
  - q: "ESP32 单片机、监控摄像头或 PLC 跑不动 Agent 怎么办？"
    a: "它们无需装 Agent。在同一现场局域网的任意主机（推荐 Linux 网关）上安装 `atoloa-agent` 并开启纯用户态子网路由，就能把整片现场局域网安全拉入加密私网。"
  - q: "如何核验下载的 Agent 二进制完整性？"
    a: "一键安装脚本（`install.sh` 与 `install.ps1`）会在安装前自动请求 `/api/v1/agent/checksum/{os}/{arch}` 并比对 SHA-256 摘要；手动下载也可以核对同一地址、`dl.atoloa.com/latest/checksums.txt` 或 GitHub Release 上的 Keyless Cosign OIDC 签名。"

cta:
  title: "准备好接入你的第一台机器了吗？"
  lead: "创建包含 10 台活跃设备的永久免费工作空间（归档设备免费、P2P 直连流量免费），获取认领令牌并安装 Agent——无需绑卡。包含全部 6 大内置插件与 38 个 MCP 工具。"
---
