---
title: "HAMi Community Weekly Vol. 04: v2.11.1 Release, Remote GPU Sharing and LFX Mentorship Recap"
date: "2026-12-07"
excerpt: "This HAMi Community Weekly covers the v2.11.1 release, multi-client Remote GPU sharing, Vulkan memory limits and scheduling improvements, along with LFX Mentorship results, community governance and recent events."
author: "HAMi社区"
category: "Community & Events"
coverDisplay: "text"
tags: ["HAMi", "Community Weekly", "HAMi v2.11.1", "Remote GPU", "LFX Mentorship"]
---

**This issue | November 27 – December 4, 2026**

This week, the HAMi community continued to make progress in version maintenance, GPU resource management, heterogeneous device support and the developer ecosystem.

HAMi v2.11.1 was officially released, while multi-client Remote GPU sharing, Vulkan memory limits and topology-aware scheduling made further progress. A recap of LFX Mentorship 2026 Term 3 also went live, and several international technical communities shared and discussed HAMi.

Here is a look back at the highlights from the HAMi community this week.

![HAMi Community Weekly Issue 04 promotional graphic](/images/blog/hami-community-weekly-vol-04/weekly-summary-en.png "unnumbered-caption")

## This Week at a Glance

- **Release:** HAMi v2.11.1 was officially released, improving Hygon device compatibility and HAMi-core support for vLLM CI.
- **Technical progress:** Improvements to multi-client Remote GPU sharing, Vulkan memory limits, ResourceQuota checks and topology-aware scheduling were merged.
- **Talent development:** The recap of the third LFX Mentorship term went live; four mentees merged more than 70 PRs across five repositories.
- **Open-source project:** The new DRA shared library dra-lib was open-sourced and released as v0.1.0.
- **Community ecosystem:** The LFX Mentorship 2026 Term 3 recap was published, and the HAMi website added a Bank of Ningbo case study and new community adopters.
- **Technical exchange:** HAMi appeared at international community events including Kubernauts Meetup and Cloud Native AI Summit Europe.

## 01 | HAMi Community Meeting

### HAMi Chinese Community Meeting | November 27

The meeting focused on the following topics:

- **Release maintenance:** The community discussed a Hygon device compatibility fix, which was released with v2.11.1.
- **Documentation site redesign:** The community explored a card-based interactive design to improve how hardware and scheduler configuration information is presented.
- **GitHub Project:** A public board will be used to manage the Roadmap, Issues and task progress.
- **Community collaboration:** The community refined Issue claiming, Maintainer approval and cross-repository task management processes.

## 02 | Technical Progress This Week

### HAMi v2.11.1 Released

On December 1, HAMi officially released v2.11.1 with two primary compatibility and integration improvements:

- **Hygon device compatibility:** Added the Hygon `resourceName` configuration for clusters that still use the older HAMi DCU device plugin.
- **HAMi-core update:** Updated the HAMi-core component to support use in the vLLM CI environment.

**Release:** [https://github.com/Project-HAMi/HAMi/releases/tag/v2.11.1](https://github.com/Project-HAMi/HAMi/releases/tag/v2.11.1)

### Multi-Client Remote GPU Sharing

HAMi made new progress on Remote GPU this week, with improvements that let multiple Pods share the GPU of one Lupine server now merged.

The feature supports resource allocation based on GPU count. When the corresponding library injection mechanism is active, GPU resources can also be shared according to requested VRAM.

This improvement is part of the multi-client Remote GPU support planned in the HAMi v2.12 Roadmap. The related resource management mechanisms will continue to be refined.

Related PR: [https://github.com/Project-HAMi/HAMi/pull/3468](https://github.com/Project-HAMi/HAMi/pull/3468)

### Vulkan Memory Limits

HAMi-core added a Vulkan Implicit Layer this week, further exploring GPU resource management for Vulkan workloads.

The improvements include:

- Handling Vulkan device mapping and memory property queries.
- Enforcing memory limits in `vkAllocateMemory` calls.
- Explicit enablement through `HAMI_VULKAN_ENABLE=1`.

The Vulkan Implicit Layer is currently disabled by default, and SM compute limits have not yet been implemented. These capabilities remain under development.

Related PR: [https://github.com/Project-HAMi/HAMi-core/pull/466](https://github.com/Project-HAMi/HAMi-core/pull/466)

### Scheduling and Resource Management Improvements

Several technical improvements were merged this week:

- **Resource quotas:** Improved ResourceQuota checks and namespace quota management for Enflame vGCU and Remote GPU.
- **Scheduling improvements:** Fixed a deadlock in PodGroup resource reservation and improved NVLink topology allocation and hierarchical topology scheduling.
- **Preemption scheduling:** Added PDB considerations and new metrics for preemption results and duration.
- **Observability:** Added OpenTelemetry tracing configuration to the Helm Chart and improved health checks for heterogeneous devices.
- **HAMi-WebUI:** Continued the 2.0 architecture update by unifying API routes and the frontend technology stack.

The availability of individual features depends on the formally released version of each component.

### New dra-lib Project Releases v0.1.0

On December 1, the HAMi community open-sourced dra-lib, a shared Go library for Kubernetes DRA drivers. It provides a unified Checkpoint API, resource state persistence and migration from older formats.

Related DRA drivers for AMD and Ascend have begun using the shared library.

**Project:** [https://github.com/Project-HAMi/dra-lib](https://github.com/Project-HAMi/dra-lib)

## 03 | HAMi Community News

### HAMi × Red Hat OpenShift AI Technical Livestream

On December 3, Red Hat and Dynamia jointly hosted a technical livestream about integrating HAMi with OpenShift AI and managing GPU resources for traffic changes in AI inference scenarios.

The replay is now available.

**Watch the replay:** [https://weixin.qq.com/sph/AgKOs3zUd](https://weixin.qq.com/sph/AgKOs3zUd)

### KubeCon NA 2026 Talk Recap

The talk **“DRA + Kueue + HAMi + vLLM: A Production Architecture for Scheduler-Agnostic GPU Sharing”** by Mengxuan Li of Dynamia and Yuchen Fama of Red Hat is now available on the official CNCF YouTube channel.

The session presents a production architecture built with DRA + Kueue + HAMi Webhook + vLLM, offering a reference for teams that want to integrate GPU sharing with an existing Kubernetes scheduling system.

**Watch the talk:** [https://www.youtube.com/watch?v=25-T55UHv54](https://www.youtube.com/watch?v=25-T55UHv54)

### LFX Mentorship 2026 Term 3 Recap Published

This LFX Mentorship term received 597 applications from 511 applicants. All four mentees completed their projects and merged more than 70 PRs across five code repositories.

The projects covered:

- A GPU-sharing workshop and documentation
- GPU memory isolation for child processes
- HAMi-core initialization performance improvements
- GPU observability

Thank you to the mentees, mentors and community maintainers for their shared effort.

### HAMi Roadmap and Community Governance

As of December 4, the HAMi Roadmap board listed 29 tasks covering Google TPU, NVIDIA MPS v3, Remote GPU, topology-aware scheduling and other areas.

- Contributor saiyam1814 officially became a Reviewer for the main HAMi repository.
- The community added a layered scheduler-core technical proposal that explores separating scheduling logic from adaptation layers.

**Roadmap:** [https://github.com/orgs/Project-HAMi/projects/5](https://github.com/orgs/Project-HAMi/projects/5)

### New Case Study and Adopter on the HAMi Website

- **Bank of Ningbo:** Shared its use of HAMi and Higress for heterogeneous compute management and model inference services in financial AI infrastructure.
- **Todea:** Shared its experience using HAMi on Google Kubernetes Engine (GKE) to share NVIDIA GPUs and run vLLM.

> Visit the [HAMi website](https://project-hami.io/) to learn more.

### **International Developer Discussions**

Developers discussed GPU-sharing architectures including HAMi, KAI Scheduler and NVIDIA MPS, comparing how different approaches allocate resources, manage GPU memory and enforce runtime limits.

**Dr. Stefan Schimanski**

Starting from the code implementation, he compared device allocation, memory management and runtime enforcement across four architectures: Standalone HAMi, KAI + HAMi-core, NVIDIA Device Plugin + MPS, and KAI + GPU Fractioning.

![Dr. Stefan Schimanski's comparison of four Kubernetes GPU-sharing architectures](/images/blog/hami-community-weekly-vol-04/stefan-schimanski-gpu-sharing-comparison.png "no-caption")

**Olivier Calzi**

He shared notes on learning KAI Scheduler and plans to test it together with HAMi in his personal GPU environment.

![Olivier Calzi's notes on KAI Scheduler](/images/blog/hami-community-weekly-vol-04/olivier-calzi-kai-hami-notes.png "no-caption")

## 04 | Recent Community Events

### ONE Summit 2026

Kenji Shimizu of Midokura Japan will discuss routing AI workloads across data centers with MultiKueue, Karmada and HAMi.

- **Date:** December 10, 2026
- **Location:** Tokyo, Japan

### Kubernauts Meetup

Avesh Padaya shared practices with NVIDIA MIG, HAMi and multi-tenant LLM infrastructure, and explored opportunities to integrate HAMi with OpenKubes.

- **Session:** HAMi Meets OpenKubes: NVIDIA GPU Sharing for Sovereign AI Infrastructure
- **Time:** December 3, 2026, 18:00–19:30 CET
- **Format:** Online meetup

### Cloud Native AI Summit Europe

Todea founder Ivan Porta shared HAMi's GPU-sharing mechanism and its work with Kubernetes DRA.

- **Session:** DRA Allocates, But Who Enforces? Closing the GPU Sharing Gap with HAMi
- **Time:** December 3, 2026, 14:00–14:25 local time
- **Location:** Acacia 1, Paris, France

### Cloud Native Belgium Meetup

Olivier Calzi introduced HAMi's GPU-sharing mechanism and discussed technical approaches including Time-slicing, MPS and MIG.

- **Session:** Project Hami: How to Slice Your GPU
- **Date:** November 26, 2026
- **Location:** Aikido Security, Ghent, Belgium

## 06 | Community Content

### Comparing MIG, Time-Slicing and HAMi

On December 1, the YouTube channel Practical ML by lizvladi published an educational video on GPU resource partitioning that compares how MIG, Time-slicing and HAMi work.

**Video:** [https://www.youtube.com/watch?v=6K0yu0bpqVM](https://www.youtube.com/watch?v=6K0yu0bpqVM)

![GPU Management Part 3: GPU Partitioning video cover](/images/blog/hami-community-weekly-vol-04/gpu-partitioning-video.png "no-caption")

### GitHub Trending Digest

On December 4, the YouTube channel GitHub Trending Digest featured HAMi in its latest roundup of popular open-source projects. The video introduced HAMi's GPU virtualization, heterogeneous device scheduling, GPU memory and compute isolation, and its collaboration with Kubernetes scheduling ecosystem projects including Volcano and Kueue.

**Video:** [https://www.youtube.com/watch?v=CWYTiYLCDx4](https://www.youtube.com/watch?v=CWYTiYLCDx4)

Thank you to every maintainer, contributor and ecosystem partner for your continued participation.

See you next week!
