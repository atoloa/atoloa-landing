---
title: "Atoloa"
seoTitle: "Atoloa — 只出不进的加密异地组网与设备集群控制平面"
description: "用任意浏览器访问你的 Linux 设备。只向外连接的 Agent，带会话录制的终端、WireGuard 私有网络、容器部署、监控、日志和告警。5 台设备免费。"
aliases:
  - "/features/"

llmsFacts:
  - "Atoloa 是面向设备、服务器和自建 AI Agent 的零信任私有网络与集群控制平面，以托管云服务形式在 atoloa.com 提供（美元计价）。"
  - "每台机器只需一个 Agent（Linux amd64、arm64、armv7、mipsle、mips、mips64le、mips64 软浮点，以及 macOS arm64、amd64），只建立出站 mTLS 连接，0 入站端口、无需公网 IP 或路由器端口映射；官方二进制与 SHA-256 清单由 dl.atoloa.com/latest/ 直链分发。"
  - "组网核心 MeshCore 是完全运行在用户态的 WireGuard（wireguard-go + 用户态网络栈）：无需内核模块和 TUN 设备。节点优先通过 NAT 打洞直连，打洞失败时回退到由 Atoloa 自营、经 TLS（TCP 443）的 DERP 密文中继。"
  - "中继由 Atoloa 自营，只转发 WireGuard 密文、只放行已登记密钥；一台 Linux 网关即可通过子网路由把整个现场局域网（摄像头、PLC、ESP32）接入网络。"
  - "自建 AI Agent 与本地大模型（OpenClaw、Hermes Agent、Ollama、ComfyUI）继续绑定本机 127.0.0.1，不向公网开放任何端口；用任意浏览器即可开终端、看日志、看监控、部署容器。"
  - "从笔记本访问设备端口：atoloa-cli 经私有网络转发本地端口，需要有密码的账号（用 Google 或 GitHub 注册的账号目前无法使用）。默认情况下，组织的任何成员都能访问组织内设备的全部本地端口，包括只监听 127.0.0.1 的服务，除非在设备上设置端口清单；目前还不能按人或按端口设置规则。公网 HTTPS 链接暂未可用。"
  - "不刷写专用系统镜像即可运维集群：一次性认领令牌与集群注册令牌、设备影子，以及把容器部署到带同一标签的所有设备。设备先拉取新镜像，再停掉旧容器；新容器启动失败时，会重新启动旧容器。发布目前不会分批等待、不检查应用健康状态，也不会整批回滚。"
  - "抗弱网：每机 32 MiB 本地磁盘离线缓冲，断网期间暂存遥测与日志。新版 Agent 在 180 秒内没有正常运行，设备会退回上一个版本。"
  - "可观测性：CPU/内存/磁盘/网络遥测（最短采集间隔：免费版 60 秒，Plus 和 Starter 30 秒，Pro 起 10 秒），实时跟踪 journald 与文件日志，PromQL 仪表盘，支持邮件、Slack 和 Webhook 告警。"
  - "MCP：内置 MCP 服务（/api/v1/mcp），AI 助手可以查看和操作设备。默认情况下，经 OAuth 登录的助手发起的变更需要人工批准；使用 API Key 的客户端默认不经批准。所有套餐含只读工具，Plus 起含写入工具。PromQL 强制限定在调用者所属组织，每次调用写入只可追加审计日志。"
  - "安全：只出不进的双向 TLS 1.3；ML-DSA-65（NIST FIPS 204）密钥在设备本机生成，证书 90 天有效，每次连接核验 CRL；PostgreSQL 行级安全（RLS）隔离租户；用密码登录的管理员必须设置两步验证；只可追加审计日志；AES-256-GCM 密钥加密；每个 Agent 二进制都公布 SHA-256 校验值。"
  - "套餐：免费版（5 台设备、2 席位、5 台个人机器永久免费，无需绑卡）、Plus {price:plus:month}/月（15 台、2 席位个人档）、Starter {price:starter:month}/月（25 台、5 席位）、Pro {price:scale:month}/月（90 台）、Business {price:business:month}/月（300 台）、Enterprise {price:enterprise:year}/年（1,000 台）；按台加购 {addon:starter} / {addon:scale} / {addon:business}。套餐包含所列席位；目前还不能在控制台里邀请成员，请联系我们代为添加。"

hero:
  eyebrow: "ATOLL PROTOCOL // 只出不进控制平面"
  title: '公网完全看不见你。<br>你随时接管<span class="gradient-text">每一台机器</span>。'
  lead: "就像环礁只留一道单向水道——<strong>Atoloa Agent 永远只主动外连，公网 0 监听端口。</strong>管设备不必再在 Tailscale、frp、balena 和 Prometheus 之间来回切账号：一个 Agent，同时给你 CGNAT 后也能用的 WireGuard 私网、带录制的浏览器终端、容器部署、监控、日志和告警。"
  primary: "5 台永久免费"
  secondary:
    text: "看 4 个现场场景"
    url: "#stress"
  pillars:
    - code: "01 // 拒绝端口裸奔"
      text: "OpenClaw / Ollama 锁在本机；用浏览器终端或笔记本端口转发访问"
    - code: "02 // AGENT 升级看门狗"
      text: "Agent 升级 180 秒看门狗，32 MiB 断网磁盘缓存"
    - code: "03 // 拒绝 4 套账单"
      text: "一套透明按设备计费，组网、终端、容器部署、监控、MCP 全在同台"
  sonar:
    header: "ATOLL_SONAR // 东北单向出站"
    status: "在线 · 0 开放端口"
    ariaLabel: "检查环礁私网内的受保护节点"
    svgAria: "环礁声呐拓扑：入站扫描被挡在外环，已登记设备通过东北方向单向加密出站通道安全连通控制平面"
    scanLabel: "入站扫描 · 拦截"
    natLabel: "CGNAT / 无公网 IP"
    channelTitle: "东北单向出站通道"
    channelSub: "控制台 · CLI · MCP"
    hint: "点击下方节点，查看真实链路模式与运维优势 ↓"
    nodes:
      - name: "openclaw-home"
        meta: "Mac mini · AI"
        badge: "P2P · 0 PORTS"
        badgeTone: ""
        text: "<strong>openclaw-home：</strong>网关与模型 API 锁在 127.0.0.1；手机浏览器直接开终端、查日志。要用它的网页界面，就用 atoloa-cli 把端口转发到自己的笔记本。"
      - name: "gw-saopaulo"
        meta: "ARM64 · 4G"
        badge: "TCP 443 DERP · SUBNET"
        badgeTone: "amber"
        text: "<strong>gw-saopaulo：</strong>运营商 CGNAT 下直连受阻，自动经 Atoloa 自营 DERP 走 TCP 443 密文回退；作为子网路由把现场 PLC 与 ESP32 整网拉入。"
      - name: "rpi-berlin-12"
        meta: "集群 · 部署"
        badge: "DEPLOY · 180S WD"
        badgeTone: "cyan"
        text: "<strong>rpi-berlin-12：</strong>无需刷专用 OS，用集群注册令牌无人值守上线；容器按设备标签部署；新版 Agent 在 180 秒内没有正常运行，设备会退回上一个版本。"
      - name: "gpu-box-01"
        meta: "Ollama · MCP"
        badge: "TELEMETRY · MCP"
        badgeTone: ""
        text: "<strong>gpu-box-01：</strong>运行 Ollama / ComfyUI，持续上报遥测（Pro 起最短 10 秒一次），断网时缓存 32 MiB；内置 MCP 服务，AI 助手可以查看和操作设备，每次工具调用都记入审计日志。"

incidents:
  eyebrow: "IN THE FIELD · 现场最容易出事的时候"
  title: "4 个棘手的现场场景：看单点工具怎么掉链子，Atoloa 怎么扛住。"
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
      winLabel: "Atoloa 零暴露优势"
      winText: "不向公网开放任何端口，用任意浏览器就能开终端、看容器日志、收磁盘和离线告警。要在自己的笔记本上打开网页界面，用 atoloa-cli 转发端口即可（需要有密码的账号；用 Google 或 GitHub 注册的账号目前无法使用）。"
    - id: "事故 03 // 更新之后起不来"
      title: "给 80 台现场网关推容器更新，其中几台新版本启动不了"
      failLabel: "Tailscale + 手写 SSH / Ansible 脚本的盲区"
      failText: "纯组网工具只负责连通，不管部署。用手写脚本更新时，镜像只拉了一半、或者新容器起不来，设备上的应用就一直停着，直到有人登录上去处理。"
      winLabel: "Atoloa 容器部署优势"
      winText: "设备先拉取新镜像，再停掉旧容器；新容器启动失败时，会重新启动旧容器。发布目前不会分批等待、不检查应用健康状态，也不会整批回滚，请到设备上确认结果。"
    - id: "事故 04 // 弱网断联 3 小时 + AI 巡检无门"
      title: "车载或工地网关断网 3 小时恢复后监控一片空白；想让 AI 帮忙巡检又不敢交生产 Root"
      failLabel: "拼凑 Prometheus + 外部脚本的无力之处"
      failText: "断网期间指标与日志直接丢失；没有统一权限边界，根本不敢把生产集群 API 或 SSH 密钥交给 AI 助手操作。"
      winLabel: "Atoloa 32 MiB 离线缓存 + MCP 服务优势"
      winText: "每台 Agent 在磁盘缓存最多 32 MiB 遥测与日志，恢复联网自动补传。内置 MCP 服务，AI 助手可以查看和操作设备：所有套餐含只读工具，Plus 起含写入工具，PromQL 强制限定在你的组织内，每次调用写入审计日志。默认情况下，经 OAuth 登录的助手发起的变更需要人工批准；使用 API Key 的客户端默认不经批准。"

agent:
  eyebrow: "ONE AGENT · SIX BUILT-IN PLUGINS"
  title: "一台机器只需装 1 个状态机 Agent：<br>组网、终端、容器、监控、日志、代理全部内置。"
  lead: "无需刷写专用操作系统镜像（不像 balena），也不用在设备上维护四个守护进程。在现有 Linux 或 macOS 上一条命令就位。"
  plugins:
    - code: "01 // plugin.wireguard"
      stat: "USERSPACE"
      title: "MeshCore 异地组网"
      text: "纯用户态 WireGuard + NAT 打洞 + 自营 TCP 443 密文中继 + 单网关子网路由。"
    - code: "02 // plugin.terminal"
      stat: "RBAC"
      title: "出站浏览器终端"
      text: "全套餐标配，走 Agent 出站 mTLS 连接，不向公网开 22 端口；会话有录制。"
    - code: "03 // plugin.container"
      stat: "BY TAG"
      title: "容器部署"
      text: "把容器部署到带同一标签的所有设备。设备先拉取新镜像，再停掉旧容器；新容器启动失败时，会重新启动旧容器。"
    - code: "04 // plugin.telemetry"
      stat: "32MIB SPOOL"
      title: "遥测指标与多渠道告警"
      text: "覆盖 CPU/内存/磁盘/网络（最短采集间隔：免费版 60 秒，Plus 和 Starter 30 秒，Pro 起 10 秒），内置 PromQL 仪表盘与多渠道告警。"
    - code: "05 // plugin.logs"
      stat: "LIVE TAIL"
      title: "实时日志跟踪"
      text: "直采 journald 与本地文件日志，浏览器实时滚动排查，断网自动落盘缓存 32 MiB。"
    - code: "06 // plugin.proxy"
      stat: "NOT READY"
      title: "公网 HTTPS 链接"
      text: "为设备上的网页端口生成可撤销的公网 HTTPS 链接。暂未可用。"
  deployTag: "DEPLOY IN 1 COMMAND"
  deployTitle: "适配你手头已有的全部硬件"
  deployText: "Linux（amd64 · arm64 · armv7 · mips/mipsle · mips64/mips64le 软浮点）与 macOS——树莓派、Jetson、工控机、Mac mini、云服务器。安装脚本会配置 systemd、SysV、OpenWrt procd 或 launchd 服务，另提供 OpenWrt 的 .ipk 安装包；其中 systemd 的测试最充分。"
  install:
    label: "INSTALL // 单机认领或集群批量注册令牌"
    copy: "复制命令"
    copied: "已复制 ✓"
    comment: "# 以 root 运行 · 校验 SHA-256 · 本机 ML-DSA-65 密钥 · 0 开放端口"
  interfaces:
    - title: "REST & ConnectRPC"
      text: "按角色授权 API Key"
    - title: "atoloa-cli"
      text: "笔记本端口转发 / SOCKS5"
    - title: "Webhook 告警"
      text: "对接 Slack 与现有工单"
    - title: "MCP Server"
      text: "受审计的 AI 运维工具"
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
  downloadLink: "前往下载中心获取 Agent 与 CLI"

workbench:
  eyebrow: "LIVE CONSOLE · 单控制台实景演练"
  title: '连得上的机器，<br>立刻排障、发布、监控与 AI 托管。'
  lead: "切换下方四个真实工作流——无需切换账号或拼接脚本，所有能力复用同一条只出不进的 Agent 通道。"
  ariaLabel: "Atoloa 控制台核心工作流预览"
  tabs:
    - tab: "浏览器终端 & 笔记本访问"
      title: "用任意浏览器打开终端——免 22 端口、免跳板机"
      text: "全套餐标配按角色授权、带录制的浏览器终端，直接复用 Agent 出站 mTLS 通道。习惯用自己的工具？有密码的账号可以在笔记本上用 <code>atoloa-cli</code> 把本地端口经私有网络转发到设备，再用自己的 SSH 客户端连接。用 Google 或 GitHub 注册的账号目前无法使用 <code>atoloa-cli</code>，请用浏览器终端。"
      facts:
        - "所有套餐包含浏览器终端，5 台永久免费版同样可用"
        - "一台 Linux 网关即可通过子网路由接管现场 PLC、摄像头与 ESP32"
        - "通过 <code>atoloa-cli</code> 做本地 SOCKS5 与 TCP 端口转发；默认情况下，组织的任何成员都能在私有网络内访问设备的端口，请为每台设备设置端口清单"
      link:
        path: "/solutions/remote-access"
        text: "了解无公网 IP 远程访问"
      simHead: "CONSOLE // TERMINAL · rpi-berlin-12 (arm64)"
      simBadge: "OUTBOUND mTLS · RECORDED"
      simBadgeClass: "tag-ok"
      rows:
        - { key: "数据通道", val: "浏览器：出站 mTLS · 笔记本：WireGuard", color: "#34d399" }
        - { key: "设备身份", val: "ML-DSA-65 90d 证书 · 每次握手核验 CRL", color: "#9aa7ba" }
      code:
        - '<span class="c"># 浏览器内直接排障，或经端口转发用自己的 SSH 客户端：</span>'
        - '<span class="p">$</span> atoloa-cli network connect &lt;network-id&gt; --forward 127.0.0.1:2222=&lt;mesh-ip&gt;:22'
        - '<span class="p">$</span> ssh -p 2222 root@127.0.0.1'
        - '<span class="c"># 无公网 IP · 设备不开任何入站端口</span>'
    - tab: "容器部署 + Agent 看门狗"
      title: "不刷系统镜像，在现有 Linux 上部署容器"
      text: "把容器部署到带同一标签的所有设备。设备先拉取新镜像，再停掉旧容器；新容器启动失败时，会重新启动旧容器。发布目前不会分批等待、不检查应用健康状态，也不会整批回滚，请到设备上确认结果。Agent 自身的升级另有保护：<strong>新版 Agent 在 180 秒内没有正常运行，设备会退回上一个版本</strong>。"
      facts:
        - "无需重刷专用 OS——安装脚本会配置 systemd、SysV、OpenWrt procd 或 launchd 服务（systemd 的测试最充分）"
        - "设备影子（期望/上报状态）在离线设备恢复后自动收敛"
        - "一个应用就是一个镜像，加上端口、环境变量和命名卷；设备上需要有 Docker"
      link:
        path: "/compare/balena"
        text: "对比 Atoloa 与 balena / Mender"
      simHead: "ROLLOUT // edge-collector v2.4.1 · TAG site=berlin"
      simBadge: "BY TAG"
      simBadgeClass: "tag-sky"
      rows:
        - { key: "部署目标", val: "带标签 site=berlin 的设备 · 8 台", color: "#22d3ee" }
        - { key: "已更新设备", val: "5 / 8", progress: 62 }
        - { key: "Agent 自更新保护", badge: "180s 看门狗已武装", badgeClass: "tag-warn" }
    - tab: "AI 主机不开端口"
      title: "OpenClaw 与 Ollama 不上公网"
      text: "自建 AI Agent 掌握着你的本地文件、Shell 与密钥。让它一直绑定在 <code>127.0.0.1</code> 上，用浏览器运维主机。要自己使用网页界面或模型 API，就用 <code>atoloa-cli</code> 把端口转发到笔记本（需要有密码的账号；用 Google 或 GitHub 注册的账号目前无法使用）。公网 HTTPS 链接暂未可用。"
      facts:
        - "Agent 只向外连接，你无需为它开放任何入站端口"
        - "默认情况下，组织的任何成员都能在私有网络内访问设备的端口（包括只监听 127.0.0.1 的服务），除非你设置端口清单"
        - "实时日志、容器重启与磁盘告警，跑大模型前及时预警"
      link:
        path: "/solutions/ai-agents"
        text: "查看 AI Agent 安全运维方案"
      simHead: "LAPTOP FORWARD // openclaw-home :18789"
      simBadge: "PRIVATE NETWORK"
      simBadgeClass: "tag-ok"
      rows:
        - { key: "设备上的服务", val: "127.0.0.1:18789（设备不开入站端口）", color: "#34d399" }
        - { key: "在你的笔记本上", val: "经 atoloa-cli 访问 http://127.0.0.1:18789", color: "#22d3ee" }
        - { key: "谁能连接", badge: "本组织成员", badgeClass: "tag-ok" }
    - tab: "MCP 服务 & 遥测监控"
      title: "实时可观测性 + 让 AI 助手在审计边界内协助巡检"
      text: "每台设备持续上报 CPU、内存、磁盘与网络指标（最短采集间隔：免费版 60 秒，Plus 和 Starter 30 秒，Pro 起 10 秒），配实时 journald/文件日志跟踪、PromQL 仪表盘及邮件、Slack、Webhook 告警；内置 <strong>MCP 服务</strong>，Claude Code、Cursor 等 AI 助手可以查看和操作设备。默认情况下，经 OAuth 登录的助手发起的变更需要人工批准；使用 API Key 的客户端默认不经批准。"
      facts:
        - "所有套餐含只读工具；Plus 起含写入工具"
        - "PromQL 查询会自动限定在调用者所属的组织内"
        - "每一次 MCP 工具调用均自动写入只可追加审计日志"
      link:
        path: "/security"
        text: "查看 Atoloa 安全架构详情"
      simHead: "OBSERVABILITY + MCP SERVER"
      simBadge: "TENANT-SCOPED"
      simBadgeClass: "tag-ok"
      rows:
        - { key: "遥测与离线缓冲", val: "Pro 起最短 10 秒一次 · 32 MiB 断网缓存", color: "#22d3ee" }
        - { key: "告警推送通道", val: "Email · Slack · Webhooks", color: "#cbd5e1" }
        - { key: "MCP 权限矩阵", badge: "只读 · Plus 起可写 · 全量审计", badgeClass: "tag-sky" }

security:
  eyebrow: "VERIFIABLE ZERO TRUST · 每一条都在代码里运行"
  title: "不开入站端口，经得起代码级核验。"
  lead: "不编造可用性数字，不虚构未取得的认证徽章。下面每一项机制都是 Atoloa 当前生产代码里的真实实现。"
  items:
    - code: "01 // ZERO INBOUND"
      title: "不开放任何入站端口"
      text: "Agent 只建立出站 mTLS 连接，设备在公网上无监听地址，扫描器彻底失明。"
    - code: "02 // DEVICE IDENTITY"
      title: "90 天短证书 + 每次校验 CRL"
      text: "ML-DSA-65 密钥在设备本地生成、不离开设备，每次 mTLS 1.3 连接握手都会核对吊销列表。"
    - code: "03 // E2E CIPHERTEXT"
      title: "中继只转发 WireGuard 密文"
      text: "Atoloa 自营 DERP 中继只放行已登记密钥，技术上无法读取你的业务流量。"
    - code: "04 // POSTGRESQL RLS"
      title: "数据库层硬隔离租户"
      text: "各组织数据由 PostgreSQL 行级安全策略经非属主角色隔离，不只靠应用层过滤。"
    - code: "05 // MFA + APPEND-ONLY"
      title: "两步验证与只可追加审计"
      text: "用密码登录的管理员必须设置两步验证；用 Google 或 GitHub 登录的所有者不强制，可以自愿开启。设备、成员、角色、应用、发布、网络和告警的变更，以及每一次 MCP 工具调用，都写入只可追加的审计日志。"
    - code: "06 // SUPPLY CHAIN"
      title: "SHA-256 校验 · AES-256-GCM"
      text: "每个 Agent 二进制都公布 SHA-256 校验值，安装脚本安装前会核对；存储的密钥使用 AES-256-GCM 加密。"
  link:
    path: "/security"
    text: "深入了解 Atoloa 安全架构"

pricing:
  eyebrow: "ONE BILL FOR NETWORK + OPS"
  title: "免费起步，按设备扩容，不必为四套工具分别付费。"
  lead: "每个套餐均含加密组网、浏览器终端、容器部署、遥测与告警——额度清清楚楚，不够可按单台加购，绝无意外账单。套餐包含所列席位；目前还不能在控制台里邀请成员，请联系我们代为添加。"
  estimator:
    kicker: "集群月费互动试算（1 – 300 台设备 · 美元 / 月）"
    subtitle: "拖动滑块输入设备数——严格按官方价格目录实时计算"
    unit: "台设备"
    ariaLabel: "选择设备数量"
    defaultPlan: "PLUS · 个人版"
    defaultPrice: "{price:plus:month} <small>/ 月</small>"
    defaultDetail: "个人与 Homelab 档——含 15 台设备、2 席位、15 台个人机器、15 GB 流量/月、14 天保留与 MCP 读写工具（折合每台 {per}/月）。需 5 席位团队协作可选 Starter（{price:starter:month}/月）。"
    freePlan: "FREE · 永久免费版"
    freeDetail: "5 台设备永久免费，含 2 席位、5 台个人机器、2 GB 流量/月与 7 天保留，无需绑卡。"
    plusPlan: "PLUS · 个人版"
    plusDetail: "个人与 Homelab 档——含 15 台设备、2 席位、15 台个人机器、15 GB 流量/月、14 天保留与 MCP 读写工具（折合每台 {per}/月）。需 5 席位团队协作可选 Starter（{price:starter:month}/月）。"
    starterPlan: "STARTER · 入门版"
    starterDetail: "含 25 台设备、5 席位、25 台个人机器、40 GB 流量/月、30 天保留与 MCP 读写工具（折合每台 {per}/月，组网运维全包）。"
    starterAddonPlan: "STARTER + {add} 台加购（{rate}/台）"
    starterAddonDetail: "Starter {price:starter:month} + {add} 台加购，含 5 席位、30 天保留与 MCP 读写工具（折合每台 {per}/月）。团队超 5 人或需 90 天审计导出可直接升 Pro（{price:scale:month}）。"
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
      - "按标签部署容器 + 180s Agent 升级看门狗"
      - "遥测 · 32 MiB 断网缓存 · 告警通知"

faq:
  - q: "和 Tailscale、ZeroTier、NetBird 有什么本质区别？"
    a: "它们主要是给个人笔记本和手机用的组网工具。Atoloa 同样提供用户态 WireGuard 组网与自营加密中继，并在此之上把面向“被运维机器”的能力做进了同一个控制平面：带录制的浏览器终端、容器部署、180 秒 Agent 升级看门狗、32 MiB 断网缓存、实时遥测告警与受审计 MCP 运维。Atoloa 还没有桌面和手机客户端，所以笔记本和手机请继续用原来的 VPN，设备交给 Atoloa 管。"
  - q: "跑 OpenClaw、Ollama 时，为什么比 frp、ngrok 更安全？"
    a: "内网穿透把本地端口长期映射到公网 URL，任何扫描器都能探测。Atoloa 让 AI Agent 网关和模型 API 始终绑定在 localhost、不向公网开放任何端口，通过已认证的出站通道在浏览器里开终端、看日志。要自己使用网页界面，用 atoloa-cli 把端口转发到笔记本。组织成员可以在私有网络内访问设备的端口，除非你设置端口清单。公网 HTTPS 链接暂未可用；需要对公众开放的服务，请继续用 frp 或 ngrok。"
  - q: "需要像 balena 一样重刷专用操作系统吗？"
    a: "不需要。一条命令直接装在你现有的 Linux（amd64、arm64、armv7、mipsle、mips、mips64le、mips64 软浮点）或 macOS 上。安装脚本会配置 systemd、SysV、OpenWrt procd 或 launchd 服务，其中 systemd 的测试最充分。MeshCore 在用户态运行 WireGuard，连内核模块都不依赖。"
  - q: "支持哪些硬件与网络环境？"
    a: "支持 Linux（amd64、arm64、armv7、mipsle、mips、mips64le、mips64 软浮点，覆盖服务器、树莓派、NVIDIA Jetson 与工业网关）和 macOS（arm64、amd64）。另提供 OpenWrt 的 .ipk 安装包，测试不如其他 Linux 版本充分，且 OpenWrt 上暂时不能设置端口清单。ESP32、PLC 与摄像头等可通过一台 Linux 网关子网路由接入。Agent 只建立出站连接并支持 TCP 443 密文中继回退，CGNAT、星链、4G/5G 与严苛企业防火墙后均可用。"
  - q: "MCP AI 运维是怎么保证安全的？"
    a: "Atoloa 内置 MCP 服务（/api/v1/mcp），Claude Code、Cursor 等支持 MCP 的 AI 助手可以查看和操作设备。默认情况下，经 OAuth 登录的助手发起的变更需要人工批准；使用 API Key 的客户端默认不经批准。所有套餐含只读工具，Plus 起含写入工具。所有 PromQL 查询强制改写限定在你所属组织内，每次工具调用都会写入只可追加审计日志。"
  - q: "有永久免费版吗？支持私有化部署吗？"
    a: "有。免费版永久包含 5 台设备、2 个席位、5 台个人机器与 7 天保留，无需绑卡；个人设备较多可选 Plus（{price:plus:month}/月，15 台设备、2 席位）。企业版支持另行签约私有化部署（[联系我们](/contact/)）。"

cta:
  title: "用浏览器就能管到最难够着的那台机器。"
  lead: "安装 Agent 后即可在浏览器里访问设备。如果设备页面没有“终端”按钮，请打开“插件”，启用终端、容器、WireGuard、遥测和日志。5 台设备永久免费，无需绑卡、不重刷系统。"
---
