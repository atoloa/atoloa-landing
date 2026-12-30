---
title: "使用 WireGuard Mesh 构建安全的 IoT 网络"
date: 2026-03-25
tags: ["网络", "wireguard", "安全"]
description: "Atoloa 如何利用 WireGuard 把你的笔记本连到 NAT 后的 IoT 设备。"
image: "/images/blog/wireguard-mesh.svg"
---

跨多个站点、云区域和网络边界连接 IoT 设备，是设备管理中最具挑战性的问题之一。传统 VPN 方案需要手动密钥分发、静态配置和专用的中继基础设施。Atoloa 采用了不同的方法，将 WireGuard Mesh 网络直接集成到设备管理平台中，实现全自动化。

## 为什么选择 Mesh 网络

在星型 VPN 拓扑中，所有流量都经过中心服务器。这导致单点故障、增加延迟并限制带宽。Mesh 拓扑让你的笔记本在网络允许时直接连到设备，降低延迟，避开中心瓶颈。WireGuard 凭借其极低的开销、强大的加密算法和简洁的配置模型，是实现 Mesh 网络的理想选择。

## 在 Atoloa 中的工作原理

新工作区会自动创建一个绑定 `Default` 集群的 `Default Mesh`。此后，Atoloa 通过用户态 MeshCore（`wireguard-go` + 用户态网络栈，无需 WireGuard 内核模块或 TUN 设备；P2P 点对点直连流量 100% 免费）自动管理完整生命周期：

1. **密钥生成** -- 每台设备在本地生成唯一的 WireGuard 密钥对，私钥永远不会离开设备。
2. **IP 分配** -- Atoloa 从集群对应 WireGuard 网络的子网中为每台设备分配唯一 IP，确保跨网络无冲突。
3. **对等节点分发** -- 控制平面将对等节点配置（公钥、允许的 IP 和端点）分发给同一集群网络中的所有已登记成员。
4. **用户态隧道维护** -- Agent 在用户态运行 MeshCore，自动应用对等节点更新并维持加密隧道。

## NAT 穿透与加密 DERP 中继

大多数边缘与 IoT 设备位于 NAT 或运营商 CGNAT 之后。Atoloa 通过 STUN、UPnP、NAT-PMP 与 PCP 发现公网映射并分发端点，在网络允许时建立点对点 WireGuard 直连。当对称 NAT 或严苛防火墙阻断 UDP 直连时，MeshCore 会自动回退到由 Atoloa 自营、经 TLS（TCP 443）的 DERP 中继。中继只放行已登记的节点密钥且仅转发 WireGuard 密文，从不持有节点私钥，无法读取业务流量。

## 应用场景

WireGuard Mesh 网络实现了传统 VPN 难以支持的场景：无需向公网暴露端口即可从笔记本远程访问设备，以及通过一台 Linux 网关访问整个现场局域网，无需自建中继基础设施。设备上的程序不能经这张网络访问另一台设备。

有密码的账号可以在笔记本上用 atoloa-cli 把本地端口经私有网络转发到设备，再用自己的 SSH 客户端连接。用 Google 或 GitHub 注册的账号目前无法使用 atoloa-cli，请用浏览器终端。Agent 只向外连接，你无需为它开放任何入站端口。在私有网络内，组织的任何成员都能访问设备上的端口（包括只监听 127.0.0.1 的服务），除非你用 Agent 的 ATOLOA_WG_MESHCORE_EXPORTS 设置加以限制。目前还不能按人或按端口设置规则。

访问 [Mesh 网络解决方案页面](/solutions/mesh-networking/)了解更多信息，或阅读[文档](https://docs.atoloa.com/zh/guide/network)获取分步设置指南。
