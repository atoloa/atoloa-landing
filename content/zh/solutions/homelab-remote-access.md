---
title: "家庭实验室（Homelab）免端口映射远程访问"
linkTitle: "家庭实验室远程访问"
seoTitle: "Homelab 免端口映射远程访问 | Atoloa"
description: "零开放端口访问 Home Assistant、Jellyfin、Ollama 与 NAS：免费 P2P 组网、容器部署、录制终端与 38 个 MCP 工具。"
icon: "server"
weight: 6
date: 2026-09-15
lastmod: 2026-12-30
eyebrow: "家庭实验室与自托管"
heading: '随时随地访问你的 Homelab。<span class="gradient-text">零开放端口，一个控制台。</span>'
lead: "让 Home Assistant、Jellyfin、Ollama、OpenClaw 与 NAS 远离公网端口扫描。Atoloa 用一个轻量 Agent 同时给你免费点对点 WireGuard 组网、容器部署、录制浏览器终端、SSO Proxy-Edge 与 38 个 MCP 工具。"
heroCTA:
  secondary:
    text: "使用流程"
    url: "#how-it-works"

glance:
  title: "一眼看懂"
  rows:
    - { label: "永久免费版", text: "10 台活跃设备（归档免费、P2P 直连免费）+ 6 台个人机器，无需绑卡" }
    - { label: "容器部署", text: "可直接部署到静态 `Default` 集群或按设备标签发布（Linux 需 Docker，macOS 可配 `DOCKER_HOST`）" }
    - { label: "Web 管理界面", text: "签发受 SSO 或邮箱白名单保护的 Proxy-Edge HTTPS 链接（免费版临时 ≤24h，Starter 起永久，Pro 起支持单机自定义域名），或用 `atoloa-cli` 转发端口。" }
    - { label: "支持平台", text: "Linux（树莓派、Proxmox LXC/VM）、macOS（`launchd`）、Windows（`install.ps1` 原生服务 `AtoloaAgent`）与 OpenWrt `.ipk`。" }
    - { label: "影音与大模型高速直连", text: "NAT 允许时免费 P2P WireGuard 打洞直连，Jellyfin 串流与 Ollama 调用不经代理" }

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
      title: "给家人共享面板，不想折腾客户端"
      text: "家人只想在手机浏览器里打开 Home Assistant 或状态面板，不想装 VPN 客户端或配规则。纯组网工具逼着每台手机装客户端，裸露的内网穿透又容易被全网扫爆。"
  answer: "一个 Atoloa Agent 同时提供私密 WireGuard 组网（P2P 直连免费）、受 SSO/邮箱白名单保护的 Proxy-Edge HTTPS 链接、容器部署、录制浏览器终端与预置监控告警。"

pillars:
  eyebrow: "Homelab 开箱即用能力"
  title: "从树莓派到 GPU 主机，一个控制台全搞定"
  items:
    - icon: "box"
      size: "wide"
      title: "你的容器，直发集群或按标签部署"
      text: "填好镜像、端口、环境变量和命名卷，在控制台即可直接部署到静态 `Default` 集群或按设备标签建立的动态分组。目标 Linux 设备需安装 Docker（macOS 可配 `DOCKER_HOST`）。宿主机网络、目录绑定挂载与 `/dev` 设备路径默认禁止，需要时可通过租户与应用双层强制的宿主安全策略精细放行白名单。"
      points:
        - "设备先拉取新镜像再停旧容器，启动失败自动恢复旧容器；控制台暂未开放分批等待与整批自动回滚开关，发布后建议在设备上确认结果。"
        - "单台家庭主机或多地异地备份节点同样适用"
    - icon: "link"
      size: "wide"
      title: "受 SSO 保护的 Proxy-Edge 链接与端口转发"
      text: "通过 Proxy-Edge 签发受成员 SSO 或邮箱白名单保护的可撤销 HTTPS 链接（免费版临时 ≤24h / 2 端口，Starter 起永久不限端口，Pro 起支持单机自定义域名），或在 macOS、Linux、Windows 上用 `atoloa-cli` 经浏览器 OAuth（Google/GitHub）将端口私密转发到笔记本。"
      points:
        - "Agent 只向外连接，无需开放任何入站端口。在私有网络内，组织成员默认可访问设备端口（含 `127.0.0.1`），亦可通过 `ATOLOA_WG_MESHCORE_EXPORTS` 限制暴露端口。"
        - "新工作区自动创建绑定 `Default` 集群的 `Default Mesh`，P2P 点对点直连流量 100% 免费不限量。"
    - icon: "terminal"
      title: "在任意浏览器里打开录制终端"
      text: "出门在外应用异常？打开浏览器即可排查，会话自动录制为压缩 `asciicast v2`，容器也能在控制台直接重启。偏好本地 SSH？执行 `atoloa-cli login --server https://api.atoloa.com` 登录后用 `atoloa-cli ssh` 直连。"
    - icon: "chart"
      title: "32 MiB 缓冲 + 预置磁盘、CPU 与离线告警"
      text: "新工作区开箱即自动预置离线、CPU、内存与磁盘默认告警规则及邮件通知渠道（亦支持 Slack 与 Webhook），并配有 32 MiB 本地磁盘离线缓冲保护遥测与日志。"

how:
  eyebrow: "使用流程"
  title: "部署一个应用，随时随地安全访问"
  steps:
    - title: "一行命令接入家庭主机"
      text: "在 Ubuntu、树莓派、Proxmox 虚拟机或 Mac 上以 root 运行认领脚本（Windows 使用 `install.ps1`）。新工作区已自动启用全部 6 大内置插件并创建 `Default Mesh`。"
      codeTitle: "家庭服务器 · root"
      code:
        - '<span class="p">$</span> curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | <span class="nowrap">CLAIM_TOKEN=<span class="s">&lt;token&gt;</span> sh</span>'
    - title: "创建应用并直接部署"
      text: "在控制台创建应用与版本，填好镜像、端口和命名卷。可直接部署到静态 `Default` 集群，也可给设备打标签并建动态分组实现精准推送。Linux 主机需要安装 Docker。"
    - title: "经 Proxy-Edge 或笔记本访问"
      text: "在任意手机或浏览器通过受 SSO 或邮箱白名单保护的 Proxy-Edge HTTPS 链接访问；或在 macOS、Linux、Windows 上运行 `atoloa-cli login --server https://api.atoloa.com`（Google/GitHub 浏览器 OAuth），经 `Default Mesh` 将端口转发到本地。"

faq:
  - q: "免费版够个人家庭实验室用吗？"
    a: "够用。免费版包含 10 台活跃设备（归档免费、P2P 直连免费）、6 台个人机器、全部 6 大插件、录制浏览器终端、容器部署、预置告警、临时 SSO Proxy-Edge 与全部 38 个 MCP 工具，无需绑卡。超过 10 台活跃设备可选 Starter（{price:starter:month}/月，30 台设备）。"
  - q: "Home Assistant 和 Ollama 推荐怎么远程访问？"
    a: "两者都一样：可签发受 SSO/邮箱白名单保护的 Proxy-Edge HTTPS 链接，或在 macOS、Linux、Windows 上用 `atoloa-cli` 把端口转发到笔记本。Ollama（`:11434`）本身没有登录鉴权，请务必把 Proxy-Edge 访问范围限定为组织成员或指定邮箱，切勿设为公开。"
  - q: "支持树莓派、Proxmox 和 Windows 吗？"
    a: "支持。官方发布零依赖静态 Go 二进制，覆盖 Linux `amd64`、`arm64`、`armv7` 与 MIPS，以及 macOS（`launchd`）和 Windows（`install.ps1` 注册原生服务 `AtoloaAgent`）。容器部署支持 Linux（及配置 `DOCKER_HOST` 的 macOS），Windows Docker 命名管道与 ConPTY 缩放持续完善中。"
  - q: "能在控制台里部署 Node-RED、Home Assistant 这类应用吗？"
    a: "可以。普通容器默认支持命名卷；如果应用需要宿主机网络、宿主机目录挂载或 `/dev` 硬件路径（例如 Home Assistant 局域网发现或 USB Zigbee 网关），租户管理员可通过租户与应用双层强制的宿主安全策略精细放行白名单路径，也可以直接在设备上用 Docker 启动并通过同一张私有网络管理。"
---

## 访问和运维，一个 Agent 就够

多数家庭实验室都是从一台树莓派开始，不知不觉就堆起了 VPN 守护进程、SSH 跳板机、反向代理和监控告警容器。Atoloa 用一个只向外连接的轻量二进制，把私密 WireGuard 组网、SSO Proxy-Edge、录制浏览器终端、32 MiB 断网缓冲遥测和容器部署整合在一起。
