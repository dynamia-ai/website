---
title: "英伟达的 GPU 共享指南里，为什么有 HAMi？"
date: "2026-12-17"
excerpt: "本文结合 NVIDIA Dynamo 的 GPU 共享指南、部署示例与基准数据，介绍 HAMi 在多模型共享场景中的接入方式，并讨论部署密度、吞吐、故障隔离、资源观测和服务成本。"
author: "密瓜智能"
category: "Technical Deep Dive"
coverDisplay: "text"
tags: ["NVIDIA Dynamo", "HAMi", "GPU 共享", "KAI-Scheduler", "AI 推理"]
---

### **太长不看版**

**1.** NVIDIA Dynamo 的 GPU 共享指南介绍了 Time-Slicing、HAMi、MPS 和 MIG 四种方式，并为 HAMi和基于 MPS 的 GPU fractions 提供了 Kubernetes 部署指南。本文重点会讲 HAMi 是怎么接入的，以及适合哪些场景。

**2.** 性能数据要结合测试条件来看。在每个模型实例并发数相同的情况下，KAI + HAMi 以相同的 GPU 数量承载了两倍的模型实例，整机吞吐为独占 GPU 方案的 80%–91%。

> HAMi 本身的延迟只多1.1%（企业版）到 2.1%（开源版）。

**3.** 选型时，除了吞吐，还要考虑模型的部署密度、故障隔离、资源观测和服务成本。如果业务需要多个模型长期在线，并希望分别管理它们的资源用量，HAMi 值得纳入评估。

## 为什么 Dynamo 需要 GPU 共享？

Dynamo 是广泛用于 NVIDIA 生产环境、由 NVIDIA 官方首推的开源推理框架。它能与 vLLM、SGLang 等推理引擎配合，提供请求路由、缓存管理、预填充与解码分离以及弹性扩缩容等能力，帮助团队组织和运行模型推理服务。[1]

随着模型规模不断增长，多卡、多机乃至超节点部署越来越常见。

对于使用 Dynamo 的团队来说，一个很自然的疑问是：**模型连一张卡都放不下了，为什么还需要研究 GPU切片？**

原因是 Dynamo 同样关注小参数量模型的部署效率和总体拥有成本（TCO）。

这与企业实际的模型服务形态有关。

一套 AI 应用往往涉及多个模型，例如为不同客户部署的微调模型、主模型之外负责向量化和安全检查的辅助模型，以及同一业务系统中承担不同任务的一组模型，都可能只用到GPU 的一部分。

这些模型的资源需求、请求频率和负载特征各不相同。部分模型需要独占 GPU，甚至依赖多卡协同计算；部分模型只需要一定的显存和算力；还有一些模型虽然需要持续在线，但实际请求量存在明显的波峰与波谷。

如果每个模型都独占一张 GPU，未被充分使用的资源便难以服务其他业务，剩下的资源就跟着闲置了。

针对这类需求，Dynamo 文档介绍了原生 Time-Slicing（时间片共享）、HAMi、MPS 和MIG 四种 GPU 共享方式，并为基于 MPS 的 GPU fractions 和 HAMi 推荐提供了 Kubernetes部署路径、配置示例及性能测试资料。[2][3][4][5]

**其中的 HAMi 由密瓜智能（Dynamia）主导发起并持续推动，为 Dynamo 用户提供细粒度的 GPU 资源分配与管理能力。官方部署指南也为已有的 Dynamo 用户提供了可以参考的集成路径。**[3]

接下来，我们结合官方部署示例和测试数据，看看这种组合在实际运行中的表现，并判断哪些模型适合这样用，以及共卡后能否满足业务要求。[3]

## 在 Dynamo 中使用 HAMi 的最佳实践？

在官方部署示例中，两个 Qwen3-4B 模型实例分别部署，各有独立的服务入口，底层共享同一张 GPU。

在这套架构中，Dynamo 负责组织模型推理服务，vLLM 负责执行推理、处理请求并生成 Token，HAMi 则负责 GPU 资源分配，并在运行过程中落实各模型实例的资源限制。

在部署阶段，用户可以在模型部署配置中声明所需的显存和算力额度。官方示例为每个实例设置20,000 MiB 显存和 50% 算力上限。

HAMi 根据 GPU 的可用资源安排模型实例，再通过 HAMi-core 在运行过程中执行相应的资源限制。两个模型实例可以分别部署、独立接收请求，并按照各自的资源额度共享 GPU。具体安装、配置与验证步骤可参考官方指南。[3]

对于已经采用 KAI-Scheduler 的团队，也可以通过 KAI + HAMi 的组合实现 GPU 共享，由 KAI 负责调度，HAMi 执行运行时资源限额。下文介绍的 NVIDIA Dynamo 性能测试采用的正是这一组合。[5]

## 共享后，性能和成本会发生什么变化？

GPU 共享能够提高模型部署密度，但对企业而言，仅仅知道一张 GPU 可以运行更多模型还不够。

在相同的硬件投入下，系统能够处理多少请求、生成多少 Token？多个模型共享 GPU 后，服务响应速度能否满足业务要求？这些指标共同决定了共享部署的实际价值。

Dynamo 的性能附表展示了模型承载数量与整机吞吐的变化，故障测试则补充了不同共享方式的运行边界。

### 相同的 GPU 资源，可以承载多少模型？

NVIDIA Dynamo 官方性能测试对同一台 8 卡服务器上的不同模型部署方式进行了比较。

测试使用 NVIDIA A100 40 GB × 8 和 Qwen3-4B 模型。整卡组运行 8 个实例，两组共享配置运行 16个实例。每个请求的输入为 2,048 Token，输出为 256 Token，并关闭请求间的前缀缓存复用。

在官方性能附表中，三种部署方案采用相同的单模型实例并发数。由于共享组运行了两倍数量的模型实例，整机同时承接的请求数量也相应翻倍。[4]

![按每个模型并发相同对比整机吞吐，依据 Dynamo 附表重绘，数据源 \[4\]](/images/blog/nvidia-dynamo-gpu-sharing-hami/dynamo-throughput-zh.png "unnumbered-caption")

以每个模型实例并发数为 1 时的测试结果为例，整卡组每秒生成 891 个 Token，KAI + HAMi 为 809，GPU fractions 为 1,155。

整个附表中，KAI + HAMi 在承载两倍数量模型实例的情况下，整机吞吐约为整卡部署的 80%–91%。[4]

**对于需要持续在线、实际负载相对有限的模型，共享部署能够在一定的吞吐性能取舍下，提高现有GPU 集群的模型承载能力。高峰时的响应速度仍需要满足业务要求。**

### 如何理解不同共享方案的性能差异？

本次 KAI + HAMi 实验仅限制显存，多个模型实例的计算任务由 CUDA 驱动进行分时复用。GPU fractions 则通过 MPS 让不同模型的计算任务能够在 GPU 上并行执行。

因此，官方测试呈现的性能差异同时受到 GPU 共享机制、计算执行方式以及模型部署配置等因素的影响。[2][4][5]

如果需要单独衡量 HAMi 引入的额外运行时开销，应当在相同的分时复用机制下，对比使用 HAMi 与直接在原生 GPU 环境中运行多个任务的表现，并保持模型、资源配置和请求负载等测试条件一致。

Dynamo 官方性能测试反映的是不同部署方案的整体表现，不能将其中的吞吐差异全部归因于 HAMi 本身。[4][6]

### 从部署密度到每百万 Token 的成本

成本也要结合这份附表来算。

假设企业需要同时部署 16 个与实验配置相同的模型实例，按照每个模型独占一张 GPU 的方式，需要两台 8 卡服务器；采用实验中的共享部署方式，则可以在一台 8 卡服务器上承载这些模型。

对于需要长期维持多个模型在线的企业，这意味着在满足业务要求的前提下，有机会减少硬件资源投入。

但模型部署数量只是成本分析的一个维度。对于持续提供 AI 推理服务的企业，还需要关注每百万输出Token 的成本，结合服务器投入、实际 Token 吞吐、业务负载以及服务质量等因素综合计算。

当模型请求量较低，或者不同业务的负载高峰存在时间差时，共享部署有机会减少资源闲置。

随着负载增长，企业则需要重新评估共享部署下的吞吐、响应时延与资源投入，判断是否需要为部分模型分配独占 GPU，或者进一步扩充算力资源。

## 生产环境中，还需要考虑哪些因素？

### 故障隔离

性能与成本之外，多个模型共享 GPU 后，企业还需要了解单个模型实例发生异常时，故障可能影响的范围。

HAMi 保留各进程独立的 CUDA 上下文。在所测试的非法显存访问等故障场景中，其他健康进程仍能够继续运行。

在本次 GPU fractions 实验配置中，多个模型虽然分别拥有资源额度，但底层连接至同一个 MPS 服务进程（MPS Server）。

部分严重的同类错误可能通过共享服务影响同一 GPU 上的其他模型实例。 [7]

![HAMi 社区故障测试，数字表示两次测试中健康进程继续正确输出的次数，图源 \[6\]](/images/blog/nvidia-dynamo-gpu-sharing-hami/fault-isolation-zh.png "unnumbered-caption")

HAMi 社区的相关测试进一步展示了不同共享方式的故障表现：[6]

超额分配显存时，Native、HAMi 和 MPS v3 shared 三组的健康进程正常输出次数均为 2/2；在非法显存写入和计算过程中强制终止进程的测试中，Native 和 HAMi 仍为 2/2，MPS v3 shared 则为 0/2。

这就好比配电箱里各有各的断路器，一路故障时另一路还能工作。如果共用的总闸跳了，两路就都得停。

在生产环境中，如果企业在同一张 GPU 上部署多个面向不同业务的模型，单个服务异常时其他服务能否继续正常运行，是选择共享方案时需要考虑的问题。

**软件层面的故障隔离也存在适用边界。对于承担主备职责的模型副本，仍应考虑将其分散到部署至不同 GPU 或节点；对于具有严格租户隔离或硬件隔离要求的业务，可以进一步评估 MIG 或独占卡GPU 等方式。[7]**

### 资源观测

测试结果还需要放进日常运行中看，多个模型共享 GPU 后，企业和团队还需要了解每个模型实例申请了多少 GPU，源、实际用了多少，以及哪些服务的资源额度长期存在冗余。

HAMi 支持容器粒度的 GPU 资源额度与实际用量观测，为后续资源调整提供数据依据。

例如，某个模型服务申请了 8 GiB 显存，但长期实际使用量约为 2 GiB。在充分考虑峰值负载和运行安全余量后，运维团队就有依据调整其资源额度，为同卡其他服务释放可用空间。

在 MPS 环境中，部分监控工具可能将客户端进程的 GPU 用量归集至共享服务进程，需要结合相应的工具和接口进一步获取客户端信息。[8][9]

这也是选择共享方式时需要考虑的运维取舍。

## **适用场景与企业级管理方案**

**对于需要在 Kubernetes 环境中运行多个模型服务，希望分别限制资源、独立用量观测，并关注进程级故障隔离的团队，可以优先评估 HAMi。**

对于更加关注多个计算任务的并行执行效率，且能够接受相应故障影响范围的业务，也可以评估基于MPS 的 GPU fractions。[2][3]

在本文引用的官方文档版本中，GPU fractions 仍被标注为实验性方案，需要 NVIDIA r615 或更新版本的驱动，并依赖包含尚未合入上游改动的 KAI-Scheduler 和节点代理组件。

团队在引入生产环境之前，需要充分验证相关组件与现有集群的兼容性。[2][3]

随着 AI 应用不断丰富，企业 GPU 集群通常还需要同时承载在线推理、模型训练、微调和研发实验等不同类型的工作负载。

不同业务之间如何分配资源、关键服务如何获得优先保障、资源使用情况如何持续观测与调整，都是规模化部署过程中需要解决的问题。

基于 HAMi 开源底座，密瓜智能推出了 Dynamia HAMi 企业版，进一步提供面向企业生产环境的 GPU资源管理能力，包括：

- **GPU 资源池管理：** 根据不同业务与团队的需求划分资源使用范围。
- **任务优先级与抢占：** 在支持的 NVIDIA GPU 及版本上，协调不同优先级任务的资源使用，支持低优先级任务挂起及后续恢复。
- **Turbo 运行模式：** 面向有低延迟需求的业务场景，提供相应的运行性能优化能力。
- **动态 MIG 管理：** 在支持的设备及版本上，灵活管理硬件级切分实例，满足不同隔离需求。[10]

从单个模型的资源额度，到多个团队的使用规则，实际用量和服务表现都能成为调整依据。随着模型增加，企业可以据此安排资源与扩容，让共享部署持续服务于业务增长。

## 结语

NVIDIA Dynamo 的 GPU 共享最佳实践，展示了推理服务框架、推理引擎与 GPU 资源管理组件之间的协同方式。Dynamo 负责组织模型推理服务，vLLM 等推理引擎负责模型执行与推理效率优化，HAMi 则在底层提供细粒度的 GPU 资源分配、限制与观测能力。

对于正在建设多模型服务平台或规模化运营 AI 推理业务的团队，可以结合自身的模型特征、负载情况与成本目标，参考 NVIDIA Dynamo 官方指南，进一步验证 HAMi 在实际业务场景中的应用效果，也可以联系密瓜智能，进一步探讨适合自身业务场景的企业级 AI 基础设施解决方案。

## 参考资料

**[1] NVIDIA Dynamo 官方介绍**

[https://docs.nvidia.com/dynamo/latest/](https://docs.nvidia.com/dynamo/latest/)

**[2] NVIDIA Dynamo GPU 共享方式与适用场景**

[https://docs.nvidia.com/dynamo/dev/gpu-sharing/overview](https://docs.nvidia.com/dynamo/dev/gpu-sharing/overview)

**[3] NVIDIA Dynamo Kubernetes GPU 共享部署指南**

[https://docs.nvidia.com/dynamo/dev/gpu-sharing/set-up-gpu-sharing](https://docs.nvidia.com/dynamo/dev/gpu-sharing/set-up-gpu-sharing)

**[4] NVIDIA Dynamo 性能解读与每模型并发相同的整机吞吐附表**

[https://docs.nvidia.com/dynamo/many-model-serving/interpreting-gpu-sharing-results#appendix-node-throughput-at-equal-per-model-concurrency](https://docs.nvidia.com/dynamo/many-model-serving/interpreting-gpu-sharing-results#appendix-node-throughput-at-equal-per-model-concurrency)

**[5] NVIDIA Dynamo KAI + HAMi 实验部署**

[https://docs.nvidia.com/dynamo/many-model-serving/deploy-the-kai-ha-mi-experiment](https://docs.nvidia.com/dynamo/many-model-serving/deploy-the-kai-ha-mi-experiment)

**[6] HAMi 社区性能与故障隔离测试**

[https://project-hami.io/docs/userguide/nvidia-device/gpu-sharing-benchmarks](https://project-hami.io/docs/userguide/nvidia-device/gpu-sharing-benchmarks)

**[7] NVIDIA Dynamo 故障隔离测试与部署建议**

[https://docs.nvidia.com/dynamo/dev/gpu-sharing/fault-isolation](https://docs.nvidia.com/dynamo/dev/gpu-sharing/fault-isolation)

**[8] HAMi 可观测性与实时用量指标**

[https://project-hami.io/docs/core-concepts/observability](https://project-hami.io/docs/core-concepts/observability)

[https://project-hami.io/docs/userguide/monitoring/real-time-device-usage](https://project-hami.io/docs/userguide/monitoring/real-time-device-usage)

**[9] NVIDIA MPS 工具与接口说明**

[https://docs.nvidia.com/deploy/mps/latest/appendix-tools-and-interface-reference.html](https://docs.nvidia.com/deploy/mps/latest/appendix-tools-and-interface-reference.html)

**[10] Dynamia HAMi 企业版**

[https://dynamia.ai/zh/products/hami-enterprise](https://dynamia.ai/zh/products/hami-enterprise)
