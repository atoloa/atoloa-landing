---
title: "Weave 快速入门指南"
date: 2026-04-01
tags: ["快速入门", "教程"]
description: "了解如何在数分钟内搭建 Weave 并管理您的首批 IoT 设备。"
image: "/images/blog/getting-started.svg"
---

Weave 是一款企业级 IoT 设备管理平台，以托管云服务形式提供。最快的上手方式是在 [console.weave.yun](https://console.weave.yun) 注册账号 —— 无需安装任何软件。本指南将引导您完成初始设置和首台设备的注册接入。

## 注册账号

访问 [console.weave.yun](https://console.weave.yun) 创建免费账号。免费版包含最多 5 台设备和全部核心功能，无需信用卡。

## 创建首个租户

Weave 采用多租户架构设计。注册完成后，创建一个新组织。每个组织都是一个完全隔离的租户，拥有独立的设备、分组、用户和配置。

## 注册首台设备

进入设备管理界面，生成一个注册令牌。在您的边缘设备上，下载 Weave Agent 二进制文件并运行：

```bash
weave-agent --server https://console.weave.yun:8443 --token <claim-token>
```

Agent 出示注册令牌后，将获取 mTLS 证书并完成平台注册。数秒之内，该设备即会出现在控制台中，并显示其上报状态。

## 后续步骤

首台设备上线后，您可以探索设备分组来组织您的集群、通过影子状态推送配置，以及使用监控仪表盘查看实时遥测数据。请查阅[完整文档](/docs/guide/getting-started.html)获取每项功能的详细指南。

## 本地化部署（企业版）

需要在自有网络内运行 Weave？我们为企业版客户提供本地化部署方案，欢迎[联系我们](/contact/)咨询具体方案与授权事宜。
