---
title: "我的 HAMi LFX Mentorship 之旅：让共享 GPU 可观测"
date: "2026-12-14"
excerpt: "HAMi 社区 LFX Mentorship 学员 Thanh Loi Hoang 回顾其参与 GPU 可观测性建设的经历，涵盖监控指标、Grafana 仪表盘、告警与 Runbook、SLI/SLO 以及 OpenTelemetry 链路追踪等实践。"
author: "Thanh Loi Hoang"
category: "Community & Events"
coverDisplay: "text"
tags: ["HAMi", "LFX Mentorship", "GPU 可观测性", "OpenTelemetry", "开源社区"]
---

> 本文来自 HAMi 社区 LFX Mentorship 第三期毕业学员 Thanh Loi Hoang 投稿。

我是 HAMi 社区的一名 LFX Mentorship 学员。[HAMi](https://github.com/Project-HAMi/HAMi) 是一个 CNCF 孵化项目，它支持 Kubernetes 集群中的多个工作负载共享同一张 GPU，并为不同工作负载设置独立的显存和算力限制。

目前，我正在攻读博士学位，同时也是一名研究工程师，主要研究 AI 基础设施的可观测性。因此，能够在 HAMi 社区参与 GPU 可观测性相关的工作，对我而言是一次与自身研究方向和技术兴趣高度契合的机会。

## 与 HAMi 结缘

我第一次了解到 HAMi，是在 KubeCon Europe 2025 上。当时，HAMi 的一位维护者进行了一场技术分享。GPU 的高效利用是 AI 基础设施中的重要议题，而我一直对 GPU 共享技术很感兴趣，因此也希望进一步了解这个项目。

后来，我参加了 KubeCon Japan 2026。在大会上，我认识了许多有趣的人，也参观了不少展台，其中就包括 HAMi。

正是在那里，我第一次见到了后来成为我导师之一的 Reza Jelveh，并与他简单交流了动态 MIG 相关的技术话题。

几周后，在 Open Source Summit Korea 上，我又碰巧遇到了 Reza。这一次，我主动上前打招呼，和他聊起了 HAMi 的近期进展。恰好那段时间，我在 LinkedIn 上看到 HAMi 发布了 LFX Mentorship 计划的招募信息，于是便向他询问了相关情况。

可观测性课题很吸引我，此前我已经积累了一些 Prometheus、Grafana、OpenTelemetry、Kubernetes 和 HAMi 的使用经验。但当时的我并不确定，自己的知识和经验是否足以支持我申请这个项目。

在此之前，我曾向 HAMi-core 提交过两个 PR，但都没有被合并。

当我询问 Reza 是否应该尝试申请时，他给了我一句鼓励，大意是：**要有自信，相信自己的能力，不要害怕尝试新的事物。**

这句话一直留在我的心里。那次交流结束后，我回到家便开始着手准备申请。

我花了将近一周的时间更新个人公开资料和简历，并认真撰写申请信。在申请材料中，我附上了自己的项目方案，阐述了申请 LFX Mentorship 的原因、这一课题与自身研究背景的联系，以及它对未来工作的帮助。

提交申请后，我仍然有些忐忑。直到收到 LFX 的录取邮件，得知自己成为 HAMi 选中的四位学员之一时，我感到非常开心，也十分感谢 HAMi 社区给予我的这次机会。

在项目开始后的几周里，我按照导师 Mesut Oezdil 制定的阶段性计划开展工作，并及时与导师们交流每个阶段的发现和进展。

第二周，我在 HAMi-DRA 仓库提交了指导期间的第一个 Issue 和 PR，主要目标是使监控指标的命名符合 Prometheus 的规范，并与 HAMi 项目中的其他指标保持一致（[HAMi-DRA #144](https://github.com/Project-HAMi/HAMi-DRA/pull/144)）。

虽然这只是一次小小的改动，却是我在 LFX Mentorship 期间第一项成功合并的贡献。

## 我的技术实践

在接下来的时间里，我围绕 HAMi 的可观测性开展了一系列工作，涉及监控指标修复、Grafana 仪表盘完善、告警机制、服务水平指标以及分布式链路追踪等多个方面。

### 修复监控指标问题

准确、可靠的监控指标是实现可观测性的基础。在这一阶段，我修复了三个与监控指标相关的问题：

- Pod 结束运行后，容器级监控指标仍然被保留（[#3294](https://github.com/Project-HAMi/HAMi/pull/3294)）；
- 配额使用比率的计算未考虑显存系数（[#3339](https://github.com/Project-HAMi/HAMi/pull/3339)）；
- HAMi-DRA 在部分情况下可能上报错误的设备索引（[HAMi-DRA #226](https://github.com/Project-HAMi/HAMi-DRA/pull/226)）。

此外，我还将一个重复的指标和一个冗余的标签标记为弃用，并计划在后续版本中正式移除，为用户预留足够的时间更新现有的监控仪表盘。

### 完善 Grafana 监控仪表盘

HAMi 已经能够采集和暴露多种 GPU 监控指标，但其中部分指标尚未在 Grafana 仪表盘中得到充分展示。

为此，我在现有的 [Grafana 仪表盘](https://project-hami.io/zh/docs/userguide/monitoring/grafana-dashboard)中新增了多个监控面板，包括：

- Pod 的 GPU 核心实际使用量与分配量对比；
- 空闲容器监控；
- 各 Namespace 的资源配额使用情况；
- MIG 实例的放置位置。

![两个 Pod 共享一张 GPU：每个 Pod 的 GPU 核心使用量，旁边是分配给它的核心占比](/images/blog/hami-lfx-mentorship-gpu-observability-journey/grafana-gpu-core-usage.png "unnumbered-caption")

### 建立告警机制与故障处理指南

用户不可能时刻盯着监控仪表盘。因此，在完善指标和可视化能力之后，我将工作重点转向了告警机制。

我编写了一份[告警与故障处理指南（Alerting and Runbooks）](https://project-hami.io/zh/docs/userguide/monitoring/alerting-and-runbooks)，其中包含 7 条告警规则，并为每条规则提供了对应的 Runbook，帮助用户在收到告警后进行问题定位和故障排查。

考虑到 HAMi 支持多种类型的硬件，不同集群的配置和运行环境也存在差异，用户可以根据自身的实际情况灵活调整告警阈值。

### 引入 SLI 与 SLO

告警能够帮助用户及时发现异常，但对于生产环境而言，用户同样需要了解 HAMi 在较长时间范围内的运行表现。

为此，我提出了 6 项完全基于 HAMi 自身监控指标的服务水平指标（Service Level Indicator，SLI）（[#3376](https://github.com/Project-HAMi/HAMi/issues/3376)）：

- 可用性（Availability）
- 新鲜度（Freshness）
- 可靠性（Reliability）
- 延迟（Latency）
- 正确性（Correctness）
- 完整性（Completeness）

其中，部分 SLI 可以通过已有指标实现，另一些则需要引入新的监控指标。

我还编写了一份 [SLI 与 SLO 指南](https://project-hami.io/zh/docs/next/userguide/monitoring/slis-and-slos)，详细介绍这些指标的含义，以及如何基于它们制定服务水平目标（Service Level Objective，SLO），帮助用户持续评估 HAMi 的运行表现。

### OpenTelemetry 链路追踪

监控指标可以告诉我们有多少个 Pod 发生了失败，但如果想进一步了解具体是哪个 Pod、在哪个环节出现了问题，仅依靠指标往往是不够的。

这正是链路追踪能够发挥作用的地方。

我为 HAMi 中 GPU Pod 的调度与设备分配过程设计并实现了基于 [OpenTelemetry 的链路追踪能力](https://project-hami.io/zh/docs/next/developers/opentelemetry-tracing-design)。

通过 Pod annotation 传递 trace 上下文，我们可以在一条 trace 里看到调度器的 Filter 和 Bind 步骤，以及 device plugin 的 Allocate 步骤。这条 trace 还会显示选中的节点和 GPU。

![Jaeger 中一个 GPU Pod 的一条 trace：来自 hami-scheduler 的 filter 和 bind span，以及来自 hami-device-plugin 的 allocate span](/images/blog/hami-lfx-mentorship-gpu-observability-journey/jaeger-opentelemetry-trace.png "unnumbered-caption")

**在这 12 周的 LFX Mentorship 期间，我共有** [**30 个 PR**](https://github.com/search?q=org%3AProject-HAMi+author%3Aloiht2+is%3Apr+is%3Amerged+merged%3A2026-09-07..2026-11-26&type=pullrequests) **在 HAMi、HAMi-DRA 和 HAMi 网站仓库中成功合并。**

新增的 Grafana 仪表盘面板和告警指南已经随 HAMi v2.11.0 提供给用户，SLI 相关指标和链路追踪功能则计划在下一个版本 v2.12.0 中发布。

## 我学到了什么？

除了技术层面的收获，这段经历也让我重新认识了如何参与开源项目、开展技术协作，以及设计和交付能够满足用户需求的功能。

### 循序渐进

在第一次会议中，Mesut 就告诉我，不必着急，也不要试图一次性理解所有内容。

他为我制定的学习计划，从可观测性的基础知识出发，逐步深入 HAMi 的各个代码仓库，最终拓展到跨仓库的整体可观测性建设。

这样的安排让原本看起来十分复杂的项目变得更容易理解，也让我能够在每个阶段建立新的认识，再逐步开展更深入的工作。

### 从听众的角度开展技术分享

面向工程师进行技术分享，与在学术会议上作报告有着很大的不同。

Mesut 告诉我，听众希望从技术分享中获得真正有用的信息。因此，表达应当尽可能清晰、简洁，直接传递最重要的观点。

有时候，两三句话就足以解释一个问题，不必写成一整段文字。相比大量的文字描述，图示、真实的代码和实际运行结果往往能够更有效地传递信息。

现在，每次准备技术分享，或者撰写 Issue 和 PR 描述之前，我都会先问自己一个问题：**我最希望读者或听众理解的是什么？**

### **起步时一次只提一个小 PR**

对于刚开始参与开源项目的贡献者而言，我建议每次先提交一个规模较小、目标明确的 PR。这样的改动更容易管理，也能降低维护者的评审成本，让整个贡献过程更加顺畅。

### **先写测试，再到真实集群上验证**

单元测试很重要，因为它能帮我在推送代码之前检查代码的行为是否符合预期。

如果我忘了跑测试，HAMi 的 CI 会在每个 PR 上运行它们。

如果我漏掉了一些测试用例，Codecov 会指出哪些改动的行没有被测试覆盖。

不过，单元测试只覆盖我想到的情况。在真实集群上测试能帮我发现单元测试可能遗漏的问题。所以在提 PR 之前，我还会构建镜像，在测试集群上检查实际的输出。

### **为通用场景做设计**

与 Reza 的合作改变了我思考技术设计的方式。

当时，他正在准备 Observability Summit Europe 上关于跨平台可观测性的技术分享。我为这场演讲跑了测试，也分享了我的发现和看法。

例如，HAMi 调度器会把 Pod 放置到不同类型的硬件上，所以它的可观测性功能也应该在这些平台上都能用。

现在我总会问自己：**这个设计在别的场景下是否也行得通？**

### **把学到的东西写下来并分享**

这一点是我从导师宋净超那里学到的。他经常将自己的学习和实践经验整理成技术文章，并分享给社区。

写作是一个很好的知识整理过程。它能够帮助我重新审视所学的内容，加深理解，并形成更持久的记忆。

与此同时，这些记录也可能为其他对同一技术领域感兴趣的人提供帮助。

## 给未来 mentee 的建议

如果你正在考虑申请 LFX Mentorship，已经成为一名 LFX 学员，或者刚刚开始参与开源项目，以下是我想分享的一些经验。

**1、相信自己，勇敢迈出第一步**

如果你像当初的我一样犹豫不决，或者对自己的能力有所怀疑，不妨给自己一个机会，尝试走出舒适区。

**2、在编写代码之前，先提交 Issue**

当你发现项目中存在可以改进的地方时，可以先通过 Issue 与维护者展开讨论。在正式开始实现之前获得反馈，有助于确认自己的想法是否符合项目的需求和发展方向。

**3、遵循项目已有的代码规范和实现方式**

在编写新代码之前，先了解项目是如何处理类似问题的，并尽可能遵循已有的实现方式。这有助于保持代码的一致性，也能够让维护者更容易理解和评审你的贡献。

**4、充分调研已有的技术实践**

在为项目引入新功能之前，可以先研究其他开源项目中的相关设计与实现。

例如，在实现链路追踪功能时，我研究了 Kubernetes 如何对 API Server 和 Kubelet 进行追踪，以及 Tekton 如何通过 Annotation 保存追踪上下文。在设计告警规则时，我也参考了 kubernetes-mixin 的告警规则和 Prometheus Operator 的 Runbook。

如果经过充分调研，你仍然找不到相关的已有实践，那么恭喜你，你或许发现了一个值得深入研究的课题。

**5、主动与维护者沟通**

多与维护者交流自己的想法，分享你对项目的理解和实践中的发现。如果遇到不确定的问题，也不要害怕提问。

## 下一步：继续我的开源之旅

未来，我将继续参与 HAMi 可观测性相关的工作，并逐步探索 HAMi 的其他技术领域，尝试为 HAMi 组织下的更多项目作出贡献。

我也希望继续将自己的学习和实践经验整理成技术文章，在帮助自己巩固知识的同时，将这些经验分享给有需要的人。

## 致谢

感谢我的三位导师 **Mesut Oezdil、Reza Jelveh 和宋净超**在这段旅程中给予我的指导与帮助，感谢 HAMi 社区成员的代码评审和支持，也感谢 Linux Foundation 的 LFX Mentorship 计划为我提供了这次宝贵的学习与实践机会。

如果你正在使用 HAMi，却发现现有的可观测性能力还无法提供你所需要的 GPU 运行信息，我非常期待听到你的反馈。你可以通过 [GitHub Issue](https://github.com/Project-HAMi/HAMi/issues) 与我们交流，也可以访问 [HAMi 社区页面](https://project-hami.io/zh/community)，了解社区交流渠道及社区会议安排。

如果你也在考虑申请 LFX Mentorship，可以前往 [LFX Mentorship 官网](https://mentorship.lfx.linuxfoundation.org/)，了解目前开放申请的项目。

**对我而言，这段开源旅程，就是从向一位维护者提出一个问题开始的。**
