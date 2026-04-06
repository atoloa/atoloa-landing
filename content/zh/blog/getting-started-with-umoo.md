---
title: "Umoo 快速入门指南"
date: 2026-04-01
tags: ["快速入门", "教程"]
description: "了解如何在数分钟内搭建 Umoo 并管理您的首批 IoT 设备。"
image: "/images/blog/getting-started.svg"
---

Umoo 是一个开源 IoT 设备管理平台，您可以在几分钟内将其部署到自己的基础设施上。本指南将引导您完成初始设置和首台设备的注册接入。

## 前置条件

开始之前，请确保您的服务器或工作站上已安装以下组件：

- **Docker**（20.10 或更高版本）和 **Docker Compose**（v2）
- Linux、macOS 或 WSL2 环境
- 至少 2 GB 可用内存

## 部署平台

克隆 Umoo 仓库并使用 Docker Compose 启动平台：

```bash
git clone https://github.com/umoo-yun/umoo.git
cd umoo
docker compose up -d
```

此命令将启动 Umoo API 服务器、PostgreSQL 数据库和 Web 控制台。容器运行后，打开浏览器访问 `http://localhost:8080` 即可进入控制台。

## 创建首个租户

Umoo 采用多租户架构设计。使用默认管理员凭据登录后，创建一个新组织。每个组织都是一个完全隔离的租户，拥有独立的设备、分组、用户和配置。

## 注册首台设备

进入设备管理界面，生成一个注册令牌。在您的边缘设备上，下载 Umoo Agent 二进制文件并运行：

```bash
umoo-agent --server https://your-server:8443 --token <claim-token>
```

Agent 出示注册令牌后，将获取 mTLS 证书并完成平台注册。数秒之内，该设备即会出现在控制台中，并显示其上报状态。

## 后续步骤

首台设备上线后，您可以探索设备分组来组织您的集群、通过影子状态推送配置，以及使用监控仪表盘查看实时遥测数据。请查阅[完整文档](/docs/guide/getting-started.html)获取每项功能的详细指南。
