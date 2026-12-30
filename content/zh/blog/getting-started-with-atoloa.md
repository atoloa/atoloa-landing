---
title: "Atoloa 快速入门：零入站端口接入首批边缘设备"
date: 2026-04-01
lastmod: 2026-12-30
author: "Atoloa 工程团队"
tags: ["快速入门", "教程", "边缘设备管理"]
description: "三步上手 Atoloa：免费接入 10 台活跃设备，默认开启 6 大插件与 Default Mesh，支持 Linux/macOS/Windows。"
image: "/images/blog/getting-started.svg"
aliases:
  - "/blog/getting-started-with-weave/"
---

Atoloa 是面向边缘节点与 Linux 机群的零信任控制平面，以托管云服务形式提供。每台纳管设备只需运行单个纯出站二进制进程（`atoloa-agent`），通过双向 TLS 主动连接控制平面 —— 无需自建 VPN 服务器，也无需在现场防火墙上开放任何入站端口。本文带你从零完成注册、接入首批 Linux / macOS / Windows 设备，并用浏览器或 `atoloa-cli` 发起安全连接。

## 1. 注册并自动获得完整工作区

访问 [console.atoloa.com](https://console.atoloa.com)，使用 Google 或 GitHub 登录即可创建永久免费账号（无需绑卡）。免费版默认包含：

- **10 台活跃设备**（归档设备免费不占配额，P2P 点对点直连流量 100% 免费）
- **全部 6 大内置插件默认启用**（`terminal`、`container`、`wireguard`、`telemetry`、`logs`、`proxy`）
- **全部 38 个 MCP AI 运维工具**，默认由人工审批队列（`map_*`）守护写操作

首次登录后，系统会自动创建受 PostgreSQL 16 行级安全（RLS）隔离的租户工作区，预置 `Default` 集群、默认告警规则与管理员邮件通知渠道，并自动创建绑定该集群的 `Default Mesh` 网络（`100.64.0.0/16`）—— 不再需要手动逐一开启插件或从零新建网络。

## 2. 一键接入首台设备

进入控制台 **Devices** 页面生成认领令牌（Claim Token），随后在目标设备上运行对应系统的安装脚本。

### Linux 与 macOS（`install.sh`）

以 `root` 权限运行以下命令（支持 Linux `amd64`/`arm64`/`armv7`、OpenWrt `mips*`/`mips64*` 及 macOS）：

```bash
curl -fsSL https://api.atoloa.com/api/v1/agent/install.sh | CLAIM_TOKEN=<claim-token> sh
```

脚本会自动识别系统架构、向控制平面核验 SHA-256 校验和、注册本机守护服务（`systemd` / SysV init / OpenWrt `procd` / macOS `launchd`），在设备本地生成 **NIST FIPS 204 `ML-DSA-65`** 密钥对并签发 90 天短期 mTLS 证书（控制面握手默认采用 TLS 1.3 `X25519MLKEM768`），随后自动加入 `Default` 集群与 `Default Mesh`。

### Windows（`install.ps1`）

在 Windows（`amd64` 或 `arm64`）上以 **管理员身份运行 PowerShell**：

```powershell
$env:CLAIM_TOKEN="<claim-token>"; irm https://api.atoloa.com/api/v1/agent/install.ps1 | iex
```

`install.ps1` 会校验二进制 SHA-256 摘要、注册原生 Windows 服务 `AtoloaAgent` 并自动使用 `$env:CLAIM_TOKEN` 完成出站注册。由于 MeshCore 全程运行在用户态（`wireguard-go` + `gVisor netstack`），Windows 端无需额外安装内核 TUN 驱动。需要注意：容器编排与子网路由面向 Linux 宿主机，Windows 与 macOS Agent 主要提供远程接入与核心设备运维能力。

## 3. 通过浏览器终端或 `atoloa-cli` 连接设备

设备上线后，无需任何额外插件配置即可直接运维：

- **可回放浏览器终端**：在设备详情页点击 **Terminal**，即可打开带 `asciicast v2` 会话录制的交互式终端。
- **笔记本零配置 SSH 直连**：前往[下载页](/download/)安装 `atoloa-cli`。直接运行下方登录命令即可通过浏览器 RFC 8252 + PKCE `S256` 完成 Google / GitHub 账号登录（无图形界面机器可加 `--no-browser` 粘贴回调地址；密码账号支持 `--email`；CI / 自动化脚本可使用 `ATOLOA_API_KEY=skd_...` 配合 `--api-key`）：

```bash
atoloa-cli login --server https://api.atoloa.com
ssh -o ProxyCommand='atoloa-cli ssh %h' ops@<device-name>
```

由于 `Default Mesh` 已自动就绪，`atoloa-cli ssh` 可直接按设备名、设备 ID 或覆盖网 IP 发起端到端加密的用户态 WireGuard 隧道，优先走免费的 DISCO P2P 直连，UDP 受阻时自动无缝回退到 TCP 443 DERP 密文中继。

## 4. 下一步进阶实践

首台设备在线并开始上报指标后，你可以按实际业务推进以下能力：

- **受控 AI 运维（MCP）**：用 OAuth 2.1 把 Claude Code 或 Cursor 接入 `/api/v1/mcp`，深入阅读[《38 个 MCP 集群运维工具与人工审批队列架构实践》](/blog/mcp-ai-ops-human-approval-queue/)与 [AI Agent 方案](/solutions/ai-agents/)。
- **免刷 OS 的边缘容器发布**：在标准 Linux 上启用双层 `/dev` 宿主安全策略与先拉后切容器升级，详见[《免刷机边缘容器安全策略与 180 秒抗变砖看门狗》](/blog/zero-reflash-edge-containers-host-policy/)。
- **B2B2X 多客户隔离门户**：硬件与交付团队可在 Pro 档（$119/月，含 3 自定义角色与 2 自定义域名）起步交付隔离客户门户，并在 Business 档（$349/月）升级 OIDC/SAML 2.0 SSO 与实时 SIEM 审计流 —— 查看 [B2B2X 客户门户方案](/solutions/b2b2x-customer-portals/)。
- **完整远程接入与企业私有化**：查阅[远程访问方案](/solutions/remote-access/)、[定价详情](/pricing/)、[产品文档](https://docs.atoloa.com/zh/)，或直接[预约 15 分钟集群交付试点](/contact/#pilot)了解企业版私有化部署授权。
