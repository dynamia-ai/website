---
title: "Dynamia Case Study | Award-Winning Financial Services Practice at Nearly 10,000 Accelerators: How HAMi Manages Heterogeneous Compute"
date: "2026-12-01"
excerpt: "China Merchants Bank uses Kubernetes and HAMi to manage nearly 10,000 heterogeneous accelerators, bringing 99% of its resources onto one platform, raising average GPU utilization from 35% to more than 60%, and validating fine-grained sharing and topology-aware scheduling in an award-winning deployment."
author: "Dynamia"
category: "Case Study"
coverDisplay: "text"
tags: ["HAMi", "China Merchants Bank", "CNCF", "Heterogeneous Compute", "GPU Sharing", "Topology-Aware Scheduling"]
---

**During the keynote at this year's KubeCon China, the Cloud Native Computing Foundation (CNCF) announced the winner of its Reference Architecture Award and the champion of its End User Case Study Competition.**

**China Merchants Bank won both awards for its production practice in unified management of heterogeneous compute at the scale of nearly 10,000 accelerators and an integrated training-and-inference platform.**

In the award announcement, CNCF CTO Chris Aniszczyk noted that the bank's practice demonstrates how an open, composable architecture built with open source projects can deliver measurable efficiency gains at scale.

According to the official case materials published by CNCF, China Merchants Bank now manages 99% of its accelerator resources through a unified platform. Nearly 10,000 heterogeneous accelerators support training, model fine-tuning, online inference and other workloads in one environment.

With this approach, average GPU utilization increased from 35% to more than 60%. Under comparable model and service conditions, inference cost per million tokens fell by more than 60%.

As AI becomes more deeply embedded in financial services, enterprise AI platforms must support an increasingly diverse range of workloads.

Large-scale model training, model fine-tuning, online inference and internal AI applications all place different demands on compute performance, capacity and scheduling.

At the same time, enterprise AI accelerators often come from different vendors, with different hardware architectures, drivers and resource-management approaches.

**Achieving unified management and appropriate allocation of heterogeneous compute on existing hardware—while keeping training and inference workloads stable—has become an important problem for enterprise AI infrastructure.**

To support growing business demand, China Merchants Bank combined its existing hardware environment with Kubernetes and HAMi to build a unified AI compute management and scheduling platform.

Within this system, HAMi—the open source project initiated and continuously maintained by Dynamia—provides heterogeneous device management and compute allocation for the integrated training-and-inference platform.

Dynamia's engineering team continues to collaborate with China Merchants Bank, jointly validating device integration, resource sharing and scheduling capabilities in the bank's real environment.

## What Makes Managing Multi-Vendor Accelerators Difficult?

For a bank's AI platform, compute management means more than simply connecting devices to a cluster. It must also account for the resource needs of different businesses and differences in the underlying hardware.

As its business developed, China Merchants Bank gradually introduced several types of AI accelerators. Because these devices are managed differently, the platform faced three main challenges in production:

- **Fragmented resource management:**

  Each vendor provides its own device plugins, software stack and management tools. If every device type requires a separate Kubernetes cluster, the platform must maintain multiple scheduling policies, monitoring systems and operations processes, increasing management overhead.

- **Training workloads are sensitive to hardware topology:**

  Some training nodes use high-speed interconnects across multiple chips. The physical connections between those chips affect workload efficiency. If the scheduler does not understand the underlying topology, it may place a workload in an unsuitable location, increasing communication overhead and potentially causing driver failures.

- **Inflexible allocation wastes resources:**

  Inference, model fine-tuning, development and testing often do not require a complete GPU or NPU. Whole-device allocation can leave a workload using only part of a device while occupying all of it for long periods.

To address these problems, China Merchants Bank and Dynamia have continued to collaborate around domestic device integration, NPU partitioning and supernode workload scheduling, guided by real production requirements.

Dynamia's engineers worked directly with the bank's projects to understand the integration requirements and operating environments of devices from different vendors, then used HAMi to advance solution design and feature adaptation. China Merchants Bank provided devices and validation environments. Together, the teams tested the compatibility, stability and usability of community implementations, brought production issues and user feedback back to the community, and continued improving the relevant capabilities.

**By combining requirements, development and joint validation, the two teams have accumulated reusable experience in device integration and validation, creating a reference for adding more accelerators in the future.**

China Merchants Bank needed more than a tool that could allocate GPU resources. It needed a compute-management system that could manage different device types in one place, understand the underlying hardware topology and allocate resources flexibly according to workload requirements.

## Introducing HAMi to Build a Unified Compute Platform

To solve these problems, China Merchants Bank introduced HAMi into its existing Kubernetes technology stack, integrating heterogeneous resource management, device scheduling and fine-grained resource sharing into a single platform.

At a high level, the platform has three layers:

- **Business service layer:** Supports large-scale model training, AI inference services, model fine-tuning and internal AI applications.
- **HAMi scheduling layer:** Provides heterogeneous resource pooling, topology-aware scheduling, GPU/NPU resource sharing and abstraction across devices from multiple vendors.
- **Infrastructure layer:** Connects AI accelerators from different vendors, multi-node clusters and high-speed interconnects.

With this architecture, business teams can continue requesting compute through familiar Kubernetes workflows, while HAMi manages and allocates different devices underneath.

The platform does not have to rebuild an independent resource-management system whenever a new hardware type is introduced, leaving room to add more accelerators later.

![HAMi manages multiple types of compute in one platform for model training, online inference, model fine-tuning and AI applications](/images/blog/cmb-award-winning-hami-case-study/multi-device-en.png "no-caption")

## Fine-Grained Resource Partitioning for On-Demand Allocation

After bringing different device types under unified management, the next priority was enabling limited compute resources to support more business workloads.

In production, model training, online inference, model fine-tuning, development and testing do not have identical GPU requirements. Some workloads need only a portion of GPU memory and compute. Whole-device allocation can therefore leave a device assigned but underutilized.

HAMi's vNPU-Core component provides fine-grained resource partitioning, allowing multiple workloads to share one GPU according to their individual needs.

In this deployment, the smallest resource partition is **1 GB of GPU memory and 1% of compute**.

This lets enterprises allocate resources flexibly based on actual workload needs. They can meet business requirements while reducing idle capacity caused by whole-device allocation and run more workloads on existing hardware.

For institutions such as banks that run several kinds of AI workloads at the same time, on-demand allocation also creates room for more flexible resource planning across training, inference and development.

![HAMi vNPU-Core replaces whole-GPU allocation with fine-grained partitions so multiple workloads can share one GPU](/images/blog/cmb-award-winning-hami-case-study/fine-grained-en.png "no-caption")

## Topology-Aware Scheduling to Reduce Communication Overhead

For large-scale model training, available compute capacity matters—but so does where a workload is placed.

Some China Merchants Bank training nodes use dual-chip module architectures in which multiple chips form a logical unit through high-speed interconnects. If the scheduler does not understand the hardware connections, it may place a workload across different modules, increasing communication overhead and potentially causing driver failures.

To address this issue, Dynamia and China Merchants Bank adapted and enhanced HAMi's device discovery and scheduling capabilities for the actual hardware environment. The scheduler can recognize physical relationships between chips and allocate them according to the module structure.

After optimization, **the relevant supernode hardware achieved a 100% resource-pool admission rate**, allowing eligible hardware to enter the unified resource pool for management and scheduling.

Beyond connections inside a device, the two teams also optimized scheduling for the network topology between nodes. By recognizing the network locations of different nodes, the scheduler can prioritize nearby placements for workloads with high communication demands.

**Multi-level topology-aware scheduling reduced the probability of cross-machine scheduling by 30%**, mitigating some communication bottlenecks in distributed training.

From connections between chips inside a device to network relationships between nodes, HAMi incorporates hardware topology into scheduling decisions. Workload placement therefore considers not only resource quantity but also the physical environment and runtime efficiency.

![Topology-aware scheduling replaces cross-module placement with paired placement inside a module to reduce communication overhead](/images/blog/cmb-award-winning-hami-case-study/topology-en.png "no-caption")

## **How Financial Institutions Can Evaluate Heterogeneous Compute Management**

China Merchants Bank's practice offers a reference for financial institutions building heterogeneous AI compute platforms: manage different accelerator types in one place and allocate them flexibly according to business needs to improve efficiency.

If your team also faces difficulty integrating multiple device types, low resource utilization or inefficient training scheduling, it can begin with the existing clusters and workloads and evaluate an optimization path with Dynamia:

- **Multiple hardware types:** Assess whether new devices can join an existing Kubernetes cluster and reuse its resource-management and scheduling processes.
- **Inflexible resource allocation:** Validate whether GPU sharing can meet actual workload requirements for memory, latency and throughput.
- **Inefficient training scheduling:** Use the hardware topology to evaluate opportunities for grouped device allocation and topology-aware scheduling.

As the initiator and long-term maintainer of HAMi, Dynamia will continue incorporating enterprise production requirements into open source development and advancing HAMi's heterogeneous device management, resource sharing and intelligent scheduling through device adaptation, feature development and joint validation.
