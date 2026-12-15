---
title: "Atoloa 与 balena 对比"
linkTitle: "Atoloa 对比 balena"
seoTitle: "Atoloa 和 balena 对比：不刷系统镜像，在现有 Linux 上运维设备集群"
description: "balena 在 balenaOS 上运行你的容器，每台设备都要刷写它的系统镜像；Atoloa 直接装在设备现有的 Linux 上，并提供设备之间的私有网络、带健康检查的灰度发布、遥测和告警。逐项对比，FAQ 中附 Mender，含资料来源。"
icon: "chip"
weight: 4
eyebrow: "Atoloa 对比 balena"
heading: 'Atoloa 与 balena：<span class="gradient-text">托管系统，还是沿用你现有的 Linux</span>'
lead: "balena 是一整套容器集群平台：每台设备运行 balenaOS，由 balena 负责更新，失败时可回滚。Atoloa 直接装在设备现有的 Linux 上，用私有 WireGuard 网络把设备连起来，并按健康检查分批发布容器和脚本。"
checked: 2026-12-10

glance:
  title: "一眼看懂"
  rows:
    - { label: "系统更新", verdict: "balena", side: "them", text: "刷写 balenaOS，更新失败自动回滚" }
    - { label: "现有 Linux", verdict: "Atoloa", side: "us", text: "一条命令安装，不用重刷" }
    - { label: "容器流水线", verdict: "balena", side: "them", text: "云端构建、docker-compose 发布、增量更新" }
    - { label: "设备之间的网络", verdict: "Atoloa", side: "us", text: "私有 WireGuard 网络；balena 禁止设备之间互通" }
    - { label: "计费", verdict: "方式相同", side: "even", text: "都按设备计费，都有免费额度" }

pillars:
  eyebrow: "怎么选"
  title: "看操作系统由谁来管"
  lead: "如果希望厂商连系统镜像一起管，选 balena；如果设备要保留自己的 Linux，选 Atoloa。"
  items:
    - icon: "chip"
      size: "wide"
      title: "这些情况，balena 更合适"
      text: "你在受支持的开发板上做产品，希望整套软件栈都有人托管。"
      points:
        - "每台设备都可以刷写 balenaOS，并且需要带自动回滚的系统更新"
        - "应用都是容器，用 docker-compose 发布，并支持增量（delta）更新"
        - "需要给设备上的 Web 服务一个公网地址"
        - "希望有一个可以自己部署的开源服务端（openBalena），功能少一些也可以"
    - icon: "server"
      size: "wide"
      title: "这些情况，Atoloa 更合适"
      text: "设备已经跑着 Linux（或 macOS），而且要继续用下去。"
      points:
        - "不用重刷系统：一条命令就能在 amd64、arm64 或 armv7 的 Linux 上装好 Agent"
        - "设备之间、设备和人之间需要一张私有网络，而不只是各自连到云端"
        - "需要金丝雀或滚动发布，每一批都由设备上的健康检查把关"
        - "设备离线时，告警要推送到邮件、Slack 或 Webhook"

compare:
  eyebrow: "逐项对比"
  title: "Atoloa 与 balena 功能对比"
  lead: "balena 的信息均来自 balena 官方页面，资料来源和核对日期列在本页末尾。"
  us: 1
  columns: ["", "Atoloa", "balena"]
  rows:
    - label: "设备上的操作系统"
      cells: ["你现有的 Linux（amd64、arm64、armv7）或 macOS", "balenaOS，以系统镜像形式刷写"]
    - label: "带自动回滚的系统更新"
      cells: ["no", "yes"]
    - label: "发布什么"
      cells: ["容器镜像或脚本", "容器，以 docker-compose 发布，支持增量更新"]
    - label: "发布控制"
      cells: ["滚动或金丝雀分批发布，每批由健康检查把关", "按集群或按设备锁定版本；更新锁"]
    - label: "设备之间的网络"
      cells: ["设备与成员之间的 WireGuard 私有网络", "不提供：balena 的 Cloudlink 禁止设备之间互通"]
    - label: "浏览器终端"
      cells: ["yes", "yes"]
    - label: "访问设备的 Web 界面"
      cells: ["公网反向代理：任意端口的随机 HTTPS 链接（预设、最长 365 天自定义或永久），随时撤销", "设备公网地址（80 端口）"]
    - label: "设备指标与日志"
      cells: ["每 30 秒采集 CPU、内存、磁盘和网络；journald 与文件日志", "CPU、温度、内存和磁盘；日志与诊断"]
    - label: "自建方案"
      cells: ["企业版可另行签约私有化部署", "openBalena：开源（AGPL-3.0），不含 Web 控制台和增量更新"]
    - label: "计费方式"
      cells: ["按设备计费：免费版 5 台；Plus 个人档 {price:plus:month}/月（15 台、2 席位）；Starter 团队档 {price:starter:month}/月（25 台、5 席位）", "按设备计费：前几台设备免费，之后按集群规模选套餐"]
  link:
    path: "/solutions"
    text: "大家用 Atoloa 连接什么"

sources:
  - { title: "balena 价格", url: "https://www.balena.io/pricing" }
  - { title: "balena：平台概览", url: "https://www.balena.io/overview" }
  - { title: "balena：发布策略", url: "https://docs.balena.io/learn/deploy/release-strategy/release-policy/" }
  - { title: "balena：增量更新", url: "https://docs.balena.io/learn/deploy/delta/" }
  - { title: "balena：系统更新回滚", url: "https://docs.balena.io/reference/os/updates/rollbacks/" }
  - { title: "balena：SSH 访问", url: "https://docs.balena.io/learn/manage/ssh-access/" }
  - { title: "balena：设备操作与公网地址", url: "https://docs.balena.io/learn/manage/actions/" }
  - { title: "balena：设备指标", url: "https://docs.balena.io/reference/supervisor/device-metrics/" }
  - { title: "balena：安全（Cloudlink）", url: "https://docs.balena.io/learn/introduction/security/" }
  - { title: "openBalena GitHub 仓库", url: "https://github.com/balena-io/open-balena" }
  - { title: "Mender：简介", url: "https://docs.mender.io/overview/introduction" }
  - { title: "Mender 价格", url: "https://mender.io/pricing/plans" }
  - { title: "Mender：Troubleshoot 附加功能", url: "https://mender.io/pricing/add-ons/troubleshoot" }

faq:
  - q: "要不要从 balena 换到 Atoloa？"
    a: "如果设备跑的是自己的 Linux，你发布的是容器或脚本，同时还需要私有网络和告警，换过来更合适。如果你希望系统镜像也由厂商托管，需要带回滚的系统更新，继续用 balena：Atoloa 不更新操作系统。"
  - q: "Atoloa 会更新操作系统或固件吗？"
    a: "不会。Atoloa 发布的是容器、脚本和它自己的 Agent，不会替换设备的操作系统或固件。Agent 升级有 180 秒看门狗保护，新版本出问题时会自动恢复上一版。"
  - q: "需要重刷设备吗？"
    a: "不需要。一条命令就能在设备现有的 Linux 上装好 Agent，并配置为 systemd、OpenWrt procd、SysV init 或 launchd 服务。"
  - q: "Mender 呢？"
    a: "Mender 专注于 OTA 更新：根文件系统 A/B 整体更新，失败时自动回滚；应用则通过 update module 更新。它的客户端和服务端都以 Apache 2.0 开源，远程终端和端口转发属于 Troubleshoot 附加功能。Atoloa 不更新系统镜像，它提供私有网络、容器与脚本发布、遥测和告警，两者负责的是不同层面。"
  - q: "价格怎么比？"
    a: "两者都按设备计费。balena 前几台设备免费，之后按集群规模选套餐。Atoloa 免费版包含 5 台设备和 2 个成员，无需绑卡；Plus 个人档 {price:plus:month}/月起（15 台设备、2 席位），Starter 团队档 {price:starter:month}/月（25 台设备、5 席位）。"
---

## 一句话总结

balena 和 Atoloa 都能在一个控制台里管理一批设备上运行的软件，都能在浏览器里打开终端。

balena 管的是整套软件栈：每台设备运行 balenaOS，这是要刷写到设备上的系统镜像；
balena 负责构建你的容器、以增量方式发布新版本，并更新系统、失败时自动回滚。

Atoloa 不碰操作系统：它装在设备现有的 Linux 上，把设备和人放进一张私有 WireGuard
网络，并分批发布容器或脚本，每一批都要通过健康检查。

## balena 领先的地方

- **操作系统。** 系统更新有两条自动回滚路径。Atoloa 不更新操作系统或固件。
- **容器流水线。** 在 balena 的服务器上构建、以 docker-compose 发布、增量更新、锁定版本。
- **设备公网地址。** 设备 80 端口上的 Web 服务可以获得一个公网地址。
- **开源服务端。** openBalena（AGPL-3.0）可以自己部署，但没有 Web 控制台等部分功能。

## Atoloa 多出来的部分

- **不用重刷。** 在 amd64、arm64、armv7 的 Linux 或 macOS 上，一条命令装好。
- **设备之间的网络。** 设备和人通过加密的 WireGuard 网络互联；balena 的 Cloudlink
  只负责每台设备到云端的连接。
- **按健康检查灰度发布。** 滚动或金丝雀分批发布，每一批都由设备上的 TCP 或 HTTP 健康
  检查把关。balena 文档中做金丝雀发布的方式，是把选定的设备锁定到某个版本。
