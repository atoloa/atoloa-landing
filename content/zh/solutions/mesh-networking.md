---
title: "异地组网：自带运维能力的 WireGuard 网络"
linkTitle: "异地组网"
seoTitle: "Tailscale、NetBird、ZeroTier 替代方案：WireGuard 异地组网 + 设备运维 | Atoloa"
description: "用户态 WireGuard 异地组网（P2P 直连流量免费），支持 Linux（x86_64、ARM、MIPS 软浮点）与 macOS，自营 TCP 443 密文中继兜底，集成浏览器终端、容器部署、监控告警与 38 个 MCP 工具，10 台活跃设备免费。"
icon: "mesh"
weight: 3
eyebrow: "异地组网"
heading: 'WireGuard 异地组网，<span class="gradient-text">自带运维能力</span>'
lead: "在比较 Tailscale、ZeroTier、NetBird 或 Headscale？Atoloa 用 WireGuard 穿透 NAT，把你的笔记本和各地的机器接起来，全程端到端加密——不论机器在哪个国家、哪朵云、哪条宽带后面——并提供运维这些机器所需的工具。"
heroCTA:
  secondary:
    text: "选组网工具前先问这五个问题"
    url: "#choosing"

glance:
  title: "一眼看懂"
  rows:
    - { label: "数据面", text: "用户态 WireGuard：无需内核模块和 TUN 设备" }
    - { label: "路径", text: "优先直连；不通时走加密中继，必要时经 TCP 443" }
    - { label: "中继", text: "由 Atoloa 运营，只转发密文，只放行已登记的密钥" }
    - { label: "整个现场", text: "一台 Linux 网关即可子网路由" }
    - { label: "免费版", text: "10 台活跃设备（归档免费、P2P 免费），无需绑卡" }

pillars:
  eyebrow: "组网能力"
  title: "穿透 NAT 的加密网络"
  items:
    - icon: "mesh"
      size: "wide"
      title: "用户态 WireGuard，无需内核模块"
      text: "MeshCore 让 WireGuard 完全运行在用户态（wireguard-go + 用户态网络栈），设备上无需内核模块，也无需 TUN 设备。"
      points:
        - "通过 NAT 打洞（STUN、UPnP、NAT-PMP、PCP）建立点对点直连"
        - "加密中继兜底，网络只放行 443 端口时可切换为纯 TCP 443 模式"
        - "每个节点都会上报当前是直连还是中继、最近一次握手时间和流量"
    - icon: "server"
      size: "wide"
      title: "不用自建中继服务器"
      text: "中继由 Atoloa 运营：不必像 Headscale 或自建 DERP 那样自己维护协调服务器和中继。中继只转发 WireGuard 密文，只放行已登记的设备与客户端密钥。"
      points:
        - "P2P 直连流量 100% 免费；仅中继流量按组织计量，每个套餐都写明额度"
        - "商业版和企业版可为你的组织分配专属中继"
    - icon: "globe"
      size: "full"
      title: "机器在哪里，网络就到哪里"
      text: "法兰克福的服务器、圣保罗的网关、家里的显卡主机，各自只需一条出站连接就能加入，不挑云厂商和宽带运营商。你的笔记本能直连时点对点直连，不能时经加密中继转发，所有机器都在同一个控制台里运维。"
    - icon: "link"
      title: "子网路由"
      text: "一台 Linux 网关就能把整个现场局域网——摄像头、PLC、打印机、NAS——路由进网络，再在 Linux 或 macOS 上用 `atoloa-cli` 访问（高级）。"
    - icon: "terminal"
      title: "组网和运维在同一张网里"
      text: "装了 Agent 的每台设备同时也是受管设备：浏览器终端、容器部署、遥测、日志和告警。"
    - icon: "users"
      title: "组织、角色与审计"
      text: "内置管理员、运维、只读三种角色、与角色绑定的 API Key 及只可追加审计日志；Business 与 Enterprise 额外支持最多 25 个自定义 RBAC 角色、PostgreSQL 16 RLS 集群级客户门户、OIDC/SAML 2.0 SSO 与实时 SIEM 审计流。"
compare:
  eyebrow: "对比"
  title: "只要组网，还是组网加运维"
  lead: "如果你只需要给几台笔记本组个网，纯组网工具可能更合适；如果网络里是需要运维的机器，Atoloa 能帮你省掉第二套、第三套工具。"
  us: 1
  columns: ["", "Atoloa", "常见组网工具", "自建方案（如 Headscale）"]
  rows:
    - label: "穿透 NAT 的点对点 WireGuard"
      cells: ["yes", "yes", "yes"]
    - label: "托管中继，无需自建"
      cells: ["yes", "yes", "no"]
    - label: "按角色授权的浏览器终端"
      cells: ["yes", "part", "no"]
    - label: "按标签部署容器"
      cells: ["yes", "no", "no"]
    - label: "设备遥测、日志与告警"
      cells: ["yes", "no", "no"]

faq:
  - q: "Atoloa 能替代 Tailscale 吗？"
    a: "如果你要的是用笔记本穿透 NAT 访问机器的 WireGuard 组网，可以。区别在于组网之外的部分：Atoloa 是为运维网络里的机器而设计的——终端、容器部署、遥测、日志和告警由同一套角色授权，控制平面的变更记入同一份审计日志，中继由 Atoloa 运营，无需自建。目前通过浏览器控制台运维机器，并可在 Linux 和 macOS 上用 `atoloa-cli` 访问设备端口（需要有密码的账号；用 Google 或 GitHub 注册的账号目前无法使用）；桌面和移动客户端正在开发中。如果你现在就需要给团队的笔记本和手机装 VPN，纯组网产品会更合适。"
  - q: "ZeroTier 有哪些替代方案，怎么选？"
    a: "选组网工具时，重点看中继由谁运营、能不能穿透最严格的网络、除了连通之外还能做什么、机器分散在各处时能不能都连上，以及按你的设备数和人数算下来的价格。Atoloa 自己运营中继，只放行 TCP 443 的网络也能用，除组网外还提供浏览器终端、容器部署、监控和告警；选型时可以对照本页上方的五个问题。"
  - q: "机器分布在不同国家，能连成一张网吗？"
    a: "能。Agent 只需要出站连接，所以不论机器在哪朵云、哪个机房、哪条家庭宽带后面，都能加入同一张网络：你的笔记本能直连时点对点直连，不能时经 Atoloa 运营的加密中继转发。设备上的程序不能经这张网络访问另一台设备。"
  - q: "需要像 Headscale 或自建 NetBird 那样自己维护协调服务器和中继吗？"
    a: "不需要。Atoloa 提供全托管控制平面与自营 TCP 443 DERP 中继，开箱即用（企业版可按年度合同用 Docker Compose 私有化部署）。"
  - q: "支持 OpenWrt 路由器和没有 WireGuard 内核模块的 MIPS 设备吗？"
    a: "MeshCore 完全在用户态运行 WireGuard（免内核模块、免 TUN），官方提供 Linux `mipsle`、`mips`、`mips64le`、`mips64` 软浮点以及 `armv7`/`arm64`/`amd64` 静态二进制。另提供 OpenWrt 的 .ipk 安装包，测试不如其他 Linux 版本充分，且 OpenWrt 上暂时不能设置端口清单。详见 [OpenWrt 与 MIPS 指南](https://docs.atoloa.com/zh/guide/openwrt-mips)。"
  - q: "用的是 WireGuard 吗？"
    a: "是。MeshCore 在用户态运行 WireGuard（`wireguard-go` + 用户态网络栈），通过 NAT 打洞让笔记本与设备直连，打洞失败时回退到经 TLS（TCP 443）的加密中继。"
  - q: "怎么通过网络访问设备上的服务？"
    a: "新工作区会自动创建绑定 Default 集群的 Default Mesh（P2P 直连流量 100% 免费），可直接在 Linux 或 macOS 上用 `atoloa-cli` 通过本地 SOCKS5 代理或端口转发走加密网络。有密码的账号可以在笔记本上用 atoloa-cli 把本地端口经私有网络转发到设备，再用自己的 SSH 客户端连接。用 Google 或 GitHub 注册的账号目前无法使用 atoloa-cli，请用浏览器终端或受 SSO 保护的 Proxy-Edge HTTPS 链接。Agent 只向外连接，你无需为它开放任何入站端口。在私有网络内，组织的任何成员都能访问设备上的端口（包括只监听 127.0.0.1 的服务），除非你用 Agent 的 ATOLOA_WG_MESHCORE_EXPORTS 设置加以限制。目前还不能按人或按端口设置规则。暂不支持自动域名解析，桌面和移动客户端正在开发中。"
  - q: "中继能看到我的流量吗？"
    a: "不能。中继从不持有网络私钥，只在已登记的节点之间转发 WireGuard 密文，未登记的密钥一律拒绝。"
  - q: "异地组网怎么接入监控摄像头、NVR？"
    a: "在摄像头所在的现场放一台 Linux 网关，开启子网路由，把现场局域网接入网络；之后在 Linux 或 macOS 上用 `atoloa-cli` 经网关访问摄像头和 NVR（高级用法），不必把它们映射到公网。"
  - q: "手机和笔记本怎么接入？"
    a: "目前可以用任意浏览器通过控制台访问设备，Linux 和 macOS 上还可以用 `atoloa-cli`（需要有密码的账号；用 Google 或 GitHub 注册的账号目前无法使用）。macOS、Windows、Linux、iOS 和 Android 客户端正在开发中。"
  - q: "免费版能连多少台设备？"
    a: "免费版包含 10 台活跃设备（归档免费、P2P 直连免费）、2 个席位和 6 台个人机器，无需绑卡；Starter 团队档 {price:starter:month}/月（30 台、5 席位），Pro {price:scale:month}/月（100 台、15 席位）。控制台已支持直接邀请成员。详见[价格](/pricing/)。"
---

## 选组网工具前，先问这五个问题 {#choosing}

1. **中继在哪、由谁运营？** 直连失败时，流量都要经过中继。Atoloa 自营中继，中继只能看到密文。
2. **最严格的网络下还能不能通？** 看看是否有只用 TCP 443 也能工作的中继模式。
3. **除了连通，还能做什么？** 连上机器只是第一步，重启容器、部署更新、掉线告警才是日常。
4. **机器分散在各处时，能不能都连上？** 机器分布在不同现场、不同云和家庭宽带时，网络最好只要求出站连接，在 CGNAT 和只放行 TCP 443 的防火墙后面也能工作。
5. **规模变大后要花多少钱？** 用你自己的设备数、人数和需要接入的个人机器数来算。
