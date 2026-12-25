---
title: "HAMi 社区周报 Vol.06：WebUI 2.0 发布，Remote GPU 调度优化"
date: "2026-12-18"
excerpt: "本期周报介绍 HAMi-WebUI 2.0 的工作负载视图与调度诊断，以及 Remote GPU 逐台检查服务器配额、修复客户端设备注册等进展。"
author: "HAMi 社区"
category: "Community & Events"
coverDisplay: "text"
tags: ["HAMi", "社区周报", "HAMi-WebUI", "Remote GPU", "GPU 调度"]
---

**本期周报｜2026.12.11 – 2026.12.18**

本周，**HAMi-WebUI v2.0.0 正式发布**。新版支持按节点查看 Pod 处于 Pending 状态的原因，也能从运行中的 Pod 找到对应的物理 GPU，看看哪些工作负载在共享这张卡。

社区还合并了两项 Remote GPU 修复，分别涉及服务器配额检查和客户端设备注册。上期例会讨论的 NVIDIA cgroup 显存限制方案也进入了开发阶段。

![HAMi 社区周报第 06 期海报，展示四项合并进展及 315 次提交、210 个合并 PR、19 位贡献者和 15 个活跃仓库](/images/blog/hami-community-weekly-vol-06/weekly-summary-zh.png "no-caption")

## 本周速览

- **版本发布**　HAMi-WebUI 2.0 新增工作负载视图、调度诊断和 MIG 分片布局展示。
- **远程调度**　首台服务器配额不足时，Remote GPU 调度器会继续检查其他候选服务器。
- **显存管理**　HAMi-core 修复了部分 CUDA 上下文释放后显存额度未归还的问题。
- **异构设备**　调度器按厂商和设备 ID 区分同一节点上的设备，避免把资源用量记到另一张卡上。
- **社区动态**　官网新增 NVIDIA 显存和算力配置示例，两项 LFX Mentorship 课题的跟踪 Issue 已关闭。

## 01｜本周技术进展

### HAMi-WebUI 2.0 正式发布

12 月 14 日，HAMi 社区发布 [HAMi-WebUI v2.0.0](https://github.com/Project-HAMi/HAMi-WebUI/releases/tag/v2.0.0)。新版将工作负载、Pod 和物理 GPU 的信息整合到同一个只读视图中。

- **找到目标 Pod**　从 Deployment、Job 等控制器出发，查看关联的 Pod 和调度状态。
- **排查调度问题**　选中等待调度的 Pod，按节点查看未通过的调度检查及原因。
- **查看单卡分配**　从运行中的 Pod 找到对应的物理 GPU，对照同卡各个工作负载的资源分配和实时用量。启用 MIG 后，还可以查看这张卡的分片布局。

对于未使用 MIG 的容器，新版将[容器配额利用率和物理 GPU 活动分开展示](https://github.com/Project-HAMi/HAMi-WebUI/pull/425)。**配额利用率达到 100%，只说明容器用满了分给它的份额。** 要判断整张卡有多忙，还要看物理 GPU 的活动指标。

**升级提示**：WebUI 2.0 改用单容器部署，兼容 HAMi 2.10.x 和 2.11.x，已在 v2.10.0 和 v2.11.1 上完成验证。从 1.3 升级时，请参照[升级清单](https://github.com/Project-HAMi/HAMi-WebUI/blob/v2.0.0/docs/releases/v2.0.0.md#upgrade-checklist-13-to-20)，按新版配置重新核对 Helm values。

### Remote GPU 调度逐台检查剩余配额

假设有两台候选服务器，第一台的剩余配额不足，第二台还有余量。此前，调度器检查完第一台就可能拒绝请求。修复后，调度器会继续检查第二台的剩余配额。

另一项修复涉及设备注册。删除远程客户端节点并用相同名称重建时，系统会清理旧的注册记录。即使设备列表没有变化，客户端也能重新注册设备。

相关 PR：[HAMi #3799](https://github.com/Project-HAMi/HAMi/pull/3799) · [HAMi #3716](https://github.com/Project-HAMi/HAMi/pull/3716)

### HAMi-core 修复两类显存额度回收问题

在长时间运行的进程中，已经释放的显存有时仍占用配额，导致后续申请被误判为超限。针对这一问题，HAMi-core 本周合并了两项修复。

- **CUDA 上下文**　成功销毁、重置或最终释放上下文后，HAMi-core 会归还相关的显存额度。
- **CUDA Graph**　跨流捕获失效时，HAMi-core 会收回其他参与捕获的流预留的显存额度。

相关 PR：[HAMi-core #476](https://github.com/Project-HAMi/HAMi-core/pull/476) · [HAMi-core #497](https://github.com/Project-HAMi/HAMi-core/pull/497)

### 异构设备识别与 SuperPod 容量估算

- **多厂商设备识别**

同一节点上，不同厂商的设备可能使用相同的 ID。调度器改为同时匹配厂商和设备 ID，避免把用量记到另一张卡上，或在 NUMA 重新匹配时选错设备。

- **设备列表更新**

壁仞、海光、天数智芯、瀚博、昇腾或昆仑的设备插件上报空列表时，调度器会清除对应的旧记录，避免继续分配已不可用的设备。

- **SuperPod 调度**

部分初始化容器在业务容器启动后仍会占用 GPU。本周合并的修复将两者同时占用的设备都计入了每个副本的资源需求。

## 02｜社区例会速览

### HAMi 中文社区例会｜12 月 11 日

本次中文例会由 Shouren 介绍 k8s-dra-driver v0.2.1 版本更新，主要涉及设备支持、GPU 资源分配及部署升级等方面。

- **设备支持**：新增对 NVIDIA GB10（DGX Spark）的支持。
- **多卡配额管理**：修复多卡场景下不同 GPU 配额与资源限制对应错误的问题。
- **GPU 共享优化**：修复多个请求共享同一张 GPU 时的资源申领（ResourceClaim）准备问题。
- **部署与升级**：完善 libvgpu.so 多架构构建和 Helm Chart 发布流程，补充从 v0.2.0 升级的端到端测试。
- **组件更新**：同步升级 HAMi-core 和 Monitor，并跟进上游驱动版本。

### 上期议题跟进

上期中英文例会讨论了如何让 NVIDIA cgroup 显存限制与 HAMi-core、MPS 等共享机制配合。

12 月 15 日，社区贡献者 archlitchi 提交了 [HAMi #3739](https://github.com/Project-HAMi/HAMi/pull/3739)。[Roadmap](https://github.com/orgs/Project-HAMi/projects/5) 上的任务已从「已计划」转为「开发中」。截至本期截稿，**该 PR 尚未合并**。欢迎在 [Issue #3534](https://github.com/Project-HAMi/HAMi/issues/3534) 中参与讨论。

## 03｜HAMi 社区动态

### 官网更新文档

12 月 15 日，社区合并了贡献者 totapotato 提交的[文档更新](https://github.com/Project-HAMi/website/pull/1056)。「显存分配」和「算力限制」两页采用了相同的章节结构，并补充了不同方案的配置示例，方便大家对照设置显存上限和算力份额。

### LFX Mentorship｜两项 GPU 共享课题进展

本周，社区关闭了以下两项课题的跟踪 Issue。两位学员此前均已提交结项报告。

- **Thanh Loi Hoang**

在[共享 GPU 可观测性项目](https://github.com/Project-HAMi/HAMi/issues/2126)从修正监控指标入手，逐步完善 Grafana 仪表盘、告警和链路追踪。[阅读项目回顾](https://project-hami.io/zh/blog/lfx-mentorship-gpu-observability)

- **Shivam Kumar**

在[显存隔离项目](https://github.com/Project-HAMi/HAMi/issues/2125)中分析了通过 SSH 启动新进程后显存限制可能失效的原因，并介绍了如何通过只读挂载的 `/overrideEnv` 文件保留配额配置。[阅读技术文章](https://medium.com/@maishivamhoo/where-did-the-no-go-how-a-pod-lost-its-gpu-limit-over-ssh-66a90e89edce)

### 海外开发者持续分享 HAMi 实践

#### Christian Dussol

一个只需 4,000 MiB 显存的 Pod，为什么会独占一张 T4？开发者 **Christian Dussol** 从这个例子出发，介绍了 Kubernetes 动态资源分配（DRA）如何为 Pod 分配 GPU，以及 HAMi 如何在运行时限制显存用量和算力份额。

**阅读原文**：[https://medium.com/@christian.dussol/understanding-hami-how-kubernetes-pods-share-a-gpu-825a879b6e30](https://medium.com/@christian.dussol/understanding-hami-how-kubernetes-pods-share-a-gpu-825a879b6e30)

#### 松下康之

12 月 16 日，松下康之在日本技术媒体 Think IT 回顾了 **Reza Jelveh** 在 Open Source Summit Korea 的分享，从首个 Token 的等待时间谈到多个应用如何共享 GPU。

**阅读原文**：[https://thinkit.co.jp/article/39826](https://thinkit.co.jp/article/39826)

## 04｜近期社区活动

### Docker Pune

根据 [Docker Pune 公布的议程](https://www.meetup.com/docker-pune/events/317639679/)，12 月 12 日印度浦那 Pre-KCD Pune 2027 Meetup 的首场工作坊由 **Anish Bista（KubeRox）** 主讲。工作坊以 *Isolated Clusters, Shared GPUs* 为题，介绍如何结合 Kamaji 和 HAMi，让不同租户的 Kubernetes 集群相互隔离，同时共享 GPU。

活动议程：[https://www.meetup.com/docker-pune/events/317639679/](https://www.meetup.com/docker-pune/events/317639679/)

### CNCF LFX Mentorship 2027 第一期即将征集项目提案

有意参与的维护者和导师可参照 [CNCF 项目提案指南](https://github.com/cncf/mentoring/tree/main/programs/lfx-mentorship/2027/01-Mar-May)，为每个课题单独提交一份提案。

- **开放日期**　2027 年 1 月 6 日
- **截止时间**　北京时间 1 月 28 日 02:00（1 月 27 日 18:00 UTC）

### KubeCon + CloudNativeCon Europe 2027

KubeCon + CloudNativeCon Europe 2027 将于 2027 年 3 月 15—18 日在西班牙巴塞罗那举行。

本周 CNCF 公布大会完整议程，HAMi 社区将参与五场相关活动，涵盖项目进展、GPU 虚拟化、异构设备调度、开发者实践及社区协作。

![KubeCon + CloudNativeCon Europe 2027 活动海报，3 月 15 至 18 日在西班牙巴塞罗那举行](/images/blog/hami-community-weekly-vol-06/kubecon-europe-2027.png "no-caption")

活动详情：\
[https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/program/schedule/](https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/program/schedule/)

感谢每一位维护者、贡献者和社区伙伴的参与。我们下周见！
