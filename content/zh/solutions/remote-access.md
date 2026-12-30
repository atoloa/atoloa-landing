---
title: "无公网 IP 远程访问"
linkTitle: "远程访问"
seoTitle: "穿透 CGNAT 无公网 IP 远程访问：免端口映射、免公网跳板机 | Atoloa"
description: "在运营商 CGNAT、4G/5G 或星链下远程访问 Linux 服务器、NAS 与树莓派：0 开放端口、无需动态域名，用浏览器终端、SSO Proxy-Edge 或 atoloa-cli 端口转发，10 台活跃设备永久免费。"
icon: "terminal"
weight: 2
eyebrow: "远程访问"
heading: '没有公网 IP，<span class="gradient-text">也能远程访问每一台机器</span>'
lead: "运营商 CGNAT、4G 和星链早已把公网 IP 收走了。Atoloa 给你一条不需要公网 IP 的路：只出不进的 Agent、浏览器里的终端，加上端到端加密的 WireGuard 网络。"
heroCTA:
  secondary:
    text: "看看怎么用"
    url: "#how-it-works"

glance:
  title: "一眼看懂"
  rows:
    - { label: "公网 IP", text: "不需要" }
    - { label: "端口映射", text: "不需要：Agent 只建立出站连接" }
    - { label: "可用的网络", text: "NAT、CGNAT、4G、星链，以及只放行 TCP 443 的防火墙" }
    - { label: "从哪里连", text: "任意浏览器；Linux 和 macOS 上还可用 `atoloa-cli`" }
    - { label: "HTTPS 链接", text: "内置 Proxy-Edge HTTPS 链接，支持公开、成员 SSO 或邮箱白名单（免费版临时 ≤24h，Starter 起永久，Business+ 支持自定义域名）。" }
    - { label: "免费版", text: "10 台活跃设备（归档免费），无需绑卡" }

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
      title: "浏览器里的终端"
      text: "在控制台里打开任何在线设备的 Shell，走的是 Agent 已有的出站连接。笔记本上不用装东西，设备上也不用配置。"
      points:
        - "所有套餐都有，包括免费版"
        - "按角色授权"
        - "通过受 SSO 保护的 Proxy-Edge HTTPS 链接打开设备上的网页（如 Home Assistant），或把端口转发到笔记本（端口转发需要有密码的账号；用 Google 或 GitHub 注册的账号目前无法使用）"
    - icon: "key"
      size: "wide"
      title: "用自己的 SSH 客户端"
      text: "有密码的账号可以在笔记本上用 atoloa-cli 把本地端口经私有网络转发到设备，再用自己的 SSH 客户端连接。用 Google 或 GitHub 注册的账号目前无法使用 atoloa-cli，请用浏览器终端。`ssh`、`scp` 和 VS Code Remote-SSH 连接转发出来的本地端口即可。"
    - icon: "globe"
      title: "穿透 CGNAT、4G 和星链"
      text: "节点通过打洞（STUN、UPnP、NAT-PMP、PCP）建立直连；做不到时自动回退到加密中继，网络只放行 443 端口也能连通。"
    - icon: "mesh"
      title: "一台网关，带上整个现场"
      text: "摄像头、PLC、打印机这类装不了 Agent 的设备，可以通过一台 Linux 网关把现场局域网路由进网络，再在 Linux 或 macOS 上用 `atoloa-cli` 访问（高级）。"
    - icon: "chart"
      title: "连之前先知道它在不在线"
      text: "持续遥测采集（最短采集间隔：免费版 60 秒，Starter 30 秒，Pro 起 10 秒）与内置设备离线告警，机器一掉线就能收到通知。"

how:
  eyebrow: "使用流程"
  title: "三步，远程访问 CGNAT 后面的树莓派"
  steps:
    - title: "安装 Agent"
      text: "在树莓派、服务器或工控机上执行控制台给出的安装命令。它用本机生成的证书完成注册并主动外连——路由器上什么都不用改。"
      codeTitle: "树莓派 · root"
      code:
        - '<span class="p">$</span> curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | <span class="nowrap">CLAIM_TOKEN=<span class="s">&lt;token&gt;</span> sh</span>'
    - title: "打开终端"
      text: "设备会在控制台里显示为在线，点“终端”就有一个 Shell——无论你在工位、手机上还是酒店 Wi-Fi 下。如果设备页面没有“终端”按钮，请打开“插件”，启用终端、容器、WireGuard、遥测和日志。"
    - title: "或者用自己的 SSH 客户端"
      text: "使用系统自动创建的 Default Mesh，通过 `atoloa-cli` 转发设备的 SSH 端口，让 OpenSSH 连本地端口。如果你是组织所有者并用密码登录，需要先在控制台设置两步验证。"
      codeTitle: "你的笔记本"
      code:
        - '<span class="p">$</span> atoloa-cli login --server https://api.atoloa.com --email you@example.com'
        - '<span class="p">$</span> atoloa-cli config set-tenant &lt;organization-id&gt;'
        - '<span class="p">$</span> atoloa-cli network list'
        - '<span class="p">$</span> atoloa-cli network peers &lt;network-id&gt;'
        - '<span class="p">$</span> atoloa-cli network connect &lt;network-id&gt; --forward 127.0.0.1:2222=&lt;mesh-ip&gt;:22'
        - '<span class="p">$</span> ssh -p 2222 pi@127.0.0.1'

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
    - label: "按角色授权的浏览器终端"
      cells: ["yes", "no", "no", "no"]
    - label: "遥测与离线告警"
      cells: ["yes", "no", "no", "no"]
  link:
    path: "/compare/frp-ngrok"
    text: "Atoloa 与 frp、ngrok 逐项对比"

faq:
  - q: "没有公网 IP，怎么远程访问家里或公司的设备？"
    a: "在设备上安装 Atoloa Agent。它只建立出站连接，任何路由器和运营商 NAT 后面都能用；设备会出现在你的控制台里，用任意浏览器就能打开终端。路由器上不做任何映射，设备也不会获得公网地址。"
  - q: "怎么绕过 CGNAT 做远程访问？"
    a: "完全不需要入站端口。Atoloa Agent 从 CGNAT 后面主动外连；网络允许时，你的笔记本和设备通过 NAT 打洞直连，不允许时经加密中继转发。星链、4G/5G 路由器和小区宽带下用法相同。"
  - q: "内网穿透工具哪个好？Atoloa 和内网穿透有什么区别？"
    a: "frp、ngrok 这类内网穿透工具只负责把端口映射到公网地址。如果你需要带鉴权的访问与完整运维能力，Atoloa 更合适：设备不开放任何入站端口，成员登录后使用，浏览器终端按角色授权，Proxy-Edge 可签发公开、成员 SSO 或邮箱白名单保护的可撤销 HTTPS 链接（Business+ 支持自定义域名），同时自带监控、告警和容器部署。"
  - q: "内网穿透安全吗？"
    a: "内网穿透会让服务出现在公网地址上，SSH 和管理后台会被持续扫描。可以通过强口令、访问控制来加固，但最安全的端口是从来不开的那个——Atoloa 一个都不需要。"
  - q: "能远程 SSH 到 NAT 后面的设备吗？"
    a: "可以。浏览器终端无需在设备上做任何配置。如果设备页面没有“终端”按钮，请打开“插件”，启用终端、容器、WireGuard、遥测和日志。想用自己的 SSH 客户端时，直接使用系统自动创建的 Default Mesh，用 `atoloa-cli` 转发设备的 SSH 端口（需要有密码的账号；用 Google 或 GitHub 注册的账号目前无法使用），再让 `ssh`、`scp` 或 VS Code Remote-SSH 连本地端口。"
  - q: "需要固定 IP 或动态域名吗？"
    a: "不需要。在控制台里直接按设备名称访问，无论设备在哪、公网地址怎么变。"
  - q: "远程访问 NAS 的速度怎么样？"
    a: "用浏览器终端管理 NAS 时，带宽基本不是问题。若要直接访问 NAS 上的文件服务，属于高级用法：用 `atoloa-cli` 把对应端口转发到笔记本（需要有密码的账号；用 Google 或 GitHub 注册的账号目前无法使用）。网络允许时两端点对点直连，速度主要取决于两端的上行带宽；无法直连时经加密中继转发，速度受中继和流量额度影响。"
  - q: "摄像头、PLC、打印机这类装不了 Agent 的设备怎么访问？"
    a: "在现场放一台 Linux 网关，让它把现场局域网路由进网络（子网路由），网关后面的设备就能经网关访问——目前在 Linux 或 macOS 上用 `atoloa-cli`，属于高级用法；桌面客户端正在开发中。"
  - q: "支持 Windows 电脑吗？"
    a: "提供 Windows 版本，测试不如 Linux 版本充分。现场局域网里没装 Agent 的 Windows 主机，也可以经 Linux 网关的子网路由访问。"
  - q: "免费吗？"
    a: "免费版包含 10 台活跃设备（归档免费）和 6 台个人机器，无需绑卡；Starter {price:starter:month}/月（30 台、5 席位）。控制台已支持直接邀请成员。详见[价格](/pricing/)。"
---
