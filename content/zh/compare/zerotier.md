---
title: "Atoloa 与 ZeroTier 对比"
linkTitle: "Atoloa 对比 ZeroTier"
seoTitle: "Atoloa vs ZeroTier：三层组网运维对比二层"
description: "对比 Atoloa 与 ZeroTier：二层网络 vs 10 台商用免费 WireGuard 运维面，含最新定价、38 MCP 与 1.16.0 许可。"
date: 2026-09-15
lastmod: 2026-12-30
icon: "globe"
weight: 7
aliases:
  - "/vs/zerotier/"
eyebrow: "Atoloa 对比 ZeroTier"
heading: 'Atoloa 与 ZeroTier：<span class="gradient-text">只要网络，还是要能运维的网络</span>'
lead: "两者都能穿透 NAT 点对点组网，直连失败时经中继转发。ZeroTier 用自有协议模拟二层以太网，但其免费版已收紧至 10 台非商业设备。Atoloa 采用用户态 WireGuard（10 台活跃永久免费且可商用、P2P 直连免费），并补齐录制浏览器终端、容器宿主安全策略、32 MiB 断网缓冲、38 个 MCP 工具，以及 Pro 起即可启用的 B2B2X 客户门户。"
checked: 2026-12-30

glance:
  title: "一眼看懂"
  rows:
    - { label: "组网方式", verdict: "不同", side: "even", text: "Atoloa：用户态 WireGuard（三层，P2P 免费）；ZeroTier：自有协议（二层以太网）" }
    - { label: "客户端", verdict: "ZeroTier", side: "them", text: "覆盖电脑、手机与 MikroTik/OpenWrt 等路由器；Atoloa 桌面/移动客户端开发中" }
    - { label: "包级网络规则", verdict: "ZeroTier", side: "them", text: "flow rules 在每台设备上执行" }
    - { label: "集群运维与 38 MCP", verdict: "Atoloa", side: "us", text: "录制终端、容器与宿主策略、升级过程 180s 抗变砖回滚看门狗、32 MiB 缓冲、遥测日志告警与 38 个 MCP 工具" }
    - { label: "B2B2X 与企业级", verdict: "Atoloa", side: "us", text: "Pro（{price:scale:month}/月）含入门 B2B2X（3 角色、2 自定义域名）；Business（{price:business:month}/月）升至 25 角色、10 域名、OIDC/SAML SSO、3 SIEM 与 99.9% SLA" }
    - { label: "定价与免费版", verdict: "Atoloa（商用免费）", side: "us", text: "Atoloa 免费版 10 台永久免费且可商用（Starter {price:starter:month}/月、Pro {price:scale:month}/月）；ZeroTier 免费版收紧至 10 台非商业，Essential $18/月，Scale $179/月" }

pillars:
  eyebrow: "怎么选"
  title: "看网络要承载什么"
  lead: "如果虚拟以太网组网就是全部需求，ZeroTier 是强有力的选择；如果网络里的 Linux 机器需要长期运维与客户交付，Atoloa 能帮你省掉一整套额外工具。"
  items:
    - icon: "globe"
      size: "wide"
      title: "这些情况，ZeroTier 更合适"
      text: "需要一张灵活的二层虚拟网络，覆盖各种各样的设备。"
      points:
        - "需要二层网络：以太网桥接、组播或非 IP 协议"
        - "现在就要在电脑、手机和 MikroTik 等路由器上装原生客户端"
        - "希望包级规则在每台设备上执行（flow rules）"
        - "纯个人非商业用途，正好落在 ZeroTier 10 台免费额度内"
    - icon: "server"
      size: "wide"
      title: "这些情况，Atoloa 更合适"
      text: "网络是给你要运维的机器用的：服务器、网关、AI 主机、机器人与现场 Linux 设备。"
      points:
        - "希望 10 台活跃永久免费且允许商业使用（归档与 P2P 免费），同时自带录制浏览器终端、容器与宿主策略、32 MiB 断网缓冲、告警与 38 个 MCP 工具"
        - "纯用户态 WireGuard（全栈后量子、TCP 443 DERP 回退）和三层路由就够用，一台 Linux/OpenWrt 网关即可子网路由整个现场局域网"
        - "需要受 SSO 保护的 Proxy-Edge HTTPS 入口，以及 Pro（{price:scale:month}/月，3 角色 + 2 域名）起步、Business（{price:business:month}/月，25 角色、10 域名、OIDC/SAML SSO、3 SIEM、专属中继、99.9% SLA）满配的 B2B2X 客户门户"

compare:
  eyebrow: "逐项对比"
  title: "Atoloa 与 ZeroTier 功能对比"
  lead: "ZeroTier 的信息均来自 ZeroTier 官方页面，资料来源和核对日期列在本页末尾。"
  us: 1
  columns: ["", "Atoloa", "ZeroTier"]
  rows:
    - label: "穿透 NAT 的加密点对点网络"
      cells: ["支持（P2P 直连流量免费不限量）", "yes"]
    - label: "协议"
      cells: ["纯用户态 WireGuard（全栈后量子：`ML-DSA-65` + TLS 1.3 `X25519MLKEM768` + `ML-KEM-768`），三层 IP 路由", "ZeroTier 自有协议，模拟二层以太网"]
    - label: "直连失败时"
      cells: ["经 Atoloa 自营 TCP 443 DERP 中继转发（仅透传密文）", "由 ZeroTier 根服务器中继；UDP 受阻时改用 TCP 中继"]
    - label: "笔记本和手机客户端"
      cells: ["开发中；目前可用浏览器控制台与 `atoloa-cli`（Linux、macOS、Windows）", "Windows、macOS、Linux、iOS、Android，以及 MikroTik、OpenWrt 等路由器"]
    - label: "访问策略与 B2B2X 隔离"
      cells: ["Pro 起支持 3 自定义 RBAC 角色 + PG 16 RLS 集群门户，Business+ 升至 25 角色；设备侧支持 `ATOLOA_WG_MESHCORE_EXPORTS` 端口过滤", "flow rules 在每台设备上执行；自定义规则需更高档套餐"]
    - label: "登录与企业单点登录（SSO）"
      cells: ["自助注册使用 Google 或 GitHub OAuth（受邀或已设密码账号支持邮箱密码登录，密码管理员须启两步验证）；Business 与 Enterprise 内置 OIDC & SAML 2.0 SSO（JIT 与强制 SSO）", "付费套餐支持 OIDC 单点登录"]
    - label: "Proxy-Edge HTTPS 入口与自定义域名"
      cells: ["支持（SSO/邮箱白名单 HTTPS 链接：免费版临时 ≤24h / 2 端口，Starter+ 永久；自定义 ACME/自有证书域名：Pro 2 / Business 10 / Enterprise 100）", "no"]
    - label: "终端、容器与宿主策略、遥测、32 MiB 缓冲与 38 MCP 工具"
      cells: ["支持（内置于单个出站 Agent + 升级过程 180s 抗变砖回滚看门狗 + Business+ 实时 SIEM 审计流）", "ZeroTier 文档说明其不提供监控仪表盘；网络通过 UI、CLI、API 与 Webhook 管理"]
    - label: "自建部署与控制器许可"
      cells: ["Enterprise 私有化商业授权", "1.16.0 起控制器改为商业源码可见许可（仅限非商业免费；商业自建与离线部署需 Enterprise）；终端 Agent 保持 MPL-2.0"]
    - label: "计费方式"
      cells: ["按活跃设备（免费版可商用、归档与 P2P 免费）：免费版 10 台；Starter {price:starter:month}/月（30 台、5 席位）；Pro {price:scale:month}/月（100 台、15 席位、3 角色、2 域名）；Business {price:business:month}/月（300 台、40 席位、25 角色、10 域名、SSO、3 SIEM、99.9% SLA）；Enterprise {price:enterprise:year}/年（1,000 台）", "按设备计费：Free 收紧至 10 台（仅限个人非商业）；Essential $18/月；Scale $179/月；Enterprise 定制"]
  link:
    path: "/solutions/mesh-networking"
    text: "详细了解 Atoloa 异地组网"

sources:
  - { title: "ZeroTier 价格（Free / Essential / Scale / Enterprise）", url: "https://www.zerotier.com/pricing/" }
  - { title: "ZeroTier：协议", url: "https://docs.zerotier.com/protocol/" }
  - { title: "ZeroTier：中继", url: "https://docs.zerotier.com/relay/" }
  - { title: "ZeroTier：什么是控制器", url: "https://docs.zerotier.com/what-is-a-controller/" }
  - { title: "ZeroTier One 发布说明（1.16.0 控制器商业源码可见许可变更）", url: "https://github.com/zerotier/ZeroTierOne/blob/main/RELEASE-NOTES.md" }
  - { title: "ZeroTier：平台兼容性", url: "https://docs.zerotier.com/compatibility/" }
  - { title: "ZeroTier：flow rules", url: "https://docs.zerotier.com/rules/" }
  - { title: "ZeroTier：指标与监控", url: "https://docs.zerotier.com/metrics-monitoring/" }
  - { title: "ZeroTier 官方状态公告：2026 年 12 月安全事件（PEAUZTB）", url: "https://status.zerotier.com/posts/details/PEAUZTB" }

how:
  id: "evaluate"
  eyebrow: "如何评估与切换"
  title: "在一台 Linux 主机上与 ZeroTier 并行实测 Atoloa"
  lead: "Atoloa MeshCore 完全运行在用户态，不触碰 ZeroTier 虚拟以太网卡和路由，可零冲突并行验证运维能力。"
  steps:
    - title: "单机接入或批量迁移集群（免费版可商用）"
      text: "使用 Google 或 GitHub OAuth 注册免费工作区（10 台活跃永久免费且可商用、免绑卡），支持一次性认领令牌或可复用集群注册令牌（`CLAIM_TOKEN`）。如果团队规范禁止 `curl | sh`，可直接使用下文手动 SHA-256 校验步骤。"
      codeTitle: "设备 · root"
      code:
        - '<span class="p">$</span> curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | <span class="nowrap">CLAIM_TOKEN=<span class="s">&lt;fleet-token&gt;</span> sh</span>'
    - title: "体验 ZeroTier 不具备的运维能力"
      text: "打开 `asciicast v2` 录制浏览器终端、按 `/dev` 宿主安全白名单发布容器、查看带 32 MiB 断网缓冲的 PromQL 遥测并接入 38 个 MCP 工具。"
    - title: "发布 SSO Proxy-Edge 或 B2B2X 门户"
      text: "立即为设备 Web 管理页开启受工作区 SSO 保护的 HTTPS 链接，或在 Pro（{price:scale:month}/月，3 角色、PG 16 RLS 门户、2 域名）启动客户交付。"

faq:
  - q: "要不要从 ZeroTier 换到 Atoloa？"
    a: "如果网络里主要是你要运维的机器，希望 10 台免费额度支持商业使用，且不想继续拼凑终端访问、容器部署、遥测告警、客户门户和 AI 运维工具，换过来更省事。如果你需要二层以太网桥接，或者现在就要在每台笔记本、手机和 MikroTik 路由器上装原生客户端，继续用 ZeroTier 更合适：Atoloa 的桌面和移动客户端仍在开发中。详见 [Atoloa 异地组网](/solutions/mesh-networking/)。"
  - q: "ZeroTier 用的是 WireGuard 吗？"
    a: "不是。ZeroTier 使用自有协议，模拟二层以太网；Atoloa 使用纯用户态 WireGuard（全栈后量子：`ML-DSA-65` 设备身份 + TLS 1.3 `X25519MLKEM768` 控制面 + 混合 `X25519 + ML-KEM-768` 数据面）并做三层 IP 路由。"
  - q: "Atoloa 支持二层网络或以太网桥接吗？"
    a: "不支持。Atoloa 通过 WireGuard 路由 IP 流量；一台 Linux 或 OpenWrt 网关可以把整个现场局域网子网路由进网络，但不做以太网桥接，也不转发组播。需要二层网络时，ZeroTier 更合适。"
  - q: "ZeroTier 的网络控制器还开源吗？"
    a: "从 ZeroTier One 1.16.0（2025 年 8 月）起，网络控制器改为商业源码可见许可证，仅限非商业用途免费使用；商业用途、自建和离线部署需采购商业/Enterprise 授权。运行在设备端的 ZeroTier One Agent 仍采用 MPL-2.0 开源许可证。"
  - q: "Atoloa 可以自建吗？"
    a: "Atoloa 以托管云服务提供；Enterprise 年度合同支持私有化商业授权部署。"
  - q: "价格怎么比？"
    a: "ZeroTier 免费版已收紧至 10 台且仅限个人非商业使用，付费纯组网套餐为 Essential（$18/月）与 Scale（$179/月）。Atoloa 免费版永久包含 10 台活跃设备且**允许商业使用**（归档与 P2P 免费），自带 2 席位、6 大运维插件与 38 个 MCP 工具；Starter {price:starter:month}/月（30 台、5 席位），Pro {price:scale:month}/月（100 台、15 席位，含入门 B2B2X：3 角色与 2 自定义域名），Business {price:business:month}/月（300 台、40 席位，25 角色、10 域名、OIDC/SAML SSO、3 SIEM、专属中继与 99.9% SLA），Enterprise {price:enterprise:year}/年（1,000 台）。"
---

## 一句话总结

ZeroTier 和 Atoloa 都能把你的机器放进同一张穿透 NAT 的加密网络，两个节点无法直连时经中继转发。

ZeroTier 是一张通用的虚拟网络：使用自有协议，模拟二层以太网，能跑在电脑、手机和路由器上；目前其 Free 档已收紧至 10 台非商业设备，付费档为 Essential（$18/月）与 Scale（$179/月）。

Atoloa 是为你要运维的机器而做的纯用户态 WireGuard 控制平面。即使在免费版（10 台活跃永久免费且**可商用**、归档与 P2P 流量免费），也内置录制浏览器终端、双层强制容器宿主安全策略、32 MiB 断网遥测缓冲、告警、SSO Proxy-Edge 与全部 38 个 MCP 工具；进阶可直接在 Pro（{price:scale:month}/月，3 角色、2 域名）开启入门 B2B2X，在 Business（{price:business:month}/月）升至 25 角色、10 域名、OIDC/SAML 2.0 SSO、3 SIEM、专属中继与 99.9% SLA。

## ZeroTier 领先的地方

- **二层网络。** 以太网桥接、组播和非 IP 协议都能在 ZeroTier 网络上跑。Atoloa 只做三层 IP 路由。
- **客户端覆盖面广。** Windows、macOS、Linux、iOS、Android、Docker 以及 MikroTik、OpenWrt 等路由器均有原生客户端。Atoloa 桌面和移动客户端仍在开发中。
- **包级 flow rules。** 规则在收发两端每台设备上执行。Atoloa 侧重工作区 RBAC、B2B2X 集群级客户门户（PostgreSQL 16 RLS），以及设备侧 `ATOLOA_WG_MESHCORE_EXPORTS` 端口过滤。

## Atoloa 多出来的部分

- **录制浏览器终端。** 走 Agent 出站 mTLS 连接，按角色授予浏览器终端权限并自动以 `asciicast v2` 格式录制。
- **容器部署与宿主安全策略。** 按标签部署容器镜像（先拉新镜像再停旧容器、启动失败重启旧容器），并由租户与应用双层白名单精细控制 host 网络、绑定挂载与 `/dev` 路径。
- **遥测、日志、32 MiB 缓冲与 180 秒看门狗。** 可配采集间隔的 CPU、内存、磁盘与网络遥测（60s / 30s / 10s）、PromQL 仪表盘、journald/文件日志、邮件/Slack/Webhook 告警、32 MiB 断网缓冲，且升级过程配备 180 秒抗变砖自动回滚看门狗。
- **MCP AI 运维、SSO Proxy-Edge 与 B2B2X 门户。** 免费版经 OAuth 2.1 开放全部 38 个受人工审批的 MCP 工具；内置 SSO Proxy-Edge 链接；Pro（{price:scale:month}/月）开放入门 B2B2X（3 自定义角色、PG 16 RLS 门户与 2 自定义域名），Business（{price:business:month}/月）升级至 25 角色、10 域名、OIDC/SAML 2.0 SSO、3 个 SIEM 目标、专属中继与 99.9% SLA。

## 关于 ZeroTier 1.16.0 控制器许可证

2025 年 8 月发布的 ZeroTier One 1.16.0 将网络控制器调整为商业源码可见许可证，仅允许非商业用途免费使用，默认发布的二进制不再内置控制器，商业自建与离线部署需采购 Enterprise 授权。运行在每台设备上的终端 Agent 仍以 MPL-2.0 开源。如果你打算为企业自建控制器，请先核实 ZeroTier 授权条款。

## 批量迁移与手动 SHA-256 校验安装（免 curl | sh）

批量迁移现有集群无需逐台生成令牌，也不强制通过管道直接执行远程脚本。你可以在控制台创建可复用的集群注册令牌（自动化装机时传入 `CLAIM_TOKEN=<fleet-token>`），或先手动下载静态二进制并完成 SHA-256 校验后再执行注册：

```sh
curl -fsSLO https://dl.atoloa.com/latest/atoloa-agent-linux-amd64
curl -fsSLO https://dl.atoloa.com/latest/checksums.txt
grep "atoloa-agent-linux-amd64" checksums.txt | sha256sum -c -
sudo install -m 0755 atoloa-agent-linux-amd64 /usr/local/bin/atoloa-agent
sudo atoloa-agent bootstrap --server-url https://api.atoloa.com --claim-token <fleet-token>
```

官方 Release 同步发布无密钥 Cosign OIDC 签名与 CycloneDX/SPDX SBOM，方便安全团队独立核验构建产物来源。

## 从 ZeroTier 2026 年 12 月安全事件看托管控制面边界

2026 年 12 月，ZeroTier 披露了一起涉及 Legacy Central 的未授权访问事件（[PEAUZTB](https://status.zerotier.com/posts/details/PEAUZTB)，窗口期 2026 年 12 月 18–22 日）。ZeroTier 确认自建控制器、Root Servers、客户端二进制与端到端加密流量未受影响，但无法排除托管控制器密钥被访问的可能，建议托管用户重建网络、迁移设备并重置 MFA。

这起事件再次提醒所有托管式组网用户：任何协调控制面都是高价值信任锚点。Atoloa 采用纵深防御收敛控制面爆炸半径——设备端独立生成 `ML-DSA-65` 身份密钥、90 天短期且经 CRL 实时校验的 mTLS 证书、设备本地 `ATOLOA_WG_MESHCORE_EXPORTS` 端口限制、只可追加审计日志与实时 SIEM 流（Business+），并在 Enterprise 年度合同中提供私有化部署商业授权。
