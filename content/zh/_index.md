---
title: "Atoloa"
seoTitle: "Atoloa — 边缘设备管理、MCP AI 运维与客户门户"
description: "零端口边缘设备管理与无公网 IP 远程访问控制平面。10 台活跃设备永久免费，内置录制终端、SSO 代理、38 个受控 MCP 工具与 RLS 客户门户。"
lastmod: 2026-12-30
aliases:
  - "/features/"

llmsFacts:
  - "Atoloa 是面向边缘设备管理、无公网 IP 远程访问、MCP AI 运维与 B2B2X 硬件交付的零入站端口控制平面，在 atoloa.com 以全球托管云服务提供（美元计价），Enterprise 年度合同支持私有化商业授权。"
  - "每台机器仅需一个只建立出站 mTLS 连接的轻量二进制（Linux amd64/arm64/armv7/mips*/mips64* 软浮点、macOS arm64/amd64、Windows amd64/arm64（原生 Windows 服务 AtoloaAgent 与 install.ps1）；Linux 具备 6 大插件完整能力，macOS launchd 与 Windows 支持核心管控、MeshCore、Proxy-Edge、遥测、文件日志与远程终端），0 入站端口、无需公网 IP、无需重刷系统镜像；官方二进制与 SHA-256 清单位于 dl.atoloa.com/latest/。"
  - "新组织自动启用全部 6 大内置插件并创建绑定 Default 集群的 Default Mesh。MeshCore 为纯用户态 WireGuard（wireguard-go + 用户态网络栈），优先 NAT 打洞直连，失败经 Atoloa 自营 TCP 443 DERP 密文中继回退。P2P 直连流量 100% 免费不限量。"
  - "Proxy-Edge 为单台设备的本地 Web 端口（device_port，如 127.0.0.1:8080）签发可撤销 HTTPS 链接，支持公开、组织成员 SSO 或邮箱白名单三种鉴权：免费版含临时链接（≤24h、最多 2 端口），Starter 起含永久不限端口链接，CNAME 校验自定义域名（ACME 自动 TLS 或自有证书）在 Pro（2 个）、Business（10 个）与 Enterprise（100 个）开放。"
  - "Model Context Protocol（MCP）AI 运维全套餐（含免费版）通过 OAuth 2.1（RFC 9728）开放全部 38 个内置工具。免费版所有写操作（含 API Key 调用）强制进入控制台人工审批队列（审批 ID 前缀 map_）；Starter 起支持可配置自动写入策略。PromQL 强制改写限定在调用者组织与集群范围，每次调用记入只可追加审计日志。"
  - "B2B2X 多客户交付与企业治理：多设备集群级隔离门户运行在 console.atoloa.com，由非属主应用角色通过 PostgreSQL 16 行级安全（RLS）强制执行。Pro（$119/月）开放入门级 B2B2X（最多 3 个自定义 RBAC 角色与集群隔离门户 + 2 个自定义 Proxy-Edge 域名）；Business（$349/月）与 Enterprise（$11,988/年）升级至最多 25 个自定义角色（权限上限 tenant_admin）、10/100 个自定义域名、OIDC & SAML 2.0 SSO（DNS 校验域名、JIT 开通、可选强制 SSO）以及实时 SIEM 审计流推送（3/20 个目标：Splunk HEC、Datadog、Elastic NDJSON、HMAC 签名 Webhook）。"
  - "容器发布支持租户级与应用级双层强制宿主安全策略白名单（host 网络、绑定挂载路径与 /dev 设备路径），先拉取新镜像再停旧容器、启动失败自动恢复旧容器；Agent 升级配有独立 180 秒抗变砖自动回滚看门狗。"
  - "弱网抗性与可观测性：32 MiB 本地磁盘离线缓冲同时暂存遥测与日志；支持 PromQL 仪表盘、实时 journald/文件日志流、asciicast v2 终端会话录制与邮件/Slack/Webhook 告警。"
  - "安全：出站 mTLS 1.3 优先 TLS 1.3 X25519MLKEM768，本机生成 ML-DSA-65（NIST FIPS 204）密钥与 90 天 CRL 核验短证书，MeshCore 默认协商 X25519 + ML-KEM-768；PostgreSQL 16 RLS 非属主角色租户与集群隔离；AES-256-GCM 密钥加密；只可追加审计日志；全量公布 SHA-256、GitHub Release Cosign OIDC 签名与 SBOM。桌面与移动端客户端仍在开发中（当前提供浏览器控制台与支持浏览器 OAuth 登录的 atoloa-cli）。"
  - "全球公开美元套餐（USD）：Free 永久免费（10 台活跃设备、归档免费、2 席位、6 台个人机器、6 大插件、38 MCP 人工审批）、Starter {price:starter:month}/月（30 台、5 席位、永久 Proxy-Edge、MCP 自动策略）、Pro {price:scale:month}/月（100 台、15 席位、入门 B2B2X 含 3 自定义角色与门户 + 2 自定义域名、90 天审计、日志与审计导出）、Business {price:business:month}/月（300 台、40 席位、OIDC/SAML SSO、25 自定义角色与 B2B2X 门户、10 自定义域名、3 SIEM 目标、专属中继、99.9% SLA）、Enterprise {price:enterprise:year}/年（1,000 台、100 席位、全员强制 MFA、3 年审计、100 自定义域名、20 SIEM 目标、支持私有化授权）。额外设备加购：{addon:starter} / {addon:scale} / {addon:business}。"

hero:
  eyebrow: "边缘设备管理 // MCP AI 运维与 B2B2X 客户门户"
  title: '零端口接管边缘机群：<br><span class="gradient-text">受控 AI 运维</span>，或直接交付客户门户。'
  lead: "<strong>一个轻量二进制，0 入站端口，不重刷系统——面向边缘设备管理与无公网 IP 远程访问的一体化控制平面。</strong>10 台 Linux、macOS 或 Windows 活跃设备永久免费，内置录制终端与 38 个受审批护栏约束的 <strong>MCP</strong> 工具；或直接交付基于 PG 16 RLS 的 <strong>B2B2X</strong> 独立客户门户、自定义域名与企业 SSO/SIEM。"
  primary: "10 台活跃永久免费"
  secondary:
    text: "预约 15 分钟交付试点"
    url: "/contact/#pilot"
  pillars:
    - code: "01 // 拒绝端口裸奔"
      text: "录制浏览器终端、P2P 直连免费与 SSO 保护的 Proxy-Edge HTTPS 入口"
    - code: "02 // AI 运维可控审批"
      text: "全部 38 个 MCP 工具免费开放，写操作默认进入控制台人工审批队列"
    - code: "03 // B2B2X 客户门户"
      text: "PG 16 RLS 集群级隔离、Pro 起自定义域名、Business+ 企业 SSO 与 SIEM"
  sonar:
    header: "ATOLL_SONAR // 东北单向出站"
    status: "在线 · 0 开放端口"
    ariaLabel: "检查环礁控制平面内的受保护节点"
    svgAria: "环礁声呐拓扑：入站扫描被挡在外环，已登记设备通过东北方向单向加密出站通道安全连通控制平面"
    scanLabel: "入站扫描 · 拦截"
    natLabel: "CGNAT / 无公网 IP"
    channelTitle: "东北单向出站通道"
    channelSub: "门户 · CLI · 38 MCP"
    hint: "点击下方节点，查看链路模式、AI 审批与客户隔离 ↓"
    nodes:
      - name: "ai-box-01"
        meta: "Ollama · MCP"
        badge: "38 MCP · HITL"
        badgeTone: ""
        text: "<strong>ai-box-01：</strong>本地模型保持绑定 127.0.0.1。Claude Code 或 Cursor 经 OAuth 2.1 接入 MCP——只读实时执行，写操作进入人工审批队列（<code>map_...</code>），全量记入审计。"
      - name: "gw-saopaulo"
        meta: "ARM64 · 4G"
        badge: "TCP 443 DERP · SUBNET"
        badgeTone: "amber"
        text: "<strong>gw-saopaulo：</strong>运营商 CGNAT 阻断 UDP 时自动经 Atoloa 自营 DERP 走 TCP 443 密文回退，并以纯用户态零 root 子网路由接入现场 PLC 与摄像头。"
      - name: "robot-cust-07"
        meta: "B2B2X · 门户"
        badge: "RLS · CUSTOM TLS"
        badgeTone: "cyan"
        text: "<strong>robot-cust-07：</strong>归属 Acme 客户专属集群范围，客户通过 Okta SSO 登录 <code>console.atoloa.com</code>（PG 16 RLS 隔离），并通过 <code>robot07.acme-robots.com</code> 直达单机面板。"
      - name: "edge-berlin-12"
        meta: "集群 · 策略"
        badge: "HOST POLICY · 180S WD"
        badgeTone: ""
        text: "<strong>edge-berlin-12：</strong>沿用现有 Linux，启用双层强制容器宿主安全白名单、32 MiB 断网缓冲（遥测+日志）与 180 秒升级回滚看门狗。"

audiences:
  eyebrow: "两大核心场景 · 一体化控制平面"
  title: "既让开发者 5 分钟跑通 AI 运维，也让团队直接向客户交付独立门户。"
  lead: "免绑卡免费起步，业务规模上来后无需更换平台、无需自建多租户权限系统，直接切入企业级客户门户与私有化交付。"
  ariaLabel: "选择适合你的使用场景"
  tracks:
    - code: "01 // 开发者与 AI 运维"
      tab: "开发者与 AI 运维"
      tabSub: "10 台活跃永久免费 · 38 个 MCP 工具 · 免客户端终端"
      kicker: "开发者与 AI 运维 // 5 分钟零配置上线"
      title: "别再把 Tailscale、ngrok、Portainer 和 SSH 脚本拼在一起"
      text: "新工作区自动启用全部 6 大插件并初始化 <code>Default Mesh</code>。在现有 Linux、macOS 或 Windows 装一个二进制，即可在任意浏览器打开录制终端、发布 SSO 保护的 HTTPS 链接，并把 Claude Code / Cursor 接到全部 38 个受审批护栏约束的 MCP 工具。"
      points:
        - title: "10 台活跃设备永久免费"
          text: "归档设备不占用配额，P2P 直连流量 100% 免费不限量。"
        - title: "全量 38 个 MCP 工具"
          text: "OAuth 2.1 原生接入，所有变更动作默认进入控制台人工审批队列。"
        - title: "一键 SSO Proxy-Edge"
          text: "把 Grafana、Ollama 或机器人面板放在公开、成员 SSO 或邮箱白名单后。"
        - title: "免客户端录制终端"
          text: "任意浏览器即开即用，自动录制 asciicast v2 会话并实时滚动日志。"
      cta: "10 台活跃永久免费"
      ctaType: "login"
      ctaTone: "bone"
      secondary:
        text: "查看 MCP 与代理演示"
        url: "#workbench"
      simHead: "MCP 审批队列 // OAUTH 2.1 (RFC 9728)"
      simBadge: "人工护栏已启用"
      simBadgeClass: "tag-warn"
      rows:
        - { key: "调用客户端", val: "Claude Code · 工作区运维员", color: "#9aa7ba" }
        - { key: "申请动作", val: 'deployments.create(app_id="app_edge01", version_id="ver_241", group_id="flt_prod")', color: "#22d3ee" }
        - { key: "PromQL 租户隔离", badge: "已锁定当前组织", badgeClass: "tag-ok" }
        - { key: "执行状态", badge: "等待人工批准 / 拒绝", badgeClass: "tag-warn" }
      codeBlock:
        - '<span class="c"># 无需把生产 Root SSH 密钥交给大模型：</span>'
        - '<span class="k">POST</span> /api/v1/mcp -> 入队 <span class="s">map_8xk2...</span> -> audit_logs'
    - code: "02 // 硬件交付与多客户门户"
      tab: "硬件、机器人与私有化交付"
      tabSub: "独立客户门户 · 自定义域名 · OIDC/SAML SSO · SIEM"
      kicker: "硬件交付与多客户门户 // 数据库层隔离就绪"
      title: "不自己造控制平面，直接给每个客户交付独立运维门户"
      text: "向出海或企业买家交付边缘网关、AI 盒子或机器人？Pro 档即可启用 <strong>3 个自定义角色与集群隔离门户（运行于 console.atoloa.com）+ 2 个单机自定义域名</strong>；升级 Business 解锁 25 个角色、10 个自定义域名、Okta/Entra SSO 与实时 SIEM 外发。"
      points:
        - title: "B2B2X 集群级客户门户"
          text: "多设备门户运行在 console.atoloa.com，由 PG 16 RLS 隔离（Pro 含 3 角色，Business+ 最多 25 角色）。"
        - title: "自定义 Proxy-Edge 域名"
          text: "将单台设备的本地 Web 端口（127.0.0.1:8080）绑定自有域名与 ACME/自有证书（Pro 2 · Biz 10 · Ent 100）。"
        - title: "OIDC 与 SAML 2.0 SSO"
          text: "Business+ 支持 DNS 验证企业邮箱域名、JIT 自动开户与强制 SSO 登录模式。"
        - title: "实时 SIEM 与私有化授权"
          text: "Business+ 直推 Splunk、Datadog、Elastic、Webhook；Enterprise 支持私有化商业授权。"
      cta: "预约 15 分钟交付试点"
      ctaType: "contact"
      ctaHash: "#pilot"
      ctaTone: "bone"
      secondary:
        text: "查看 B2B2X 客户门户方案"
        url: "/solutions/b2b2x-customer-portals/"
      simHead: "B2B2X 客户门户 // 买家：ACME ROBOTICS"
      simBadge: "PG 16 RLS 隔离"
      simBadgeClass: "tag-ok"
      rows:
        - { key: "多设备客户门户", val: "console.atoloa.com · fleet:acme-eu-west（42 台）", color: "#34d399" }
        - { key: "单机自定义域名", val: "https://robot07.acme-robots.com -> :8080 (ACME TLS)", color: "#22d3ee" }
        - { key: "企业身份源", badge: "SAML 2.0 · OKTA 已验签", badgeClass: "tag-ok" }
        - { key: "实时审计外发", badge: "DATADOG + SPLUNK HEC", badgeClass: "tag-sky" }
      codeBlock:
        - '<span class="c">-- 由 PostgreSQL 16 RLS（非属主应用角色）强制执行：</span>'
        - '<span class="k">app.fleet_scoped</span> = <span class="s">true</span> · <span class="k">app.allowed_fleet_ids</span> = <span class="s">''flt_acme_eu''</span>'

incidents:
  eyebrow: "现场对比 · 拼凑 5 套工具 vs 1 个二进制"
  title: "4 个真实生产场景：拼凑工具怎么崩，Atoloa 怎么扛。"
  lead: "办公室 Wi-Fi 下什么工具都能跑。真正拉开差距的，是 CGNAT 弱网、客户索要 SSO 与隔离门户、以及想把排障交给 AI 的那一刻。"
  items:
    - id: "场景 01 // CGNAT + 老旧内核 + 仅放行 443"
      title: "现场只有 4G CGNAT、UDP 被阻断，老旧工控内核还缺 WireGuard 模块"
      failLabel: "端口映射与内核 VPN 的死胡同"
      failText: "CGNAT 没有公网 IP 可映射；裁剪版内核装不上 WireGuard 模块；反向 SSH 跳板机悄悄断连无人知晓。"
      winLabel: "Atoloa MeshCore 优势"
      winText: "纯用户态 wireguard-go 优先 P2P 打洞直连（流量 100% 免费不限量），失败自动回退 Atoloa TCP 443 DERP 密文中继；单台网关可零 root 用户态子网路由整片局域网。"
    - id: "场景 02 // Web 面板暴露与客户交付"
      title: "需要把设备 Web 界面或运维门户安全交付给买家，并挂上自有域名"
      failLabel: "ngrok、frp 与纯 VPN 的短板"
      failText: "公网隧道把未鉴权面板暴露给扫描器；纯 VPN 要求非技术客户安装客户端，还要手动维护脆弱的 ACL 规则。"
      winLabel: "Atoloa Proxy-Edge + B2B2X 优势"
      winText: "一键为设备本地端口签发受 SSO 或邮箱白名单保护的 HTTPS 链接（免费版临时 ≤24h，Starter 起永久）；Pro 起支持绑定单机自定义域名（ACME/自有证书）并在 console.atoloa.com 交付 PG 16 RLS 集群隔离门户，Business+ 进一步解锁 OIDC/SAML SSO。"
    - id: "场景 03 // 硬件设备访问与高风险升级"
      title: "边缘容器需要受控访问 /dev，同时一次失败更新绝不能拖垮 80 个现场"
      failLabel: "非黑即白方案的两难"
      failText: "SSH/Ansible 脚本容易留下半拉取停机状态；重刷厂商 OS（balenaOS）改造成本高，而一刀切封禁 /dev 又跑不起工业硬件。"
      winLabel: "Atoloa 宿主安全策略 + 180s 看门狗"
      winText: "沿用现有 Linux，通过租户+应用双层白名单精细放行 host 网络、挂载目录与 /dev；先拉新镜像再停旧容器，Agent 升级配备 180 秒抗变砖自动回滚看门狗。"
    - id: "场景 04 // 断网 3 小时 + 受控 AI 巡检"
      title: "车载或偏远站断网 3 小时恢复；团队想用 AI 助手排障又不敢交 Root SSH"
      failLabel: "拼凑监控栈的盲区"
      failText: "断网期间监控与日志彻底丢失；把生产 SSH 密钥直接交给大模型会造成无边界、不可审计的误操作风险。"
      winLabel: "Atoloa 32 MiB 缓冲 + 38 MCP 工具"
      winText: "每机本地磁盘缓存 32 MiB 遥测与日志并在重连后自动补传。38 个 MCP 工具免费开放，写操作进人工审批队列，PromQL 锁死本组织，Business+ 支持实时 SIEM 审计流。"

agent:
  eyebrow: "ONE AGENT · SIX BUILT-IN PLUGINS"
  title: "每台机器只装 1 个状态机二进制：<br>组网、终端、容器、监控、日志、代理全部内置。"
  lead: "不需要像 balena 那样重刷专用 OS，也不用维护 5 套互不相通的守护进程。一条命令装进你现有的 Linux、macOS 或 Windows 设备。"
  plugins:
    - code: "01 // plugin.wireguard"
      stat: "P2P FREE"
      title: "MeshCore 异地组网"
      text: "纯用户态 WireGuard + 自动初始化 Default Mesh + P2P 直连流量免费 + TCP 443 DERP 回退。"
    - code: "02 // plugin.terminal"
      stat: "RECORDED"
      title: "零端口浏览器终端"
      text: "走 Agent 出站 mTLS 的 RBAC 浏览器终端，免开 22 端口，自动压缩录制 asciicast v2 会话。"
    - code: "03 // plugin.container"
      stat: "HOST POLICY"
      title: "容器发布与宿主安全策略"
      text: "支持集群或标签部署，先拉取新镜像再停旧容器、启动失败恢复旧容器；租户与应用双层白名单精细控制 /dev、挂载路径与 host 网络。"
    - code: "04 // plugin.telemetry"
      stat: "32MIB SPOOL"
      title: "遥测指标与多渠道告警"
      text: "采集 CPU/内存/磁盘/网络（Pro 起最快 10s），提供 PromQL 指标仪表盘与邮件/Slack/Webhook 告警。"
    - code: "05 // plugin.logs"
      stat: "LIVE TAIL"
      title: "实时日志跟踪"
      text: "直采 journald 与本地文件日志，浏览器实时滚动排查，断网自动落盘缓存 32 MiB。"
    - code: "06 // plugin.proxy"
      stat: "SSO + 自定义域名"
      statTone: "cyan"
      title: "Proxy-Edge HTTPS 入口"
      text: "一键生成公开、成员 SSO 或邮箱白名单链接；Pro 起解锁 ACME/自有证书单机自定义域名。"
  deployTag: "DEPLOY IN 1 COMMAND"
  deployTitle: "适配你手头已有的全部硬件"
  deployText: "提供 Linux（amd64 · arm64 · armv7 · mips/mipsle · mips64/mips64le 软浮点）、macOS（arm64 · amd64）、Windows（amd64 · arm64）与 Docker 静态 Go 二进制。安装脚本自动配置 systemd、SysV、OpenWrt procd、macOS launchd 或原生 Windows 服务（AtoloaAgent）。Linux 具备 6 大插件完整能力；Windows 容器命名管道与 ConPTY 缩放持续完善中。"
  install:
    label: "INSTALL // 单机认领或集群批量注册令牌"
    copy: "复制命令"
    copied: "已复制 ✓"
    comment: "# 以 root 运行 · 校验 SHA-256 · 本机 ML-DSA-65 密钥 · 0 开放端口"
  interfaces:
    - title: "MCP Server（38 工具）"
      text: "OAuth 2.1 + 人工审批队列"
    - title: "atoloa-cli"
      text: "浏览器 OAuth · SSH 与 SOCKS5"
    - title: "REST & ConnectRPC"
      text: "作用域 API Key 与 RBAC"
    - title: "SIEM & Webhooks"
      text: "Splunk、Datadog、Elastic"
  platformsLabel: "兼容硬件与操作系统"
  platforms:
    - { icon: "linux", name: "Ubuntu / Debian", arch: "amd64 · arm64" }
    - { icon: "chip", name: "NVIDIA Jetson", arch: "arm64" }
    - { icon: "chip", name: "Raspberry Pi", arch: "armv7 · arm64" }
    - { icon: "globe", name: "OpenWrt", arch: ".ipk · mips" }
    - { icon: "box", name: "Docker", arch: "multi-arch" }
    - { icon: "apple", name: "macOS", arch: "arm64 · amd64 · launchd" }
    - { icon: "windows", name: "Windows", arch: "amd64 · arm64 · 服务" }
  replaces:
    - name: "Tailscale / ZeroTier"
      tag: "只管连"
      text: "连通网络后仍需自建终端、发布、客户门户与监控告警。"
    - name: "ngrok / frp"
      tag: "无治理"
      text: "缺少集群 RBAC、SSO 设备门户、自有证书托管与容器运维。"
    - name: "balena / Mender"
      tag: "重刷系统"
      text: "强制重刷厂商定制 OS 镜像，改造成本远高于直接装二进制。"
    - name: "Teleport / 堡垒机"
      tag: "无边缘运维"
      text: "访问管控强，但不含容器发布、32 MiB 遥测缓冲与 P2P 组网。"
  downloadLink: "前往下载中心获取 Agent 与 CLI"

workbench:
  eyebrow: "LIVE CONSOLE · 核心运维工作流"
  title: '连得上的机器，<br>在同一控制台直接运维与交付。'
  lead: "切换下方四个真实工作流——全部复用同一个出站 Agent、同一套身份与只可追加审计日志。"
  ariaLabel: "Atoloa 控制台核心工作流预览"
  tabs:
    - tab: "MCP AI 运维 + 人工审批"
      title: "交给 AI 38 个受控运维工具，绝不交 Root SSH 密钥"
      text: "通过 OAuth 2.1（RFC 9728）接入 Claude Code、Cursor 等 MCP 客户端。包括免费版在内的所有套餐均开放全部 38 个诊断与运维工具；免费版所有写操作（含 API Key 调用）强制进入<strong>控制台人工审批队列</strong>，Starter 起支持可配置自动写入策略。"
      facts:
        - "永久免费版即包含全部 38 个 MCP 工具（核心安全护栏零付费墙）"
        - "PromQL 查询自动改写限定在调用者所属组织与集群边界内"
        - "每次工具调用与审批决定写入只可追加审计日志与 SIEM"
      link:
        path: "/solutions/ai-agents"
        text: "查看 MCP AI 运维方案"
      simHead: "MCP SERVER // /api/v1/mcp · OAUTH 2.1"
      simBadge: "38 工具 · 全量审计"
      simBadgeClass: "tag-ok"
      rows:
        - { key: "工具调用", val: 'commands.send(device_id="dev_gpu01", command_type="reboot")', color: "#22d3ee" }
        - { key: "免费版策略", badge: "强制人工审批锁定", badgeClass: "tag-warn" }
        - { key: "Starter 及以上", badge: "支持可配置自动策略", badgeClass: "tag-sky" }
      code:
        - '<span class="c"># 审批单 map_8xk2... 经管理员 alice@acme.com 批准后执行</span>'
        - '<span class="s">✓</span> audit_logs.append(actor=oauth:claude, approval=map_8xk2..., result=ok)'
    - tab: "自定义域名代理 & B2B2X 门户"
      title: "隔离每个客户的设备集群，并为单机面板挂上自有域名"
      text: "在 <code>console.atoloa.com</code> 通过 PostgreSQL 16 RLS 为每位买家交付多设备<strong>集群隔离门户</strong>；同时将单台设备的本地 HTTP 界面（127.0.0.1:8080）绑定到 CNAME 校验的<strong>自定义 Proxy-Edge 域名</strong>（ACME 自动 TLS 或加密自有证书）。Pro 起开放 3 角色 + 2 域名，Business+ 升级至 25 角色、10 域名、OIDC/SAML SSO 与 3 SIEM。"
      facts:
        - "免费版含临时 Proxy-Edge 链接（≤24h · 2 端口）与 SSO 保护；Starter 起永久不限端口"
        - "Pro 含入门级 B2B2X：最多 3 个自定义角色与集群门户 + 2 个单机自定义域名"
        - "Business 升级至 25 个自定义角色、10 个自定义域名、OIDC/SAML SSO 与 3 个 SIEM 目标"
      link:
        path: "/solutions/b2b2x-customer-portals"
        text: "查看 B2B2X 客户门户方案"
      simHead: "PROXY-EDGE // robot07.acme-robots.com"
      simBadge: "ACME TLS · 已验证"
      simBadgeClass: "tag-ok"
      rows:
        - { key: "单机端口绑定", val: "robot-cust-07 -> 127.0.0.1:8080", color: "#34d399" }
        - { key: "多设备客户门户", val: "console.atoloa.com · PG 16 RLS（仅 Acme）", color: "#22d3ee" }
        - { key: "访问鉴权", badge: "成员 SSO / 邮箱白名单 · BIZ+ 含 OIDC/SAML", badgeClass: "tag-sky" }
    - tab: "容器发布 & 宿主安全策略"
      title: "不刷系统镜像，在受控白名单下安全访问硬件"
      text: "在 Debian、Ubuntu、Jetson 或树莓派上按集群或设备标签发布容器，零系统重刷。边缘应用需要 host 网络、绑定挂载或 <code>/dev</code> 时，通过<strong>租户+应用双层强制宿主安全策略</strong>精细放行白名单路径，控制平面与 Agent 端双重校验。"
      facts:
        - "先拉取新镜像再停旧容器；新容器启动失败时自动恢复旧容器"
        - "租户策略 + 应用白名单共同阻断未授权的提权与越界挂载"
        - "Agent 升级配备独立 180 秒抗变砖自动回滚看门狗"
      link:
        path: "/compare/balena"
        text: "对比 Atoloa 与 balena"
      simHead: "ROLLOUT // vision-worker v3.2.0 · TAG site=berlin"
      simBadge: "宿主策略已强制"
      simBadgeClass: "tag-sky"
      rows:
        - { key: "已批准设备路径", val: "/dev/video0（租户与应用双重放行）", color: "#34d399" }
        - { key: "已更新设备", val: "5 / 8", progress: 62 }
        - { key: "Agent 升级保护", badge: "180S 看门狗已武装", badgeClass: "tag-warn" }
    - tab: "浏览器终端 & 遥测缓冲"
      title: "零端口录制终端，叠加 32 MiB 断网不丢数监控"
      text: "走 Agent 出站 mTLS 流在任意浏览器打开 WebSocket 终端，自动录制压缩为 <code>asciicast v2</code>；同时持续采集 CPU/内存/磁盘/网络（Pro 起最快 10s）、实时跟踪 journald/文件日志，并推送到邮件、Slack 或 Webhook。"
      facts:
        - "P2P WireGuard 直连流量在全部套餐下 100% 免费不限量"
        - "32 MiB 本地磁盘离线缓冲，4G / 星链断网恢复后自动补传遥测与日志"
        - "偏好本地终端？通过 <code>atoloa-cli</code> 浏览器 OAuth 登录直连 SSH"
      link:
        path: "/solutions/remote-access"
        text: "了解无公网 IP 远程访问"
      simHead: "CONSOLE // TERMINAL · edge-berlin-12 (arm64)"
      simBadge: "出站 mTLS · 自动录制"
      simBadgeClass: "tag-ok"
      rows:
        - { key: "采集间隔与缓冲", val: "Pro 起最快 10s · 32 MiB 离线缓冲", color: "#22d3ee" }
        - { key: "会话录制留存", val: "asciicast v2 · 按套餐 7 天至 3 年", color: "#9aa7ba" }
      code:
        - '<span class="c"># 或在笔记本上经 MeshCore 直接使用本地 OpenSSH：</span>'
        - '<span class="p">$</span> ssh -o ProxyCommand=''atoloa-cli ssh %h'' pi@edge-berlin-12'

compareMatrix:
  eyebrow: "横向对比 · 为什么团队迁移过来"
  title: "一套控制平面，替代拼凑 4 个单点工具。"
  lead: "与工程团队最常评估的四类产品做坦诚对比，完整来源与并行评估指引见下方链接。"
  us: 1
  columns: ["核心能力", "Atoloa", "Tailscale", "balena", "Teleport"]
  rows:
    - label: "沿用现有 Linux（免重刷 OS）"
      cells: ["yes", "yes", "no", "yes"]
    - label: "录制浏览器终端（0 开放端口）"
      cells: ["yes", "part", "part", "yes"]
    - label: "38 个 MCP AI 运维工具 + 审批队列"
      cells: ["yes", "part", "no", "part"]
    - label: "B2B2X 集群级客户门户（PG RLS）"
      cells: ["yes", "no", "part", "no"]
    - label: "自定义域名 SSO 代理（ACME / 自有证书）"
      cells: ["yes", "no", "no", "part"]
    - label: "容器发布 + 宿主策略 + 32 MiB 缓冲"
      cells: ["yes", "no", "part", "no"]
    - label: "起步价格（USD）"
      cells: ["10 台免费 · {price:starter:month}/月", "按用户席位计费", "10 台免费 · Prototype $159/月", "企业版 / 按用量计费"]
  links:
    - { path: "/compare/tailscale" }
    - { path: "/compare/balena" }
    - { path: "/compare/teleport" }
    - { path: "/compare/cloudflare-tunnel" }
    - { path: "/compare/netbird-headscale" }
    - { path: "/compare/zerotier" }
    - { path: "/compare/frp-ngrok" }
    - { path: "/compare/ewon-teltonika" }
    - { path: "/compare" }

security:
  eyebrow: "VERIFIABLE ZERO TRUST · 每一条都在生产代码运行"
  title: "不开入站端口，隔离直达 PostgreSQL 行级。"
  lead: "不编造可用性数字，不虚构未取得认证。下面每一项安全机制均已在生产代码上线并有测试覆盖。"
  items:
    - code: "01 // ZERO INBOUND + PQC"
      title: "ML-DSA-65 + TLS 1.3 X25519MLKEM768"
      text: "Agent 仅主动外连，设备端生成后量子密钥与 90 天短证书，每次握手核验吊销列表 CRL。"
    - code: "02 // PG 16 RLS"
      title: "租户与 B2B2X 集群双层隔离"
      text: "组织边界与客户可见集群范围均在 PostgreSQL 16 内由非属主应用角色经行级安全策略强制执行。"
    - code: "03 // OIDC & SAML 2.0 SSO"
      title: "企业身份集成与 JIT 开通"
      text: "DNS 验证邮箱域名、AEAD 加密 OIDC 密钥、验签 SAML 2.0 断言，支持强制 SSO 模式。"
    - code: "04 // APPEND-ONLY + SIEM"
      title: "实时审计流外发"
      text: "数据库触发器禁止篡改/删除审计记录；Business+ 支持实时推送 Splunk、Datadog、Elastic 与 Webhook。"
    - code: "05 // CONTAINER HOST POLICY"
      title: "双层强制容器硬件白名单"
      text: "host 网络、绑定挂载与 /dev 路径默认禁止，并由租户策略与应用白名单双重核验放行。"
    - code: "06 // E2E CIPHERTEXT + SHA-256"
      title: "可核验的供应链与密文中继"
      text: "DERP 中继仅转发 WireGuard 密文；发布包附带 SHA-256、Cosign OIDC 签名与 SBOM，密钥采用 AES-256-GCM 加密。"
  link:
    path: "/security"
    text: "深入了解 Atoloa 安全架构"

pricing:
  eyebrow: "透明美元定价"
  title: "10 台活跃永久免费，顺滑升级到 B2B2X 客户交付门户。"
  lead: "一份账单涵盖 MeshCore、录制终端、Proxy-Edge、容器发布、遥测告警与 38 个 MCP 工具——P2P 直连零流量税，归档设备零占用配额。"
  estimator:
    kicker: "集群月费互动试算（1 – 300 台活跃设备 · 美元 / 月）"
    subtitle: "拖动滑块选择活跃设备数——按公开美元套餐实时计算"
    unit: "台活跃设备"
    ariaLabel: "选择活跃设备数量"
    defaultPlan: "STARTER · 小型生产集群"
    defaultPrice: "{price:starter:month} <small>/ 月</small>"
    defaultDetail: "含 30 台活跃设备、5 席位、25 台个人机器、50 GB 中继代理流量、永久 Proxy-Edge 链接与 MCP 自动审批策略（折合每台 {per}/月）。"
    freePlan: "FREE · 永久免费版"
    freeDetail: "10 台活跃设备永久免费（归档不计费），含 2 席位、6 台个人机器、5 GB 流量/月、全部 6 大插件与 38 个 MCP 工具（人工审批）。"
    starterPlan: "STARTER · 小型生产集群"
    starterDetail: "含 30 台活跃设备、5 席位、25 台个人机器、50 GB 中继代理流量、永久 Proxy-Edge 链接与 MCP 自动审批策略（折合每台 {per}/月）。"
    starterAddonPlan: "STARTER + {add} 台加购（{rate}/台）"
    starterAddonDetail: "Starter {price:starter:month} + {add} 台加购，含 5 席位、30 天留存、永久 Proxy-Edge 与 MCP 自动策略（折合每台 {per}/月）。需入门 B2B2X 客户门户、自定义域名或 90 天审计导出请升 Pro（{price:scale:month}）。"
    proPlan: "PRO · 主力推荐"
    proDetail: "含 100 台活跃设备、15 席位、250 GB 流量/月、入门 B2B2X（3 自定义角色与集群隔离门户 + 2 单机自定义域名）、日志与审计导出、90 天审计与优先支持（折合每台 {per}/月）。"
    proAddonPlan: "PRO + {add} 台加购（{rate}/台）"
    proAddonDetail: "Pro {price:scale:month} + {add} 台加购，含 15 席位、3 自定义角色与 2 自定义域名、90 天审计导出与 MCP 自动策略（折合每台 {per}/月）。需 OIDC/SAML SSO、10 域名、25 角色或 SIEM 请选 Business（{price:business:month}）。"
    bizPlan: "BUSINESS · B2B2X 交付与合规"
    bizDetail: "含 300 台活跃设备、40 席位、1 TB 流量/月、OIDC/SAML SSO、25 自定义角色与 B2B2X 门户、10 自定义域名、3 SIEM 目标、专属中继、365 天审计与 99.9% SLA（折合每台 {per}/月）。"
    foreverUnit: "/ 永久免费"
    monthUnit: "/ 月"
    includes:
      - "P2P 直连流量 100% 免费不限量"
      - "归档设备永久不占活跃配额"
      - "包含全部 6 大插件与 38 个 MCP 工具"
      - "无自动超额扣费 · 按需显式加购"

faq:
  - q: "和 Tailscale、ZeroTier、NetBird 有什么本质区别？"
    a: "Tailscale 解决网络连通层，Atoloa 提供完整的边缘设备管理控制平面。除纯用户态 WireGuard 组网（P2P 直连免费、TCP 443 DERP 兜底）外，Atoloa 将录制浏览器终端、带自定义域名的 SSO Proxy-Edge、支持宿主安全策略的容器发布、32 MiB 断网缓冲（遥测与日志）、38 个受控 MCP 工具与 B2B2X 客户门户集成进同一个控制平面。桌面与手机客户端仍在开发中，笔记本和手机继续用原有 VPN，Linux 集群交给 Atoloa。"
  - q: "能直接用来给多个付费客户交付独立隔离的门户（B2B2X）吗？"
    a: "可以。多设备集群级客户门户运行在 `console.atoloa.com`，由 PostgreSQL 16 行级安全（RLS）严格隔离客户可见范围；自定义 Proxy-Edge 域名用于为单台设备的本地 Web 端口（如 `robot07.acme-robots.com -> 127.0.0.1:8080`）提供自有域名 HTTPS 入口。Pro（{price:scale:month}/月）起开放最多 3 个自定义 RBAC 角色与 2 个自定义域名；Business（{price:business:month}/月）与 Enterprise 扩展至最多 25 个角色、10/100 个自定义域名、OIDC/SAML 2.0 SSO 与 3/20 个 SIEM 目标。详见[B2B2X 客户门户方案](/solutions/b2b2x-customer-portals/)。"
  - q: "需要像 balena 一样重刷 OS 吗？容器能访问 /dev 吗？"
    a: "不需要重刷系统——直接在现有 Ubuntu、Debian、Jetson、树莓派、OpenWrt、Docker、macOS 或 Windows 上装一个二进制即可。相比完全禁止硬件访问的刚性方案，双层强制容器宿主安全策略允许管理员按租户和应用精细放行 host 网络、挂载目录与 /dev 路径。"
  - q: "免费版也能用全部 38 个 MCP AI 运维工具吗？"
    a: "是的。所有套餐（含 10 台永久免费版）均通过 OAuth 2.1（RFC 9728）解锁全部 38 个内置 MCP 工具。免费版所有写操作（含 API Key 调用）强制锁定在控制台人工审批队列中——AI 负责诊断并提议，人工点击批准后执行；Starter 及以上解锁可配置自动写入策略。"
  - q: "10 台活跃永久免费有哪些限制？归档设备怎么算？"
    a: "免费版没有时间限制、无需绑卡：含 10 台活跃设备、2 席位、6 台个人机器、全部 6 大插件、临时 SSO Proxy-Edge 链接（≤24h · 2 端口）及 38 个受审批保护的 MCP 工具。归档设备永久不占活跃配额，P2P 直连流量完全免费不限量。"
  - q: "支持私有化部署或引导式试点吗？"
    a: "支持。Enterprise 年度合同提供云端托管或私有化商业授权，含 1,000 台活跃设备、全员强制 MFA、3 年合规审计、100 个自定义域名、20 个 SIEM 目标及最高 99.95% 定制 SLA。也欢迎预约免费的 [15 分钟集群交付演示与试点](/contact/#pilot)，由工程师协助接入 5 台测试设备并配好首个客户门户。"

cta:
  title: "5 分钟把设备管起来，或直接交付独立隔离的客户门户。"
  lead: "10 台活跃设备永久免费（归档不计费、P2P 直连免费），含全部 6 大插件与 38 个 MCP 工具。硬件或私有化交付团队？预约 15 分钟集群交付试点。"
---
