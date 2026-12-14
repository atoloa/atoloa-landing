---
title: "IoT 设备管理"
description: "在统一平台上配置、组织和管理您的整个 IoT 设备集群"
noindex: true  # stale: rewrite pending (STRATEGY.md §4)
build:
  list: never
sitemap:
  disable: true
icon: "devices"
challenges:
  - title: "手动配置"
    description: "接入新设备需要手动配置、SSH 访问和针对每种设备类型的自定义脚本 —— 这种方式无法规模化。"
  - title: "集群可见性"
    description: "设备分散在不同站点和网络中，团队缺乏对设备状态、健康和连接情况的统一视图。"
  - title: "配置漂移"
    description: "缺少集中式状态管理时，设备会逐渐偏离预期配置，导致不可预测的行为和故障。"
solutions:
  - title: "注册令牌配置"
    description: "生成注册令牌，让设备自助注册。每台设备获取 mTLS 证书并自动加入所属租户 —— 无需手动 SSH 或逐台设备编写脚本。"
    icon: "token"
  - title: "实时仪表盘"
    description: "在统一仪表盘中查看集群中的每一台设备。按分组、状态或租户筛选，一目了然地掌握连接状态、最近上报时间和影子状态。"
    icon: "dashboard"
  - title: "影子状态同步"
    description: "在影子状态文档中定义期望配置。Weave 将变更推送到设备并追踪上报状态，让您始终了解设备是否已收敛或发生漂移。"
    icon: "sync"
results:
  - value: "分钟级"
    label: "完成新设备接入"
  - value: "100%"
    label: "集群可见性"
  - value: "零"
    label: "配置漂移"
---
