---
title: "下载"
seoTitle: "下载 Atoloa — 桌面与移动客户端、CLI 及只出不进 Agent"
description: "下载适用于 Linux 和 macOS 的 Atoloa CLI 与只出不进 Agent 二进制包（附 SHA-256 校验），并查看五大平台桌面与移动客户端进展。"
eyebrow: "DOWNLOAD CENTER // 客户端 · CLI · AGENT"
heading: '把 Atoloa 装到你的<span class="gradient-text">每一台机器</span>。'
lead: "一条命令把只出不进的 Agent 装到服务器、边缘盒子与 AI 主机；在开发机上直接下载 atoloa-cli；或申请体验正在开发中的五大平台桌面与移动客户端。"
heroCTA:
  secondary:
    text: "直达 CLI 与 Agent ↓"
    url: "#cli"
glance:
  title: "客户端与安装包一览"
  rows:
    - { label: "浏览器控制台", text: "免装客户端立即可用——浏览器终端、实时日志、灰度发布与告警" }
    - { label: "atoloa-cli", text: "macOS（`arm64 · amd64`）与 Linux（`amd64 · arm64 · armv7 · mips/mipsle · mips64/mips64le`）现已提供直链下载" }
    - { label: "atoloa-agent", text: "Linux（`amd64 · arm64 · armv7 · mips/mipsle · mips64/mips64le`）与 macOS——一条命令安装 + SHA-256 校验" }
    - { label: "桌面 / 移动 App", text: "macOS、Windows、Linux、Android 与 iOS 客户端正在开发中" }
    - { label: "完整性校验", text: "Agent 二进制提供 SHA-256 校验接口；GitHub Release 附带 cosign 签名与 SBOM" }

clients:
  eyebrow: "DESKTOP & MOBILE APPS · 个人电脑与手机客户端"
  title: "一套原生客户端，覆盖五大操作系统。"
  lead: "基于 MeshCore 的原生网络集成（桌面端内置 atoloa-netd 守护进程，Apple 端采用 NetworkExtension，Android 端采用 VpnService）。公开安装包目前正在开发打磨中。"
  downloadBtn: "立即下载"
  previewBtn: "申请内测体验"
  platforms:
    - icon: "apple"
      name: "macOS"
      arch: "Apple Silicon & Intel · .zip"
      status: "开发中"
      desc: "菜单栏常驻应用，内置 atoloa-netd 守护进程、MeshCore 路由与内建终端。"
      cta: "申请 macOS 预览版"
    - icon: "windows"
      name: "Windows"
      arch: "Windows x64 · 安装包 & 绿色 ZIP"
      status: "开发中"
      desc: "桌面客户端内置 atoloa-netd.exe 服务，支持托盘状态切换与本地 SOCKS5 / SSH 转发。"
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
      desc: "专为 iOS 后台内存上限优化的低开销 NEPacketTunnelProvider 扩展。"
      cta: "加入 iOS 等候名单"
  note:
    title: "现在就想从电脑或手机远程管理机器？"
    text: '所有套餐均已内置<a href="https://console.atoloa.com/login">浏览器控制台</a>（打开浏览器即可进终端、看实时日志、推发布、按需签发公网 HTTPS 代理链接），完全无需在手机或借用电脑上安装客户端；需要本地命令行与 Mesh SSH 时，直接下载下方 <code>atoloa-cli</code> 即可。'

cli:
  eyebrow: "ATOLOA-CLI · 开发机命令行与自动化"
  title: "单文件 CLI：经私有网直接 SSH、SOCKS5 与脚本自动化。"
  lead: "把单个静态二进制放到 PATH 中，即可批量管理设备集群、免 22 端口走 MeshCore 发起 OpenSSH 连接，或按需开启本地端口转发（高级）。"
  colPlatform: "操作系统"
  colArch: "架构"
  colDownload: "直接下载"
  binaries:
    - { os: "darwin", arch: "arm64", osLabel: "macOS", archLabel: "arm64（Apple Silicon）", file: "atoloa-cli-darwin-arm64" }
    - { os: "darwin", arch: "amd64", osLabel: "macOS", archLabel: "amd64（Intel）", file: "atoloa-cli-darwin-amd64" }
    - { os: "linux", arch: "amd64", osLabel: "Linux", archLabel: "amd64（x86_64）", file: "atoloa-cli-linux-amd64" }
    - { os: "linux", arch: "arm64", osLabel: "Linux", archLabel: "arm64（ARM64）", file: "atoloa-cli-linux-arm64" }
    - { os: "linux", arch: "armv7", osLabel: "Linux", archLabel: "armv7（32 位 ARM）", file: "atoloa-cli-linux-armv7" }
    - { os: "linux", arch: "mipsle", osLabel: "Linux", archLabel: "mipsle（MIPS32 小端，softfloat）", file: "atoloa-cli-linux-mipsle" }
    - { os: "linux", arch: "mips", osLabel: "Linux", archLabel: "mips（MIPS32 大端，softfloat）", file: "atoloa-cli-linux-mips" }
    - { os: "linux", arch: "mips64le", osLabel: "Linux", archLabel: "mips64le（MIPS64 小端，softfloat）", file: "atoloa-cli-linux-mips64le" }
    - { os: "linux", arch: "mips64", osLabel: "Linux", archLabel: "mips64（MIPS64 大端，softfloat）", file: "atoloa-cli-linux-mips64" }
  quickTag: "快速安装（MACOS / LINUX）"
  quickTitle: "下载并赋予可执行权限"
  quickText: "直接从 dl.atoloa.com CDN 下载（无需 sudo 也可放到 ~/.local/bin；SHA-256 校验值见 dl.atoloa.com/latest/checksums.txt），随后登录工作空间即可。"
  cmdLabel: "SHELL // 安装 ATOLOA-CLI"
  copy: "复制命令"
  copied: "已复制 ✓"
  copyText: "OS=$(uname -s | tr '[:upper:]' '[:lower:]'); ARCH=$(uname -m | sed 's/x86_64/amd64/;s/aarch64/arm64/;s/armv7l/armv7/;s/armhf/armv7/;s/mipsel/mipsle/;s/mips64el/mips64le/'); if [ \"$ARCH\" = mips ] || [ \"$ARCH\" = mips64 ]; then [ \"$(dd if=/bin/sh bs=1 skip=5 count=1 2>/dev/null | LC_ALL=C tr '\\001\\002' 'LB')\" = L ] && ARCH=\"${ARCH}le\"; fi; curl -fsSL -o /tmp/atoloa-cli \"https://dl.atoloa.com/latest/atoloa-cli-${OS}-${ARCH}\" && chmod +x /tmp/atoloa-cli && sudo mv /tmp/atoloa-cli /usr/local/bin/atoloa-cli"
  cmdHtml: |
    <span class="p">$</span> curl -fsSL -o /tmp/atoloa-cli \
      https://dl.atoloa.com/latest/atoloa-cli-darwin-arm64 \
      &amp;&amp; chmod +x /tmp/atoloa-cli \
      &amp;&amp; sudo mv /tmp/atoloa-cli /usr/local/bin/atoloa-cli
  sshLabel: "MESH SSH // 无需开放 22 端口"
  sshComment: "# 直接用原生 OpenSSH 经用户态 WireGuard 隧道登录："

agent:
  eyebrow: "ATOLOA-AGENT · 服务器、边缘盒子与 AI 主机"
  title: "一条命令，在现有 Linux / macOS 上装好只出不进的 Agent。"
  lead: "在控制台生成一次性认领令牌或可复用的集群注册令牌，直接执行安装脚本即可。不依赖 WireGuard 内核模块或 TUN，无需重刷操作系统。"
  installLabel: "推荐方式 // 自动识别系统与架构 · 自动校验 SHA-256"
  copy: "复制命令"
  copied: "已复制 ✓"
  installComment: "# 自动配置 systemd / OpenWrt procd / SysV / launchd 服务 · 本机生成 ML-DSA-65 密钥 · 0 开放端口"
  colPlatform: "系统"
  colArch: "架构"
  colTargets: "典型硬件"
  colBinary: "二进制下载"
  colChecksum: "校验值"
  binaries:
    - { os: "linux", arch: "amd64", osLabel: "Linux", archLabel: "amd64", targets: "云服务器、裸金属服务器、x86 工控机、GPU 主机" }
    - { os: "linux", arch: "arm64", osLabel: "Linux", archLabel: "arm64", targets: "树莓派 4/5、NVIDIA Jetson、ARM64 路由器与边缘盒" }
    - { os: "linux", arch: "armv7", osLabel: "Linux", archLabel: "armv7", targets: "树莓派 2/3、32 位 ARM 网关、OpenWrt 路由器" }
    - { os: "linux", arch: "mipsle", osLabel: "Linux", archLabel: "mipsle（softfloat）", targets: "联发科 MT7620/MT7621/MT7628 OpenWrt 路由器、Ubiquiti EdgeRouter X" }
    - { os: "linux", arch: "mips", osLabel: "Linux", archLabel: "mips（softfloat）", targets: "高通 Atheros AR71xx/AR93xx/QCA95xx OpenWrt 路由器" }
    - { os: "linux", arch: "mips64le", osLabel: "Linux", archLabel: "mips64le（softfloat）", targets: "龙芯 3A/3B 及 64 位小端 MIPS Linux 设备" }
    - { os: "linux", arch: "mips64", osLabel: "Linux", archLabel: "mips64（softfloat）", targets: "Cavium Octeon、EdgeRouter Pro/Lite 64 位 MIPS 网关" }
    - { os: "darwin", arch: "arm64", osLabel: "macOS", archLabel: "arm64", targets: "Apple Silicon Mac mini / Mac Studio AI 主机" }
    - { os: "darwin", arch: "amd64", osLabel: "macOS", archLabel: "amd64", targets: "Intel Mac 主机与构建节点" }
  verifyNote: '每个 Agent 二进制都提供对应的 SHA-256 校验接口（<code>/api/v1/agent/checksum/&lt;os&gt;/&lt;arch&gt;</code>）；GitHub Release 发布包同时附带 cosign 签名与 SBOM，详见<a href="/zh/security/">安全架构</a>。'

faq:
  - q: "Atoloa Agent、atoloa-cli 和桌面/移动客户端分别装在哪里？"
    a: "**Atoloa Agent**（`atoloa-agent`）装在你运维的目标机器上——服务器、边缘网关、树莓派或跑 OpenClaw/Ollama 的 Mac mini。你在自己电脑上可以直接用**浏览器控制台**或 **atoloa-cli** 管理集群、走 Mesh SSH。正在开发中的**桌面与移动客户端**则提供系统级原生 VPN 体验与菜单栏/托盘操作界面。"
  - q: "出门在外用手机或借别人的电脑，必须装客户端才能连吗？"
    a: "不需要。用任意现代浏览器登录 `console.atoloa.com`，就能打开按角色授权的浏览器终端、看实时日志、监控指标或推送灰度发布，全程零客户端安装。"
  - q: "ESP32 单片机、监控摄像头或 PLC 跑不动 Agent 怎么办？"
    a: "它们无需装 Agent。在同一现场局域网的任意一台 Linux 机器上安装 `atoloa-agent` 并开启子网路由，就能把整片现场局域网安全拉入加密私网。"
  - q: "如何核验下载的 Agent 二进制完整性？"
    a: "一键安装脚本会在落地前自动请求 `/api/v1/agent/checksum/<os>/<arch>` 并比对 SHA-256 摘要；手动下载也可以直接核对同路径校验文件，或验证 GitHub Release 附带的 cosign 签名与 SBOM。"

cta:
  title: "准备好接入你的第一台机器了吗？"
  lead: "创建永久免费的 5 设备工作空间，领取安装令牌，不到一分钟即可上线——无需绑卡。"
---
