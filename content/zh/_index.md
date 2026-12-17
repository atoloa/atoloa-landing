---
title: "Atoloa"
seoTitle: "Atoloa — 只出不进的加密异地组网与设备集群控制平面"
description: "公网完全看不见你，你随时接管每一台机器。一个只出不进的用户态 WireGuard Agent，穿透 CGNAT、0 开放端口，内置浏览器终端、健康门控灰度发布、180 秒防变砖看门狗、实时遥测与 MCP AI 运维。5 台设备永久免费。"
aliases:
  - "/features/"

llmsFacts:
  - "Atoloa 是面向设备、服务器和自建 AI Agent 的零信任私有网络与集群控制平面，以托管云服务形式在 atoloa.com 提供（美元计价）。"
  - "每台机器只需一个 Agent（Linux amd64、arm64、armv7、mipsle、mips、mips64le、mips64 软浮点，以及 macOS arm64、amd64），只建立出站 mTLS 连接，0 入站端口、无需公网 IP 或路由器端口映射；官方二进制与 SHA-256 清单由 dl.atoloa.com/latest/ 直链分发。"
  - "组网核心 MeshCore 是完全运行在用户态的 WireGuard（wireguard-go + 用户态网络栈）：数据面无需内核模块、TUN 设备或 root 权限。节点优先通过 NAT 打洞直连，打洞失败时回退到由 Atoloa 自营、经 TLS（TCP 443）的 DERP 密文中继。"
  - "中继由 Atoloa 自营，只转发 WireGuard 密文、只放行已登记密钥；一台 Linux 网关即可通过子网路由把整个现场局域网（摄像头、PLC、ESP32）接入网络。"
  - "自建 AI Agent 与本地大模型（OpenClaw、Hermes Agent、Ollama、ComfyUI）继续绑定本机 127.0.0.1，0 开放端口，用任意浏览器即可开终端、看日志、监控和灰度更新容器。"
  - "公网反向代理访问可将设备本地 HTTP/WebSocket 端口发布到随机公网 HTTPS 链接（支持预设、最长 365 天自定义或永久有效，默认直连无 SSO 跳转，随时一键撤销，含免费版全套餐开放、仅管理员与运维可建、写入审计日志、设备 0 开放端口）。"
  - "不刷写专用系统镜像即可运维集群：一次性认领令牌与集群注册令牌、设备影子、按批次或金丝雀比例滚动发布容器镜像，每批经设备本地 TCP/HTTP 健康探针把关（亦支持按需显式开启脚本执行）。"
  - "抗弱网与防变砖：每机 32 MiB 本地磁盘离线缓冲；Agent 升级触发 180 秒看门狗，失联自动恢复上一个可用版本。"
  - "可观测性：10s–60s 可配遥测采集（默认 30s，免费版最低 60s，Pro+ 可低至 10s），覆盖 CPU/内存/磁盘/网络，实时跟踪 journald 与文件日志，PromQL 仪表盘，支持邮件、Slack、Webhook、钉钉与飞书告警。"
  - "MCP AI 运维：生产默认开启（/api/v1/mcp），内置 33 个工具（免费版含 20 个只读工具，Plus 及以上全部付费套餐解锁全部 33 个读写工具），PromQL 强制限定在调用者所属组织，每次调用写入只可追加审计日志。"
  - "安全：只出不进双向 TLS 1.3（X25519MLKEM768）；本机生成后量子 ML-DSA-65（NIST FIPS 204）密钥与 90 天证书、每次握手核验 CRL；WireGuard 默认采用 X25519+ML-KEM-768 混合后量子握手；PostgreSQL 行级安全（RLS）物理隔离租户；管理员强制 TOTP MFA；只可追加审计日志；AES-256-GCM 密钥加密；cosign 签名发布包与 SBOM。"
  - "套餐：免费版（5 台设备、2 席位、5 台个人机器永久免费，无需绑卡）、Plus {price:plus:month}/月（15 台、2 席位个人档）、Starter {price:starter:month}/月（25 台、5 席位）、Pro {price:scale:month}/月（90 台）、Business {price:business:month}/月（300 台）、Enterprise {price:enterprise:year}/年（1,000 台）；按台加购 {addon:starter} / {addon:scale} / {addon:business}。"

hero:
  eyebrow: "ATOLL PROTOCOL // 只出不进控制平面"
  title: '公网完全看不见你。<br>你随时接管<span class="gradient-text">每一台机器</span>。'
  lead: "就像环礁只留一道单向水道——<strong>Atoloa Agent 永远只主动外连，公网 0 监听端口。</strong>不必在 Tailscale、frp、balena 和 Prometheus 之间来回切账号：一个用户态进程，同时给你穿透一切 NAT 的 WireGuard 私网、浏览器终端、健康门控灰度发布与 AI Agent 零暴露运维。"
  primary: "5 台永久免费"
  secondary:
    text: "看 4 场现场对比测试"
    url: "#stress"
  pillars:
    - code: "01 // 拒绝端口裸奔"
      text: "OpenClaw / Ollama 锁在本机；需要分享时一键发临时、自定义或永久可撤销 HTTPS"
    - code: "02 // 拒绝远程升死"
      text: "金丝雀探针门控 + 180s 看门狗回滚 + 32 MiB 断网磁盘缓存"
    - code: "03 // 拒绝 4 套账单"
      text: "一套透明按设备计费，组网、终端、发布、监控、MCP 全在同台"
  sonar:
    header: "ATOLL_SONAR // 东北单向出站"
    status: "在线 · 0 开放端口"
    ariaLabel: "检查环礁私网内的受保护节点"
    svgAria: "环礁声呐拓扑：入站扫描被挡在外环，已登记设备通过东北方向单向加密出站通道安全连通控制平面"
    scanLabel: "入站扫描 · 拦截"
    natLabel: "CGNAT / 无公网 IP"
    channelTitle: "东北单向出站通道"
    channelSub: "控制台 · CLI · MCP(33)"
    hint: "点击下方节点，查看真实链路模式与运维优势 ↓"
    nodes:
      - name: "openclaw-home"
        meta: "Mac mini · AI"
        badge: "P2P · 0 PORTS"
        badgeTone: ""
        text: "<strong>openclaw-home：</strong>网关与模型 API 锁在 127.0.0.1；手机浏览器直接开终端/查日志，需要外部访问 WebUI 或 Webhook 时一键签发临时、自定义（最长 365 天）或永久可撤销 HTTPS 链接。"
      - name: "gw-saopaulo"
        meta: "ARM64 · 4G"
        badge: "TCP 443 DERP · SUBNET"
        badgeTone: "amber"
        text: "<strong>gw-saopaulo：</strong>运营商 CGNAT 下直连受阻，自动经 Atoloa 自营 DERP 走 TCP 443 密文回退；作为子网路由把现场 PLC 与 ESP32 整网拉入。"
      - name: "rpi-berlin-12"
        meta: "集群 · 灰度"
        badge: "CANARY · 180S WD"
        badgeTone: "cyan"
        text: "<strong>rpi-berlin-12：</strong>无需刷专用 OS，用集群注册令牌无人值守上线；金丝雀发布经本机 HTTP 健康探针校验，Agent 自更新配 180s 防变砖看门狗。"
      - name: "gpu-box-01"
        meta: "Ollama · MCP"
        badge: "TELEMETRY · MCP"
        badgeTone: ""
        text: "<strong>gpu-box-01：</strong>运行 Ollama / ComfyUI，支持 10s–60s 可配遥测上报（默认 30s）并配 32 MiB 断网缓存；内置 33 工具 MCP 服务，让 AI 助手在租户隔离与全量审计下协助运维。"

incidents:
  eyebrow: "FIELD STRESS TEST · 为什么我们的架构胜出"
  title: "4 场棘手现场事故：看单点工具怎么掉链子，Atoloa 怎么扛住。"
  lead: "组网顺风局大家都差不多。真正分出高下的，是机器藏在 CGNAT 后面、半夜升级出错、或者 AI 网关怕被扫爆的时候。"
  items:
    - id: "事故 01 // CGNAT + 严苛防火墙 + 老旧内核"
      title: "现场只有 4G / 星链，企业网只放行 443 端口，且设备是裁剪版老 Linux 内核"
      failLabel: "传统端口映射 / 内核态 VPN 的死胡同"
      failText: "CGNAT 根本拿不到公网 IP；内核态 WireGuard 在老工控机上缺模块装不上；自建跳板机悄无声息断连。"
      winLabel: "Atoloa MeshCore 优势"
      winText: "纯用户态 wireguard-go（无需内核模块与 TUN），优先 NAT 打洞直连，失败自动经 Atoloa 自营 DERP 走 TCP 443 密文回退；一台网关还能子网路由整片现场 PLC/ESP32。"
    - id: "事故 02 // AI AGENT 网关暴露风险"
      title: "家里跑着 OpenClaw（龙虾）、Hermes 或 Ollama，出门想手机管它，又不敢把端口挂公网"
      failLabel: "frp / ngrok 与纯 VPN 的短板"
      failText: "把带 Shell 权限和 API Key 的服务长期暴露在公网地址上，链接一旦被扫或泄露立刻沦陷；纯 VPN 在借用电脑或手机上不装客户端就管不到机器。"
      winLabel: "Atoloa 零暴露 + 按需 HTTPS 代理优势"
      winText: "服务永远停在私有网内、0 入站端口，用任意浏览器安全开终端看日志；需要外部访问 WebUI 或接收 Webhook 时，一键签发随机 HTTPS 链接（支持预设、最长 365 天自定义或永久有效），随时撤销并写审计。"
    - id: "事故 03 // 远程批量升级变砖"
      title: "半夜给 80 台分布在全球的边缘盒推更新，一条坏配置导致设备彻底失联"
      failLabel: "Tailscale + 手写 SSH / Ansible 脚本的盲区"
      failText: "纯组网工具不管发布和健康检查；全量并发推错配置后，连 SSH 都登不上去，只能联系现场拔电重启。"
      winLabel: "Atoloa 健康门控 + 180s 看门狗优势"
      winText: "应用按金丝雀批次推进，每批经设备本地 TCP/HTTP 健康探针校验才放行下一批；Agent 自身升级武装 180 秒防变砖看门狗，连不回控制面自动恢复上一可用版本。"
    - id: "事故 04 // 弱网断联 3 小时 + AI 巡检无门"
      title: "车载或工地网关断网 3 小时恢复后监控一片空白；想让 AI 帮忙巡检又不敢交生产 Root"
      failLabel: "拼凑 Prometheus + 外部脚本的无力之处"
      failText: "断网期间指标与日志直接丢失；没有统一权限边界，根本不敢把生产集群 API 或 SSH 密钥交给 AI 助手操作。"
      winLabel: "Atoloa 32 MiB 离线缓存 + MCP 33 工具优势"
      winText: "每台 Agent 在磁盘缓存最多 32 MiB 遥测与日志，恢复联网自动补传；内置 MCP 服务默认开启，提供 33 个租户隔离工具（免费版 20 只读，Plus 及以上解锁全部 33 读写），PromQL 强制租户隔离且每次调用写入审计日志。"

agent:
  eyebrow: "ONE AGENT · SIX BUILT-IN PLUGINS"
  title: "一台机器只需装 1 个状态机 Agent：<br>组网、终端、发布、监控、日志、代理全部内置。"
  lead: "无需刷写专用操作系统镜像（不像 balena），也不用在设备上维护四个守护进程。在现有 Linux 或 macOS 上一条命令就位。"
  plugins:
    - code: "01 // plugin.wireguard"
      stat: "USERSPACE"
      title: "MeshCore 异地组网"
      text: "纯用户态 WireGuard + NAT 打洞 + 自营 TCP 443 密文中继 + 单网关子网路由。"
    - code: "02 // plugin.terminal"
      stat: "RBAC"
      title: "出站浏览器终端"
      text: "全套餐标配，走 Agent 出站 mTLS 连接，免开 22 端口；支持 atoloa-cli 经 Mesh SSH。"
    - code: "03 // plugin.container"
      stat: "CANARY"
      title: "容器健康门控灰度发布"
      text: "容器镜像按批次或金丝雀比例滚动发布，设备影子自动对账，本机 TCP/HTTP 健康探针把关。"
    - code: "04 // plugin.telemetry"
      stat: "10S–60S · 32MIB"
      title: "遥测指标与多渠道告警"
      text: "10s–60s 可配采集（默认 30s，免费版最低 60s，Pro+ 可低至 10s），覆盖 CPU/内存/磁盘/网络，内置 PromQL 仪表盘与多渠道告警。"
    - code: "05 // plugin.logs"
      stat: "LIVE TAIL"
      title: "实时日志跟踪"
      text: "直采 journald 与本地文件日志，浏览器实时滚动排查，断网自动落盘缓存 32 MiB。"
    - code: "06 // plugin.proxy"
      stat: "PUBLIC HTTPS"
      title: "公网反向代理访问"
      text: "为本地 HTTP/WebSocket 端口生成随机 HTTPS 链接——支持预设、自定义（最长 365 天）与永久有效，含免费版全套餐开放，0 开放端口。"
  deployTag: "DEPLOY IN 1 COMMAND"
  deployTitle: "适配你手头已有的全部硬件"
  deployText: "Linux（amd64 · arm64 · armv7 · mips/mipsle · mips64/mips64le 软浮点，支持 systemd / OpenWrt procd / SysV）与 macOS——树莓派、Jetson、OpenWrt MIPS/ARM 路由器、工控机、Mac mini、云服务器通吃。"
  install:
    label: "INSTALL // 单机认领或集群批量注册令牌"
    copy: "复制命令"
    copied: "已复制 ✓"
    comment: "# 校验 SHA-256 · 本机 ML-DSA-65 密钥 · 0 开放端口"
  interfaces:
    - title: "REST & ConnectRPC"
      text: "按角色授权 API Key"
    - title: "atoloa-cli"
      text: "Mesh SSH / SOCKS5"
    - title: "Webhook 告警"
      text: "对接 Slack 与现有工单"
    - title: "MCP Server"
      text: "33 个受审计 AI 运维工具"
  replaces:
    - name: "Tailscale / ZeroTier"
      tag: "只管连"
      text: "连上后仍要自己搭终端、发布脚本、监控与告警，运维能力全空白。"
    - name: "frp / ngrok"
      tag: "公网裸奔"
      text: "把管理面板、Ollama API 与 Agent 网关挂公网；frp 还需自维护中转机。"
    - name: "balena / Mender"
      tag: "重刷系统"
      text: "强制重刷厂商定制 OS 镜像，或高价叠加终端与访问插件。"
    - name: "自搭 Prometheus + 脚本"
      tag: "断网丢数"
      text: "弱网掉线期间数据直接丢失，告警与变更审计完全割裂。"
  downloadLink: "前往下载中心获取 Agent、CLI 与全平台客户端"

workbench:
  eyebrow: "LIVE CONSOLE · 单控制台实景演练"
  title: '连得上的机器，<br>立刻排障、发布、监控与 AI 托管。'
  lead: "切换下方四个真实工作流——无需切换账号或拼接脚本，所有能力复用同一条只出不进的 Agent 通道。"
  ariaLabel: "Atoloa 控制台核心工作流预览"
  tabs:
    - tab: "浏览器终端 & Mesh SSH"
      title: "任意浏览器秒开终端——免 22 端口、免跳板机"
      text: "全套餐标配按角色授权的浏览器终端，直接复用 Agent 出站 mTLS 通道；习惯本地命令行也可用 <code>atoloa-cli</code> 作为 OpenSSH ProxyCommand 经加密 Mesh 访问（需设备开启 sshd 导出）。"
      facts:
        - "所有套餐包含浏览器终端，5 台永久免费版同样可用"
        - "一台 Linux 网关即可通过子网路由接管现场 PLC、摄像头与 ESP32"
        - "支持通过 <code>atoloa-cli</code> 进行本地 SOCKS5 与 TCP 端口转发（高级）"
      link:
        path: "/solutions/remote-access"
        text: "了解无公网 IP 远程访问"
      simHead: "CONSOLE // TERMINAL · rpi-berlin-12 (arm64)"
      simBadge: "OUTBOUND mTLS · DIRECT P2P"
      simBadgeClass: "tag-ok"
      rows:
        - { key: "数据通道", val: "用户态 WireGuard 直连 · 0 入站开放端口", color: "#34d399" }
        - { key: "设备身份", val: "ML-DSA-65 90d 证书 · 握手实时核验 CRL", color: "#9aa7ba" }
      code:
        - '<span class="c"># 浏览器内直接排障，或本地经 Mesh 安全 SSH：</span>'
        - '<span class="p">$</span> ssh -o ProxyCommand="atoloa-cli ssh %h" root@rpi-berlin-12'
        - '<span class="c"># 无公网 IP · 不开 22 端口 · 按组织角色授权</span>'
    - tab: "健康门控灰度 + 看门狗"
      title: "不刷系统镜像，在现有 Linux 上做防变砖灰度发布"
      text: "将容器镜像按滚动批次或金丝雀比例推送到集群。每批必须通过设备本地 TCP/HTTP 健康探针才继续下一批；Agent 自身升级武装 <strong>180 秒防变砖看门狗</strong>。"
      facts:
        - "无需重刷专用 OS——原生支持 systemd、OpenWrt procd、SysV 与 launchd"
        - "设备影子（期望/上报状态）在离线设备恢复后自动收敛"
        - "健康探针失败立刻熔断，阻止坏版本扩散到整支集群"
      link:
        path: "/compare/balena"
        text: "对比 Atoloa 与 balena / Mender"
      simHead: "ROLLOUT // edge-collector v2.4.1 · CANARY WAVE"
      simBadge: "HEALTH-GATED"
      simBadgeClass: "tag-sky"
      rows:
        - { key: "Wave 1 · 金丝雀（10% · 8 台）", badge: "HTTP /healthz 全部通过 8/8", badgeClass: "tag-ok" }
        - { key: "Wave 2 · 生产批次（40% · 30 台）", val: "健康探针验证中", progress: 68 }
        - { key: "Agent 自更新保护", badge: "180s 看门狗已武装", badgeClass: "tag-warn" }
    - tab: "AI 零暴露 & HTTPS 代理"
      title: "OpenClaw 与 Ollama 默认隐身，需要时一键发可撤销 HTTPS 链接"
      text: "自建 AI Agent 掌握着你的本地文件、Shell 与密钥。让它永远绑定在 <code>127.0.0.1</code> 上，用浏览器安全运维主机；需要外部访问 WebUI 或接收 Webhook 时，一键签发随机 HTTPS 链接，支持预设、最长 365 天自定义或永久有效。"
      facts:
        - "含免费版全套餐开放，默认直连无 SSO 跳转，仅管理员与运维可建并全量审计"
        - "支持 5m–30d 预设、最长 365 天自定义时长与永久有效，随时一键撤销"
        - "实时日志、容器重启与磁盘告警，跑大模型前及时预警"
      link:
        path: "/solutions/ai-agents"
        text: "查看 AI Agent 安全运维方案"
      simHead: "PUBLIC PROXY ACCESS // openclaw-home :3000"
      simBadge: "CUSTOM / PERMANENT · REVOCABLE"
      simBadgeClass: "tag-warn"
      rows:
        - { key: "本地绑定目标", val: "127.0.0.1:3000（设备 0 入站端口）", color: "#34d399" }
        - { key: "随机公网 HTTPS", val: "https://<random>.edge.atoloa.com", color: "#22d3ee" }
        - { key: "权限与审计", badge: "仅运维/管理员 · 全量审计", badgeClass: "tag-ok" }
    - tab: "33 工具 MCP & 遥测监控"
      title: "实时可观测性 + 让 AI 助手在审计边界内协助巡检"
      text: "每台设备持续上报 CPU、内存、磁盘与网络指标（默认 30s，免费版最低 60s，Pro+ 可低至 10s），配实时 journald/文件日志跟踪、PromQL 仪表盘及多渠道告警；内置 <strong>33 工具 MCP 服务</strong>默认可用，让 Claude Code、Cursor 等 AI 助手在严格租户隔离下安全排查与运维集群。"
      facts:
        - "免费版含 20 个只读工具；Plus 及以上全部付费套餐解锁全部 33 个读写工具"
        - "PromQL 自动重写租户条件，从底层杜绝跨组织越权查询"
        - "每一次 MCP 工具调用均自动写入只可追加审计日志"
      link:
        path: "/security"
        text: "查看 Atoloa 安全架构详情"
      simHead: "OBSERVABILITY + MCP SERVER · 33 TOOLS"
      simBadge: "TENANT-SCOPED"
      simBadgeClass: "tag-ok"
      rows:
        - { key: "遥测与离线缓冲", val: "10s–60s 可配间隔（默认 30s）· 32 MiB 断网缓存", color: "#22d3ee" }
        - { key: "告警推送通道", val: "Email · Slack · Webhooks · 钉钉 · 飞书", color: "#cbd5e1" }
        - { key: "MCP 权限矩阵", badge: "20 只读 · 13 写入 · 全量审计", badgeClass: "tag-sky" }

security:
  eyebrow: "VERIFIABLE ZERO TRUST · 每一条都在代码里运行"
  title: "默认私有，经得起代码级核验。"
  lead: "不编造可用性数字，不虚构未取得的认证徽章。下面每一项机制都是 Atoloa 当前生产代码里的真实实现。"
  items:
    - code: "01 // ZERO INBOUND"
      title: "不开放任何入站端口"
      text: "Agent 只建立出站 mTLS 连接，设备在公网上无监听地址，扫描器彻底失明。"
    - code: "02 // DEVICE IDENTITY"
      title: "90 天短证书 + 每次校验 CRL"
      text: "后量子 ML-DSA-65 密钥在设备本地生成不出境，每次 mTLS 1.3 连接握手实时核对吊销列表。"
    - code: "03 // E2E CIPHERTEXT"
      title: "中继只转发 WireGuard 密文"
      text: "Atoloa 自营 DERP 中继只放行已登记密钥，技术上无法读取你的业务流量。"
    - code: "04 // POSTGRESQL RLS"
      title: "数据库层硬隔离租户"
      text: "各组织数据由 PostgreSQL 行级安全策略经非属主角色物理隔离，不只靠应用层过滤。"
    - code: "05 // MFA + APPEND-ONLY"
      title: "强制 MFA 与只可追加审计"
      text: "管理员强制 TOTP 多因素认证，控制平面变更与 MCP 调用记入只可追加审计日志。"
    - code: "06 // SUPPLY CHAIN"
      title: "cosign 签名 · SBOM · AES-256-GCM"
      text: "发布包均带 cosign 签名与 SBOM 物料清单；存储密钥全程使用 AES-256-GCM 加密。"
  link:
    path: "/security"
    text: "深入了解 Atoloa 安全架构"

pricing:
  eyebrow: "ONE BILL FOR NETWORK + OPS"
  title: "一套按设备透明计费，不拆卖功能模块。"
  lead: "每个套餐均含加密组网、浏览器终端、灰度发布、遥测与告警——额度清清楚楚，不够可按单台加购，绝无意外账单。"
  estimator:
    kicker: "集群月费互动试算（1 – 300 台设备 · 美元 / 月）"
    subtitle: "拖动滑块输入设备数——严格按官方价格目录实时计算"
    unit: "台设备"
    ariaLabel: "选择设备数量"
    defaultPlan: "PLUS · 个人版"
    defaultPrice: "{price:plus:month} <small>/ 月</small>"
    defaultDetail: "个人与 Homelab 档——含 15 台设备、2 席位、15 台个人机器、15 GB 中继代理流量/月、14 天保留、公网代理链接与全部 33 工具 MCP（折合每台 {per}/月）。需 5 席位团队协作可选 Starter（{price:starter:month}/月）。"
    freePlan: "FREE · 永久免费版"
    freeDetail: "5 台设备永久免费，含 2 席位、5 台个人机器、2 GB 流量/月、7 天保留与公网反向代理链接，无需绑卡。"
    plusPlan: "PLUS · 个人版"
    plusDetail: "个人与 Homelab 档——含 15 台设备、2 席位、15 台个人机器、15 GB 流量/月、14 天保留、公网代理链接与全部 33 工具 MCP（折合每台 {per}/月）。需 5 席位团队协作可选 Starter（{price:starter:month}/月）。"
    starterPlan: "STARTER · 入门版"
    starterDetail: "含 25 台设备、5 席位、25 台个人机器、40 GB 流量/月、30 天保留与全部 33 工具 MCP（折合每台 {per}/月，组网运维全包）。"
    starterAddonPlan: "STARTER + {add} 台加购（{rate}/台）"
    starterAddonDetail: "Starter {price:starter:month} + {add} 台加购，含 5 席位、30 天保留与全部 33 工具 MCP（折合每台 {per}/月）。团队超 5 人或需 90 天审计导出可直接升 Pro（{price:scale:month}）。"
    proPlan: "PRO · 专业版（推荐）"
    proDetail: "含 90 台设备、15 席位、60 台个人机器、250 GB 中继/月、90 天审计导出与 MCP 读写（折合每台 {per}/月）。"
    proAddonPlan: "PRO + {add} 台加购（{rate}/台）"
    proAddonDetail: "Pro {price:scale:month} + {add} 台加购，含 15 席位、90 天审计导出与 MCP 读写（折合每台 {per}/月，组网与运维全包）。"
    bizPlan: "BUSINESS · 商业版"
    bizDetail: "含 300 台设备、40 席位、150 台个人机器、1 TB 中继/月、365 天合规审计与专属中继（折合每台 {per}/月）。"
    foreverUnit: "/ 永久免费"
    monthUnit: "/ 月"
    includes:
      - "用户态 WireGuard 组网 + TCP 443 密文中继"
      - "按角色授权的浏览器终端（0 开放端口）"
      - "健康门控金丝雀发布 + 180s 防变砖看门狗"
      - "10s–60s 遥测 · 32 MiB 断网缓存 · 告警通知"

faq:
  - q: "和 Tailscale、ZeroTier、NetBird 有什么本质区别？"
    a: "它们主要是给个人笔记本和手机用的组网工具。Atoloa 在同样提供用户态后量子 WireGuard 组网与自营加密中继的基础上，把面向“被运维机器”的全套能力做进了同一个控制平面：浏览器终端、健康探针门控的容器灰度发布、180 秒防变砖看门狗、32 MiB 断网缓存、实时遥测告警与受审计 MCP 运维。详见 [Atoloa 对比 Tailscale](/compare/tailscale/)、[NetBird / Headscale 对比](/compare/netbird-headscale/) 和 [Atoloa 对比 ZeroTier](/compare/zerotier/)。"
  - q: "跑 OpenClaw、Ollama 时，为什么比 frp、ngrok 更安全？"
    a: "内网穿透把本地端口长期映射到公网 URL，任何扫描器都能探测。Atoloa 让 AI Agent 网关和模型 API 始终绑定在 localhost、0 开放端口，通过已认证的出站通道在浏览器里运维；确实需要外部访问 WebUI 或接收 Webhook 时，用公网反向代理签发随机 HTTPS 链接（支持预设、最长 365 天自定义或永久有效），含免费版全套餐可用且随时一键撤销。详见 [Atoloa 对比 ngrok / frp](/compare/frp-ngrok/)。"
  - q: "需要像 balena 一样重刷专用操作系统吗？"
    a: "不需要。一条命令直接装在你现有的 Linux（amd64、arm64、armv7、mipsle、mips、mips64le、mips64 软浮点，支持 systemd、OpenWrt procd 或 SysV）或 macOS 上；MeshCore 在用户态运行 WireGuard，连内核模块都不依赖。详见 [Atoloa 对比 balena](/compare/balena/)。"
  - q: "支持哪些硬件与网络环境？"
    a: "支持 Linux（amd64、arm64、armv7、mipsle、mips、mips64le、mips64 软浮点，覆盖服务器、树莓派、NVIDIA Jetson、OpenWrt 路由器与工业网关）和 macOS（arm64、amd64）；ESP32、PLC 与摄像头等可通过一台 Linux 网关子网路由接入。Agent 只建立出站连接并支持 TCP 443 密文中继回退，CGNAT、星链、4G/5G 与严苛企业防火墙后均可用。"
  - q: "MCP AI 运维是怎么保证安全的？"
    a: "Atoloa 内置 MCP 服务（/api/v1/mcp）默认开启，为 Claude Code、Cursor 等支持 MCP 的 AI 助手提供 33 个工具——免费版含 20 个只读工具，Plus 及以上全部付费套餐解锁全部 33 个读写工具。所有 PromQL 查询强制改写限定在你所属组织内，每次工具调用都会写入只可追加审计日志。"
  - q: "有永久免费版吗？支持私有化部署吗？"
    a: "有。免费版永久包含 5 台设备、2 个席位、5 台个人机器、7 天保留与公网反向代理链接，无需绑卡；个人设备较多可选 Plus（{price:plus:month}/月，15 台设备、2 席位）。企业版支持另行签约私有化部署（[联系我们](/contact/)）。"

cta:
  title: "一条命令，把最难管的那台机器接入私有网。"
  lead: "5 台设备永久免费。无需绑卡、不开放端口、不重刷系统——从家里的 AI 主机一路扩展到生产设备集群。"
---
