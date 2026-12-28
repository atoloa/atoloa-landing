---
title: "Atoloa 快速入门指南"
date: 2026-04-01
tags: ["快速入门", "教程"]
description: "了解如何开始使用 Atoloa 并接入你的首批设备。"
image: "/images/blog/getting-started.svg"
aliases:
  - "/blog/getting-started-with-weave/"
---

Atoloa 是面向设备、服务器与 AI Agent 的零信任私有网络与集群控制平面，以托管云服务形式提供。最快的上手方式是在 [console.atoloa.com](https://console.atoloa.com) 注册账号 —— 无需自建 VPN 服务器。本指南将带你完成初始设置和首台设备的注册接入。

## 注册账号

访问 [console.atoloa.com](https://console.atoloa.com) 用 Google 或 GitHub 注册，创建免费账号。免费版包含 5 台设备与核心运维能力，无需绑卡。

## 自动创建组织

Atoloa 采用多租户架构设计。首次登录后系统会自动创建你的工作空间，各组织由 PostgreSQL 行级安全策略隔离，拥有独立的设备、分组、成员与配置。

## 注册首台设备

进入设备管理界面，生成一个认领令牌（Claim Token）。在你的 Linux 设备上以 root 运行控制台给出的安装命令：

```bash
curl -fsSL https://console.atoloa.com/api/v1/agent/install.sh | CLAIM_TOKEN=<claim-token> sh
```

安装脚本会校验 checksum，在本机生成 ML-DSA-65 密钥、获取 90 天 mTLS 证书，并主动出站完成注册。随后该设备就会在线出现在控制台中。

## 后续步骤

首台设备上线后，你可以打开浏览器终端、按集群分组、把容器部署到带同一标签的所有设备，并配置遥测仪表盘与告警。如果设备页面没有“终端”按钮，请打开“插件”，启用终端、容器、WireGuard、遥测和日志。请查阅[完整文档](https://docs.atoloa.com/zh/)获取详细说明。

要用命令行工具从笔记本访问设备，请先在控制台的“组网”里新建一个网络：新组织默认没有。有密码的账号可以在笔记本上用 atoloa-cli 把本地端口经私有网络转发到设备，再用自己的 SSH 客户端连接。用 Google 或 GitHub 注册的账号目前无法使用 atoloa-cli，请用浏览器终端。

## 私有化部署（企业版）

需要在自有基础设施内运行 Atoloa？企业版客户可另行签约进行私有化部署，欢迎[联系我们](/contact/)了解详情。
