---
title: "Kubernetes v1.38 Is Out: How Far Has GPU Resource Management Come?"
date: "2026-12-17"
excerpt: "This article reviews Kubernetes v1.38 advances in Dynamic Resource Allocation and workload-aware scheduling, and uses HAMi-DRA and HAMi-core to explain how GPU resource management is evolving from allocation to runtime enforcement."
author: "HAMi 社区"
category: "Technical Deep Dive"
coverDisplay: "text"
tags: ["Kubernetes", "DRA", "HAMi", "GPU Scheduling", "Workload-aware Scheduling"]
---

**On December 16, 2026, Kubernetes v1.38 was officially released under the theme “The Lotus of the Heart.”**

The release contains 69 enhancements: 12 graduated to Stable, 28 to Beta and 29 to Alpha.

Of the 12 enhancements that reached Stable, three are directly related to Dynamic Resource Allocation (DRA). At the same time, Kubernetes continues to advance workload-aware scheduling by bringing capabilities such as gang scheduling and topology awareness further into Job and Deployment.

## 1. What Are the Key Updates in v1.38?

The official release announcement highlights five groups of updates.

- **Pod-level resource management (Stable):** Set Pod-level resource budgets and resize CPU and memory allocations in place.
- **DRA partitionable devices (Stable):** Workloads can request either a whole device or one of its partitions.
- **kubectl streaming communication (Stable):** Commands such as exec and port-forward prefer WebSocket.
- **Workload-aware scheduling (Beta):** Declare gang-scheduling and network-topology requirements directly in a Job.
- **Dynamic Pods (Alpha):** Eligible Linux Pods can add or remove regular containers and some local ephemeral volumes while running.

Related link: [https://kubernetes.io/blog/2026/12/16/kubernetes-v1-38-release/](https://kubernetes.io/blog/2026/12/16/kubernetes-v1-38-release/)

## 2. Which Changes Matter to HAMi?

For the HAMi community, which has long focused on GPU sharing and heterogeneous resource scheduling, the progress in DRA and workload-aware scheduling in Kubernetes v1.38 is especially relevant.

These technologies address two different layers of GPU resource management. **Dynamic Resource Allocation (DRA)** affects how GPU memory, compute and hardware partitions are assigned, while **workload-aware scheduling** determines how multiple Pods in distributed training and inference services are deployed together.

### Three DRA Enhancements Graduate to Stable

The core DRA API already reached Stable in Kubernetes v1.34, providing a unified mechanism for describing and requesting heterogeneous devices such as GPUs and NPUs.

With DRA, device drivers can publish device information through `ResourceSlice`, while workloads declare resource requirements through `ResourceClaim`.

Kubernetes has continued to build on this foundation with capabilities for device sharing, hardware partitioning and device readiness management.

**In v1.38, the following three features, which entered Beta in v1.36, have officially graduated to Stable.**

- **Consumable Capacity**

Multiple workloads can request part of the same device through their own independent `ResourceClaim`, even when they come from different namespaces. The scheduler accounts for allocated resources and ensures that the total does not exceed the capacity declared for the device.

- **Partitionable Devices**

Device drivers can describe multiple partitioning schemes for the same physical device to Kubernetes. The scheduler uses shared counters to identify resource conflicts between partitions and avoids allocating overlapping partitions at the same time. One use case listed by the project is the on-demand creation of NVIDIA MIG instances.

- **Device Binding Conditions**

The scheduler can wait for external infrastructure to finish preparing a device before binding a Pod to a node. If preparation fails, the scheduler can undo the resource allocation and schedule the Pod again.

### Workload-aware Scheduling Expands Further

Beyond device resource management, Kubernetes v1.38 also advances scheduling for AI workloads in several ways.

Traditional Kubernetes scheduling makes decisions primarily for individual Pods. Distributed training and multi-node inference, however, usually require multiple Pods to run together and impose requirements on resource quantity, placement and network topology.

To meet these needs, Kubernetes has continued to advance workload-aware scheduling. In v1.37, gang scheduling and workload-aware preemption had already entered Beta.

**Building on that work, v1.38 further improves topology-aware scheduling and advances native integration of workload-aware scheduling with Job and Deployment.**

#### Topology-aware Scheduling Integration with Job

Users can declare scheduling requirements directly through the Job `spec.scheduling` field, including the minimum number of Pods needed for gang scheduling and the network-topology constraints those Pods must satisfy.

The CompositePodGroup API can also coordinate scheduling relationships across multiple groups of Pods, further supporting the deployment requirements of complex distributed workloads.

#### Deployment: Native Workload-aware Scheduling

Kubernetes v1.38 introduces native integration with Deployment for the first time.

Users can declare gang-scheduling and topology-placement requirements directly through the `spec.scheduling` field. The Deployment and ReplicaSet controllers then manage the lifecycle of Workload and PodGroup resources automatically.

This update extends coverage to long-running online inference scenarios such as multi-GPU model serving and prefill/decode disaggregation.

The feature is currently still Alpha. When gang scheduling is enabled, only the `Recreate` update strategy is supported; rolling updates are not yet available.

### Version Comparison of GPU Resource Management Features

Overall, the three DRA enhancements in Kubernetes v1.38 have all reached Stable, while workload-aware scheduling capabilities remain at different stages of maturity.

The table below summarizes how these features changed in maturity between v1.37 and v1.38 and whether they are enabled by default in v1.38.

![Version comparison of GPU resource management features in Kubernetes v1.37 and v1.38](/images/blog/kubernetes-v1-38-gpu-resource-management/dra-feature-status-en.png "no-caption")

Although the three DRA features are enabled by default, using them still requires support from the corresponding device driver. Workload-aware scheduling features currently still need to be enabled manually.

Reference: [Kubernetes Feature Gates documentation](https://kubernetes.io/docs/reference/command-line-tools-reference/feature-gates/?utm_source=chatgpt.com)

## 3. What Kubernetes v1.38 Shows About the Evolution of GPU Resource Management

Looking back at recent Kubernetes releases, support for AI workloads is clearly deepening in two directions.

On one hand, device resources can be described and allocated at increasingly fine granularity. On the other, the scheduler is expanding its scope from individual Pods to entire workloads.

Together, these changes offer a new perspective on how GPU resource management may evolve.

### Heterogeneous Device Resource APIs Are Becoming Standardized

From the core DRA API reaching Stable in v1.34 to Consumable Capacity, Partitionable Devices and Device Binding Conditions becoming Stable in v1.38, Kubernetes is gradually completing a general resource-management mechanism for heterogeneous devices.

Device vendors and resource-management projects can use a unified API to describe device properties, allocatable capacity, hardware partitions and readiness conditions, allowing the Kubernetes scheduler to match and allocate resources.

GPUs and NPUs from different vendors still differ in hardware architecture, driver interfaces and resource-isolation mechanisms. After the scheduler allocates resources, enforcing those limits accurately while a container is running still requires corresponding hardware and software mechanisms.

In the NVIDIA GPU-sharing solution provided by HAMi-DRA, for example, the Kubernetes scheduler accounts for and allocates resource shares, while HAMi-core enforces GPU memory and compute limits during container execution.

![How Kubernetes DRA and HAMi-core work together to allocate and enforce GPU resources](/images/blog/kubernetes-v1-38-gpu-resource-management/hami-dra-architecture-en.png "no-caption")

**As upstream resource-management interfaces mature, heterogeneous-device adaptation, runtime resource isolation and performance assurance in sharing scenarios will remain important technical directions in GPU resource management.**

### GPU Scheduling Is Extending to Entire Workloads

As distributed training and multi-node inference become more common, GPU communication efficiency and task coordination increasingly affect overall workload performance.

Against this background, GPU scheduling must consider resource constraints at multiple levels.

- **At the cluster level**, it must determine whether multiple Pods can be scheduled together and whether their nodes meet network-topology requirements.
- **At the node level**, it must consider GPU interconnects and NUMA affinity between CPUs and GPUs.

Kubernetes v1.38 advances topology-aware scheduling to Beta, further improving cluster-level workload scheduling.

Within a node, HAMi has also continued to improve topology awareness. For example, the NUMA Refit mechanism introduced in HAMi v2.11 further coordinates GPU device allocation with CPU NUMA affinity requirements.

**In the future, combining cluster-level workload scheduling with device allocation inside a node will be an important challenge in improving the efficiency of distributed AI workloads.**

### Online Inference Is Driving the Evolution of Kubernetes Scheduling

Gang scheduling and topology awareness were previously used more often for distributed training and high-performance computing.

As large-model inference increasingly adopts multi-node, multi-GPU deployments and architectures such as prefill/decode disaggregation, online inference services are placing higher demands on resource ratios, communication efficiency and coordinated scheduling across multiple compute components.

Kubernetes v1.38 introduces native Deployment support for workload-aware scheduling for the first time. The official release announcement also specifically mentions multi-GPU model serving and prefill/decode disaggregation.

Compared with one-off training jobs, long-running inference services must also handle changes in request volume, model-version updates and service availability.

When gang scheduling is enabled for Deployment, only the Recreate strategy is currently supported. There is still room to improve rolling updates, elastic scaling and service continuity while satisfying coordinated scheduling requirements across multiple replicas.

**As online inference continues to grow, scheduling optimization around service latency, throughput, resource elasticity and compute cost will remain an important area for AI infrastructure.**

**References**

- [Official Kubernetes v1.38 release announcement](https://kubernetes.io/blog/2026/12/16/kubernetes-v1-38-release/?utm_source=chatgpt.com)
- [Kubernetes v1.37 progress in workload-aware scheduling](https://kubernetes.io/blog/2026/09/08/kubernetes-v1-37-advancing-workload-aware-scheduling/?utm_source=chatgpt.com)
- [HAMi Device Plugin and DRA](https://project-hami.io/zh/docs/core-concepts/device-plugin-and-dra?utm_source=chatgpt.com)
- [HAMi v2.11.0 release notes](https://project-hami.io/blog/hami-v2-11-0-release)
