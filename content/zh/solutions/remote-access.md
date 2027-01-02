---
title: "无公网 IP 远程访问"
linkTitle: "远程访问"
seoTitle: "无公网 IP 远程访问：零端口穿透 NAT | Atoloa"
description: "在 CGNAT、4G/5G 与星链下远程访问 Linux/macOS/Windows：0 端口免公网 IP，支持录制终端、SSO代理与 CLI SSH。"
icon: "terminal"
weight: 3
date: 2026-09-15
lastmod: 2026-12-30
eyebrow: "远程访问"
heading: '没有公网 IP，<span class="gradient-text">也能远程访问每一台机器</span>'
lead: "运营商 CGNAT、4G 和星链早已把公网 IP 收走了。Atoloa 给你一条不需要公网 IP 的路：只出不进的 Agent、自动录制的浏览器终端、SSO Proxy-Edge，加上端到端加密的 WireGuard 网络。"
heroCTA:
  secondary:
    text: "看看怎么用"
    url: "#how-it-works"

glance:
  title: "一眼看懂"
  rows:
    - { label: "公网 IP", text: "不需要" }
    - { label: "端口映射", text: "不需要：Agent 只建立出站连接" }
    - { label: "可用的网络", text: "NAT、CGNAT、4G/5G、星链，以及只放行 TCP 443 的防火墙" }
    - { label: "从哪里连", text: "任意浏览器；macOS、Linux 与 Windows 上的 `atoloa-cli`（支持 Google/GitHub 浏览器 OAuth）" }
    - { label: "HTTPS 链接", text: "内置 Proxy-Edge HTTPS 链接，支持公开、成员 SSO 或邮箱白名单（免费版临时 ≤24h，Starter 起永久，Pro 起支持单机自定义域名）。" }
    - { label: "免费版", text: "10 台活跃设备（归档免费、P2P 直连免费），无需绑卡" }

problem:
  eyebrow: "痛点"
  title: "老办法要么用不了，要么不安全"
  items:
    - kicker: "没公网 IP"
      title: "根本没有端口可映射"
      text: "在运营商 CGNAT、4G 路由器或星链后面，你和陌生人共用一个公网地址，端口映射和动态域名都无处可指。"
    - kicker: "暴露"
      title: "开一个端口，就是对全网发出邀请"
      text: "即使能做端口映射或内网穿透，SSH、NAS 和管理后台上线几分钟就会被扫描，一个弱口令就足以失守。"
    - kicker: "不稳定"
      title: "反向隧道和跳板机，说断就断"
      text: "反向 SSH 隧道在网络切换时就会掉线；跳板机又是一台要打补丁、要付钱、要加固的服务器。"
  answer: "Atoloa Agent 主动外连，让机器在控制台里始终可达——穿透任何 NAT，设备上不开放任何端口。"

pillars:
  eyebrow: "你能得到什么"
  title: "该有的访问方式都有，一个端口都不用开"
  items:
    - icon: "terminal"
      size: "wide"
      title: "浏览器里的录制终端"
      text: "在控制台里打开任何在线设备的 Shell，走的是 Agent 已有的出站 mTLS 连接，并自动压缩录制为 `asciicast v2`。笔记本上不用装东西，设备上也不用额外配置。"
      points:
        - "所有套餐都有（含免费版），新工作区默认自动启用全部 6 大内置插件"
        - "按角色授权，会话录制按套餐留存 7 天至 3 年以备审计回放"
        - "通过受 SSO 保护的 Proxy-Edge HTTPS 链接打开设备上的网页（如 Home Assistant），或用 `atoloa-cli` 将端口转发到笔记本"
    - icon: "key"
      size: "wide"
      title: "用自己的 SSH 客户端直连"
      text: "在 macOS、Linux 或 Windows 上执行 `atoloa-cli login --server https://api.atoloa.com` 完成浏览器 OAuth 登录（支持 Google/GitHub；密码账号用 `--email`，CI 用 `--api-key`）。直接运行 `ssh -o ProxyCommand='atoloa-cli ssh %h' pi@<device-name>`，或转发任意端口与 SOCKS5 供 `scp` 和 VS Code Remote-SSH 使用。"
    - icon: "globe"
      title: "穿透 CGNAT、4G 和星链"
      text: "节点通过打洞（STUN、UPnP、NAT-PMP、PCP）建立直连（P2P 直连流量 100% 免费）；做不到时自动回退到 TCP 443 加密 DERP 中继。"
    - icon: "mesh"
      title: "一台网关，带上整个现场"
      text: "摄像头、PLC、打印机这类装不了 Agent 的设备，可通过纯用户态零 root SNAT 子网路由（推荐部署在 Linux 网关上）接入网络，在 macOS、Linux 或 Windows 上用 `atoloa-cli` 访问。"
    - icon: "chart"
      title: "连之前先知道它在不在线"
      text: "持续遥测采集（最短间隔：免费版 60 秒，Starter 30 秒，Pro 起 10 秒）、32 MiB 本地磁盘离线缓冲与预置离线/资源告警，机器掉线第一时间知晓。"

how:
  eyebrow: "使用流程"
  title: "三步，远程访问 CGNAT 后面的树莓派"
  steps:
    - title: "安装 Agent"
      text: "在树莓派、服务器、Mac 或工控机上执行控制台给出的安装命令（Windows 使用 `install.ps1`）。它用本机生成的 ML-DSA-65 密钥完成注册并主动外连——路由器上什么都不用改。"
      codeTitle: "树莓派 · root"
      code:
        - '<span class="p">$</span> curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | <span class="nowrap">CLAIM_TOKEN=<span class="s">&lt;token&gt;</span> sh</span>'
    - title: "打开录制浏览器终端"
      text: "新工作区已自动启用全部 6 大内置插件并创建 `Default Mesh`。设备在控制台上线后点“终端”即可获得录制 Shell——无论在工位、手机还是酒店 Wi-Fi 下。"
    - title: "或者用自己的 OpenSSH 客户端直连"
      text: "执行浏览器 OAuth 登录（单组织自动选中工作区；仅多组织时需执行 `atoloa-cli config set-tenant <org-id>`）。优先用 `atoloa-cli ssh` 按设备名直连，也可经 `Default Mesh` 转发任意端口或 SOCKS5。"
      codeTitle: "你的笔记本（macOS / Linux / Windows）"
      code:
        - '<span class="p">$</span> atoloa-cli login --server https://api.atoloa.com'
        - '<span class="p">$</span> ssh -o ProxyCommand=''atoloa-cli ssh %h'' pi@&lt;device-name&gt;'
        - '<span class="c"># 或经自动预置的 Default Mesh 转发任意端口 / SOCKS5：</span>'
        - '<span class="p">$</span> atoloa-cli network list'
        - '<span class="p">$</span> atoloa-cli network connect &lt;network-id&gt; --forward 127.0.0.1:2222=&lt;mesh-ip&gt;:22'

compare:
  eyebrow: "方案对比"
  title: "访问 NAT 后机器的几种方式"
  us: 1
  columns: ["", "Atoloa", "端口映射 + 动态域名", "反向 SSH / 跳板机", "内网穿透"]
  rows:
    - label: "CGNAT、4G、星链下可用"
      cells: ["yes", "no", "yes", "yes"]
    - label: "公网上不开放任何端口"
      cells: ["yes", "no", "part", "no"]
    - label: "不需要自己维护服务器"
      cells: ["yes", "yes", "no", "part"]
    - label: "按角色授权的录制浏览器终端"
      cells: ["yes", "no", "no", "no"]
    - label: "遥测、32 MiB 缓冲与离线告警"
      cells: ["yes", "no", "no", "no"]
  link:
    path: "/compare/frp-ngrok"
    text: "Atoloa 与 frp、ngrok 逐项对比"

faq:
  - q: "没有公网 IP，怎么远程访问家里或公司的设备？"
    a: "在设备上安装 `atoloa-agent`。它只建立出站连接，任何路由器和运营商 NAT 后面都能用；设备会出现在你的控制台里，用任意浏览器就能打开录制终端。路由器上不做任何映射，设备也不会获得公网地址。"
  - q: "怎么绕过 CGNAT 做远程访问？"
    a: "完全不需要入站端口。Atoloa Agent 从 CGNAT 后面主动外连；网络允许时，你的笔记本和设备通过 NAT 打洞点对点直连（流量 100% 免费），不允许时经 TCP 443 加密 DERP 中继转发。星链、4G/5G 路由器和小区宽带下用法相同。"
  - q: "内网穿透工具哪个好？Atoloa 和内网穿透有什么区别？"
    a: "frp、ngrok 这类内网穿透工具只负责把端口映射到公网地址。如果你需要带鉴权的访问与完整运维能力，Atoloa 更合适：设备不开放任何入站端口，成员登录后使用，浏览器终端按角色授权且自动录制，Proxy-Edge 可签发公开、成员 SSO 或邮箱白名单保护的可撤销 HTTPS 链接（Pro 起支持单机自定义域名），同时自带监控、告警和容器部署。"
  - q: "路由器端口映射安全吗？"
    a: "端口映射会把服务长期暴露在公网地址上，SSH 和管理后台上线几分钟内就会遭到全网扫描。虽然可以做加固，但最安全的端口是从来不开的那个——Atoloa 一个入站端口都不需要。"
  - q: "能远程 SSH 到 NAT 后面的设备吗？"
    a: "可以。新工作区默认自动启用全部 6 大插件并创建 `Default Mesh`，录制浏览器终端开箱即用。想用自己的 OpenSSH 客户端（`ssh`、`scp` 或 VS Code Remote-SSH）时，在 macOS、Linux 或 Windows 上运行 `atoloa-cli login --server https://api.atoloa.com`（支持 Google/GitHub 浏览器 OAuth、`--email` 与 `--api-key`），然后直接执行 `ssh -o ProxyCommand='atoloa-cli ssh %h' pi@<device-name>`。"
  - q: "需要固定 IP 或动态域名吗？"
    a: "不需要。在控制台或通过 `atoloa-cli ssh` 直接按设备名称访问，无论设备在哪、公网地址怎么变。"
  - q: "远程访问 NAS 的速度怎么样？"
    a: "用浏览器终端管理 NAS 时，带宽基本不是问题。若要直接访问 NAS 文件服务，在 macOS、Linux 或 Windows 上用 `atoloa-cli` 经 `Default Mesh` 转发对应端口即可。网络允许时点对点 WireGuard 直连不限流量，速度取决于两端上行带宽；无法直连时经加密中继转发，受中继与月度流量配额约束。"
  - q: "摄像头、PLC、打印机这类装不了 Agent 的设备怎么访问？"
    a: "在现场任意主机（推荐 Linux 网关）上安装 `atoloa-agent` 并开启纯用户态零 root SNAT 子网路由，网关后面的设备就能在 macOS、Linux 或 Windows 上经 `atoloa-cli` 安全访问。"
  - q: "支持 Windows 电脑吗？"
    a: "支持。`atoloa-agent` 提供原生 Windows `amd64` 与 `arm64` 构建，通过 `install.ps1` 注册为原生 Windows 服务 `AtoloaAgent`（支持 MeshCore、Proxy-Edge、遥测、文件日志与管道版 PowerShell/CMD 终端；Windows Docker 命名管道与 ConPTY 缩放持续完善中）。未装 Agent 的 Windows 机器也可经子网路由访问。"
  - q: "免费吗？"
    a: "免费版包含 10 台活跃设备（归档免费、P2P 直连免费）和 6 台个人机器，无需绑卡；Starter {price:starter:month}/月（30 台、5 席位）。详见[价格](/pricing/)。"
---
