---
title: "家庭实验室（Homelab）免端口映射远程访问"
linkTitle: "家庭实验室远程访问"
seoTitle: "家庭实验室远程访问方案：Home Assistant、Jellyfin、Ollama 零开放端口 | Atoloa"
description: "无需在路由器开放端口即可随时访问 Home Assistant、Jellyfin、Ollama、OpenClaw、Proxmox 与 NAS。内置 WireGuard 点对点组网、一键容器应用模板库、浏览器终端与 SSO/邮箱白名单 HTTPS 分享链接。免费版含 5 台设备。"
icon: "server"
weight: 5
eyebrow: "家庭实验室与自托管"
heading: '随时随地访问你的 Homelab。<span class="gradient-text">零开放端口，应用一键上线。</span>'
lead: "让 Home Assistant、Jellyfin、Ollama、OpenClaw 与 NAS 远离公网端口扫描。Atoloa 用一个轻量 Agent 同时给你点对点 WireGuard 组网、一键容器模板库、浏览器终端，以及支持工作空间 SSO 或邮箱白名单的 HTTPS 分享链接。"
heroCTA:
  secondary:
    text: "使用流程"
    url: "#how-it-works"

glance:
  title: "一眼看懂"
  rows:
    - { label: "永久免费版", text: "5 台设备 + 5 台个人机器 + HTTPS 分享链接，无需绑卡" }
    - { label: "一键应用模板库", text: "内置 Home Assistant、Jellyfin、Ollama、OpenClaw、Node-RED、Grafana、Uptime Kuma 等 10 款模板" }
    - { label: "Share Links v2", text: "支持公开令牌、工作空间 SSO 或指定邮箱白名单，一键撤销" }
    - { label: "全平台覆盖", text: "Linux、树莓派、Proxmox、OpenWrt .ipk、Windows 原生服务、macOS" }
    - { label: "影音与大模型高速直连", text: "WireGuard P2P 打洞直连，Jellyfin 串流与 Ollama 调用不卡代理" }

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
      title: "家人手机不想装 VPN 客户端"
      text: "运维后台你想锁在私密内网里，但给家人分享 Home Assistant 或仪表盘时，最好直接点 HTTPS 链接、按邮箱验证即可打开。"
  answer: "一个 Atoloa Agent 同时解决私密 WireGuard 组网、精选容器部署、主机监控告警与 SSO 分享链接。"

pillars:
  eyebrow: "Homelab 开箱即用能力"
  title: "从树莓派到 GPU 主机，一个控制台全搞定"
  items:
    - icon: "box"
      size: "wide"
      title: "内置 10 款一键容器应用模板"
      text: "省去反复查阅 Docker 参数的麻烦：直接在控制台选用 Home Assistant（:8123）、Jellyfin（:8096）、Ollama（:11434）、OpenClaw（:18789）、Node-RED（:1880）、Grafana（:3000）、Uptime Kuma（:3001）、AdGuard Home 与 Nginx Proxy Manager 模板，按需微调端口与环境变量即可发布。"
      points:
        - "版本化容器规格，支持健康检查与一键回滚"
        - "单台家庭主机或多地异地备份节点同样适用"
    - icon: "link"
      size: "wide"
      title: "Share Links v2：公开、SSO 或邮箱白名单"
      text: "零域名配置把任意本地 Web 端口变成可随时撤销的 HTTPS 链接。敏感后台（如 OpenClaw 或 Grafana）可限制仅工作空间成员登录或仅白名单邮箱可访问。"
      points:
        - "5 分钟至 30 天快捷预设、最长 365 天自定义或永久有效"
        - "控制台或 MCP AI 工具随时一键撤销"
    - icon: "terminal"
      title: "手机和浏览器直接开终端 + 录屏回放"
      text: "出门在外容器异常或磁盘将满？打开浏览器即可直接排障，无需在借来的电脑上装 SSH 客户端。"
    - icon: "chart"
      title: "自带磁盘、CPU 与离线告警"
      text: "断电、断网或系统盘写满前第一时间通过邮件、Slack 或 Webhook 收到提醒。"

how:
  eyebrow: "使用流程"
  title: "三分钟部署并远程访问 Home Assistant 或 Ollama"
  steps:
    - title: "一行命令接入家庭主机"
      text: "在 Ubuntu、树莓派、Proxmox 虚拟机、Windows PC 或 OpenWrt 路由器上运行认领脚本。"
      codeTitle: "家庭服务器"
      code:
        - '<span class="p">$</span> curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | <span class="nowrap">CLAIM_TOKEN=<span class="s">&lt;token&gt;</span> sh</span>'
    - title: "从应用模板库一键创建应用"
      text: "进入 **应用与发布 → 应用模板**，选中 Home Assistant、Jellyfin、Ollama 或 OpenClaw，确认映射端口与挂载目录后直接下发。"
    - title: "走私密组网或开启 SSO 分享链接"
      text: "像 Ollama `:11434` 这类无鉴权 API 保持在 WireGuard 内网访问；带登录的 Web 控制台则可开启工作空间 SSO / 邮箱白名单 HTTPS 链接。"

faq:
  - q: "免费版够个人家庭实验室用吗？"
    a: "够用。免费版包含 5 台设备、5 台个人机器、浏览器终端、容器发布、遥测告警与 HTTPS 分享链接，无需绑卡。如果设备超过 5 台，Plus 个人档仅需 {price:plus:month}/月（含 15 台设备）。"
  - q: "Home Assistant 和 Ollama 推荐怎么远程访问？"
    a: "Home Assistant（`:8123`）既可以走私密 WireGuard 组网，也可以开启带工作空间 SSO 或邮箱白名单的 HTTPS 分享链接。Ollama（`:11434`）本身没有登录鉴权，强烈建议仅通过 WireGuard 私密访问，或在前端套 Open WebUI 后再通过 SSO 链接访问。"
  - q: "支持树莓派、Proxmox 和 NAS 吗？"
    a: "支持。官方发布零依赖静态 Go 二进制，覆盖 Linux `amd64`、`arm64`、`armv7`（以及 Windows、macOS 与 OpenWrt MIPS）。"
  - q: "有针对单个应用的详细部署教程吗？"
    a: "有，文档站已提供 Home Assistant、Jellyfin、Ollama、OpenClaw、Node-RED 与 Grafana 的逐步骤远程访问与模板部署指南。"
---

## 一个 Agent 替代五套边车容器

多数家庭实验室都是从一台树莓派开始，不知不觉就堆起了 VPN 守护进程、反向代理、DDNS 脚本、SSH 跳板机和监控告警容器。Atoloa 用一个纯出站的轻量二进制把私密 WireGuard 组网、SSO 分享链接、浏览器终端、主机遥测和一键容器模板整合在一起。
