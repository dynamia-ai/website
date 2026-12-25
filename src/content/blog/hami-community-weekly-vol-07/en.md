---
title: "HAMi Community Weekly Vol. 07: One-Pod-at-a-Time GPU Defragmentation and CNCF’s iFLYTEK Case Study"
date: "2026-12-25"
excerpt: "This issue covers one-at-a-time Pod migration in HAMi GPU Descheduler, the merge of NVIDIA cgroup hard limits for GPU memory, and CNCF’s case study on GPU sharing at iFLYTEK."
author: "HAMi 社区"
category: "Community & Events"
coverDisplay: "text"
tags: ["HAMi","Community Weekly","GPU defragmentation","NVIDIA cgroup","iFLYTEK"]
---

**This issue | December 18–25, 2026**

This week, the community merged GPU defragmentation code for **HAMi GPU Descheduler**, with support for previewing a migration plan and moving Pods one at a time. The **NVIDIA cgroup hard limit for GPU memory** covered in the previous issue was also merged.

## This week at a glance

- **Topology-aware scheduling** | When hard topology constraints are in effect, the scheduler first checks whether a single topology domain can accommodate the entire workload group.
- **GPU memory monitoring** | A new vGPUmonitor metric counts how often GPU memory allocation requests are rejected for exceeding the limit, per device.
- **Release** | mock-device-plugin v1.0.2 improves resource registration for simulated Ascend and Hygon devices.
- **User case study** | CNCF published a case study on how iFLYTEK shares GPUs with Volcano and HAMi.
- **Upcoming event** | HAMi will share its GPU sharing and scheduling practices on December 26 at the MetaX MACA 2026 Open Source Annual Meeting in Beijing.

![HAMi Community Weekly Issue 07 infographic with four merged highlights, 584 commits, 290 merged PRs, 40 contributors, and 16 active repositories](/images/blog/hami-community-weekly-vol-07/weekly-summary-en.png "no-caption")

## 01 | Technical updates

### GPU defragmentation gains dry-run and execution modes

- **DryRun** | Inspect the migration plan through the API, events, and metrics. No Pods are evicted.
- **Execute** | Move one Pod at a time. The descheduler waits for the replacement Pod to reach the running state before planning the next move. A failed migration triggers a cooldown period.

Defragmentation and GPU reservations are both disabled by default. Reservations do not yet support MIG.

Related PRs: [gpu-descheduler #83](https://github.com/Project-HAMi/gpu-descheduler/pull/83) · [#98](https://github.com/Project-HAMi/gpu-descheduler/pull/98) · [#103](https://github.com/Project-HAMi/gpu-descheduler/pull/103) · [HAMi #3905](https://github.com/Project-HAMi/HAMi/pull/3905)

### NVIDIA cgroup hard limits for GPU memory were merged

On December 22, the community merged [PR #3739](https://github.com/Project-HAMi/HAMi/pull/3739) from contributor **archlitchi**. In environments that meet the driver and container runtime requirements, users can set a hard GPU memory limit for NVIDIA GPUs through cgroups and choose time slicing or MPS v3 for compute allocation.

### Topology-aware scheduling checks capacity for the whole group

When a distributed job requires every Pod to be in the same topology domain, assigning GPUs to some Pods first can leave the rest waiting indefinitely if the domain runs out of capacity.

[PR #3574](https://github.com/Project-HAMi/HAMi/pull/3574), merged this week, changes the scheduling order. Under hard topology constraints, the scheduler verifies that the domain has enough resources for the whole group before binding its first Pod. Domain leases prevent multiple groups from claiming the same capacity at the same time.

### Count GPU memory requests rejected for exceeding the limit, per device

An allocation can fail even when the GPU memory usage chart has not reached its limit. If a container has 1 GiB left in its quota and asks for 2 GiB, the request is rejected without increasing usage.

HAMi-core now counts these rejections per device. vGPUmonitor exposes the count as `hami_vgpu_memory_limit_refusals_total`.

Older versions of HAMi-core may not provide this metric. When troubleshooting, distinguish between a missing metric and a count of zero.

Related PRs: [HAMi-core #528](https://github.com/Project-HAMi/HAMi-core/pull/528) · [HAMi #3873](https://github.com/Project-HAMi/HAMi/pull/3873)

### mock-device-plugin v1.0.2 released

The simulated device plugin [mock-device-plugin v1.0.2](https://github.com/Project-HAMi/mock-device-plugin/releases/tag/v1.0.2) was released on December 23. It improves registration for Ascend AI Core and Hygon dcucores resources, supports both old and new vNPU configurations, and can register resources that appear after the plugin starts.

## 02 | Community meeting highlights

### HAMi Chinese-language community meeting | December 18

The meeting covered inference cluster deployment, heterogeneous device support, and automated testing.

- **Lightweight deployment**\
  Some universities want to build inference clusters directly with containers and skip deploying Kubernetes. The community will look into a tailored approach.
- **Ascend 310P compute limits**\
  The community tested the fix for synchronous inference compute limits on the 310P3. The 310P1 retest results are pending.
- **Jetson Orin support**\
  The test environment lacks the NVML interface. The community discussed using hooks and MPS together to limit GPU resource use.
- **GPU compatibility documentation**\
  Developers shared test results for Qwen 8B and 32B and plan to document the GPU models they verified.
- **E2E testing improvements**\
  Tests automatically clean up resources left behind by an interrupted run before starting, so those resources do not affect subsequent scheduling.

### HAMi Community Biweekly Meeting | December 23

The English-language meeting covered GPU reservations during preemption, detection of idle containers, and scheduling failure messages.

- **Scheduling failure messages**\
  Standardize error messages for Ascend, NeuronCore, and SuperPod, and fix cases where a rejected request shows no reason.
- **MPS v3 multi-GPU scheduling**\
  Fix incorrect out-of-quota errors when a combination of GPUs is incompatible.

## 03 | HAMi community news

### CNCF publishes an iFLYTEK GPU sharing case study

On December 21, CNCF published the [iFLYTEK case study](https://www.cncf.io/case-studies/iflytek/), which describes how the company used Kubernetes, Volcano, and HAMi to share GPUs across workloads.

The approach brought existing GPUs, including T4 and A30 devices, into a shared resource pool and preserved the company's Airflow and Spark workflows.

### LFX Mentorship | Two HAMi mentees share their project outcomes

On December 21, CNCF published its [2026 Term 3 LFX Mentorship recap](https://www.cncf.io/blog/2026/12/21/cncf-celebrates-successful-mentees-from-lfx-mentorship-2026-term-3/). Two mentees who worked on HAMi shared what they accomplished in GPU observability and GPU memory isolation.

- [**Thanh-Loi Hoang**](https://github.com/Project-HAMi/HAMi/issues/2126#issuecomment-7211627492) **| Tracing the GPU scheduling path**

OpenTelemetry connects node filtering, Pod binding, and GPU allocation to help developers pinpoint scheduling latency. The project also improved monitoring alerts and documented how to investigate and respond to seven of them.

- [**Shivam Kumar**](https://github.com/Project-HAMi/HAMi/issues/2125#issuecomment-7094129937) **| GPU memory isolation for child processes**

The project addressed cases where GPU memory limits stopped applying to processes started through SSH, sudo, or cron. Quota propagation was improved so HAMi-core can read the GPU memory quota from a read-only file first. This feature is enabled by default in HAMi v2.11.0.

### HAMi makes InfoQ's Global Breakthrough of the Year list

InfoQ recently announced its 2026 China Technology Power rankings. **HAMi, the open-source project for heterogeneous compute management, made the Global Breakthrough of the Year list.**

Thank you to everyone around the world who contributes code, improves documentation, and organizes events for HAMi, and to all the users who share what they have learned in production.

## 04 | Upcoming community events

### MetaX MACA 2026 Open Source Annual Meeting

The MetaX MACA 2026 Open Source Annual Meeting will take place on **Saturday, December 26, from 13:00 to 18:00**, at Ronghui, Level B2, Building B, Raycom InfoTech Park, Beijing.

**Mengxuan Li**, co-founder and CTO of Dynamia and a core HAMi author, will use MetaX GPU deployments to illustrate how memory and compute are allocated on a shared device and how topology-aware scheduling works for multi-GPU jobs. If you are in Beijing, come meet the community in person.

### Call for project proposals for CNCF LFX Mentorship 2027 Term 1

Maintainers and mentors can submit proposals starting **January 6, 2027**. The deadline is **02:00 Beijing time on January 28**.

Thank you to all maintainers, contributors, and community members for taking part. See you next week!
