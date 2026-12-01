---
title: "HAMi Community Weekly Vol. 02: GPU Defragmentation, Sharing Benchmarks and New Community Collaboration Progress"
date: "2026-11-20"
excerpt: "This HAMi Community Weekly covers the open-source GPU Descheduler, GPU-sharing benchmarks, scheduling and memory-management improvements, and a community Roadmap proposal."
author: "Dynamia"
category: "Community & Events"
coverDisplay: "text"
tags: ["HAMi", "Community Weekly", "GPU Scheduling", "GPU Sharing", "Community Collaboration"]
---

**This issue | November 13–20, 2026**

This week, the HAMi community continued to make progress in GPU scheduling, resource isolation, heterogeneous device support and project collaboration.

From the open-sourcing of a GPU defragmentation tool to improvements in CUDA Graph GPU-memory management and scheduling mechanisms, as well as a proposal for managing the community Roadmap, several technical areas made new progress.

![Technical progress and GitHub data from the second HAMi Community Weekly](/images/blog/hami-community-weekly-vol-02/weekly-summary-en.png "no-caption")

## This Week at a Glance

- **New open-source tool:** HAMi GPU Descheduler released.
- **Performance testing:** The performance and fault-isolation report for GPU-sharing solutions was updated, comparing the real-world performance of HAMi, NVIDIA MPS and other solutions under different execution modes.
- **Scheduling and resource management:** Improvements including scheduler configuration validation, RemoteGPU resource recovery and CUDA Graph GPU-memory quota checks were merged.
- **Community collaboration:** Jimmy Song proposed using a public GitHub Project to manage the HAMi Roadmap and release progress in one place.

## 01 | HAMi Community Updates

### HAMi GPU Descheduler: Automatically Defragmenting GPUs in Kubernetes Clusters

A technical blog post on HAMi GPU Descheduler, co-authored by community Manager Jimmy Song and the Yixin Inference team, has been published on the community website. It explains in detail how declarative scheduling can be used to defragment GPUs in Kubernetes clusters.

The project is now open source, and the community is also exploring automatic discovery and management of GPU fragmentation.

- Technical blog: [HAMi GPU Descheduler: Automatically Defragmenting GPUs in Kubernetes Clusters](https://project-hami.io/zh/blog/hami-gpu-descheduler)
- Project: [Project-HAMi/gpu-descheduler](https://github.com/Project-HAMi/gpu-descheduler)

### Updated Performance and Fault-Isolation Test Report for GPU-Sharing Solutions

This week, the HAMi community updated its technical report, *Performance and Fault Isolation of Sharing Solutions*. Using vLLM inference tests, the report compares the performance of HAMi, NVIDIA MPS and other GPU-sharing solutions under different execution modes.

- Technical report: [Performance and Fault Isolation of Sharing Solutions](https://project-hami.io/zh/docs/userguide/nvidia-device/gpu-sharing-benchmarks)

### Scheduling, GPU-Memory Management and Heterogeneous Device Support

This week, several PRs across HAMi and related components were merged. The improvements mainly focus on scheduling stability, GPU resource management, CUDA Graph GPU-memory control and heterogeneous device support.

**Scheduling mechanisms and resource recovery**

- Added offline scheduler-configuration validation to help users identify configuration problems before deployment (#3422).
- Fixed reserved-resource recovery after a RemoteGPU annotation write fails during the Filter phase (#3433).
- Fixed RemoteGPU tracking and standby-replica status updates after a Pod is scheduled to another node (#3470).
- Added a histogram for scheduling-allocation duration, further improving observability of the scheduling process (#3463).

**CUDA Graph GPU-memory management**

- Track the reserved CUDA Graph GPU-memory pool and the lifecycle of its output (HAMi-core #411).
- Added GPU-memory quota checks before Graph execution (HAMi-core #412).
- Preserved per-thread stream semantics in the CUDA Hook (HAMi-core #405).

These improvements further strengthen GPU-memory management and quota control in CUDA Graph scenarios

**Heterogeneous device and WebUI support**

- Merged Tecorigin GPU backend support (#3369), laying the foundation for additional domestic heterogeneous compute integrations.
- Added the Hygon `resourcePrefix` to improve DCU/HCU upgrade compatibility (#3375).
- Added a new compute-unit sharing mode to the AMD device plugin and enabled application containers to reuse the init container's compute unit (amd-device-plugin #265 and #267).
- Improved shared-configuration handling in the AMD DRA Driver (#55).
- Added physical accelerator-card inventory and metrics views to the HAMi WebUI, and fixed NVIDIA MIG GPU-memory display issues (#347 and #356).

All of the changes above were merged this week. Code being merged does not mean that a feature has entered a formal release; the available scope remains subject to each component's Release and compatibility documentation.

### Proposal to Manage the HAMi Roadmap with a GitHub Project

This week, community contributor Jimmy Song created [Issue #3480](https://github.com/Project-HAMi/HAMi/issues/3480), proposing a public GitHub Project to centrally manage project Roadmaps and release progress across HAMi repositories.

The proposal draws on the Volcano Release Tracking approach and aims to establish a public organization-level project board.

The main plans include:

- **Unified task states:** Use states such as Triaging, Accepted, Planned, In progress, In review and Done to track progress.
- **More detailed task information:** Manage tasks by release, technical area, priority, effort and target date.
- **Multiple views:** Provide an overall board, release view, technical-area view, unassigned-task view and Roadmap.
- **Coverage across repositories:** Twenty Project-HAMi repositories are currently linked to the project board.
- **Clear task ownership:** Link actual Issues, PRs and subtasks to make cross-repository development more transparent.

The public GitHub Project remains at the proposal and discussion stage. The community still needs to identify owners for each technical area, a Release Manager for v2.12 and a mechanism for maintaining the board over time.

Maintainers, contributors and community users are welcome to leave comments on the Issue and join the discussion:

[Proposal: Use a public GitHub Project for HAMi roadmap and release tracking #3480](https://github.com/Project-HAMi/HAMi/issues/3480)

## 02 | Community Questions and Follow-up Topics

In addition to the merged technical improvements, several new technical questions and requirements entered discussion this week, covering GPU resource quotas, SM limits, the DRA lifecycle and heterogeneous device support.

Topics to watch include:

- **GPU resource quotas**
- **GPU resource reservation**
- **SM resource limits**
- **DRA resource lifecycle**
- **Hardware support inquiries**

Thank you to every maintainer, contributor and community partner for your continued participation. See you next week!
