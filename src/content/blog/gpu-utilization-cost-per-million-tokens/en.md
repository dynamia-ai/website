---
title: "Why GPU Utilization Can Mislead You: From 100% to Cost per Million Tokens"
date: "2026-12-10"
excerpt: "Starting with how GPU utilization is measured, this article examines common inference pitfalls involving high utilization, request queues and resource contention, then shows how inference metrics, resource allocation and cost per million qualified output tokens can provide a fuller view of GPU efficiency."
author: "Jimmy Song"
category: "Technical Deep Dive"
coverDisplay: "text"
tags: ["GPU Utilization", "AI Inference", "HAMi", "Token Cost", "GPU Monitoring"]
---

GPU utilization is often one of the first metrics we examine in the day-to-day operation of a GPU cluster. It is intuitive, easy to obtain and widely used on monitoring dashboards as an indicator of device activity.

Yet an AI inference service can produce situations like these:

- GPU utilization is already close to 100%, but users wait longer for the first word and the model does not generate noticeably more tokens per second.
- GPU utilization is not high, but new inference requests still have to queue.
- Overall cluster utilization looks healthy, while request latency keeps rising for some users.

These symptoms may stem from different layers, including GPU memory bandwidth, request queues and resource contention. If GPU utilization alone is used to decide whether capacity is sufficient or expansion is required, the real performance bottleneck can easily be missed.

For a cluster running AI inference services, three related questions actually matter:

- How much of the time is the GPU doing work?
- How much useful inference output does that time produce?
- How many resources and how much cost are required to deliver that output?

What we commonly call GPU utilization mainly answers the first question.

This article begins with the way GPU utilization is measured, then uses practical inference scenarios to explore how to evaluate GPU resource efficiency and how resource sharing, fine-grained scheduling and multidimensional monitoring can help manage GPU resources more effectively.

## 1. How Is GPU Utilization Actually Calculated?

Take NVIDIA's `nvidia-smi` as an example. The GPU-Util metric commonly shown there is obtained through NVML, the NVIDIA Management Library provided by the driver.

According to the NVML definition, GPU utilization is the percentage of time during the most recent sampling window in which at least one GPU kernel was executing.

A kernel can be understood simply as a compute program submitted to the GPU for execution.

Suppose a sampling window lasts one second and at least one kernel is executing for 0.8 seconds. GPU utilization is then 80%. Even if several kernels execute in parallel at the same moment, that interval is counted only once.

Depending on the device model, the NVML sampling window is typically between 1/6 of a second and one second.

![How a sampling window turns continuous or intermittent GPU activity into a percentage](/images/blog/gpu-utilization-cost-per-million-tokens/util-sampling-window-en.png "unnumbered-caption")

This also means that GPU-Util can reach or approach 100% when a kernel runs throughout the entire sampling window, even if that kernel uses only part of the GPU's compute resources.

A GPU-Util reading of 100% therefore does not by itself mean that:

- all compute units on the GPU are fully occupied;
- the GPU has reached its theoretical compute-performance limit;
- GPU memory bandwidth is fully utilized; or
- the current inference service has reached its maximum throughput.

The device's own sampling mechanism also differs from the way a monitoring system collects and aggregates data. A minute-level average may look perfectly stable even while resource contention and request latency appear at shorter time scales.

### Which Other GPU Metrics Are Worth Monitoring?

When DCGM Exporter is used to monitor NVIDIA GPUs, the following metrics can help provide a more complete view of device activity:

| Metric | What it primarily reflects |
| --- | --- |
| GPU-Util | The percentage of time during which the GPU executes a kernel |
| SM activity | The average percentage of time that active warps are present across the GPU's SMs |
| GPU memory-interface activity | The percentage of cycles with data-transfer activity on the memory interface |
| GPU memory read/write throughput | The rate at which the GPU actually reads and writes GPU memory data |
| GPU memory used | The amount of GPU memory in use |

An SM, or Streaming Multiprocessor, is a type of hardware unit in a GPU that executes parallel computations.

GPU memory-interface activity should not be treated as identical to actual GPU memory-bandwidth utilization. Determining whether memory bandwidth is approaching a performance limit also requires comparing the observed read and write rates with the device's bandwidth baseline.

Together, these metrics describe GPU activity from the perspectives of computation, data transfer and resource capacity. Combining them gives a more complete picture of how GPU resources are actually being used.

[NVIDIA NVML utilization definition](https://docs.nvidia.com/deploy/archive/R515/nvml-api/structnvmlUtilization__t.html) · [NVIDIA DCGM profiling metrics](https://docs.nvidia.com/datacenter/dcgm/latest/learn/modules/profiling.html)

## 2. When Can Utilization Give the Wrong Impression?

In AI inference, model efficiency is affected by compute capacity, GPU memory capacity, memory bandwidth, request concurrency, the inference engine and other factors.

Consider three common situations.

### 1. GPU Utilization Is High, but Token Output Does Not Increase

During the Decode stage, in which a large language model generates tokens step by step, the model usually has to read its weights and context cache repeatedly.

In some inference scenarios, particularly when GPU memory bandwidth is the main bottleneck, token-generation speed can remain constrained even if the GPU stays active.

GPU-Util may therefore remain high without a corresponding increase in inference throughput.

When diagnosing this situation, GPU memory read and write rates, SM activity and output tokens per second can help identify the current workload's performance bottleneck.

### 2. GPU Utilization Is Low, but New Requests Are Queuing

In long-context inference, the model uses a KV cache to store the Key and Value information associated with earlier tokens. As context length and the number of concurrent requests increase, the KV cache requires more GPU memory.

When the space available for the KV cache is insufficient, the inference engine may limit the number of requests processed simultaneously, causing new requests to wait in a queue.

CPU tokenization, data preparation and other stages can also limit inference efficiency.

In this situation, queueing time, KV-cache utilization and time to first token often provide more direct diagnostic signals.

GPU idle time during a business trough may, of course, be normal reserved capacity. Whether those resources can be shared or reclaimed requires considering workload behavior during peak periods as well.

### 3. Averages Look Healthy, but Latency Is Rising for Some Services

When several inference services share one GPU, different workloads may use hardware resources such as compute units and GPU memory bandwidth at the same time.

Even when overall GPU utilization remains stable, the actual performance of individual services can vary considerably. For example, the token-output rate of one model may fluctuate as the load on another model changes.

In a shared-GPU environment, it is therefore important to monitor not only the device's overall state, but also the performance of individual models, tenants and service replicas.

Two inference metrics deserve particular attention:

- **TTFT (Time to First Token):** the time from submitting a request until the first output token is received.
- **ITL (Inter-Token Latency):** the interval between consecutive output tokens.

Percentiles such as P95 can help reveal whether slower requests are affected by resource contention. Those results can then be correlated with monitoring data from the corresponding GPU to locate the problem.

## 3. Which Layer of Efficiency Can HAMi Improve?

Suppose a cluster hosts two model services with relatively low traffic. Because the platform allocates whole GPUs, each service occupies a separate GPU.

If the weights and caches of both models can fit in the memory of one GPU, and the shared system can still meet each service's performance requirements at peak load, the services are candidates for sharing that GPU.

In a hardware environment that supports the required sharing capabilities, HAMi enables Kubernetes to assign GPU memory and compute shares according to workload requirements, allowing compatible workloads to run on the same GPU.

The GPU that was previously occupied by the second service can then be used for another model or development task, or the node can potentially be scaled down when cluster capacity permits.

This primarily improves resource-allocation efficiency at the cluster layer. Actual inference performance after consolidation still has to be validated through application monitoring and load testing.

To evaluate the effect of resource sharing more fully, monitoring for a GPU inference service can be divided into three layers.

![Examining device, resource-allocation and inference-application metrics together](/images/blog/gpu-utilization-cost-per-million-tokens/metric-layers-en.png "unnumbered-caption")

**Device layer: how the GPU is actually running**

Tools such as DCGM Exporter expose device metrics including GPU utilization, SM activity, memory usage, power consumption and temperature, providing a view of the underlying hardware.

**Resource-allocation layer: how GPU resources are assigned**

Resource-management components such as HAMi show the GPU memory and compute shares assigned to different workloads and how a single GPU is shared, revealing how cluster resources are allocated and used.

**Inference-application layer: the service that users actually receive**

Metrics from inference engines such as vLLM show request queues, token throughput, time to first token, inter-token latency and KV-cache utilization, helping evaluate the service's actual behavior.

Prometheus, Grafana and similar monitoring tools can correlate these three layers in a common time window using identifiers such as GPU UUID, Pod and Namespace.

After two model services are placed on the same GPU, for example, operators can examine whether:

- the GPU resource that was previously occupied has actually been released;
- GPU memory bandwidth and compute resources on the shared GPU show obvious contention;
- throughput or tail latency for either model has been affected; and
- service performance still meets requirements when business peaks overlap.

Batching efficiency, KV-cache management, request routing and similar concerns still have to be optimized through capabilities in the inference engine and service layer.

In production, GPU resource management and inference-service optimization must work together to evaluate and improve overall cluster resource efficiency more accurately.

[HAMi community lab: run vLLM on a shared GPU](https://project-hami.io/tutorials/labs/hami-vllm) · [vLLM production metrics](https://docs.vllm.ai/en/latest/usage/metrics/)

## 4. From GPU Utilization to Cost per Million Tokens

For an online AI inference service, improving GPU resource efficiency ultimately produces one of two outcomes:

The same GPU investment delivers more tokens that meet service requirements, or the same service capability is maintained with fewer GPU resources.

Alongside GPU utilization, we can therefore introduce a metric more closely tied to the actual output of the inference service: **GPU cost per million qualified output tokens.**

It is calculated as follows:

**GPU cost per million qualified output tokens = GPU cost borne by the service over the same period ÷ number of qualified output tokens × 1,000,000**

Here, a “qualified output token” can be defined as an output token ultimately delivered to the user by a successfully completed request that also meets the agreed latency target.

GPU cost generated by failed requests, retries and requests that were not effectively delivered still counts. Idle resources and capacity reserved for business peaks must also be included as long as they continue to incur cost.

Consider a hypothetical example:

Each GPU costs USD 3 per hour. If two GPUs deliver two million qualified output tokens in one hour, GPU cost is USD 3 per million tokens.

If sharing reduces the requirement to one GPU and that GPU still delivers two million qualified tokens in one hour, the cost falls to USD 1.50 per million.

But if resource contention means that only 800,000 tokens come from requests completed on time, the cost rises to USD 3.75 per million.

The same reduction of one GPU can therefore produce very different results depending on how much qualified output remains after consolidation.

### How Can Different Approaches Be Compared More Accurately?

To make test results comparable, evaluations of different resource-allocation approaches should keep the following conditions as consistent as possible:

- the model and output-quality requirements;
- request traffic and concurrent-load characteristics;
- the distributions of input- and output-token lengths;
- TTFT, ITL and error-rate requirements; and
- GPU cost and the method used to allocate the cost of shared resources.

Input tokens also consume compute resources and must therefore be recorded. If a business prices input and output tokens separately, the corresponding metrics can be tracked separately and the method of cost allocation made explicit.

In a cloud environment, releasing a GPU does not usually reduce the bill while the node continues to run. The actual charge may fall only after the node is scaled down or terminated.

In an owned GPU cluster, released resources can instead host other workloads, increase the service capacity of existing infrastructure or, to some extent, defer additional GPU purchases.

A complete inference-service cost calculation should also include CPU, host, network, operations and other related expenses.

## 5. Summary

GPU utilization is an important indicator of device activity. In AI inference, however, resource-allocation methods, model behavior and actual service quality must also be considered to form a more complete assessment of GPU efficiency.

Use GPU-Util to see when the device is active, use HAMi's allocation view to identify workloads that can be consolidated, use inference metrics to validate the user experience and finally evaluate the result through cost per million qualified output tokens.

For an online model service, the goal is to maximize the number of qualified tokens each dollar buys while meeting latency, success-rate and quality requirements.
