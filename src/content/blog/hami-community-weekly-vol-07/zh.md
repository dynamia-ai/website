---
title: "HAMi 社区周报 Vol.07｜GPU 碎片整理支持逐个迁移 Pod，CNCF 发布科大讯飞案例"
date: "2026-12-25"
excerpt: "本期周报回顾 HAMi GPU Descheduler 逐个迁移 Pod、NVIDIA cgroup 显存硬限制方案合并等技术进展，以及 CNCF 发布的科大讯飞 GPU 共享案例。"
author: "HAMi 社区"
category: "Community & Events"
coverDisplay: "text"
tags: ["HAMi", "社区周报", "GPU 碎片整理", "NVIDIA cgroup", "科大讯飞"]
---

**本期周报｜2026.12.18 – 2026.12.25**

本周，社区合并了 **HAMi GPU Descheduler** 的碎片整理代码，支持预览迁移计划和逐个迁移 Pod。上期周报跟进的 **NVIDIA cgroup 显存硬限制方案**也已合并。

## 本周速览

- **拓扑调度**｜在拓扑硬约束模式下，调度器先检查同一拓扑域能否容纳整个任务组。
- **显存监控**｜vGPUmonitor 新增监控指标，可查看每张卡上有多少次显存申请因超限被拒。
- **版本发布**｜mock-device-plugin v1.0.2 完善了昇腾和海光模拟设备的资源注册。
- **用户实践**｜CNCF 发布科大讯飞借助 Volcano 与 HAMi 实现 GPU 共享的案例。
- **活动预告**｜12 月 26 日，HAMi 将在北京的沐曦 MACA 2026 开源年会上分享 GPU 共享与调度实践。

![HAMi 社区周报第 07 期海报，展示四项合并进展及 584 次提交、290 个合并 PR、40 位贡献者和 16 个活跃仓库](/images/blog/hami-community-weekly-vol-07/weekly-summary-zh.png "no-caption")

## 01｜本周技术进展

### GPU 碎片整理新增预演和执行两种模式

- **DryRun**｜通过接口、事件和监控指标查看迁移计划，不会驱逐 Pod。
- **Execute**｜每次只迁移一个 Pod。等替代 Pod 进入运行状态后，再规划下一步。迁移失败后，系统会进入冷却期。

碎片整理和 GPU 预留功能均默认关闭。预留机制暂不支持 MIG。

相关 PR　[gpu-descheduler #83](https://github.com/Project-HAMi/gpu-descheduler/pull/83) · [#98](https://github.com/Project-HAMi/gpu-descheduler/pull/98) · [#103](https://github.com/Project-HAMi/gpu-descheduler/pull/103) · [HAMi #3905](https://github.com/Project-HAMi/HAMi/pull/3905)

### NVIDIA cgroup 显存硬限制方案已合并

12 月 22 日，社区合并了贡献者 **archlitchi** 提交的 [PR #3739](https://github.com/Project-HAMi/HAMi/pull/3739)。在满足驱动和容器运行时要求的环境中，用户可以通过 cgroup 为 NVIDIA GPU 设置显存硬上限，算力分配可选用时间片或 MPS v3 模式。

### 拓扑感知调度新增整组容量检查

当分布式任务要求所有 Pod 位于同一拓扑域时，如果先为部分 Pod 分配 GPU，剩余的 Pod 可能因域内资源不足而一直等待。

本周合并的 [PR #3574](https://github.com/Project-HAMi/HAMi/pull/3574) 调整了调度顺序。在拓扑硬约束模式下，调度器先确认域内资源能满足整个任务组的需求，再绑定首个 Pod，并通过域租约避免多个任务组同时占用同一份容量。

### 按设备统计因显存超限被拒的申请次数

显存使用曲线没有触顶，应用也可能因超出配额而申请失败。例如，容器还剩 1 GiB 显存额度，此时申请 2 GiB 会被拒绝，已用显存却不会增加。

HAMi-core 现在会按设备累计这类申请被拒绝的次数，vGPUmonitor 通过 `hami_vgpu_memory_limit_refusals_total` 导出这一指标。

旧版 HAMi-core 可能不提供该指标，排查时需区分指标缺失和计数为零两种情况。

相关 PR　[HAMi-core #528](https://github.com/Project-HAMi/HAMi-core/pull/528) · [HAMi #3873](https://github.com/Project-HAMi/HAMi/pull/3873)

### mock-device-plugin v1.0.2 发布

12 月 23 日，模拟设备插件 [mock-device-plugin v1.0.2](https://github.com/Project-HAMi/mock-device-plugin/releases/tag/v1.0.2) 发布。新版完善了昇腾 AI Core 和海光 dcucores 的资源注册，兼容新旧两种 vNPU 配置，并支持注册插件启动后才出现的资源。

## 02｜社区例会速览

### HAMi 中文社区例会｜12 月 18 日

本次中文例会围绕推理集群部署、异构设备适配和自动化测试展开讨论。

- **轻量化部署**\
  部分高校希望直接用容器搭建推理集群，省去 Kubernetes 部署。社区将进一步评估定制方案。
- **昇腾 310P 算力限制**\
  社区已在 310P3 上验证同步推理算力限制的修复方案，310P1 的复测结果待确认。
- **Jetson Orin 适配**\
  针对测试环境缺少 NVML 接口的问题，社区讨论了结合 Hook 和 MPS 限制 GPU 资源用量的方案。
- **GPU 兼容性文档**\
  开发者分享了千问 8B 和 32B 模型的测试结果，后续计划将已验证的 GPU 型号补充到官方文档中。
- **E2E 测试优化**\
  测试启动前自动清理上轮中断后残留的资源，避免影响后续任务调度。

### HAMi Community Biweekly Meeting｜12 月 23 日

本次英文双周会讨论了抢占期间的 GPU 预留、空闲容器识别及调度失败提示。

- **调度失败原因展示**\
  统一昇腾、NeuronCore 和 SuperPod 的报错格式，修复部分请求未显示拒绝原因的问题。
- **MPS v3 多卡调度**\
  修复多卡组合不兼容时误报配额不足的问题。

## 03｜HAMi 社区动态

### CNCF 发布科大讯飞 GPU 共享案例

12 月 21 日，CNCF 发布了[科大讯飞用户案例](https://www.cncf.io/case-studies/iflytek/)，介绍其基于 Kubernetes、Volcano 与 HAMi 实现多业务共享 GPU 的实践。

借助这一方案，科大讯飞将 T4、A30 等存量 GPU 纳入共享资源池，同时保留了原有的 Airflow 和 Spark 工作流。

### LFX Mentorship｜两位 HAMi 学员分享结项成果

12 月 21 日，CNCF 发布了 [2026 年第三期 LFX Mentorship 结项回顾](https://www.cncf.io/blog/2026/12/21/cncf-celebrates-successful-mentees-from-lfx-mentorship-2026-term-3/)。参与 HAMi 项目的两位学员分别分享了在 GPU 可观测性和显存隔离方面的实践成果。

- [**Thanh-Loi Hoang**](https://github.com/Project-HAMi/HAMi/issues/2126#issuecomment-7211627492)**｜GPU 调度链路追踪**

通过引入 OpenTelemetry，将节点筛选、Pod 绑定和 GPU 分配等环节串联起来，帮助开发者定位调度延迟。同时，完善了监控告警机制，为 7 条告警编写了相应的排查与处理指南。

- [**Shivam Kumar**](https://github.com/Project-HAMi/HAMi/issues/2125#issuecomment-7094129937)**｜子进程显存隔离**

针对通过 SSH、sudo 或 cron 启动的进程可能出现显存限制失效的问题，优化了配额传递机制，使 HAMi-core 能够优先从只读文件中读取显存配额。该功能已在 HAMi v2.11.0 中默认启用。

### HAMi 入选 InfoQ「年度全球化突破」榜单

近日，InfoQ 正式公布「2026 中国技术力量年度榜单」，**HAMi 开源异构算力管理项目入选「年度全球化突破」榜单。**

感谢世界各地的社区伙伴为 HAMi 贡献代码、完善文档、组织活动，也感谢每一位愿意分享生产实践的用户！

## 04｜近期社区活动

### 沐曦 MACA 2026 开源年会

**12 月 26 日（周六）13:00–18:00**，沐曦 MACA 2026 开源年会将在北京融科资讯中心 B 座 B2 层融荟举行。

密瓜智能联合创始人兼 CTO、HAMi 核心作者 **李孟轩** 将结合沐曦 GPU 的使用场景，分享单卡共享时的显存与算力分配，以及多卡任务中的拓扑感知调度。欢迎北京的社区伙伴到现场交流！

### CNCF LFX Mentorship 2027 第一期项目提案征集

**2027 年 1 月 6 日**起，维护者和导师可提交项目提案，截止时间为北京时间 **1 月 28 日 02:00**。

感谢每一位维护者、贡献者和社区伙伴的持续参与。我们下周见！
