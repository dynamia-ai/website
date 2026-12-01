---
title: "HAMi 社区周报 Vol.03：安全审计启动筹备、LFX Mentorship 结项与技术影响力持续扩大"
date: "2026-11-27"
excerpt: "本期 HAMi 社区周报回顾安全审计与社区治理进展、LFX Mentorship 2026 Term 3 结项、KubeCon 演讲和海外社区分享，并预告近期社区活动。"
author: "密瓜智能"
category: "Community & Events"
coverDisplay: "text"
tags: ["HAMi", "社区周报", "社区治理", "LFX Mentorship", "KubeCon"]
---

**本期周报｜2026.11.20 – 2026.11.27**

本周，HAMi 社区在安全治理、开发者培养和技术生态交流等方面持续推进。

安全审计进入前期准备、新一轮社区协作机制开启讨论，再到 LFX Mentorship 项目结项和 KubeCon 技术分享视频上线，HAMi 正在持续完善项目建设与社区生态。

接下来，一起回顾本周 HAMi 社区的最新动态。

![HAMi 社区周报第三期的技术进展与 GitHub 数据](/images/blog/hami-community-weekly-vol-03/weekly-summary.png "no-caption")

## 本周速览

- **安全审计：** HAMi 第二次 Security Audit Meeting 召开，持续推进安全审计前期准备。
- **社区治理：** 双周例会讨论能耗感知调度、GitHub Project 看板、RFC 流程及 Issue 管理机制。
- **人才培养：** LFX Mentorship 2026 Term 3 正式结项，HAMi 四个课题均已提交。
- **技术分享：** HAMi 在 KubeCon NA 2026 的 Maintainer Track 演讲视频上线 CNCF 官方 YouTube。
- **生态传播：** CNCF 开发者体验负责人 Daniel Krook 在专访中谈及 HAMi，海外社区持续分享 HAMi 的 GPU 共享实践。

## 01｜HAMi 例会速览

### HAMi Security Audit｜11 月 26 日

11 月 26 日，HAMi 举行第二次 Security Audit Meeting，继续推进项目安全审计的前期准备工作。

本次会议围绕威胁建模、审计排期和后续技术沟通展开。初步威胁建模完成后，审计方将与项目团队再次沟通，随后根据正式审计排期安排技术启动会。

目前，社区计划在约两个版本、4–5 个月的周期内完成整体审计工作，目标是赶上 KubeCon 2027。

社区已建立专门的 Discord 沟通频道，方便审计相关成员同步进展和协调工作。

### Community Biweekly Meeting｜11 月 25 日

本周 Global Community Biweekly Meeting 围绕调度策略、项目协作和社区治理等议题展开，多个技术提案进入后续讨论。

- **能耗感知的调度策略**

社区贡献者 Sankalp 提出引入 Advisor，结合在线推理任务的 P95 延迟、批处理任务截止时间和能耗情况，为 Binpack 与 Spread 两种调度策略提供选择建议。

- **GitHub Project Roadmap 管理**

Shouren 在会议上介绍了新的 GitHub Project 看板，将原先集中在 Roadmap Issue 中的任务迁移到看板管理，并通过 Sub-issue 跟踪具体工作进度。

会议还讨论了新驱动环境下使用 cgroup 进行资源限制的几种可能方案，后续将进一步展开。

- **Issue 与 RFC 管理机制**

针对社区中重复 Issue、提案长期无人跟进等问题，会议讨论了优化 Issue 分类、定期回顾项目看板，以及建立标准 RFC 流程的可能性。

社区也在探索通过专门的 RFC 仓库或目录，让技术提案的讨论和推进更加规范。

- **生态合作与开发者交流**

会议还同步了 Google TPU 合作、HAMi-core 接入 vLLM CI，以及 GPU Descheduler 项目的进展。

LFX Mentorship 的参与者 Thanh-Loi 也分享了关于项目经验传播和 Observability Lab 的后续计划。

## 02｜本周技术进展

### **本周技术进展**

- **设备感知抢占：**

调度器新增 `/preempt` 扩展端点，支持识别需要让位的低优先级 Pod，优化高优先级任务的 GPU 资源调度。

- **拓扑感知调度：**

支持 SuperPod 感知调度，优先将同一分布式任务的 Pod 调度至同一 SuperPod，并考虑机架拓扑。

- **NVIDIA MPS v3：**

设备插件新增 MPS v3 切分后端，进一步扩展 GPU 共享方案（目前已合并，尚未正式发布，适配 R620 驱动分支）。

- **资源隔离优化：**

修复 Mthreads、Iluvatar、MetaX、昆仑芯及 Ascend 等设备后端的 ResourceQuota 配额问题；HAMi-core 完善 CUDA Graph SM 算力限制和显存统计。

- **可观测性增强：**

引入 OpenTelemetry，覆盖准入、Filter、Bind 和设备分配等调度关键环节。

### **版本与项目动态**

- **GPU Descheduler v0.0.3 发布：**

增加迁移前 GPU 容量与健康状态校验，修复死锁及 Placement 占用问题。

- **HAMi v2.12 Roadmap：**

开始拆分跨仓库跟踪任务，涉及 MPS v3、GPU 自动碎片整理等方向。

- **HAMi-DRA：**

新增燧原 Enflame GCU 资源请求转换支持。

### **社区生态与文档**

- **HAMi Workshop：**

新增九章实操课程，结合 Colab、kind 和 HAMi-core 实验，帮助开发者上手。

- **技术文档：**

官网新增 SLI/SLO 指南及分数 GPU 成本归属设计文档。

- **社区采用者：**

Lintasarta Cloudeka 新增至 HAMi 官网采用者展示。

## 03｜HAMi 社区动态

### LFX Mentorship 2026 Term 3 圆满结项

Linux Foundation Mentorship 2026 Term 3 于 11 月 27 日正式结束。

本期 HAMi 的四个课题均已提交，涵盖 GPU 共享实践、显存隔离、HAMi-core 性能优化和 GPU 可观测性等方向。

本期参与课题及 Mentee：

| 课题 | Mentee |
| --- | --- |
| GPU Sharing Workshop and Documentation | Junhao Zou（togettoyou） |
| Fix GPU Memory Isolation for Child and SSH Processes | Shivam Kumar（maishivamhoo123） |
| Reduce HAMi-core Initialization Lock Contention | Anshuman Agrawal（iemAnshuman） |
| HAMi GPU Observability - Metrics and Dashboards | Thanh Loi Hoang（loiht2） |

从技术实践到文档建设，四个课题覆盖了 HAMi 生态中的多个重要方向。

感谢四位 Mentee 在项目期间的投入，也感谢导师和社区维护者提供的指导与支持。期待这些实践成果继续为 HAMi 社区带来更多价值！

### KubeCon NA 2026 演讲视频回顾

11 月 20 日，李孟轩在 KubeCon + CloudNativeCon North America 2026 的 Maintainer Track 演讲视频正式上线 CNCF 官方 YouTube 频道。

本次分享以 **Optimize Your Heterogeneous AI Cluster** 为主题，介绍 HAMi 在异构 AI 集群资源管理方面的技术进展。

分享内容包括：

- **组合调度策略：** 面向不同工作负载的资源调度需求。
- **弹性伸缩支持：** 进一步完善 GPU 集群资源管理能力。
- **AMD 设备支持：** 扩展异构 GPU 设备的管理与共享能力。
- **动态 MIG：** 探索更加灵活的 GPU 资源划分方式。
- **HAMi DRA：** 介绍基于 Kubernetes DRA 的轻量化方案，以及与 KAI Scheduler、Volcano 等调度项目的协作方式。

这是 HAMi 进入 CNCF Incubating 阶段后的首个 Maintainer Track 分享，也展示了项目在异构算力管理和 Kubernetes 资源调度方面的持续探索。

**观看演讲：**

[观看 KubeCon NA 2026 演讲](https://www.youtube.com/watch?v=fK2SRPUgi1s)

### CNCF 开发者体验负责人专访提及 HAMi

11 月 23 日，The Linux Foundation YouTube 频道发布了对 CNCF 开发者体验高级总监 Daniel Krook 的专访，主题为《Kubernetes Is Becoming the AI OS》。

访谈讨论了 Kubernetes 在 AI 基础设施中的角色，以及开源 AI 技术栈走向生产环境的相关话题。

其中，HAMi 作为 GPU 共享实践案例被提及，涉及多集群管理与 GPU 资源共享等内容，介绍了如何通过 HAMi 将一张 GPU 划分为多个虚拟 GPU，供不同工作负载共享使用。

**观看专访：**

[观看 Daniel Krook 专访](https://www.youtube.com/watch?v=kouFFYzDxR4)

### 海外开发者持续分享 HAMi 实践

本周，HAMi 也获得了来自海外社区成员和技术伙伴的持续关注。

**Mesut Oezdil：**

分享 GPU Descheduler 项目，介绍如何指定 Pod 的目标节点与 GPU，并在迁移前检查资源容量，避免资源不足时影响原有工作负载

![Mesut Oezdil 分享 GPU Descheduler 实践](/images/blog/hami-community-weekly-vol-03/mesut-oezdil-gpu-descheduler.png "no-caption")

**Julien Semaan：**

分享在 KubeCon NA 2026 的技术演讲，介绍如何结合 KAI Scheduler 与 HAMi-core，让基于 Time-slicing 的 GPU 共享更加安全。

- [观看演讲](https://lnkd.in/gcJjUvAt)：[https://www.youtube.com/watch?v=Vw7DTM1SV60](https://www.youtube.com/watch?v=Vw7DTM1SV60)

**Sudipto Baral：**

分享在 AMD GPU 家庭集群中试用 HAMi 的实践，关注通过 Pod Spec 按需申请 GPU 资源的方式。

![Sudipto Baral 分享 AMD GPU 集群实践](/images/blog/hami-community-weekly-vol-03/sudipto-baral-amd-gpu.png "no-caption")

从社区项目建设到真实环境中的技术实践，越来越多开发者开始关注 HAMi 在异构 GPU 资源管理中的应用。

## 04｜近期社区活动

### Kubernauts Meetup

HAMi 即将参与 Kubernauts 社区组织的**线上技术交流活动**，与开发者共同探讨 GPU 共享和主权 AI 基础设施。

- **主题：** HAMi Meets OpenKubes: NVIDIA GPU Sharing for Sovereign AI Infrastructure
- **时间：** 12 月 3 日 18:00–19:30 CET（北京时间 12 月 4 日 01:00–02:30）
- **形式：** 线上活动

本次分享将围绕 GPU 共享、NVIDIA MIG、HAMi 以及多租户 LLM 基础设施展开，交流相关技术实践与应用经验。

![Kubernauts Meetup：HAMi Meets OpenKubes 活动封面](/images/blog/hami-community-weekly-vol-03/kubernauts-meetup.jpg "unnumbered-caption")

**活动报名：**

[https://www.meetup.com/kubernauts/events/317380020/](https://www.meetup.com/kubernauts/events/317380020/)

### KCD 杭州站

11 月 28 日，KCD Hangzhou 2026 将在杭州云谷中心举行。

本届大会以 **「Cloud Native in the Age of Agents：当云原生遇见 Agent」** 为主题，围绕 Agent on Kubernetes 展开，设置 Agent 基础设施、AI 可观测性与 AI 推理引擎等多个技术议题，欢迎感兴趣的小伙伴到场。

- **时间：** 2026 年 11 月 28 日
- **地点：** 杭州·云谷中心 云谷之芯

**活动详情：**

[https://mp.weixin.qq.com/s/epSUvLcWfQKkdnJZpUJ8Hg](https://mp.weixin.qq.com/s/epSUvLcWfQKkdnJZpUJ8Hg)

![KCD Hangzhou 2026 活动海报](/images/blog/hami-community-weekly-vol-03/kcd-hangzhou-2026.png "no-caption")

感谢每一位维护者、贡献者、Mentee 和生态伙伴的持续参与。HAMi 的成长离不开社区的共同建设，我们下周见！
