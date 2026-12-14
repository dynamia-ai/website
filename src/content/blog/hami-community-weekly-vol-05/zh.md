---
title: "HAMi 社区周报 Vol.05：Google TPU 支持新进展、DRA 驱动更新"
date: "2026-12-14"
excerpt: "本期 HAMi 社区周报汇总 Google TPU 设备后端、k8s-dra-driver v0.2.1、SuperPod 感知调度和 NVIDIA cgroup 显存限制等进展，并回顾社区例会、Roadmap 更新及 KubeCon Europe 2027 等活动。"
author: "HAMi 社区"
category: "Community & Events"
coverDisplay: "text"
tags: ["HAMi", "社区周报", "Google TPU", "Kubernetes DRA", "KubeCon Europe 2027"]
---

**本期周报｜2026.12.04 – 2026.12.11**

本周，HAMi 社区在异构设备支持、GPU 资源管理、调度优化及社区生态等方面持续推进。

Google TPU 设备后端的首阶段代码完成合并，k8s-dra-driver v0.2.1 正式发布；社区围绕 NVIDIA cgroup 显存限制和 GPU 能耗感知调度展开技术讨论。

此外，KubeCon + CloudNativeCon Europe 2027 议程公布，HAMi 将参与多场技术分享与社区活动。

## 本周速览

- **异构设备：** Google TPU 设备后端首阶段代码完成合并，拓展 HAMi 的异构资源管理能力。
- **版本发布：** k8s-dra-driver v0.2.1 发布，完善资源分配、设备兼容性及升级测试。
- **技术讨论：** 社区持续探讨 NVIDIA cgroup 显存限制方案及 GPU 能耗感知调度策略。
- **社区建设：** HAMi Roadmap 看板持续更新，官网文档改版和安全审计工作有序推进。
- **生态活动：** KubeCon Europe 2027 公布议程，HAMi 将参与五场相关技术活动。

![HAMi 社区周报第五期信息图](/images/blog/hami-community-weekly-vol-05/weekly-summary-zh.webp "no-caption")

## 01｜本周技术进展

### Google TPU 设备后端完成首阶段代码合并

12 月 7 日，HAMi 社区合并了 Google TPU 设备后端的首阶段实现，进一步扩展异构计算设备支持。

本次更新主要包括：

- **TPU 资源管理：** 增加 TPU 资源发现、设备健康状态上报、资源分配记录与调度能力。
- **资源分配：** 支持 TPU 工作负载申请节点上的 Chip 资源，并针对 TPU7x 场景支持跨容器分配 Chip 请求。
- **监控与配置：** 增加 TPU Chip 资源指标，并支持通过 Helm 配置启用 TPU 调度及自定义资源名称。

该 PR 已在 GKE TPU 环境中进行测试。目前属于设备后端的首阶段实现，后续仍将继续完善相关能力。

相关 PR：[HAMi #3489](https://github.com/Project-HAMi/HAMi/pull/3489)

### k8s-dra-driver v0.2.1 正式发布

12 月 7 日，HAMi 社区发布 k8s-dra-driver v0.2.1，持续完善基于 Kubernetes DRA 的 GPU 资源分配能力。

本次版本主要更新包括：

- **设备支持：** 增加 GB10（DGX Spark）相关支持。
- **资源分配：** 修复多 GPU 不同配额场景下的资源限制对应关系，以及多个请求共享同一 GPU 时的 Claim 准备问题。
- **部署与升级：** 完善多架构 libvgpu.so 构建、Helm Chart 发布和版本升级测试。
- **组件更新：** 同步升级 HAMi-core、Monitor，并跟进上游驱动版本。

**Release：** [k8s-dra-driver v0.2.1](https://github.com/Project-HAMi/k8s-dra-driver/releases/tag/v0.2.1)

### SuperPod 感知调度持续完善

本周，HAMi 社区关闭了 SuperPod 感知调度的主要跟踪 Issue，相关调度侧改进已完成合并。

此前，社区围绕 SuperPod 感知调度、厂商中立拓扑模型，以及拓扑同域打分和过滤机制进行了多项开发工作。

这些改进支持调度器在分布式工作负载的资源分配过程中考虑 SuperPod、机架等拓扑关系。部分容量估算工作仍在后续跟踪中。

相关 Issue：[HAMi #3295](https://github.com/Project-HAMi/HAMi/issues/3295)

### NVIDIA cgroup 显存限制方案持续讨论

本周，社区围绕基于 NVIDIA cgroup 的 GPU 显存限制展开进一步讨论。

相关讨论主要关注 cgroup 显存限制与 HAMi-core、MPS 等共享机制之间的关系，以及不同驱动环境下的适配方式。

经过多轮交流，社区逐步倾向于将 cgroup 作为独立后端，并在其中配置不同共享模式，同时讨论明确的兼容性与回退策略。

目前该方案已进入 Roadmap 的 Planned 状态，具体设计与实现仍有待进一步推进。

相关 Issue：[HAMi #3534](https://github.com/Project-HAMi/HAMi/issues/3534)

## 02｜社区例会速览

### HAMi 中文社区例会｜12 月 4 日

本次中文例会围绕文档站改版、GPU 显存限制、安全审计及后续版本规划展开交流。

- **官网文档优化：** 计划改进 GPU 显存分配相关页面的展示方式和配置指引，NVIDIA GPU 相关页面目标在春节前完成改版。
- **显存限制方案：** 继续讨论 NVIDIA cgroup 原生显存限制的集成方式，征集社区技术意见。
- **安全审计：** 已完成审计启动会，后续将建立定期沟通与任务跟踪机制。
- **版本规划：** HAMi v2.12 暂计划在春节后发布，具体时间尚未确定。
- **上游协作：** 计划向 Kubernetes 社区提交 DRA 相关代码，推动技术协同。

### HAMi Community Biweekly Meeting｜12 月 9 日

本周英文双周例会重点围绕 NVIDIA 显存限制机制，以及 GPU 能耗感知调度的新提案展开讨论。

**GPU 能耗感知调度提案**

社区贡献者 Sankalp Jha 介绍了 *Energy-aware Placement for Shared GPUs* 试点方案，探索在满足业务性能要求的同时，如何通过不同 GPU 放置策略减少能耗。

该方案计划对比 Binpack 和 Spread 两种策略，在在线推理和批处理混合负载场景下，综合观察：

- 在线推理服务的 P95 响应时间。
- 批处理任务能否在截止时间前完成。
- 不同资源放置方式下的 GPU 总能耗。

初步计划形成一套可复现的基准测试，以及能够在部署前提供策略建议的工具。

目前仍处于实验方案设计阶段，后续将结合社区反馈进一步完善，并探索作为 LFX Mentorship 2027 Term 1 的候选课题。

**NVIDIA 显存限制机制**

会议议程还涉及 NVIDIA cgroup 显存限制的跨项目适配。相关技术讨论持续在 GitHub Issue #3534 中推进。

## 03｜HAMi 社区动态

### HAMi Roadmap 持续更新

本周，HAMi Roadmap & Release Tracking 看板继续推进跨仓库任务管理。

截至 12 月 11 日上午，看板共收录 31 项任务，覆盖 NVIDIA MPS v3、Google TPU、自动 GPU 碎片整理、Flexible MIG 等多个技术方向。

其中，部分任务已完成开发，自动 GPU 碎片整理的多个子任务进入 Accepted 阶段，跨项目的 MPS v3 支持仍在持续推进。

社区欢迎更多开发者关注 Roadmap，参与 Issue 讨论和代码贡献。

**Roadmap：** [HAMi Roadmap & Release Tracking](https://github.com/orgs/Project-HAMi/projects/5)

### 技术博客更新

### HAMi LFX Mentorship

本周，HAMi 社区上线了 Thanh Loi Hoang 的 LFX Mentorship 经历分享，文章回顾了他参与 HAMi GPU 可观测性项目的经历，介绍了社区在 GPU 资源指标、Grafana 面板、告警规则及 OpenTelemetry 链路追踪等方面的实践。

通过真实的开源开发经历，文章也为希望参与 HAMi 或 LFX Mentorship 的开发者提供了参考。

相关阅读：[我在 HAMi 的 LFX Mentorship：让共享 GPU 可观测](https://project-hami.io/zh/blog/lfx-mentorship-gpu-observability)

#### HAMi 显存隔离实践

本周，社区贡献者 Shivam Kumar 发布技术文章 *Where Did the “No” Go? How a Pod Lost Its GPU Limit over SSH*。

文章分析了通过 SSH、sudo 等方式启动新进程时，环境变量变化可能导致 GPU 显存限制失效的问题，并介绍 HAMi 如何通过只读挂载的 `/overrideEnv` 文件持久化配额配置，确保相关进程仍能获取限制信息。

相关阅读：[Where Did the “No” Go?](https://medium.com/@maishivamhoo/where-did-the-no-go-how-a-pod-lost-its-gpu-limit-over-ssh-66a90e89edce)

### ONE Summit 2026

12 月 10 日，Midokura Japan 的 Kenji Shimizu 在日本东京 ONE Summit 2026 分享了如何结合多集群调度与 HAMi GPU 共享技术，探索更加节能的 AI 基础设施。

本次分享以 *Green AI Factory: More Tokens per Watt with Multi Cluster Controller with HAMi GPU Slicing* 为主题，介绍了跨集群工作负载路由、GPU 细粒度共享及能耗优化等实践。

- **议题：** Green AI Factory: More Tokens per Watt with Multi Cluster Controller with HAMi GPU Slicing
- **时间：** 2026 年 12 月 10 日
- **地点：** 日本东京，ONE Summit 2026
- **讲者：** Kenji Shimizu（Midokura Japan）

相关资料：[会议议程](https://onesummit2026.sched.com/event/2fG2A/green-ai-factory-more-tokens-per-watt-with-multi-cluster-controller-with-hami-gpu-slicing-kenji-shimizu-midokura-japan)

### 海外开发者持续分享 HAMi 实践

本周，海外社区围绕 HAMi DRA、GPU 共享及多租户资源管理等方向展开了新的讨论。

#### **Ivan Porta**

分享了从传统 HAMi 调度模式迁移至 HAMi-DRA 的注意事项，讨论 ResourceClaim、运行时资源限制及调度策略差异。

![Ivan Porta 分享从传统 HAMi 调度模式迁移至 HAMi-DRA 的注意事项](/images/blog/hami-community-weekly-vol-05/ivan-porta-hami-dra-post.png "no-caption")

#### **Avesh Padaya**

分享了 Kubernauts Meetup 的 GPU 共享实验，在单节点四张 L40S GPU 上使用 HAMi 支撑十个推理服务副本，并开源实验配置和测试代码。

项目链接：[https://github.com/Avesh-code/hami-meets-openkubes](https://github.com/Avesh-code/hami-meets-openkubes)

## 04｜近期社区活动

### KubeCon + CloudNativeCon Europe 2027

KubeCon + CloudNativeCon Europe 2027 将于 2027 年 3 月 15—18 日在西班牙巴塞罗那举行。

本周 CNCF 公布大会完整议程，HAMi 社区将参与五场相关活动，涵盖项目进展、GPU 虚拟化、异构设备调度、开发者实践及社区协作。

![KubeCon + CloudNativeCon Europe 2027 活动海报](/images/blog/hami-community-weekly-vol-05/kubecon-europe-2027.webp "no-caption")

活动详情：[KubeCon + CloudNativeCon Europe 2027](https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/program/schedule/)

### Pre-KCD Pune Meetup：Isolated Clusters, Shared GPUs

12 月 12 日，Docker Pune 社区将在印度浦那举办 Pre-KCD Pune 2027 Meetup。

其中，Anish Bista 将带来 *Isolated Clusters, Shared GPUs: Hands-on Multi-Tenant Kubernetes with Kamaji and HAMi* 实践工作坊，围绕多租户 Kubernetes 集群和 GPU 共享展开技术交流。

- **时间：** 2026 年 12 月 12 日
- **地点：** 印度浦那，Humancloud
- **讲者：** Anish Bista（KubeRox）

活动详情：[Docker Pune Meetup](https://www.meetup.com/docker-pune/events/317639679/)

感谢每一位维护者、贡献者和社区伙伴的持续参与。我们下周见！
