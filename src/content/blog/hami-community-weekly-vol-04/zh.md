---
title: "HAMi 社区周报 Vol.04：v2.11.1 发布、Remote GPU 共享与 LFX 导师计划回顾"
date: "2026-12-07"
excerpt: "本期 HAMi 社区周报回顾 v2.11.1 发布、Remote GPU 多客户端共享、Vulkan 显存限制与调度优化，并汇总 LFX Mentorship 成果、社区治理及近期活动。"
author: "HAMi社区"
category: "Community & Events"
coverDisplay: "text"
tags: ["HAMi", "社区周报", "HAMi v2.11.1", "Remote GPU", "LFX Mentorship"]
---

**本期周报｜2026.11.27 – 2026.12.04**

本周，HAMi 社区在版本维护、GPU 资源管理、异构设备支持和开发者生态等方面持续推进。

HAMi v2.11.1 正式发布，Remote GPU 多客户端共享、Vulkan 显存限制及拓扑感知调度等功能取得新进展。同时，LFX Mentorship 2026 Term 3 成果回顾上线，多个海外技术社区也围绕 HAMi 展开了分享与交流。

接下来，一起回顾本周 HAMi 社区的精彩动态！

![HAMi 社区周报第四期中文传播图（公众号）](/images/blog/hami-community-weekly-vol-04/weekly-summary-zh.png "unnumbered-caption")

## 本周速览

- **版本发布：** HAMi v2.11.1 正式发布，完善海光设备兼容性及 HAMi-core 对 vLLM CI 的支持。
- **技术进展：** Remote GPU 多客户端共享、Vulkan 显存限制、ResourceQuota 配额检查和拓扑感知调度等改进完成合并。
- **人才培养**：LFX Mentorship 第三期回顾上线，四位学员在五个仓库合并了 70 多个 PR。
- **开源项目：** 全新 DRA 共享库 dra-lib 开源，发布首个版本 v0.1.0。
- **社区生态：** LFX Mentorship 2026 Term 3 成果回顾发布，HAMi 官网新增宁波银行案例及社区采用者。
- **技术交流：** HAMi 亮相 Kubernauts Meetup、Cloud Native AI Summit Europe 等海外社区活动。

## 01｜HAMi 社区例会

### HAMi 中文社区例会｜11 月 27 日

本次例会主要讨论了以下事项：

- **版本维护：** 讨论海光设备兼容性修复，相关更新已随 v2.11.1 发布。
- **文档站改版：** 探索卡片式交互设计，优化硬件及调度器配置信息展示。
- **GitHub Project：** 通过公开看板管理 Roadmap、Issue 及任务进度。
- **社区协作：** 完善 Issue 认领、Maintainer 审批及跨仓库任务管理流程。

## 02｜本周技术进展

### HAMi v2.11.1 正式发布

12 月 1 日，HAMi 正式发布 v2.11.1 版本，主要包含两项兼容性和集成改进：

- **海光设备兼容性：** 增加 Hygon resourceName 配置，兼容仍在使用旧版 HAMi DCU 设备插件的集群。
- **HAMi-core 更新：** 更新 HAMi-core 组件，以支持在 vLLM CI 环境中使用。

**版本地址：** [https://github.com/Project-HAMi/HAMi/releases/tag/v2.11.1](https://github.com/Project-HAMi/HAMi/releases/tag/v2.11.1)

### Remote GPU 多客户端共享

本周，HAMi 在 Remote GPU 方向取得新进展，多个 Pod 共享同一 Lupine 服务端 GPU 的相关改进已完成合并。

该功能支持根据 GPU 数量进行资源分配，在相应的库注入机制生效时，也可以按照显存请求共享 GPU 资源。

这一改进属于 HAMi v2.12 Roadmap 中的 Remote GPU 多客户端支持计划，后续仍将持续完善相关资源管理机制。

相关 PR：[https://github.com/Project-HAMi/HAMi/pull/3468](https://github.com/Project-HAMi/HAMi/pull/3468)

### Vulkan 显存限制能力

HAMi-core 本周新增 Vulkan 隐式层（Implicit Layer），进一步探索 Vulkan 工作负载的 GPU 资源管理能力。

相关改进包括：

- 增加 Vulkan 设备映射与显存属性查询处理。
- 在 `vkAllocateMemory` 调用中执行显存限制。
- 支持通过 `HAMI_VULKAN_ENABLE=1` 显式启用。

目前 Vulkan 隐式层默认关闭，SM 算力限制尚未实现，相关能力仍在持续完善中。

相关 PR：[https://github.com/Project-HAMi/HAMi-core/pull/466](https://github.com/Project-HAMi/HAMi-core/pull/466)

### 调度与资源管理优化

本周多项技术改进完成合并：

- **资源配额：** 完善 ResourceQuota 检查及 Enflame vGCU、Remote GPU 命名空间配额管理。
- **调度优化：** 修复 PodGroup 资源预留死锁问题，完善 NVLink 拓扑分配及分层拓扑调度。
- **抢占调度：** 引入 PDB 考量，新增抢占结果及耗时监控指标。
- **可观测性：** Helm Chart 新增 OpenTelemetry tracing 配置，完善异构设备健康检查。
- **HAMi-WebUI：** 持续推进 2.0 架构调整，统一 API 路由及前端技术栈。

具体功能可用范围以各组件正式发布版本为准。

### 新项目 dra-lib 发布 v0.1.0

12 月 1 日，HAMi 社区开源面向 Kubernetes DRA 驱动的 Go 共享库 dra-lib，提供统一的 Checkpoint API、资源状态持久化及旧格式迁移能力。

目前 AMD 和 Ascend 相关 DRA 驱动已开始使用该共享库。

**项目地址：** [https://github.com/Project-HAMi/dra-lib](https://github.com/Project-HAMi/dra-lib)

## 03｜HAMi 社区动态

### HAMi × 红帽 OpenShift AI 技术直播

12 月 3 日，红帽与密瓜智能联合举办技术直播，分享 HAMi 与 OpenShift AI 的集成实践，以及 AI 推理场景下应对流量变化的 GPU 资源管理方案。

直播回放已上线，欢迎观看！

**观看回放：** [https://weixin.qq.com/sph/AgKOs3zUd](https://weixin.qq.com/sph/AgKOs3zUd)

### KubeCon NA 2026 演讲回顾

由密瓜智能李孟轩（Mengxuan Li）与红帽 Yuchen Fama 联合带来的演讲 **《DRA + Kueue + HAMi + vLLM: A Production Architecture for Scheduler-Agnostic GPU Sharing》** 已上线 CNCF 官方 YouTube 频道。

本次分享展示了 DRA + Kueue + HAMi Webhook + vLLM 的生产架构，为已有 Kubernetes 调度体系的团队提供 GPU 共享集成参考。

**观看演讲：** [https://www.youtube.com/watch?v=25-T55UHv54](https://www.youtube.com/watch?v=25-T55UHv54)

### LFX Mentorship 2026 Term 3 成果回顾发布

本期 LFX Mentorship 共收到来自 511 位申请者的 597 份申请，四位 Mentee 全部完成课题，在五个代码仓库中累计合并 70 多个 PR。

课题涵盖：

- GPU 共享工作坊与文档建设
- 子进程显存隔离
- HAMi-core 初始化性能优化
- GPU 可观测性

感谢各位 Mentee、导师及社区维护者的共同投入！

### HAMi Roadmap 与社区治理

截至 12 月 4 日，HAMi Roadmap 看板已收录 29 项任务，涵盖 Google TPU、NVIDIA MPS v3、Remote GPU 及拓扑调度等方向。

- 贡献者 saiyam1814 正式成为 HAMi 主仓库 Reviewer。
- 社区新增调度核心分层技术提案，探索调度逻辑与适配层解耦。

**Roadmap：** [https://github.com/orgs/Project-HAMi/projects/5](https://github.com/orgs/Project-HAMi/projects/5)

### HAMi 官网新增案例与采用者

- **宁波银行：** 分享 HAMi 与 Higress 在金融 AI 基础设施中的异构算力管理及模型推理服务实践。
- **Todea：** 分享在 Google Kubernetes Engine（GKE）上使用 HAMi 共享 NVIDIA GPU、运行 vLLM 的实践。

> 更多信息可前往 [HAMi 官网](https://project-hami.io/) 了解。

### **海外开发者讨论**

围绕 HAMi、KAI Scheduler、NVIDIA MPS 等 GPU 共享架构展开讨论，对不同方案的资源分配方式、显存管理和运行时限制机制进行比较。

**Dr. Stefan Schimanski**

从代码实现出发，对比 Standalone HAMi、KAI + HAMi-core、NVIDIA Device Plugin + MPS 和 KAI + GPU Fractioning 四种架构的设备分配、显存管理及运行时限制机制。

![Dr. Stefan Schimanski 对四种 Kubernetes GPU 共享架构的对比图](/images/blog/hami-community-weekly-vol-04/stefan-schimanski-gpu-sharing-comparison.png "no-caption")

**Olivier Calzi**

分享 KAI Scheduler 学习笔记，并计划在个人 GPU 环境中结合 HAMi 进行实践测试。

![Olivier Calzi 关于 KAI Scheduler 的学习笔记截图](/images/blog/hami-community-weekly-vol-04/olivier-calzi-kai-hami-notes.png "no-caption")

## 04｜近期社区活动

### ONE Summit 2026

Midokura Japan 的 Kenji Shimizu 将结合 MultiKueue、Karmada 和 HAMi，分享跨数据中心 AI 工作负载路由方案。

- **时间：** 2026 年 12 月 10 日
- **地点：** 日本东京

### Kubernauts Meetup

Avesh Padaya 分享 NVIDIA MIG、HAMi 与多租户 LLM 基础设施实践，并探讨 HAMi 与 OpenKubes 的集成机会。

- **议题：** HAMi Meets OpenKubes: NVIDIA GPU Sharing for Sovereign AI Infrastructure
- **时间：** 2026 年 12 月 3 日 18:00–19:30（CET）
- **形式：** 线上 Meetup

### Cloud Native AI Summit Europe

Todea 创始人 Ivan Porta 分享 HAMi 的 GPU 共享机制及其与 Kubernetes DRA 的协同实践。

- **议题：** DRA Allocates, But Who Enforces? Closing the GPU Sharing Gap with HAMi
- **时间：** 2026 年 12 月 3 日 14:00–14:25（当地时间）
- **地点：** 法国巴黎，Acacia 1

### Cloud Native Belgium Meetup

Olivier Calzi 介绍 HAMi 的 GPU 共享机制，并分享 Time-slicing、MPS、MIG 等技术方案。

- **议题：** Project Hami: How to Slice Your GPU
- **时间：** 2026 年 11 月 26 日
- **地点：** 比利时根特，Aikido Security

## 06｜社区内容分享

### MIG、Time-Slicing 与 HAMi 对比

12 月 1 日，YouTube 频道 Practical ML by lizvladi 发布 GPU 资源分区技术科普视频，对比 MIG、Time-slicing 与 HAMi 的不同工作机制。

**视频链接：** [https://www.youtube.com/watch?v=6K0yu0bpqVM](https://www.youtube.com/watch?v=6K0yu0bpqVM)

![GPU Management Part 3：GPU Partitioning 视频封面](/images/blog/hami-community-weekly-vol-04/gpu-partitioning-video.png "no-caption")

### GitHub Trending Digest

12 月 4 日，YouTube 频道 GitHub Trending Digest 在最新一期热门开源项目盘点中介绍了 HAMi 的 GPU 虚拟化、异构设备调度和显存与算力隔离能力，以及 HAMi 与 Volcano、Kueue 等 Kubernetes 调度生态项目的协作方式。

**视频链接：** [https://www.youtube.com/watch?v=CWYTiYLCDx4](https://www.youtube.com/watch?v=CWYTiYLCDx4)

感谢每一位维护者、贡献者和生态伙伴的持续参与。

我们下周见！
