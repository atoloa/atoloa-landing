---
title: "Atoloa 与 balena 对比"
linkTitle: "Atoloa 对比 balena"
seoTitle: "Atoloa 和 balena 对比：不锁 balenaOS，在现有 Linux 上做容器运维与宿主安全策略"
description: "balena 要求每台设备刷写 balenaOS 系统镜像；Atoloa 以单个二进制装在现有 Linux 上，提供租户+应用双层强制容器宿主安全策略（/dev 与挂载白名单）、免费 P2P WireGuard 组网、38 个 MCP 工具与 B2B2X 客户门户。"
icon: "chip"
weight: 3
aliases:
  - "/vs/balena/"
eyebrow: "Atoloa 对比 balena"
heading: 'Atoloa 与 balena：<span class="gradient-text">重刷托管系统，还是沿用你现有的 Linux</span>'
lead: "balena 通过给每台设备刷写 balenaOS 接管整套软件栈，提供带回滚的系统更新与 docker-compose 增量发布。Atoloa 不锁定制系统：一条命令装进你现有的 Ubuntu、Debian、Jetson、树莓派或 OpenWrt Linux，配备双层强制容器宿主安全策略、免费 P2P WireGuard 组网与 B2B2X 客户门户。"
checked: 2026-12-30

glance:
  title: "一眼看懂"
  rows:
    - { label: "宿主机 OS 更新", verdict: "balena", side: "them", text: "刷写 balenaOS，支持双路径自动回滚的系统更新" }
    - { label: "不锁定制系统", verdict: "Atoloa", side: "us", text: "单二进制装在现有 Linux（Debian、Ubuntu、Jetson、树莓派、OpenWrt），免重刷" }
    - { label: "宿主安全策略", verdict: "Atoloa", side: "us", text: "租户 + 应用双层白名单精细放行 `/dev`、绑定挂载与 host 网络" }
    - { label: "容器构建流水线", verdict: "balena", side: "them", text: "云端构建、docker-compose 多容器发布与二进制增量更新" }
    - { label: "设备组网与门户", verdict: "Atoloa", side: "us", text: "免费 P2P WireGuard + SSO Proxy-Edge + B2B2X PG RLS 客户门户（Business+）" }
    - { label: "计费方式", verdict: "按设备计费", side: "even", text: "Atoloa：10 台活跃免费（归档免费），Starter {price:starter:month}/月；balena：按设备规模套餐" }

pillars:
  eyebrow: "怎么选"
  title: "看你是否愿意把每台设备重刷成 balenaOS"
  lead: "如果希望厂商在受支持开发板上连系统镜像一起托管更新，选 balena；如果设备要保留自己的 Linux 并需要受控硬件访问、组网和客户门户，选 Atoloa。"
  items:
    - icon: "chip"
      size: "wide"
      title: "这些情况，balena 更合适"
      text: "你在受支持的开发板上做产品，希望宿主机系统镜像由厂商托管。"
      points:
        - "每台设备都可以刷写 balenaOS，并且需要带自动回滚的系统级更新"
        - "发布流程依赖云端 docker-compose 构建与二进制增量（delta）更新"
        - "需要开源自建服务端（`openBalena`，AGPL-3.0），哪怕不含 Web 面板与增量更新"
        - "设备之间不需要点对点 WireGuard 私网互通"
    - icon: "server"
      size: "wide"
      title: "这些情况，Atoloa 更合适"
      text: "设备已经跑着 Ubuntu、Debian、Jetson、树莓派系统或 OpenWrt，不能也不想重刷。"
      points:
        - "零 balenaOS 锁定：在现有 Linux（`amd64`、`arm64`、`armv7`、`mips*`/`mips64*` 软浮点）、macOS 或 Windows 上装一个静态二进制即可"
        - "双层强制容器宿主安全策略：默认封禁高危权限，允许管理员按租户和应用精细放行 `/dev` 硬件路径、绑定挂载与 host 网络"
        - "纯用户态 WireGuard 组网（P2P 直连流量免费、TCP 443 DERP 回退）+ SSO Proxy-Edge HTTPS 入口与 Business+ 自定义域名"
        - "免费版开放全部 38 个受人工审批保护的 MCP 工具与 32 MiB 断网缓冲；Business+ 解锁 B2B2X 集群级客户门户（PG 16 RLS）、OIDC/SAML SSO 与 SIEM"

compare:
  eyebrow: "逐项对比"
  title: "Atoloa 与 balena 功能对比"
  lead: "balena 的信息均来自 balena 官方页面，资料来源和核对日期列在本页末尾。"
  us: 1
  columns: ["", "Atoloa", "balena"]
  rows:
    - label: "设备上的操作系统"
      cells: ["沿用现有 Linux（`amd64`、`arm64`、`armv7`、`mips*`/`mips64*`）、macOS、Docker 或 Windows——免重刷系统", "balenaOS，以系统镜像形式刷写"]
    - label: "带自动回滚的宿主机 OS 更新"
      cells: ["no（Agent 自升级配有独立的 180 秒回滚看门狗）", "yes"]
    - label: "部署对象与更新机制"
      cells: ["按标签部署容器镜像（先拉取新镜像再停旧容器；新容器启动失败时重启旧容器）", "以 `docker-compose` 发布容器，支持云端构建、增量更新与版本锁定"]
    - label: "容器宿主安全策略（/dev、绑定挂载、host 网络）"
      cells: ["yes（默认拒绝；控制面与 Agent 端双重强制校验租户+应用白名单）", "在 balenaOS 的 `docker-compose` 服务定义中配置"]
    - label: "设备之间的私有网络"
      cells: ["纯用户态 WireGuard 组网（P2P 直连流量免费不限量、TCP 443 DERP 回退、现场局域网子网路由）", "不提供：balena 的 Cloudlink 禁止设备之间互通"]
    - label: "录制浏览器终端"
      cells: ["yes（出站 mTLS、按角色授权、`asciicast v2` 会话录制）", "yes"]
    - label: "访问设备的 Web 界面"
      cells: ["Proxy-Edge HTTPS 链接（公开、工作区 SSO 或邮箱白名单）：免费版临时 ≤24h（2 端口），Starter+ 永久，Business+ 自定义域名（ACME/自有证书：10 / Enterprise 100）", "设备公网地址（80 端口）"]
    - label: "设备遥测、日志、离线缓冲与告警"
      cells: ["CPU、内存、磁盘与网络（最短间隔：免费版 60s、Starter 30s、Pro+ 10s）；32 MiB 断网缓冲；PromQL 仪表盘；journald/文件日志；邮件/Slack/Webhook 告警", "CPU、温度、内存与磁盘；日志与诊断"]
    - label: "带人工审批队列的 MCP AI 运维"
      cells: ["yes（免费版经 OAuth 2.1 开放全部 38 个工具，写操作进人工审批队列；Starter+ 支持自动策略）", "no"]
    - label: "企业 SSO、B2B2X 客户门户与 SIEM"
      cells: ["yes（Business+：OIDC & SAML 2.0 SSO、最多 25 个自定义 RBAC 角色、PG 16 RLS 集群级门户、实时 SIEM 审计流）", "高阶套餐提供 SAML SSO 与进阶访问控制"]
    - label: "自建方案"
      cells: ["Enterprise 私有化商业授权", "openBalena：开源（AGPL-3.0），不含 Web 控制台与增量更新"]
    - label: "计费方式"
      cells: ["按活跃设备计费：免费版 10 台（归档免费、P2P 免费）；Starter {price:starter:month}/月（30 台、5 席位）；Pro {price:scale:month}/月（100 台、15 席位）；Business {price:business:month}/月（300 台、40 席位）；Enterprise {price:enterprise:year}/年（1,000 台）", "按设备计费：前几台免费，之后按集群规模选套餐"]
  link:
    path: "/solutions"
    text: "看看团队如何用 Atoloa 运维设备"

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
    a: "如果设备已经跑着 Ubuntu、Debian、Jetson、树莓派系统或 OpenWrt，不想重刷 balenaOS，并且需要双层强制容器宿主安全策略、免费 P2P WireGuard 组网、38 个 MCP 工具或 B2B2X 客户门户，换过来更合适。如果明确需要厂商托管的带回滚系统更新或云端增量构建，继续用 balena。"
  - q: "Atoloa 会更新操作系统或固件吗？"
    a: "不会。Atoloa 部署容器镜像并升级自身 Agent，不会替换设备的操作系统或固件。Agent 自升级配有 180 秒看门狗，新版未能在 180 秒内正常上线时自动退回上一个版本。"
  - q: "容器需要访问 /dev、GPU 或宿主机目录时，Atoloa 宿主安全策略怎么工作？"
    a: "host 网络、绑定挂载和 `/dev` 硬件设备路径默认全部拒绝。租户管理员可以在租户级和应用级显式配置白名单，控制平面与设备端 Agent 在启动容器前双重核验——让机器人、视觉与工业应用安全访问所需硬件，同时不破坏集群隔离边界。"
  - q: "需要重刷设备吗？"
    a: "不需要。一条命令即可在现有 Linux 上安装静态 Agent 二进制，并配置为 `systemd`、OpenWrt `procd`、SysV init 或 `launchd` 服务（其中 `systemd` 生产验证最充分）。"
  - q: "Mender 呢？"
    a: "Mender 专注于 OTA 更新：根文件系统 A/B 整体更新、失败自动回滚，以及通过 update module 更新应用。客户端与服务端均以 Apache 2.0 开源，远程终端和端口转发属于 Troubleshoot 附加功能。Atoloa 不更新系统镜像，而是提供 WireGuard 组网、带宿主安全策略的容器部署、32 MiB 断网遥测缓冲、告警、38 个 MCP 工具与 B2B2X 客户门户，两者负责不同层面。"
  - q: "价格怎么比？"
    a: "两者都按设备计费。balena 前几台设备免费，之后按集群规模选套餐。Atoloa 免费版永久包含 10 台活跃设备（归档免费、P2P 直连流量免费）与 2 个席位，无需绑卡（含 6 大插件与 38 个 MCP 工具）；Starter {price:starter:month}/月（30 台、5 席位），Pro {price:scale:month}/月（100 台、15 席位），Business {price:business:month}/月（300 台、40 席位，含 OIDC/SAML SSO、B2B2X 客户门户、10 个自定义 Proxy-Edge 域名与 3 个 SIEM 目标），Enterprise {price:enterprise:year}/年（1,000 台）。"
---

## 一句话总结

balena 和 Atoloa 都能在一个控制台里给边缘设备集群部署容器，并直接打开浏览器终端。

balena 接管整套软件栈：每台设备刷写 balenaOS，由 balena 构建 `docker-compose`
版本、下发二进制增量更新，并提供双路径自动回滚的系统更新。

Atoloa 从不把你锁进专用系统：一条命令直接装进设备现有的 Linux——Ubuntu、Debian、
NVIDIA Jetson、树莓派系统或 OpenWrt——叠加密钥级双层强制容器宿主安全策略、免费
P2P WireGuard 组网，并能直接扩展到带自定义 Proxy-Edge 域名、OIDC/SAML 2.0 SSO
与 SIEM 审计流的 B2B2X 客户门户。

## balena 领先的地方

- **托管宿主机系统更新。** balenaOS 更新具备两条自动回滚路径。Atoloa 不触碰底层操作系统或固件。
- **云端容器流水线。** 服务端构建镜像、多容器 `docker-compose` 发布、二进制增量更新与版本锁定。
- **开源自建核心。** `openBalena`（AGPL-3.0）支持自建，但不含 Web 控制台与增量更新。

## Atoloa 多出来的部分

- **不锁 balenaOS、免重刷。** 保留你现有的 Linux 发行版、厂商驱动和 BSP 内核，覆盖
  `amd64`、`arm64`、`armv7` 及 `mips*` 软浮点设备。
- **双层强制容器宿主安全策略。** host 网络、绑定挂载和 `/dev` 路径默认禁止，由租户策略与
  应用白名单双重核验（控制面与 Agent 端双端强制执行），让机器人、AI 视觉和工业应用安全接入硬件。
- **P2P 免费的私有 WireGuard 组网。** 通过纯用户态 WireGuard 把设备和成员直接连通（支持
  TCP 443 DERP 密文回退与现场局域网子网路由）；balena 的 Cloudlink 禁止设备之间互通。
- **B2B2X 客户门户、SSO Proxy-Edge 与 38 个 MCP 工具。** 发布受 SSO 保护或自定义域名的
  HTTPS 门户（Business 10 个 / Enterprise 100 个），用 PostgreSQL 16 RLS 把买家隔离到专属集群，
  实时推送审计流到 SIEM，断网期间用 32 MiB 本地缓冲暂存遥测与日志，并在免费版即开放全部 38 个
  受人工审批保护的 MCP 工具。
