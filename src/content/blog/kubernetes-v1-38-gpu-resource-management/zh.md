---
title: "Kubernetes v1.38 发布，GPU 资源管理走到了哪一步？"
date: "2026-12-17"
excerpt: "本文梳理 Kubernetes v1.38 在动态资源分配和工作负载感知调度方面的进展，并结合 HAMi-DRA 与 HAMi-core 说明 GPU 资源管理从分配到运行时限制的演进方向。"
author: "HAMi 社区"
category: "Technical Deep Dive"
coverDisplay: "text"
tags: ["Kubernetes", "DRA", "HAMi", "GPU 调度", "工作负载感知调度"]
---

**2026 年 12 月 16 日，Kubernetes v1.38 正式发布，主题为「The Lotus of the Heart」（心之莲花）。**

本次发布共包含 69 项增强，其中 12 项进入稳定阶段（Stable），28 项进入 Beta，29 项进入 Alpha。

在 12 项进入稳定阶段的增强中，有 3 项与动态资源分配（Dynamic Resource Allocation，DRA）直接相关。与此同时，Kubernetes 也在持续推进工作负载感知调度，将成组调度、拓扑感知等能力进一步引入 Job 和 Deployment。

## 一、v1.38 有哪些重点更新？

官方的发布说明中列出了五组重点更新。

- **Pod 级资源管理（Stable）：**支持设置 Pod 级资源预算，原地调整 CPU 和内存配额。
- **DRA 可分区设备（Stable）：**工作负载可申请完整设备或其中的一个分区。
- **kubectl 流式通信（Stable）：**exec、port-forward 等命令优先使用 WebSocket。
- **工作负载感知调度（Beta）：**支持在 Job 中直接声明成组调度和网络拓扑要求。
- **动态 Pod（Alpha）：**符合条件的 Linux Pod 可在运行中增删普通容器和部分本地临时卷。

相关链接：[https://kubernetes.io/blog/2026/12/16/kubernetes-v1-38-release/](https://kubernetes.io/blog/2026/12/16/kubernetes-v1-38-release/)

## 二、哪些变化与 HAMi 有关？

对于长期关注 GPU 共享与异构资源调度的 HAMi 社区而言，Kubernetes v1.38 在动态资源分配（DRA）和工作负载感知调度方面的进展尤其值得关注。

这两项技术分别涉及 GPU 资源管理中的两个层面，**动态资源分配（DRA）**影响显存、算力和硬件分区如何分配，**工作负载感知调度**则决定分布式训练和推理服务中的多个 Pod 如何协同部署。

### 三项 DRA 增强进入稳定阶段

早在 Kubernetes v1.34 中，DRA 核心 API 就已进入稳定阶段，为 GPU、NPU 等异构设备提供了统一的资源描述与申请机制。

通过 DRA，设备驱动可以使用 `ResourceSlice` 发布设备信息，工作负载则通过 `ResourceClaim` 声明资源需求。

在此基础上，Kubernetes 持续完善设备共享、硬件分区和设备就绪管理等能力。

**本次 v1.38 中，以下三项已于 v1.36 进入 Beta 阶段的特性正式进入稳定阶段。**

- **按容量共享设备（Consumable Capacity）**

支持多个工作负载通过各自独立的 `ResourceClaim` 申请同一设备的部分容量，即使它们来自不同的命名空间。调度器负责核算已分配的资源，确保分配总量不超过设备声明的容量。

- **可分区设备（Partitionable Devices）**

支持设备驱动向 Kubernetes 描述同一物理设备的多种分区方案。调度器通过共享计数器识别不同分区之间的资源冲突，避免同时分配相互重叠的分区。官方列出的应用场景包括 NVIDIA MIG 实例的按需创建。

- **设备绑定条件（Device Binding Conditions）**

支持调度器在将 Pod 绑定到节点之前，等待外部基础设施完成设备准备工作。若准备失败，调度器可以撤销本次资源分配并重新调度。

### 工作负载感知调度进一步扩展

除了设备资源管理，Kubernetes v1.38 在 AI 工作负载调度方面也有多项进展。

传统 Kubernetes 调度主要以单个 Pod 为单位进行决策，而分布式训练、多机推理等场景通常需要多个 Pod 协同运行，对资源数量、部署位置和网络拓扑都有一定要求。

为满足这类需求，Kubernetes 持续推进工作负载感知调度。在此前的 v1.37 版本中，成组调度（Gang Scheduling）和工作负载感知抢占（Workload-aware Preemption）已经进入 Beta 阶段。

**在此基础上，v1.38 进一步完善了拓扑感知调度能力，并推进了工作负载感知调度与 Job、Deployment 的原生集成。**

#### 拓扑感知调度与 Job 集成

用户可以通过 Job 的 `spec.scheduling` 字段直接声明调度要求，包括成组调度所需的最少 Pod 数量，以及相关 Pod 需要满足的网络拓扑约束。

同时，CompositePodGroup API 支持协调多组 Pod 之间的调度关系，进一步满足复杂分布式工作负载的部署需求。

#### Deployment：支持原生工作负载感知调度

Kubernetes v1.38 首次引入了对 Deployment 的原生集成。

用户可以直接通过 `spec.scheduling` 字段声明成组调度、拓扑放置等要求，由 Deployment 和 ReplicaSet 控制器自动管理 Workload 和 PodGroup 的生命周期。

这一更新进一步覆盖了多 GPU 模型服务、预填充与解码分离（PD 分离）等长期运行的在线推理场景。

目前，该特性仍处于 Alpha 阶段。启用成组调度时，仅支持 `Recreate` 更新策略，暂不支持滚动更新。

### GPU 资源管理相关特性版本对照

综合来看，Kubernetes v1.38 中的三项 DRA 增强均已进入稳定阶段，工作负载感知调度相关能力则仍处于不同的演进阶段。

下表汇总了上述特性在 v1.37 和 v1.38 中的成熟度变化，以及在 v1.38 中的默认启用状态。

![Kubernetes v1.37 与 v1.38 GPU 资源管理相关特性版本对照表](/images/blog/kubernetes-v1-38-gpu-resource-management/dra-feature-status-zh.png "no-caption")

三项 DRA 特性虽然已默认开启，但实际使用仍需相应的设备驱动支持。工作负载感知调度相关特性目前仍需手动启用。

参考资料：[Kubernetes 官方 Feature Gates 文档](https://kubernetes.io/docs/reference/command-line-tools-reference/feature-gates/?utm_source=chatgpt.com)

## 三、从 Kubernetes v1.38 看 GPU 资源管理的演进趋势

回顾 Kubernetes 近几个版本的更新，可以发现，Kubernetes 对 AI 工作负载的支持正在沿着两个方向持续深入。

一方面，设备资源的描述和分配粒度越来越细；另一方面，调度器需要考虑的范围也在从单个 Pod 扩展到整个工作负载。

这两方面的变化，也为观察未来 GPU 资源管理的发展方向提供了新的视角。

### 异构设备资源管理接口逐步走向标准化

从 v1.34 DRA 核心 API 进入稳定阶段，到 v1.38 按容量共享设备、可分区设备和设备绑定条件三项增强正式稳定，Kubernetes 正在逐步完善一套通用的异构设备资源管理机制。

设备厂商和资源管理项目可以通过统一的 API 描述设备属性、可分配容量、硬件分区以及设备就绪条件，由 Kubernetes 调度器完成资源匹配与分配。

由于不同厂商的 GPU、NPU 在硬件架构、驱动接口和资源隔离机制上仍然存在差异。调度器完成资源分配后，如何在容器运行期间准确执行资源限制，仍然需要相应的软硬件机制提供支持。

以 HAMi-DRA 的 NVIDIA GPU 共享方案为例，Kubernetes 调度器负责资源份额的核算与分配，HAMi-core 则在容器运行期间执行显存和算力限制。

![Kubernetes DRA 与 HAMi-core 协同执行 GPU 资源分配与限制流程](/images/blog/kubernetes-v1-38-gpu-resource-management/hami-dra-architecture-zh.png "no-caption")

**随着上游资源管理接口逐步成熟，异构设备适配、运行时资源隔离以及共享场景下的性能保障，仍将是 GPU 资源管理领域的重要技术方向。**

### GPU 调度逐渐延伸到整体工作负载

随着分布式训练和多机推理的普及，GPU 之间的数据通信效率、任务之间的协作关系，对工作负载整体性能的影响越来越明显。

在这一背景下，GPU 调度需要同时考虑不同层面的资源约束。

- **集群层面**，需要考虑多个 Pod 能否协同调度，以及所在节点是否满足网络拓扑要求。
- **节点层面**，需要考虑 GPU 之间的互联关系，以及 CPU、GPU 之间的 NUMA 亲和性。

本次 Kubernetes v1.38 将拓扑感知调度推进至 Beta 阶段，进一步完善了集群层面的工作负载调度能力。

在节点内部，HAMi 此前也在持续完善拓扑感知能力。例如，HAMi v2.11 引入的 NUMA Refit 机制，进一步协调了 GPU 设备分配与 CPU NUMA 亲和性要求。

**未来，如何将集群层面的工作负载调度与节点内部的设备分配结合起来，将成为提升分布式 AI 工作负载运行效率的重要课题。**

### 在线推理推动 Kubernetes 调度能力演进

此前，成组调度、拓扑感知等能力更多应用于分布式训练和高性能计算场景。

随着大模型推理逐渐采用多机多卡部署、预填充与解码分离（PD 分离）等架构，在线推理服务也开始对多个计算组件之间的资源配比、通信效率和协同调度提出更高要求。

Kubernetes v1.38 首次引入 Deployment 对工作负载感知调度的原生支持，官方发布说明中也特别提到了多 GPU 模型服务和 PD 分离架构。

与一次性执行的训练作业相比，长期运行的推理服务还需要应对请求量变化、模型版本更新以及服务可用性等问题。

目前，Deployment 启用成组调度时仍仅支持 Recreate 更新策略。如何在满足多个副本协同调度要求的同时，兼顾滚动更新、弹性扩缩容与服务连续性，仍有进一步完善的空间。

**在线推理规模不断扩大，围绕服务时延、吞吐量、资源弹性和算力成本的调度优化，将成为 AI 基础设施领域值得持续关注的方向。**

**参考资料**

- [Kubernetes v1.38 官方发布说明](https://kubernetes.io/blog/2026/12/16/kubernetes-v1-38-release/?utm_source=chatgpt.com)
- [Kubernetes v1.37 工作负载感知调度进展](https://kubernetes.io/blog/2026/09/08/kubernetes-v1-37-advancing-workload-aware-scheduling/?utm_source=chatgpt.com)
- [HAMi Device Plugin 与 DRA](https://project-hami.io/zh/docs/core-concepts/device-plugin-and-dra?utm_source=chatgpt.com)
- [HAMi v2.11.0 发布说明](https://project-hami.io/blog/hami-v2-11-0-release)
