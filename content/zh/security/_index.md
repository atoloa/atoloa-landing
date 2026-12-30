---
title: "安全"
seoTitle: "安全架构：零端口边缘运维与 RLS 隔离 | Atoloa"
description: "零入站端口安全架构：本机 ML-DSA-65 密钥、后量子 TLS 1.3 与组网、PG 16 RLS 隔离、强制 MFA、只可追加审计与发布校验。"
lastmod: 2026-12-30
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
    - { label: "Agent", text: "只建立出站连接（0 入站端口）" }
    - { label: "密钥与传输", text: "本机生成 ML-DSA-65（NIST FIPS 204）密钥；90 天 CRL 核验证书；控制面 TLS 1.3 X25519MLKEM768" }
    - { label: "账号与 MFA", text: "密码登录与企业 SSO 登录的租户管理员强制 TOTP 两步验证；仅非 Enterprise 下无密码消费级 OAuth 管理员豁免；Enterprise 全员强制" }
    - { label: "审计", text: "控制平面、代理与 MCP 调用写入只可追加审计日志；Business+ 支持实时 SIEM" }
    - { label: "数据隔离", text: "PostgreSQL 16 RLS 经非属主应用角色隔离租户与客户集群；密钥采用 AES-256-GCM 加密" }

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
        - "数据面与控制面双双默认启用混合后量子密钥交换：MeshCore 隧道默认协商 Noise_IKhfs（X25519 + ML-KEM-768），设备与控制平面/Proxy-Edge/DERP 之间的 mTLS 1.3 连接优先协商 TLS 1.3 X25519MLKEM768。"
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
      text: "使用密码或企业 OIDC/SAML SSO 登录的租户管理员（Tenant Admin）必须开启 TOTP 两步验证（仅非 Enterprise 套餐下无密码 Google/GitHub 消费级 OAuth 管理员豁免）；Enterprise 强制全员开启 TOTP MFA。Pro 开放入门级 B2B2X（最多 3 个自定义 RBAC 角色与集群隔离门户）；Business 与 Enterprise 内置 OIDC & SAML 2.0 SSO（DNS 验证域名、JIT 自动开户与强制 SSO 模式）及最多 25 个自定义角色，均通过非属主应用角色由 PostgreSQL 16 RLS 强制隔离。"
    - icon: "eye"
      title: "只可追加审计与实时 SIEM"
      text: "API Key 仅保存哈希、只显示一次并与角色绑定。控制平面变更、Proxy-Edge 授权与 MCP 工具调用均写入数据库拒绝篡改删除的审计日志；Business 与 Enterprise 支持实时推送至 Splunk HEC、Datadog、Elastic NDJSON 与 HMAC 签名 Webhook。"
    - icon: "lock"
      title: "数据隔离、宿主安全策略与加密"
      text: "各组织数据与 B2B2X 集群范围由 PostgreSQL 16 行级安全策略（RLS）经非属主应用角色强制隔离。容器 host 网络、绑定挂载与 /dev 默认禁止，需经租户+应用双层白名单放行。存储密钥使用 AES-256-GCM 加密。"
    - icon: "box"
      size: "full"
      title: "可核验发布包与受保护的升级"
      text: "每个 Agent 二进制均在 dl.atoloa.com/latest/checksums.txt 与 /api/v1/agent/checksum/{os}/{arch} 公布 SHA-256 校验值，并在 GitHub Release 随附 Keyless Cosign OIDC 签名与 CycloneDX/SPDX SBOM；install.sh 与 install.ps1 安装前均自动校验哈希。新版 Agent 在 180 秒内未恢复正常运行，回滚看门狗自动退回上一版本。"

how:
  eyebrow: "数据路径"
  title: "在设备上打开终端时，发生了什么"
  steps:
    - title: "你登录"
      text: "系统校验你的会话，并确认你的角色有权打开终端。"
    - title: "Agent 早已主动外连"
      text: "设备与控制平面之间保持着一条双向 TLS 1.3 连接（优先 X25519MLKEM768），终端走的就是这条出站连接——设备和路由器上都不需要开放端口。会话自动压缩录制为 asciicast v2。"
    - title: "从笔记本转发端口则走组网"
      text: "从自己的笔记本转发端口时，流量端到端 WireGuard 加密；即使经过中继，中继看到的也只有密文。"

faq:
  - q: "Atoloa 会在设备上开放端口吗？"
    a: "不会。Agent 只向外连接，你无需为它开放任何入站端口。在私有网络内，可通过 ATOLOA_WG_MESHCORE_EXPORTS 限制开放端口；Proxy-Edge HTTPS 链接为按需开启，支持公开、成员 SSO 或邮箱白名单鉴权。"
  - q: "Agent 是闭源二进制且以 root 安装，安全团队如何独立核验边界？"
    a: "每个官方发布版均公开 `dl.atoloa.com/latest/checksums.txt` 与 `/api/v1/agent/checksum/{os}/{arch}` 的 SHA-256 摘要，并在 GitHub Release 随附 Keyless Cosign OIDC 签名与 CycloneDX/SPDX SBOM；`install.sh` 与 `install.ps1` 均明文可读，运行前可直接审查且安装前会自动校验哈希。运行时 Agent 保持纯出站 mTLS 1.3 连接（本机生成 ML-DSA-65 密钥、0 入站端口），默认禁止特权容器、host 网络、宿主机挂载与 `/dev` 路径，并可通过 `ATOLOA_WG_MESHCORE_EXPORTS` 收紧私网可达端口。"
  - q: "中继能看到我的流量吗？"
    a: "不能。中继从不持有网络私钥，只在已登记的节点之间转发 WireGuard 密文，未登记的密钥一律拒绝。"
  - q: "不同组织与 B2B2X 客户集群之间怎么隔离？"
    a: "在数据库层面隔离：PostgreSQL 16 行级安全策略（RLS）将每行数据严格限定在所属组织，并对集群级客户成员进一步按 `app.fleet_scoped` 与 `app.allowed_fleet_ids` 过滤；应用使用无法绕过 RLS 的非属主数据库角色连接。"
  - q: "审计日志记录哪些内容？"
    a: "控制平面的变更——设备、成员、角色、应用、发布、网络、告警等——以及设备密钥查询、反向代理发布/撤销和 MCP 工具调用，并记录操作人和时间。数据库拒绝修改或删除记录，只有保留期清理任务会按套餐（7 天到 3 年）删除过期记录。"
  - q: "通过了 SOC 2 或 ISO 27001 认证吗？"
    a: "暂未通过。本页列出的是目前已经落实的安全措施。"
  - q: "支持单点登录（SSO）吗？"
    a: "支持。自助注册仅开放 Google 或 GitHub OAuth（受邀成员或已设置密码的账号可使用邮箱密码登录）；Business 与 Enterprise 额外提供企业级 OIDC 与 SAML 2.0 SSO，支持 DNS 验证企业邮箱域名、JIT 自动开户与强制 SSO 登录模式。"
  - q: "Agent 升级失败怎么办？"
    a: "新版 Agent 在 180 秒内未能恢复正常连接时，回滚看门狗会自动恢复上一版本已知良好的二进制与配置快照。"
  - q: "比端口映射和内网穿透更安全吗？"
    a: "它去掉了那些方案带来的暴露面。端口映射和内网穿透会把服务长期放在公网地址上，任何人都能尝试访问；使用 Atoloa 时设备不开放任何入站端口，公网上没有任何监听。在组织内部则默认开放：每个成员都能在私有网络内访问设备的端口，除非你设置端口清单。"
---
