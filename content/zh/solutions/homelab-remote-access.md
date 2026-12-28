---
title: "家庭实验室（Homelab）免端口映射远程访问"
linkTitle: "家庭实验室远程访问"
seoTitle: "家庭实验室远程访问方案：Home Assistant、Jellyfin、Ollama 零开放端口 | Atoloa"
description: "无需在路由器开放端口即可随时访问 Home Assistant、Jellyfin、Ollama、OpenClaw、Proxmox 与 NAS。内置 WireGuard 点对点组网、容器部署、浏览器终端与笔记本端口转发。免费版含 5 台设备。"
icon: "server"
weight: 5
eyebrow: "家庭实验室与自托管"
heading: '随时随地访问你的 Homelab。<span class="gradient-text">零开放端口，一个控制台。</span>'
lead: "让 Home Assistant、Jellyfin、Ollama、OpenClaw 与 NAS 远离公网端口扫描。Atoloa 用一个轻量 Agent 同时给你点对点 WireGuard 组网、容器部署、浏览器终端，以及从笔记本做端口转发的能力。"
heroCTA:
  secondary:
    text: "使用流程"
    url: "#how-it-works"

glance:
  title: "一眼看懂"
  rows:
    - { label: "永久免费版", text: "5 台设备 + 5 台个人机器，无需绑卡" }
    - { label: "容器部署", text: "按设备标签部署你自己的容器，可设端口、环境变量和命名卷（设备上需要有 Docker）" }
    - { label: "在笔记本上打开网页界面", text: "用 `atoloa-cli` 转发端口。公网 HTTPS 链接暂未可用。" }
    - { label: "支持平台", text: "Linux（含树莓派与 Proxmox LXC/VM）与 macOS。另提供 OpenWrt 的 .ipk 安装包，测试不如其他 Linux 版本充分，且 OpenWrt 上暂时不能设置端口清单。" }
    - { label: "影音与大模型高速直连", text: "NAT 允许时 WireGuard 打洞直连，Jellyfin 串流与 Ollama 调用不经代理" }

problem:
  eyebrow: "自托管玩家的真实痛点"
  title: "远程连回家里的服务器，不该拼凑五套工具"
  items:
    - kicker: "暴露风险"
      title: "开端口映射几分钟就会被扫爆"
      text: "把 8123、8096 或 22 端口映射到公网，立刻会引来全网撞库与漏洞扫描机器人。"
    - kicker: "运维碎片化"
      title: "VPN + 反代 + DDNS + 监控 + 跳板机"
      text: "分别维护 WireGuard、Nginx/Caddy、动态域名、监控容器和 SSH 入口，升级与排障成本成倍增加。"
    - kicker: "家人共享难"
      title: "给家人分享是另一回事"
      text: "家人只想用自己的手机打开 Home Assistant 或仪表盘，不想装你的那套工具。这件事 Atoloa 目前还解决不了：它没有手机客户端。需要对公众开放的服务，请继续使用现有的穿透工具（frp、ngrok、Cloudflare Tunnel）。"
  answer: "一个 Atoloa Agent 同时解决私密 WireGuard 组网、容器部署和主机监控告警。"

pillars:
  eyebrow: "Homelab 开箱即用能力"
  title: "从树莓派到 GPU 主机，一个控制台全搞定"
  items:
    - icon: "box"
      size: "wide"
      title: "你的容器，按标签部署"
      text: "填好镜像、端口、环境变量，数据放进命名卷，就能在控制台里部署，不用在几台机器之间来回复制 docker 命令。设备上需要有 Docker。部署的容器目前还不能挂载宿主机目录，也不能使用宿主机网络；应用的端口要通过端口转发访问，局域网里的其他机器不能直接打开。"
      points:
        - "把容器部署到带同一标签的所有设备。设备先拉取新镜像，再停掉旧容器；新容器启动失败时，会重新启动旧容器。发布目前不会分批等待、不检查应用健康状态，也不会整批回滚，请到设备上确认结果。"
        - "单台家庭主机或多地异地备份节点同样适用"
    - icon: "link"
      size: "wide"
      title: "网页界面开在笔记本上，不上公网"
      text: "不用把网页界面发布出去，用 `atoloa-cli` 把端口转发到笔记本即可（需要有密码的账号；用 Google 或 GitHub 注册的账号目前无法使用）。"
      points:
        - "Agent 只向外连接，你无需为它开放任何入站端口。在私有网络内，组织的任何成员都能访问设备上的端口（包括只监听 127.0.0.1 的服务），除非你用 Agent 的 ATOLOA_WG_MESHCORE_EXPORTS 设置加以限制。目前还不能按人或按端口设置规则。"
        - "先在控制台的“组网”里新建一个网络：新组织默认没有。"
    - icon: "terminal"
      title: "在任意浏览器里打开终端"
      text: "出门在外应用异常？打开浏览器即可排查，无需在借来的电脑上装 SSH 客户端；容器可以在控制台里重启。有密码的账号可以在笔记本上用 atoloa-cli 把本地端口经私有网络转发到设备，再用自己的 SSH 客户端连接。用 Google 或 GitHub 注册的账号目前无法使用 atoloa-cli，请用浏览器终端。"
    - icon: "chart"
      title: "自带磁盘、CPU 与离线告警"
      text: "系统盘快写满或主机离线时，通过邮件、Slack 或 Webhook 收到提醒。"

how:
  eyebrow: "使用流程"
  title: "部署一个应用，再从笔记本访问"
  steps:
    - title: "一行命令接入家庭主机"
      text: "在 Ubuntu、树莓派或 Proxmox 虚拟机上以 root 运行认领脚本。如果设备页面没有“终端”按钮，请打开“插件”，启用终端、容器、WireGuard、遥测和日志。"
      codeTitle: "家庭服务器 · root"
      code:
        - '<span class="p">$</span> curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | <span class="nowrap">CLAIM_TOKEN=<span class="s">&lt;token&gt;</span> sh</span>'
    - title: "创建应用并部署"
      text: "在控制台创建应用，再为它创建一个版本，填好镜像和端口，数据放进命名卷。给设备打一个标签，新建一个匹配这个标签的动态分组，然后把这个版本部署到该分组。设备上需要有 Docker。"
    - title: "从笔记本访问"
      text: "先在控制台的“组网”里新建一个网络（新组织默认没有），再用 `atoloa-cli` 转发应用端口（需要有密码的账号；用 Google 或 GitHub 注册的账号目前无法使用）。"

faq:
  - q: "免费版够个人家庭实验室用吗？"
    a: "够用。免费版包含 5 台设备、5 台个人机器、浏览器终端、容器部署与遥测告警，无需绑卡。如果设备超过 5 台，Plus 个人档仅需 {price:plus:month}/月（含 15 台设备）。"
  - q: "Home Assistant 和 Ollama 推荐怎么远程访问？"
    a: "两者都一样：在控制台的“组网”里新建一个网络，用 `atoloa-cli` 把端口转发到笔记本（需要有密码的账号；用 Google 或 GitHub 注册的账号目前无法使用）。Ollama（`:11434`）本身没有登录鉴权，在私有网络内组织的任何成员都能访问它，除非你为设备设置端口清单。公网 HTTPS 链接暂未可用。"
  - q: "支持树莓派和 Proxmox 吗？"
    a: "支持。官方发布零依赖静态 Go 二进制，覆盖 Linux `amd64`、`arm64`、`armv7`（以及 MIPS 与 macOS）。提供 Windows 版本，测试不如 Linux 版本充分。"
  - q: "能在控制台里部署 Node-RED、Home Assistant 这类应用吗？"
    a: "可以部署把数据放在命名卷里，又不需要宿主机网络、特权或设备硬件的容器。需要其中任何一样的应用，比如要自动发现设备的 Home Assistant，更适合直接在那台机器上用 Docker 启动。两种方式都能经私有网络访问。"
---

## 访问和运维，一个 Agent 就够

多数家庭实验室都是从一台树莓派开始，不知不觉就堆起了 VPN 守护进程、SSH 跳板机和监控告警容器。Atoloa 用一个只向外连接的轻量二进制，把私密 WireGuard 组网、浏览器终端、主机遥测和容器部署整合在一起。
