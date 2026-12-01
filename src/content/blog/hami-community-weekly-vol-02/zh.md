---
title: "HAMi 社区周报 Vol.02：GPU 碎片整理、共享性能测试与社区协作新进展"
date: "2026-11-20"
excerpt: "本期 HAMi 社区周报回顾 GPU Descheduler 开源、GPU 共享性能测试、调度与显存管理改进，以及社区 Roadmap 协作提议。"
author: "密瓜智能"
category: "Community & Events"
coverDisplay: "text"
tags: ["HAMi", "社区周报", "GPU 调度", "GPU 共享", "社区协作"]
---

**本期周报｜2026.11.13 – 2026.11.20**

本周，HAMi 社区在 GPU 调度、资源隔离、异构设备支持和项目协作等方面持续推进。

从 GPU 碎片整理工具的开源，到 CUDA Graph 显存管理和调度机制的完善，再到社区 Roadmap 管理提议，多个技术方向取得了新的进展。

![HAMi 社区第二期周报的技术进展与 GitHub 数据](/images/blog/hami-community-weekly-vol-02/weekly-summary.png "no-caption")

## 本周速览

- **新工具开源：** HAMi GPU Descheduler 发布
- **性能测试：** 更新 GPU 共享方案性能与故障隔离报告，对比 HAMi、NVIDIA MPS 等方案在不同执行模式下的实际表现。
- **调度与资源管理：** 调度器配置校验、RemoteGPU 资源回收、CUDA Graph 显存配额检查等多项改进完成合并。
- **社区协作：** Jimmy Song 提议使用公开 GitHub Project 统一管理 HAMi Roadmap 与版本发布进度。

## 01｜HAMi 社区动态

### HAMi GPU Descheduler：自动整理 Kubernetes 集群的 GPU 碎片

由社区 Manager Jimmy Song 和易鑫训推团队联合撰写的 HAMi GPU Descheduler 技术博客已发布在社区官网，详细介绍了如何通过声明式调度机制整理 Kubernetes 集群中的 GPU 碎片。

目前项目已开源，社区也在探索 GPU 碎片的自动发现与治理能力。

- 技术博客：[HAMi GPU Descheduler：自动整理 Kubernetes 集群的 GPU 碎片](https://project-hami.io/zh/blog/hami-gpu-descheduler)
- 项目地址：[Project-HAMi/gpu-descheduler](https://github.com/Project-HAMi/gpu-descheduler)

### 更新 GPU 共享方案的性能与故障隔离测试报告

本周，HAMi 社区更新了《共享方案的性能与故障隔离》技术报告，通过 vLLM 推理测试，对比 HAMi、NVIDIA MPS 等 GPU 共享方案在不同执行模式下的性能表现。

- 技术报告：[共享方案的性能与故障隔离](https://project-hami.io/zh/docs/userguide/nvidia-device/gpu-sharing-benchmarks)

### 调度、显存管理与异构设备支持

本周，HAMi 及相关组件的多项 PR 完成合并，技术改进主要集中在调度稳定性、GPU 资源管理、CUDA Graph 显存控制和异构设备支持等方向。

**调度机制与资源回收**

- 增加调度器离线配置校验，帮助用户在部署前发现配置问题（#3422）
- 修复 RemoteGPU 在 Filter 阶段注解写入失败后的资源预留回收问题（#3433）
- 修复 Pod 被调度到其他节点后，RemoteGPU 跟踪与备用副本状态更新问题（#3470）
- 增加调度分配耗时直方图，进一步完善调度过程的可观测性（#3463）

**CUDA Graph 显存管理**

- 跟踪保留的 CUDA Graph 显存池及其输出生命周期（HAMi-core #411）
- 在 Graph 执行前增加显存配额检查（HAMi-core #412）
- 在 CUDA Hook 中保留 per-thread stream 语义（HAMi-core #405）

这些改进进一步完善了 CUDA Graph 场景下的显存管理与配额控制机制

**异构设备与 WebUI 支持**

- 合并太初元碁（Tecorigin）GPU 后端支持（#3369），为后续国产异构算力接入提供基础。
- 增加 Hygon resourcePrefix，改善 DCU/HCU 升级兼容性（#3375）
- AMD 设备插件增加新的计算单元共享模式，并支持应用容器复用 init 容器的计算单元（amd-device-plugin #265、#267）
- AMD DRA Driver 完善共享配置处理（#55）
- HAMi WebUI 增加物理加速卡清单与指标视图，并修复 NVIDIA MIG GPU 显存展示问题（#347、#356）

以上进展均为本周完成合并的代码改动。需要说明的是，代码合并不等于功能已经进入正式发布版本，具体可用范围仍需以各组件 Release 和兼容性说明为准。

### 提议使用 GitHub Project 统一管理 HAMi Roadmap

本周，社区贡献者 Jimmy Song 创建了 [Issue #3480](https://github.com/Project-HAMi/HAMi/issues/3480)，提议使用公开的 GitHub Project，统一管理 HAMi 各仓库的项目 Roadmap 与版本发布进度。

此次提议希望参考 Volcano Release Tracking 的管理方式，建立一个组织级别的公开项目看板。

主要规划包括：

- **统一任务状态：** 使用 Triaging、Accepted、Planned、In progress、In review、Done 等状态跟踪任务进度。
- **细化任务信息：** 按照版本、技术领域、优先级、工作量和目标日期等维度管理任务。
- **建立多种视图：** 提供整体看板、版本视图、技术领域视图、待认领任务视图及 Roadmap 等。
- **覆盖多个仓库：** 目前已有 20 个 Project-HAMi 相关仓库关联至该项目看板。
- **明确任务归属：** 通过实际 Issue、PR 和子任务关联，让跨仓库开发工作更加透明。

目前，公开 GitHub Project 仍处于提议和讨论阶段，后续还需要进一步明确各技术领域的负责人、v2.12 版本的 Release Manager，以及看板的持续维护机制。

欢迎维护者、贡献者及社区用户前往 Issue 留言，参与方案讨论：

[Proposal: Use a public GitHub Project for HAMi roadmap and release tracking #3480](https://github.com/Project-HAMi/HAMi/issues/3480)

## 02｜社区问题与后续关注

除已合并的技术改进外，本周社区也有一些新的技术问题和需求进入讨论，涉及 GPU 资源配额、SM 限制、DRA 生命周期及异构设备支持等方向。

值得关注的内容包括：

- **GPU 资源配额**
- **GPU 资源预留**
- **SM 资源限制**
- **DRA 资源生命周期**
- **硬件支持咨询**

感谢每一位维护者、贡献者和社区伙伴的持续参与，我们下周见！
