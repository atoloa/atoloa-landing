---
title: "Atoloa 与 balena 对比"
linkTitle: "Atoloa 对比 balena"
seoTitle: "Atoloa vs balena：免重刷系统容器运维"
description: "balena 需刷 balenaOS；Atoloa 装在现有 Linux，含容器宿主白名单、免费 P2P WireGuard、38 MCP 与客户门户。"
date: 2026-09-15
lastmod: 2026-12-30
icon: "chip"
weight: 3
aliases:
  - "/vs/balena/"
eyebrow: "Atoloa 对比 balena"
heading: 'Atoloa 与 balena：<span class="gradient-text">重刷托管系统，还是沿用你现有的 Linux</span>'
lead: "balena 通过给每台设备刷写 balenaOS 接管整套软件栈，提供带回滚的系统更新与 docker-compose 增量发布。Atoloa 不锁定制系统：一条命令装进你现有的 Ubuntu、Debian、Jetson、树莓派或 OpenWrt Linux，配备双层强制容器宿主安全策略、免费 P2P WireGuard 组网，以及 Pro 起即可启用的 B2B2X 客户门户。"
checked: 2026-12-30

glance:
  title: "一眼看懂"
  rows:
    - { label: "宿主机 OS 更新", verdict: "balena", side: "them", text: "刷写 balenaOS，支持双路径自动回滚的系统更新" }
    - { label: "不锁定制系统", verdict: "Atoloa", side: "us", text: "单二进制装在现有 Linux（Debian、Ubuntu、Jetson、树莓派、OpenWrt），免重刷" }
    - { label: "宿主安全策略", verdict: "Atoloa", side: "us", text: "租户 + 应用双层白名单精细放行 `/dev`、绑定挂载与 host 网络" }
    - { label: "容器构建流水线", verdict: "balena", side: "them", text: "云端构建、docker-compose 多容器发布与二进制增量更新" }
    - { label: "设备组网与门户", verdict: "Atoloa", side: "us", text: "免费 P2P WireGuard + SSO Proxy-Edge + B2B2X 门户（Pro 3 角色/2 域名；Business 25 角色/10 域名/SSO/SIEM/99.9% SLA）" }
    - { label: "计费方式", verdict: "按设备计费", side: "even", text: "Atoloa：10 台免费，Starter {price:starter:month}/月（30 台），Pro {price:scale:month}/月（100 台）；balena：10 台免费，Prototype $159/月（30 台），Pilot $329/月，Production $1,439/月" }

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
        - "零 balenaOS 锁定：在现有 Linux（`amd64`、`arm64`、`armv7`、`mips*`/`mips64*` 软浮点）上装一个静态二进制即可，另提供原生 macOS 与 Windows Agent 负责远程接入与基础运维"
        - "双层强制容器宿主安全策略：在 Linux 上默认封禁高危权限，允许管理员按租户和应用精细放行 `/dev` 硬件路径、绑定挂载与 host 网络"
        - "纯用户态 WireGuard 组网（P2P 直连流量免费、TCP 443 DERP 回退）+ SSO Proxy-Edge HTTPS 入口与自定义域名（Pro 2 / Business 10 / Enterprise 100）"
        - "免费版开放全部 38 个受人工审批保护的 MCP 工具与 32 MiB 断网缓冲；Pro（{price:scale:month}/月）开放入门 B2B2X（3 角色、2 域名），Business（{price:business:month}/月）升级至 25 角色、10 域名、OIDC/SAML SSO、3 SIEM、专属中继与 99.9% SLA"

compare:
  eyebrow: "逐项对比"
  title: "Atoloa 与 balena 功能对比"
  lead: "balena 的信息均来自 balena 官方页面，资料来源和核对日期列在本页末尾。"
  us: 1
  columns: ["", "Atoloa", "balena"]
  rows:
    - label: "设备上的操作系统"
      cells: ["沿用现有 Linux（`amd64`、`arm64`、`armv7`、`mips*`/`mips64*`，完整 6 插件能力）、Docker，以及原生 macOS 与 Windows Agent（Windows 暂不支持 Docker 容器与 ConPTY 缩放）", "balenaOS，以系统镜像形式刷写"]
    - label: "带自动回滚的宿主机 OS 更新"
      cells: ["不支持（Agent 升级过程配备独立的 180 秒抗变砖自动回滚看门狗）", "yes"]
    - label: "部署对象与更新机制"
      cells: ["在 Linux 上按标签部署容器镜像（先拉取新镜像再停旧容器；新容器启动失败时重启旧容器）", "以 `docker-compose` 发布容器，支持云端构建、增量更新与版本锁定"]
    - label: "容器宿主安全策略（/dev、绑定挂载、host 网络）"
      cells: ["支持（默认拒绝；控制面与 Agent 端双重强制校验租户+应用白名单）", "在 balenaOS 的 `docker-compose` 服务定义中配置"]
    - label: "设备之间的私有网络"
      cells: ["纯用户态 WireGuard 组网（P2P 直连流量免费不限量、TCP 443 DERP 回退、现场局域网子网路由）", "不提供：balena 的 Cloudlink 禁止设备之间互通"]
    - label: "录制浏览器终端"
      cells: ["支持（出站 mTLS、按角色授权、`asciicast v2` 会话录制回放）", "浏览器 SSH 终端（无内置会话录制回放）"]
    - label: "访问设备的 Web 界面"
      cells: ["Proxy-Edge HTTPS 链接（公开、工作区 SSO 或邮箱白名单）：免费版临时 ≤24h（2 端口），Starter+ 永久，自定义域名 ACME/自有证书（Pro 2 / Business 10 / Enterprise 100）", "设备公网地址（80 端口）"]
    - label: "设备遥测、日志、离线缓冲与告警"
      cells: ["CPU、内存、磁盘与网络（60s / 30s / 10s）；32 MiB 断网缓冲；PromQL 仪表盘；journald/文件日志；邮件/Slack/Webhook 告警", "CPU、温度、内存与磁盘；日志与诊断"]
    - label: "带人工审批队列的 MCP AI 运维"
      cells: ["支持（免费版经 OAuth 2.1 开放全部 38 个工具，写操作进人工审批队列；Starter+ 支持自动策略）", "no"]
    - label: "企业 SSO、B2B2X 客户门户与 SIEM"
      cells: ["Pro（{price:scale:month}/月）：3 自定义 RBAC 角色、PG 16 RLS 集群门户与 2 域名；Business（{price:business:month}/月）：25 角色、10 域名、OIDC & SAML 2.0 SSO、3 个 SIEM 目标、专属中继与 99.9% SLA", "Prototype（$159/月）起提供 SAML SSO；付费档提供组织访问控制"]
    - label: "自建方案"
      cells: ["Enterprise 私有化商业授权", "openBalena：开源（AGPL-3.0），不含 Web 控制台与增量更新"]
    - label: "计费方式"
      cells: ["按活跃设备：免费版 10 台（归档与 P2P 免费）；Starter {price:starter:month}/月（30 台、5 席位）；Pro {price:scale:month}/月（100 台、15 席位）；Business {price:business:month}/月（300 台、40 席位）；Enterprise {price:enterprise:year}/年（1,000 台）", "按集群档位：Free（10 台）；Prototype $159/月（30 台）；Pilot $329/月；Production $1,439/月；Enterprise 定制"]
  link:
    path: "/solutions"
    text: "看看团队如何用 Atoloa 运维设备"

sources:
  - { title: "balena 价格（Free / Prototype / Pilot / Production）", url: "https://www.balena.io/pricing" }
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

how:
  id: "evaluate"
  eyebrow: "如何评估与切换"
  title: "在现有 Linux 开发板上直接实测——免拔卡重刷"
  lead: "保留你手头的 Ubuntu、Debian、Jetson 或树莓派系统，几分钟对比容器发布、录制终端与 P2P 组网。"
  steps:
    - title: "在现有 Linux 上安装静态二进制"
      text: "用 Google 或 GitHub OAuth 注册免费工作区（10 台活跃永久免费、免绑卡），通过单条认领命令接入一台板卡。"
      codeTitle: "设备 · root"
      code:
        - '<span class="p">$</span> curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | <span class="nowrap">CLAIM_TOKEN=<span class="s">&lt;token&gt;</span> sh</span>'
    - title: "配合宿主安全策略发布容器"
      text: "仅按需放行 `/dev` 硬件路径或绑定挂载，按标签部署容器镜像，验证先拉后停防中断与 `asciicast v2` 录制终端。"
    - title: "验证 P2P 组网与客户门户"
      text: "经免费 P2P WireGuard 直连设备、通过 SSO Proxy-Edge 暴露本地界面，或在 Pro（{price:scale:month}/月）试用入门 B2B2X（3 角色、2 自定义域名）。"

faq:
  - q: "要不要从 balena 换到 Atoloa？"
    a: "如果设备已经跑着 Ubuntu、Debian、Jetson、树莓派系统或 OpenWrt，不想重刷 balenaOS，并且需要双层强制容器宿主安全策略、录制浏览器终端、免费 P2P WireGuard 组网、38 个 MCP 工具或 B2B2X 客户门户，换过来更合适。如果明确需要厂商托管的带回滚系统更新或云端增量构建，继续用 balena。"
  - q: "Atoloa 会更新操作系统或固件吗？"
    a: "不会。Atoloa 在 Linux 上部署容器镜像，从不替换设备的操作系统或固件。升级 Agent 本身时，升级过程配备 180 秒抗变砖自动回滚看门狗，新版启动异常将自动恢复至上一个可用版本。"
  - q: "容器需要访问 /dev、GPU 或宿主机目录时，Atoloa 宿主安全策略怎么工作？"
    a: "host 网络、绑定挂载和 `/dev` 硬件设备路径默认全部拒绝。租户管理员可以在租户级和应用级显式配置白名单，控制平面与设备端 Agent 在启动容器前双重核验——让机器人、视觉与工业应用安全访问所需硬件，同时不破坏集群隔离边界。"
  - q: "需要重刷设备吗？支持哪些操作系统？"
    a: "不需要重刷。在现有 Linux 上一条命令即可安装静态二进制并配置为 `systemd`、OpenWrt `procd` 或 SysV init 服务（`systemd` 生产验证最充分且具备全部 6 插件能力）。此外提供 macOS（`launchd`）与 Windows（原生 `AtoloaAgent` 服务）Agent，负责远程接入、MeshCore、Proxy-Edge、遥测与文件日志；需注意 Windows 暂不支持 Docker 容器管理与 ConPTY 终端窗口缩放。"
  - q: "Mender 呢？"
    a: "Mender 专注于 OTA 更新：根文件系统 A/B 整体更新、失败自动回滚，以及通过 update module 更新应用。客户端与服务端均以 Apache 2.0 开源，远程终端和端口转发属于 Troubleshoot 附加功能。Atoloa 不更新系统镜像，而是提供 WireGuard 组网、带宿主安全策略的容器部署、32 MiB 断网遥测缓冲、告警、38 个 MCP 工具与 B2B2X 客户门户，两者负责不同层面。"
  - q: "价格怎么比？"
    a: "balena 前 10 台免费，付费起跳至 Prototype（$159/月，30 台，含 SAML SSO）、Pilot（$329/月）与 Production（$1,439/月）。Atoloa 免费版永久包含 10 台活跃设备（归档与 P2P 免费）和 2 席位；Starter {price:starter:month}/月（30 台、5 席位）；Pro {price:scale:month}/月（100 台、15 席位，含入门 B2B2X：3 自定义角色与 2 自定义域名）；Business {price:business:month}/月（300 台、40 席位，25 角色、10 域名、OIDC/SAML SSO、3 SIEM、专属中继与 99.9% SLA）；Enterprise {price:enterprise:year}/年（1,000 台）。"
---

## 一句话总结

balena 和 Atoloa 都能在一个控制台里给边缘设备集群部署容器，并直接打开浏览器终端。

balena 接管整套软件栈：每台设备刷写 balenaOS，由 balena 构建 `docker-compose` 版本、下发二进制增量更新，并提供双路径自动回滚的系统更新；付费套餐从 Prototype（$159/月，30 台，含 SAML SSO）起步，进阶至 Pilot（$329/月）与 Production（$1,439/月）。

Atoloa 从不把你锁进专用系统：一条命令直接装进设备现有的 Linux——Ubuntu、Debian、NVIDIA Jetson、树莓派系统或 OpenWrt——叠加双层强制容器宿主安全策略、`asciicast v2` 录制浏览器终端、免费 P2P WireGuard 组网，以及 Pro（{price:scale:month}/月）起步、Business（{price:business:month}/月）满血升级的 B2B2X 客户门户。

## balena 领先的地方

- **托管宿主机系统更新。** balenaOS 更新具备两条自动回滚路径。Atoloa 不触碰底层操作系统或固件。
- **云端容器流水线。** 服务端构建镜像、多容器 `docker-compose` 发布、二进制增量更新与版本锁定。
- **开源自建核心。** `openBalena`（AGPL-3.0）支持自建，但不含 Web 控制台与增量更新。

## Atoloa 多出来的部分

- **不锁 balenaOS、免重刷。** 保留你现有的 Linux 发行版、厂商驱动和 BSP 内核，覆盖 `amd64`、`arm64`、`armv7` 及 `mips*` 软浮点设备（另提供 macOS 与 Windows 原生 Agent 负责远程接入与基础运维；Windows 暂不支持 Docker 容器管理与 ConPTY 缩放）。
- **录制终端与双层强制宿主安全策略。** 相比 balena 无内置录制回放的浏览器 SSH 终端，Atoloa 自动录制每段 `asciicast v2` 会话；host 网络、绑定挂载和 `/dev` 路径默认禁止，由租户策略与应用白名单双重核验放行。
- **P2P 免费的私有 WireGuard 组网。** 通过纯用户态 WireGuard 把设备和成员直接连通（支持 TCP 443 DERP 密文回退与现场局域网子网路由）；balena 的 Cloudlink 禁止设备之间互通。
- **B2B2X 客户门户、SSO Proxy-Edge 与 38 个 MCP 工具。** Pro（{price:scale:month}/月）即开放入门 B2B2X（3 自定义角色、PG 16 RLS 集群门户与 2 个自定义域名）；Business（{price:business:month}/月）升级至 25 角色、10 域名、OIDC/SAML 2.0 SSO、3 个 SIEM 目标、专属中继与 99.9% SLA；同时配备 32 MiB 断网缓冲、升级过程 180 秒抗变砖自动回滚看门狗与免费版全部 38 个受控 MCP 工具。

## 树莓派安全发布：容器先拉后停与 180 秒 Agent 看门狗

现场边缘集群最怕两件事：推错容器把业务搞挂，或者升级把连接进程搞崩导致树莓派永久失联。Atoloa 把业务容器发布与控制面连通性拆成两层独立保护：

1. **容器先拉后停与 MCP 灰度控制（应用层）。** 在租户与应用双层宿主安全策略中仅放行必要的 `/dev` 设备路径或目录挂载；发布新镜像标签时，`atoloa-agent` 会先拉完新镜像再停旧容器，若新容器启动失败则自动重启旧容器。通过 OAuth 2.1 MCP 接入 Claude Code 或 Cursor 时，可用 `deployments.create` 提交发布（免费版默认进入控制台人工审批队列），用只读的 `rollouts.failures` 和 `containers.inspect` 排查异常，并随时通过 `rollouts.pause` 或 `rollouts.cancel` 止损。
2. **180 秒抗变砖回滚看门狗（Agent 连通层）。** 因为 `atoloa-agent` 独立运行在宿主机上，业务容器崩溃不会切断出站 mTLS 通道和录制浏览器终端；当 `atoloa-agent` 自身升级时，独立的 180 秒看门狗（可通过 `atoloa-agent watchdog-status` 查看状态）会在新版 180 秒内未能完成健康同步或连续 3 次启动失败时，自动恢复经 SHA-256 校验的上一个已知可用二进制与配置，防止远程板卡失联变砖。
