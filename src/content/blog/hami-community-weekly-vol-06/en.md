---
title: "HAMi Community Weekly Vol. 06: WebUI 2.0 Released and Remote GPU Scheduling Improvements"
date: "2026-12-18"
excerpt: "This issue covers the new workload view and scheduling diagnostics in HAMi-WebUI 2.0, plus fixes for per-server quota checks and client device registration in Remote GPU."
author: "HAMi 社区"
category: "Community & Events"
coverDisplay: "text"
tags: ["HAMi","Community Weekly","HAMi-WebUI","Remote GPU","GPU scheduling"]
---

**This issue | December 11–18, 2026**

This week, **HAMi-WebUI v2.0.0 was released**. In the new version, you can see why a Pod is pending on each node. You can also trace a running Pod to its physical GPU and see which workloads share the device.

The community also merged two Remote GPU fixes for server quota checks and client device registration. Work has started on the NVIDIA cgroup memory limit proposal discussed at the previous meeting.

![HAMi Community Weekly Issue 06 infographic with four merged highlights, 315 commits, 210 merged PRs, 19 contributors, and 15 active repositories](/images/blog/hami-community-weekly-vol-06/weekly-summary-en.png "no-caption")

## This week at a glance

- **Release** | HAMi-WebUI 2.0 adds a workload view, scheduling diagnostics, and a view of MIG partition layouts.
- **Remote scheduling** | If the first server has insufficient quota, the Remote GPU scheduler now checks other candidates.
- **GPU memory management** | HAMi-core fixes cases where releasing a CUDA context failed to return GPU memory quota.
- **Heterogeneous devices** | The scheduler distinguishes devices on the same node by vendor and device ID so usage does not get attributed to the wrong GPU.
- **Community news** | The website adds examples for configuring NVIDIA GPU memory and compute. The tracking issues for two LFX Mentorship projects were closed.

## 01 | Technical updates

### HAMi-WebUI 2.0 released

On December 14, the HAMi community released [HAMi-WebUI v2.0.0](https://github.com/Project-HAMi/HAMi-WebUI/releases/tag/v2.0.0). The new version combines workload, Pod, and physical GPU information in a single read-only view.

- **Find the right Pod** | Start from a controller such as a Deployment or Job and see the Pods it manages and their scheduling status.
- **Diagnose scheduling issues** | Select a pending Pod to see which scheduling checks failed on each node and why.
- **Inspect allocations on one GPU** | Follow a running Pod to its physical GPU and compare the resource allocations and live usage of workloads sharing the device. If MIG is enabled, you can see the device's partition layout as well.

For containers that do not use MIG, this release [shows container quota utilization and physical GPU activity separately](https://github.com/Project-HAMi/HAMi-WebUI/pull/425). **At 100% quota utilization, the container has used all of its own allocation.** Use physical GPU activity to see how busy the entire device is.

**Upgrade note:** WebUI 2.0 uses a single-container deployment. It supports HAMi 2.10.x and 2.11.x and has been tested with v2.10.0 and v2.11.1. If upgrading from 1.3, use the [upgrade checklist](https://github.com/Project-HAMi/HAMi-WebUI/blob/v2.0.0/docs/releases/v2.0.0.md#upgrade-checklist-13-to-20) to check your Helm values against the new configuration.

### Remote GPU scheduling checks remaining quota on each server

Suppose there are two candidate servers. The first has insufficient quota and the second has room. Previously, the scheduler could reject the request after checking the first server. With the fix, it checks the remaining quota on the second server as well.

The other fix covers device registration. If a remote client node is deleted and recreated with the same name, the system clears the old registration. The client can register its devices again even when its device list is identical.

Related PRs: [HAMi #3799](https://github.com/Project-HAMi/HAMi/pull/3799) · [HAMi #3716](https://github.com/Project-HAMi/HAMi/pull/3716)

### HAMi-core fixes two problems with returning GPU memory quota

In a long-running process, freed GPU memory could still count against the quota, causing later allocations to be rejected incorrectly. HAMi-core merged two fixes for this problem this week.

- **CUDA context** | HAMi-core returns the associated memory quota after the context is successfully destroyed, reset, or finally released.
- **CUDA Graph** | If capture across streams is invalidated, HAMi-core reclaims the memory quota reserved by the other streams in that capture.

Related PRs: [HAMi-core #476](https://github.com/Project-HAMi/HAMi-core/pull/476) · [HAMi-core #497](https://github.com/Project-HAMi/HAMi-core/pull/497)

### Heterogeneous device identification and SuperPod capacity estimates

- **Multi-vendor device identification**

Devices from different vendors can have the same ID on one node. The scheduler now matches both the vendor and the device ID, preventing usage from being attributed to the wrong device or a device from being selected incorrectly during NUMA rematching.

- **Device list updates**

When a Biren, Hygon, Iluvatar CoreX, Vaststream, Ascend, or Kunlun device plugin reports an empty list, the scheduler clears its old records so it stops allocating unavailable devices.

- **SuperPod scheduling**

Some init containers still occupy GPUs after the application containers start. A fix merged this week includes devices in use by both kinds of containers at the same time when calculating the resources needed by each replica.

## 02 | Community meeting highlights

### HAMi Chinese-language community meeting | December 11

Shouren presented the k8s-dra-driver v0.2.1 update, covering device support, GPU allocation, deployment, and upgrades.

- **Device support:** Adds support for NVIDIA GB10 (DGX Spark).
- **Multi-GPU quota management:** Fixes incorrect mapping of per-GPU quotas to resource limits in multi-GPU setups.
- **GPU sharing:** Fixes a ResourceClaim preparation problem when several requests share a GPU.
- **Deployment and upgrades:** Improves multi-architecture builds of libvgpu.so and the Helm chart release process, and adds end-to-end tests for upgrading from v0.2.0.
- **Component updates:** Updates HAMi-core and Monitor and tracks the upstream driver version.

### Follow-up on the previous meeting

The last Chinese- and English-language meetings discussed how to use NVIDIA cgroup memory limits alongside sharing mechanisms such as HAMi-core and MPS.

On December 15, contributor archlitchi submitted [HAMi #3739](https://github.com/Project-HAMi/HAMi/pull/3739). The [Roadmap](https://github.com/orgs/Project-HAMi/projects/5) task moved from planned to in progress. At the close of this issue, **the PR was still open and unmerged**. Join the discussion in [Issue #3534](https://github.com/Project-HAMi/HAMi/issues/3534).

## 03 | HAMi community news

### Documentation updates on the website

On December 15, the community merged a [documentation update](https://github.com/Project-HAMi/website/pull/1056) from contributor totapotato. The memory allocation and compute limit pages now use the same section structure and give configuration examples for multiple approaches, making it easier to compare ways to set memory caps and compute shares.

### LFX Mentorship | Two GPU sharing project updates

The community closed the tracking issues for the two projects below this week. Both mentees had already submitted their final reports.

- **Thanh Loi Hoang**

The [shared GPU observability project](https://github.com/Project-HAMi/HAMi/issues/2126) started with fixes to monitoring metrics and went on to improve Grafana dashboards, alerting, and tracing. [Read the project recap](https://project-hami.io/zh/blog/lfx-mentorship-gpu-observability).

- **Shivam Kumar**

The [GPU memory isolation project](https://github.com/Project-HAMi/HAMi/issues/2125) examined why GPU memory limits can fail to apply to a new process started over SSH and explained how to preserve its quota configuration with a read-only mount of the `/overrideEnv` file. [Read the technical article](https://medium.com/@maishivamhoo/where-did-the-no-go-how-a-pod-lost-its-gpu-limit-over-ssh-66a90e89edce).

### Developers around the world continue sharing their HAMi experience

#### Christian Dussol

Why does a Pod that needs only 4,000 MiB of GPU memory tie up an entire T4? Developer **Christian Dussol** starts with this example to explain how Kubernetes Dynamic Resource Allocation (DRA) assigns GPUs to Pods and how HAMi limits memory usage and compute shares at runtime.

**Read the original:** [https://medium.com/@christian.dussol/understanding-hami-how-kubernetes-pods-share-a-gpu-825a879b6e30](https://medium.com/@christian.dussol/understanding-hami-how-kubernetes-pods-share-a-gpu-825a879b6e30)

#### Yasuyuki Matsushita

On December 16, Yasuyuki Matsushita published a recap of **Reza Jelveh**'s Open Source Summit Korea talk in the Japanese technology publication Think IT. It ranges from time to first token to how multiple applications can share GPUs.

**Read the original:** [https://thinkit.co.jp/article/39826](https://thinkit.co.jp/article/39826)

## 04 | Recent and upcoming community events

### Docker Pune

According to the [Docker Pune agenda](https://www.meetup.com/docker-pune/events/317639679/), **Anish Bista (KubeRox)** led the first workshop at the Pre-KCD Pune 2027 Meetup in Pune, India, on December 12. Titled *Isolated Clusters, Shared GPUs*, the workshop showed how Kamaji and HAMi can keep different tenants' Kubernetes clusters isolated while sharing GPUs.

Event agenda: [https://www.meetup.com/docker-pune/events/317639679/](https://www.meetup.com/docker-pune/events/317639679/)

### Call for project proposals for CNCF LFX Mentorship 2027 Term 1 opens soon

Interested maintainers and mentors can follow the [CNCF project proposal guide](https://github.com/cncf/mentoring/tree/main/programs/lfx-mentorship/2027/01-Mar-May) and submit a separate proposal for each project.

- **Opening date** | January 6, 2027
- **Deadline** | January 28 at 02:00 Beijing time (January 27 at 18:00 UTC)

### KubeCon + CloudNativeCon Europe 2027

KubeCon + CloudNativeCon Europe 2027 will take place in Barcelona, Spain, March 15–18, 2027.

This week, CNCF announced the full schedule. The HAMi community will take part in five events covering project updates, GPU virtualization, heterogeneous device scheduling, developer practices, and community collaboration.

![KubeCon + CloudNativeCon Europe 2027 poster for March 15–18 in Barcelona, Spain](/images/blog/hami-community-weekly-vol-06/kubecon-europe-2027.png "no-caption")

Event details:\
[https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/program/schedule/](https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/program/schedule/)

Thank you to all maintainers, contributors, and community members for taking part. See you next week!
