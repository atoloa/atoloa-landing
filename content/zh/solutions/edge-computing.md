---
title: "边缘计算"
description: "自信地在边缘侧部署和编排容器与应用"
noindex: true  # stale: rewrite pending (STRATEGY.md §4)
build:
  list: never
sitemap:
  disable: true
icon: "edge"
challenges:
  - title: "分布式部署"
    description: "通过不稳定的网络向数百台边缘设备推送应用更新，容易出错且难以协调。"
  - title: "容器编排"
    description: "在资源受限的边缘设备上管理 Docker 容器，需要 Kubernetes 无法提供的专用工具。"
  - title: "版本管理"
    description: "追踪每台设备运行的应用版本 —— 并在出现问题时回滚 —— 如果没有集中控制几乎不可能实现。"
solutions:
  - title: "容器管理插件"
    description: "通过 Weave 控制台管理边缘设备上的完整 Docker 生命周期。拉取镜像、启动容器、查看日志和监控资源使用，无需 SSH 访问。"
    icon: "container"
  - title: "应用部署引擎"
    description: "将应用定义为带有版本化配置的部署目标。Weave 追踪每台设备的部署状态，处理间歇性连接的重试，并实时报告进度。"
    icon: "deploy"
  - title: "滚动发布策略"
    description: "可选择滚动、金丝雀、蓝绿或按比例滚动发布。在错误率达到阈值时暂停部署，检查单台设备状态，并一键回滚。"
    icon: "rollout"
results:
  - value: "4 种"
    label: "滚动发布策略"
  - value: "零"
    label: "停机部署"
  - value: "即时"
    label: "回滚能力"
---
