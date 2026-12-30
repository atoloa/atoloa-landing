---
title: "安全"
seoTitle: "安全设计：零信任远程访问与异地组网 | Atoloa"
description: "Atoloa 如何保护你的网络：Agent 只出不进、设备独立密钥与证书、端到端 WireGuard、中继无法读取流量、数据库层租户隔离、两步验证、审计日志与带校验值的发布包。"
eyebrow: "安全"
heading: '不开入站端口，<span class="gradient-text">经得起验证</span>'
lead: "本页列出的每一项，都是 Atoloa 今天的实际做法——从设备上的 Agent，到控制台背后的数据库。"
heroCTA:
  secondary:
    text: "安全常见问题"
    url: "#faq"

glance:
  title: "一眼看懂"
  rows:
    - { label: "Agent", text: "只建立出站连接" }
    - { label: "设备密钥", text: "在设备本机生成 ML-DSA-65（NIST FIPS 204）密钥；证书 90 天有效" }
    - { label: "账号", text: "用密码登录的管理员必须设置两步验证" }
    - { label: "审计", text: "控制平面变更写入只可追加的审计日志" }
    - { label: "数据", text: "按组织行级隔离；存储的密钥用 AES-256-GCM 加密" }

pillars:
  eyebrow: "安全措施"
  title: "每一层都有防护"
  items:
    - icon: "shield"
      size: "wide"
      title: "网络：不开放任何端口"
      text: "Agent 只建立出站连接，设备从不在公网地址上监听。"
      points:
        - "节点之间端到端 WireGuard 加密，中继只转发密文"
        - "中继只放行已登记的设备与客户端密钥，默认拒绝"
        - "组网在设备和连接它的机器之间默认协商混合密钥交换（X25519 加 ML-KEM-768）。设备和服务之间的连接是 TLS。"
        - "网络只放行 443 端口时，可切换为纯 TCP 443 中继模式"
        - "Agent 只向外连接，你无需为它开放任何入站端口。在私有网络内，组织的任何成员都能访问设备上的端口（包括只监听 127.0.0.1 的服务），除非你用 Agent 的 ATOLOA_WG_MESHCORE_EXPORTS 设置加以限制。目前还不能按人或按端口设置规则。"
    - icon: "key"
      size: "wide"
      title: "设备身份"
      text: "每台设备用一把从不离开本机的密钥证明自己是谁。"
      points:
        - "注册时在设备本机生成 ML-DSA-65（NIST FIPS 204）密钥"
        - "证书有效期 90 天，剩余 30 天时自动续期"
        - "吊销列表每 5 分钟刷新一次，每次连接都会核对"
        - "注册令牌要么一次性使用，要么可复用但有设备数上限并会到期失效"
    - icon: "users"
      title: "账号、企业 SSO 与集群级 RBAC"
      text: "用密码登录的管理员必须开启两步验证，Enterprise 全员强制。Business 与 Enterprise 内置 OIDC & SAML 2.0 SSO（DNS 验证域名、JIT 自动开户与强制 SSO 模式）、最多 25 个自定义 RBAC 角色，以及由 PostgreSQL 16 FORCE RLS 强制隔离的 B2B2X 客户门户。"
    - icon: "eye"
      title: "只可追加审计与实时 SIEM"
      text: "API Key 仅保存哈希、只显示一次并与角色绑定。控制平面变更、Proxy-Edge 授权与 MCP 工具调用均写入数据库拒绝篡改删除的审计日志；Business 与 Enterprise 支持实时推送至 Splunk HEC、Datadog、Elastic NDJSON 与 HMAC 签名 Webhook。"
    - icon: "lock"
      title: "数据隔离、宿主安全策略与加密"
      text: "各组织数据与 B2B2X 集群范围由 PostgreSQL 16 行级安全策略经非属主角色强制隔离。容器 host 网络、绑定挂载与 /dev 默认禁止，需经租户+应用双层白名单放行。存储密钥使用 AES-256-GCM 加密。"
    - icon: "box"
      size: "full"
      title: "带校验值的发布包与受保护的升级"
      text: "每个 Agent 二进制都在 dl.atoloa.com/latest/checksums.txt 公布 SHA-256 校验值，Linux 安装脚本安装前会核对。新版 Agent 在 180 秒内没有正常运行，设备会退回上一个版本。"

how:
  eyebrow: "数据路径"
  title: "在设备上打开终端时，发生了什么"
  steps:
    - title: "你登录"
      text: "系统校验你的会话，并确认你的角色有权打开终端。"
    - title: "Agent 早已主动外连"
      text: "设备与控制平面之间保持着一条双向 TLS 连接，终端走的就是这条出站连接——设备和路由器上都不需要开放端口。会话会被录制。"
    - title: "从笔记本转发端口则走组网"
      text: "从自己的笔记本转发端口时，流量端到端 WireGuard 加密；即使经过中继，中继看到的也只有密文。"

faq:
  - q: "Atoloa 会在设备上开放端口吗？"
    a: "不会。Agent 只向外连接，你无需为它开放任何入站端口。在私有网络内，可通过 ATOLOA_WG_MESHCORE_EXPORTS 限制开放端口；Proxy-Edge HTTPS 链接为按需开启，支持公开、成员 SSO 或邮箱白名单鉴权。"
  - q: "中继能看到我的流量吗？"
    a: "不能。中继从不持有网络私钥，只在已登记的节点之间转发 WireGuard 密文，未登记的密钥一律拒绝。"
  - q: "不同组织之间怎么隔离？"
    a: "在数据库层面隔离：PostgreSQL 行级安全策略把每一行数据限定在所属组织内，应用使用无法绕过这些策略的数据库角色连接。"
  - q: "审计日志记录哪些内容？"
    a: "控制平面的变更——设备、成员、角色、应用、发布、网络、告警等——以及设备密钥查询、公网反向代理发布/撤销和 MCP 工具调用，并记录操作人和时间。数据库拒绝修改或删除记录，只有保留期清理任务会按套餐（7 天到 3 年）删除过期记录。"
  - q: "通过了 SOC 2 或 ISO 27001 认证吗？"
    a: "暂未通过。本页列出的是目前已经落实的安全措施。"
  - q: "支持单点登录（SSO）吗？"
    a: "支持。自助注册支持 Google、GitHub 与邮箱密码；Business 与 Enterprise 额外提供企业级 OIDC 与 SAML 2.0 SSO，支持 DNS 验证企业邮箱域名、JIT 自动开户与强制 SSO 登录模式。"
  - q: "Agent 升级失败怎么办？"
    a: "新版 Agent 在 180 秒内没有正常运行，设备会退回上一个版本。"
  - q: "比端口映射和内网穿透更安全吗？"
    a: "它去掉了那些方案带来的暴露面。端口映射和内网穿透会把服务长期放在公网地址上，任何人都能尝试访问；使用 Atoloa 时设备不开放任何入站端口，公网上没有任何监听。在组织内部则默认开放：每个成员都能在私有网络内访问设备的端口，除非你设置端口清单。"
---
