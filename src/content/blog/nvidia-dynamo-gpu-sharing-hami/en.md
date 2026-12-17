---
title: "Why Does NVIDIA's GPU-Sharing Guide Include HAMi?"
date: "2026-12-17"
excerpt: "Drawing on NVIDIA Dynamo's GPU-sharing guide, deployment examples and benchmark data, this article explains how HAMi integrates into multi-model sharing scenarios and examines deployment density, throughput, fault isolation, resource observability and service cost."
author: "Dynamia"
category: "Technical Deep Dive"
coverDisplay: "text"
tags: ["NVIDIA Dynamo", "HAMi", "GPU Sharing", "KAI-Scheduler", "AI Inference"]
---

### **TL;DR**

**1.** NVIDIA Dynamo's GPU-sharing guide introduces four approaches—Time-Slicing, HAMi, MPS and MIG—and provides Kubernetes deployment guides for HAMi and MPS-based GPU fractions. This article focuses on how HAMi is integrated and which scenarios it suits.

**2.** Performance data must be read together with the test conditions. At the same concurrency per model instance, KAI + HAMi hosted twice as many model instances with the same number of GPUs and delivered 80%–91% of the whole-node throughput of the dedicated-GPU setup.

> HAMi itself adds only 1.1% latency in the enterprise edition and 2.1% in the open-source edition.

**3.** Throughput is not the only selection criterion. Model deployment density, fault isolation, resource observability and service cost also matter. If a business needs many models to remain online and wants to manage their resource usage separately, HAMi is worth evaluating.

## Why Does Dynamo Need GPU Sharing?

Dynamo is an open-source inference framework widely used in NVIDIA production environments and officially recommended by NVIDIA. It works with inference engines such as vLLM and SGLang to provide request routing, cache management, prefill/decode disaggregation and elastic scaling, helping teams organize and operate model-inference services.[1]

As models continue to grow, multi-GPU, multi-node and even supernode deployments are becoming increasingly common.

This naturally raises a question for teams using Dynamo: **if a model no longer fits on a single GPU, why study GPU partitioning?**

The reason is that Dynamo also focuses on deployment efficiency and total cost of ownership (TCO) for smaller models.

That reflects the way enterprise model services are actually structured.

An AI application often involves multiple models: fine-tuned models deployed for different customers, auxiliary models that handle embedding and safety checks alongside a primary model, and groups of models that perform different tasks within the same business system. Any of these may use only part of a GPU.

Their resource requirements, request rates and load patterns differ. Some models need a dedicated GPU or even coordinated multi-GPU computation. Others need only a certain amount of GPU memory and compute. Still others must remain online continuously even though their traffic has pronounced peaks and valleys.

If every model receives a dedicated GPU, underused capacity cannot serve other workloads, leaving the remaining resources idle as well.

For these requirements, the Dynamo documentation describes four GPU-sharing approaches: native Time-Slicing, HAMi, MPS and MIG. It also provides Kubernetes deployment paths, configuration examples and performance-test materials for MPS-based GPU fractions and the recommended HAMi approach.[2][3][4][5]

**HAMi was initiated and continues to be advanced under the leadership of Dynamia, giving Dynamo users fine-grained GPU resource allocation and management. The official deployment guide also gives existing Dynamo users a practical integration path to follow.**[3]

Next, we use the official deployment example and test data to examine how this combination behaves in practice, which models are suitable for it and whether sharing a GPU can meet business requirements.[3]

## Best Practices for Using HAMi with Dynamo?

In the official deployment example, two Qwen3-4B model instances are deployed separately. Each has its own service endpoint, while both share the same underlying GPU.

In this architecture, Dynamo organizes the model-inference service, vLLM executes inference, processes requests and generates tokens, and HAMi allocates GPU resources and enforces the resource limits of each model instance at runtime.

During deployment, users can declare the required GPU memory and compute quotas in the model deployment configuration. The official example assigns each instance 20,000 MiB of GPU memory and a 50% compute limit.

HAMi places model instances according to available GPU resources and then uses HAMi-core to enforce the corresponding limits at runtime. The two instances can be deployed separately, receive requests independently and share the GPU according to their own resource quotas. The official guide describes the installation, configuration and verification steps in detail.[3]

Teams already using KAI-Scheduler can also combine KAI and HAMi for GPU sharing: KAI handles scheduling, while HAMi enforces runtime resource limits. The NVIDIA Dynamo performance test discussed below uses exactly this combination.[5]

## What Happens to Performance and Cost After Sharing?

GPU sharing can increase model deployment density, but simply knowing that one GPU can run more models is not enough for an enterprise.

With the same hardware investment, how many requests can the system process and how many tokens can it generate? After several models share a GPU, can service response times still meet business requirements? Together, these indicators determine the practical value of shared deployment.

Dynamo's performance appendix shows changes in model capacity and whole-node throughput, while its fault tests add the operating boundaries of the different sharing approaches.

### How Many Models Can the Same GPU Resources Host?

NVIDIA Dynamo's official performance test compares different model-deployment approaches on the same eight-GPU server.

The test uses eight NVIDIA A100 40 GB GPUs and the Qwen3-4B model. The full-GPU group runs eight instances, while each of the two sharing configurations runs 16. Every request has 2,048 input tokens and 256 output tokens, with prefix-cache reuse between requests disabled.

In the official performance appendix, all three deployment approaches use the same concurrency per model instance. Because each sharing group runs twice as many model instances, the node also handles twice as many concurrent requests.[4]

![Whole-node throughput at equal concurrency per model, redrawn from the Dynamo appendix; data source \[4\]](/images/blog/nvidia-dynamo-gpu-sharing-hami/dynamo-throughput-en.png "unnumbered-caption")

At a concurrency of one per model instance, for example, the full-GPU group generates 891 tokens per second, KAI + HAMi generates 809 and GPU fractions generates 1,155.

Across the appendix, KAI + HAMi hosts twice as many model instances while delivering approximately 80%–91% of the whole-node throughput of the full-GPU deployment.[4]

**For models that must remain online but have relatively limited actual load, sharing can increase the number of models an existing GPU cluster can host in exchange for some throughput. Response times at peak load must still meet business requirements.**

### How Should the Performance Differences Between Sharing Approaches Be Interpreted?

In this KAI + HAMi experiment, only GPU memory is limited, while the CUDA driver time-slices compute tasks from multiple model instances. GPU fractions, by contrast, uses MPS so that compute tasks from different models can execute concurrently on the GPU.

The performance differences in the official test therefore reflect the combined effects of the GPU-sharing mechanism, compute-execution model and model-deployment configuration.[2][4][5]

To measure the additional runtime overhead introduced by HAMi itself, HAMi should be compared with multiple tasks running directly in a native GPU environment under the same time-sharing mechanism, while keeping the model, resource configuration and request load consistent.

Dynamo's official performance test reflects the overall performance of different deployment approaches. Its throughput differences cannot be attributed entirely to HAMi itself.[4][6]

### From Deployment Density to Cost per Million Tokens

Cost must also be calculated in the context of this appendix.

Suppose an enterprise needs to deploy 16 model instances that match the experimental configuration. Giving each model a dedicated GPU would require two eight-GPU servers. The shared setup used in the experiment can host the same models on one eight-GPU server.

For organizations that need many models to remain online over the long term, this creates an opportunity to reduce hardware investment while meeting business requirements.

Model count is only one dimension of cost analysis, however. Enterprises that provide continuous AI inference services must also examine cost per million output tokens, combining server investment, actual token throughput, business load and service quality.

When model request rates are low or workload peaks occur at different times, sharing can reduce idle capacity.

As load grows, teams must reassess throughput, response latency and resource investment under sharing, then decide whether some models need dedicated GPUs or whether additional compute capacity is required.

## What Else Must Be Considered in Production?

### Fault Isolation

Beyond performance and cost, when several models share a GPU, an enterprise must understand how far a failure in one model instance can spread.

HAMi preserves a separate CUDA context for each process. In the tested failure scenarios, including illegal GPU memory access, other healthy processes were able to continue running.

In the GPU fractions configuration used by this experiment, models have separate resource quotas but connect to the same underlying MPS service process (MPS Server).

Some severe errors of this kind can affect other model instances on the same GPU through the shared service.[7]

![HAMi community fault tests; the numbers show how many times healthy processes continued to produce correct output in two trials; source \[6\]](/images/blog/nvidia-dynamo-gpu-sharing-hami/fault-isolation-en.png "unnumbered-caption")

Related HAMi community tests further illustrate the failure behavior of different sharing approaches:[6]

When GPU memory was overallocated, healthy processes in the Native, HAMi and MPS v3 shared groups all produced correct output in 2/2 trials. In tests involving illegal GPU memory writes and forcibly terminating a process during computation, Native and HAMi still achieved 2/2, while MPS v3 shared achieved 0/2.

This is similar to each circuit in an electrical panel having its own breaker: if one circuit fails, the other can continue working. If a shared main breaker trips, both circuits stop.

In production, when an enterprise deploys models for different business services on the same GPU, whether the other services can continue after one fails is an important factor in selecting a sharing approach.

**Software-level fault isolation also has limits. Model replicas that serve primary and standby roles should still be spread across different GPUs or nodes. Workloads with strict tenant-isolation or hardware-isolation requirements can further evaluate MIG or dedicated GPUs.[7]**

### Resource Observability

Test results must also be considered in day-to-day operations. After several models begin sharing a GPU, enterprises and teams need to know how many GPU resources each model instance requested, how many it actually used and which services carry persistently redundant quotas.

HAMi supports container-level observation of GPU resource quotas and actual usage, providing data for later resource adjustments.

For example, a model service may request 8 GiB of GPU memory but use only about 2 GiB over the long term. After allowing for peak load and an appropriate operational safety margin, the operations team has evidence for reducing its quota and releasing capacity for other services on the same GPU.

In an MPS environment, some monitoring tools may attribute client processes' GPU usage to the shared service process, requiring corresponding tools and interfaces to obtain client-level information.[8][9]

This is another operational trade-off to consider when selecting a sharing approach.

## **Applicable Scenarios and Enterprise Management**

**Teams that need to run multiple model services in Kubernetes, limit their resources separately, observe usage independently and retain process-level fault isolation can prioritize evaluating HAMi.**

Workloads that place greater emphasis on concurrent execution efficiency across multiple compute tasks and can accept the corresponding failure scope can also evaluate MPS-based GPU fractions.[2][3]

In the version of the official documentation cited here, GPU fractions is still marked experimental. It requires NVIDIA driver r615 or later and depends on KAI-Scheduler and node-agent components that include changes not yet merged upstream.

Teams should thoroughly validate the compatibility of these components with their existing clusters before introducing them into production.[2][3]

As AI applications expand, enterprise GPU clusters often need to run online inference, model training, fine-tuning and R&D experiments at the same time.

How resources are allocated across workloads, how critical services receive priority protection and how resource usage is continuously observed and adjusted all become challenges in large-scale deployment.

Built on the HAMi open-source foundation, Dynamia offers Dynamia Enterprise for HAMi, providing additional GPU resource-management capabilities for enterprise production environments, including:

- **GPU resource-pool management:** Define resource-use boundaries for different businesses and teams.
- **Task priority and preemption:** On supported NVIDIA GPUs and software versions, coordinate resource usage across tasks with different priorities, including suspending lower-priority tasks and resuming them later.
- **Turbo operating mode:** Provide runtime performance optimization for business scenarios that require low latency.
- **Dynamic MIG management:** Flexibly manage hardware-partitioned instances on supported devices and versions to meet different isolation requirements.[10]

From the quota of a single model to the usage rules of multiple teams, actual utilization and service performance can guide adjustments. As the number of models grows, enterprises can use this information to plan resources and expansion so that shared deployment continues to support business growth.

## Conclusion

NVIDIA Dynamo's GPU-sharing best practices demonstrate how an inference-service framework, inference engines and GPU resource-management components can work together. Dynamo organizes model-inference services; inference engines such as vLLM execute models and optimize inference efficiency; and HAMi provides fine-grained GPU resource allocation, enforcement and observability underneath them.

Teams building multi-model service platforms or operating AI inference at scale can combine their model characteristics, load patterns and cost targets with NVIDIA Dynamo's official guidance to further validate HAMi in real business scenarios. They can also contact Dynamia to discuss enterprise AI infrastructure solutions suited to their own requirements.

## References

**[1] NVIDIA Dynamo overview**

[https://docs.nvidia.com/dynamo/latest/](https://docs.nvidia.com/dynamo/latest/)

**[2] NVIDIA Dynamo GPU-sharing approaches and use cases**

[https://docs.nvidia.com/dynamo/dev/gpu-sharing/overview](https://docs.nvidia.com/dynamo/dev/gpu-sharing/overview)

**[3] NVIDIA Dynamo Kubernetes GPU-sharing deployment guide**

[https://docs.nvidia.com/dynamo/dev/gpu-sharing/set-up-gpu-sharing](https://docs.nvidia.com/dynamo/dev/gpu-sharing/set-up-gpu-sharing)

**[4] NVIDIA Dynamo performance interpretation and whole-node throughput appendix at equal per-model concurrency**

[https://docs.nvidia.com/dynamo/many-model-serving/interpreting-gpu-sharing-results#appendix-node-throughput-at-equal-per-model-concurrency](https://docs.nvidia.com/dynamo/many-model-serving/interpreting-gpu-sharing-results#appendix-node-throughput-at-equal-per-model-concurrency)

**[5] NVIDIA Dynamo KAI + HAMi experimental deployment**

[https://docs.nvidia.com/dynamo/many-model-serving/deploy-the-kai-ha-mi-experiment](https://docs.nvidia.com/dynamo/many-model-serving/deploy-the-kai-ha-mi-experiment)

**[6] HAMi community performance and fault-isolation tests**

[https://project-hami.io/docs/userguide/nvidia-device/gpu-sharing-benchmarks](https://project-hami.io/docs/userguide/nvidia-device/gpu-sharing-benchmarks)

**[7] NVIDIA Dynamo fault-isolation tests and deployment guidance**

[https://docs.nvidia.com/dynamo/dev/gpu-sharing/fault-isolation](https://docs.nvidia.com/dynamo/dev/gpu-sharing/fault-isolation)

**[8] HAMi observability and real-time usage metrics**

[https://project-hami.io/docs/core-concepts/observability](https://project-hami.io/docs/core-concepts/observability)

[https://project-hami.io/docs/userguide/monitoring/real-time-device-usage](https://project-hami.io/docs/userguide/monitoring/real-time-device-usage)

**[9] NVIDIA MPS tools and interface reference**

[https://docs.nvidia.com/deploy/mps/latest/appendix-tools-and-interface-reference.html](https://docs.nvidia.com/deploy/mps/latest/appendix-tools-and-interface-reference.html)

**[10] Dynamia Enterprise for HAMi**

[https://dynamia.ai/zh/products/hami-enterprise](https://dynamia.ai/zh/products/hami-enterprise)
