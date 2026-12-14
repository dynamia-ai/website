---
title: "HAMi Community Weekly Vol. 05: Google TPU Progress and DRA Driver Updates"
date: "2026-12-14"
excerpt: "This HAMi Community Weekly covers progress on the Google TPU device backend, k8s-dra-driver v0.2.1, SuperPod-aware scheduling and NVIDIA cgroup memory limits, along with community meetings, Roadmap updates and KubeCon Europe 2027 activities."
author: "HAMi 社区"
category: "Community & Events"
coverDisplay: "text"
tags: ["HAMi", "Community Weekly", "Google TPU", "Kubernetes DRA", "KubeCon Europe 2027"]
---

**This issue | December 4–11, 2026**

This week, the HAMi community continued to advance heterogeneous device support, GPU resource management, scheduling optimization and the community ecosystem.

The first phase of the Google TPU device backend was merged, and k8s-dra-driver v0.2.1 was released. The community also discussed NVIDIA cgroup-based GPU memory limits and energy-aware GPU scheduling.

The schedule for KubeCon + CloudNativeCon Europe 2027 was also announced, with HAMi set to participate in several technical talks and community activities.

## This Week at a Glance

- **Heterogeneous devices:** The first phase of the Google TPU device backend was merged, extending HAMi's heterogeneous resource management capabilities.
- **Release:** k8s-dra-driver v0.2.1 was released, improving resource allocation, device compatibility and upgrade testing.
- **Technical discussions:** The community continued to explore NVIDIA cgroup memory limits and energy-aware GPU scheduling strategies.
- **Community development:** The HAMi Roadmap board continued to evolve, while the documentation redesign and security audit progressed in an orderly manner.
- **Ecosystem events:** The KubeCon Europe 2027 schedule was announced, and HAMi will take part in five related technical activities.

![HAMi Community Weekly Vol. 05 infographic](/images/blog/hami-community-weekly-vol-05/weekly-summary-en.webp "no-caption")

## 01 | Technical Progress This Week

### First Phase of the Google TPU Device Backend Merged

On December 7, the HAMi community merged the first phase of the Google TPU device backend, further extending support for heterogeneous computing devices.

The update mainly includes:

- **TPU resource management:** TPU resource discovery, device health reporting, allocation records and scheduling capabilities.
- **Resource allocation:** Support for TPU workloads requesting Chip resources on a node, including cross-container Chip requests in TPU7x scenarios.
- **Monitoring and configuration:** TPU Chip resource metrics and Helm configuration for enabling TPU scheduling and customizing resource names.

The PR was tested in a GKE TPU environment. This is the first phase of the device backend, and the related capabilities will continue to be improved.

Related PR: [HAMi #3489](https://github.com/Project-HAMi/HAMi/pull/3489)

### k8s-dra-driver v0.2.1 Released

On December 7, the HAMi community released k8s-dra-driver v0.2.1, continuing to improve GPU resource allocation based on Kubernetes DRA.

The main updates include:

- **Device support:** Support related to GB10 (DGX Spark).
- **Resource allocation:** Fixes for mapping resource limits across multiple GPUs with different quotas and for preparing Claims when multiple requests share the same GPU.
- **Deployment and upgrades:** Improved multi-architecture libvgpu.so builds, Helm Chart publication and version-upgrade testing.
- **Component updates:** Updated HAMi-core and Monitor and followed upstream driver versions.

**Release:** [k8s-dra-driver v0.2.1](https://github.com/Project-HAMi/k8s-dra-driver/releases/tag/v0.2.1)

### Continued Improvements to SuperPod-Aware Scheduling

This week, the HAMi community closed the main tracking Issue for SuperPod-aware scheduling after the relevant scheduler improvements were merged.

The community had previously worked on SuperPod-aware scheduling, a vendor-neutral topology model, and same-domain topology scoring and filtering.

These improvements allow the scheduler to consider topology relationships such as SuperPods and racks when allocating resources to distributed workloads. Some capacity-estimation work remains under follow-up.

Related Issue: [HAMi #3295](https://github.com/Project-HAMi/HAMi/issues/3295)

### NVIDIA cgroup Memory Limit Discussions Continue

This week, the community continued discussing GPU memory limits based on NVIDIA cgroups.

The discussion focused on the relationship between cgroup memory limits and sharing mechanisms such as HAMi-core and MPS, along with adaptation for different driver environments.

After several rounds of discussion, the community is increasingly leaning toward treating cgroup as an independent backend and configuring different sharing modes within it, while also defining compatibility and fallback strategies.

The proposal is now in the Planned state on the Roadmap, but its detailed design and implementation still require further work.

Related Issue: [HAMi #3534](https://github.com/Project-HAMi/HAMi/issues/3534)

## 02 | Community Meeting Highlights

### HAMi Chinese Community Meeting | December 4

The Chinese community meeting covered the documentation redesign, GPU memory limits, the security audit and plans for upcoming releases.

- **Documentation improvements:** Improve the presentation and configuration guidance for GPU memory allocation pages, with the NVIDIA GPU pages targeted for redesign before the Spring Festival.
- **Memory limit solution:** Continue discussing how to integrate native NVIDIA cgroup memory limits and gather technical input from the community.
- **Security audit:** The audit kickoff meeting has been completed; regular communication and task tracking will follow.
- **Release planning:** HAMi v2.12 is tentatively planned for after the Spring Festival, with the exact date still undetermined.
- **Upstream collaboration:** Submit DRA-related code to the Kubernetes community to advance technical collaboration.

### HAMi Community Biweekly Meeting | December 9

The English biweekly meeting focused on NVIDIA memory limiting and a new proposal for energy-aware GPU scheduling.

**Energy-aware GPU scheduling proposal**

Community contributor Sankalp Jha introduced an *Energy-aware Placement for Shared GPUs* pilot that explores how different GPU placement strategies can reduce energy consumption while meeting application performance requirements.

The plan is to compare Binpack and Spread in mixed online inference and batch workloads and observe:

- P95 response time for online inference services.
- Whether batch jobs finish before their deadlines.
- Total GPU energy consumption under different placement strategies.

The initial goal is to produce a reproducible benchmark and a tool that can recommend a strategy before deployment.

The work is still at the experiment-design stage. It will be refined with community feedback and explored as a candidate topic for LFX Mentorship 2027 Term 1.

**NVIDIA memory limiting**

The agenda also covered cross-project adaptation of NVIDIA cgroup memory limits. The technical discussion continues in GitHub Issue #3534.

## 03 | HAMi Community Updates

### HAMi Roadmap Continues to Evolve

This week, the HAMi Roadmap & Release Tracking board continued to coordinate tasks across repositories.

As of the morning of December 11, the board contained 31 tasks spanning NVIDIA MPS v3, Google TPU, automatic GPU defragmentation, Flexible MIG and other technical directions.

Some tasks have completed development, several subtasks for automatic GPU defragmentation have entered the Accepted stage, and cross-project MPS v3 support is still in progress.

The community welcomes more developers to follow the Roadmap, join Issue discussions and contribute code.

**Roadmap:** [HAMi Roadmap & Release Tracking](https://github.com/orgs/Project-HAMi/projects/5)

### Technical Blog Updates

### HAMi LFX Mentorship

This week, the HAMi community published Thanh Loi Hoang's account of his LFX Mentorship experience. The article looks back on his work on the HAMi GPU observability project and describes community practices involving GPU resource metrics, Grafana panels, alerting rules and OpenTelemetry tracing.

Through a real open-source development journey, the article also offers a reference for developers who would like to participate in HAMi or LFX Mentorship.

Related reading: [My HAMi LFX Mentorship: Making Shared GPUs Observable](https://project-hami.io/zh/blog/lfx-mentorship-gpu-observability)

#### HAMi Memory Isolation in Practice

This week, community contributor Shivam Kumar published *Where Did the “No” Go? How a Pod Lost Its GPU Limit over SSH*.

The article analyzes how changes to environment variables when starting a new process through SSH, sudo or similar methods can cause GPU memory limits to be lost. It also explains how HAMi persists quota configuration through the read-only `/overrideEnv` mount so that related processes can still obtain the limits.

Related reading: [Where Did the “No” Go?](https://medium.com/@maishivamhoo/where-did-the-no-go-how-a-pod-lost-its-gpu-limit-over-ssh-66a90e89edce)

### ONE Summit 2026

On December 10, Kenji Shimizu of Midokura Japan spoke at ONE Summit 2026 in Tokyo about combining multi-cluster scheduling with HAMi GPU sharing to explore more energy-efficient AI infrastructure.

The talk, *Green AI Factory: More Tokens per Watt with Multi Cluster Controller with HAMi GPU Slicing*, covered cross-cluster workload routing, fine-grained GPU sharing and energy optimization.

- **Session:** Green AI Factory: More Tokens per Watt with Multi Cluster Controller with HAMi GPU Slicing
- **Date:** December 10, 2026
- **Location:** ONE Summit 2026, Tokyo, Japan
- **Speaker:** Kenji Shimizu (Midokura Japan)

Related material: [Conference schedule](https://onesummit2026.sched.com/event/2fG2A/green-ai-factory-more-tokens-per-watt-with-multi-cluster-controller-with-hami-gpu-slicing-kenji-shimizu-midokura-japan)

### International Developers Continue Sharing HAMi Practices

This week, the international community held new discussions around HAMi DRA, GPU sharing and multi-tenant resource management.

#### **Ivan Porta**

Ivan shared considerations for moving from traditional HAMi scheduling to HAMi-DRA, including ResourceClaims, runtime resource limits and differences in scheduling policy.

![Ivan Porta's notes on migrating from traditional HAMi scheduling to HAMi-DRA](/images/blog/hami-community-weekly-vol-05/ivan-porta-hami-dra-post.png "no-caption")

#### **Avesh Padaya**

Avesh shared a GPU-sharing experiment from Kubernauts Meetup in which HAMi supported ten inference service replicas on a single node with four L40S GPUs. The experiment configuration and test code are open source.

Project: [https://github.com/Avesh-code/hami-meets-openkubes](https://github.com/Avesh-code/hami-meets-openkubes)

## 04 | Upcoming Community Events

### KubeCon + CloudNativeCon Europe 2027

KubeCon + CloudNativeCon Europe 2027 will take place in Barcelona, Spain, from March 15 to 18, 2027.

CNCF announced the full schedule this week. The HAMi community will participate in five related activities covering project progress, GPU virtualization, heterogeneous device scheduling, developer practices and community collaboration.

![KubeCon + CloudNativeCon Europe 2027 event poster](/images/blog/hami-community-weekly-vol-05/kubecon-europe-2027.webp "no-caption")

Event details: [KubeCon + CloudNativeCon Europe 2027](https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/program/schedule/)

### Pre-KCD Pune Meetup: Isolated Clusters, Shared GPUs

On December 12, the Docker Pune community will hold a Pre-KCD Pune 2027 Meetup in Pune, India.

Anish Bista will lead the hands-on workshop *Isolated Clusters, Shared GPUs: Hands-on Multi-Tenant Kubernetes with Kamaji and HAMi*, focusing on multi-tenant Kubernetes clusters and GPU sharing.

- **Date:** December 12, 2026
- **Location:** Humancloud, Pune, India
- **Speaker:** Anish Bista (KubeRox)

Event details: [Docker Pune Meetup](https://www.meetup.com/docker-pune/events/317639679/)

Thank you to every maintainer, contributor and community partner for your continued participation. See you next week!
