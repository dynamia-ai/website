---
title: "HAMi Community Weekly Vol. 03: Security Audit Preparations, LFX Mentorship Completion and Expanding Technical Influence"
date: "2026-11-27"
excerpt: "This HAMi Community Weekly covers progress on the security audit and community governance, the completion of LFX Mentorship 2026 Term 3, KubeCon talks and international community sharing, along with upcoming events."
author: "Dynamia"
category: "Community & Events"
coverDisplay: "text"
tags: ["HAMi", "Community Weekly", "Community Governance", "LFX Mentorship", "KubeCon"]
---

**This issue | November 20–27, 2026**

This week, the HAMi community continued to make progress in security governance, developer growth and technical ecosystem exchange.

From early preparations for the security audit and discussions of a new round of community collaboration mechanisms to the completion of LFX Mentorship projects and the release of a KubeCon talk video, HAMi continues to strengthen both the project and its community ecosystem.

Here is a look back at the latest news from the HAMi community.

![Technical progress and GitHub data from the third HAMi Community Weekly](/images/blog/hami-community-weekly-vol-03/weekly-summary-en.png "no-caption")

## This Week at a Glance

- **Security audit:** HAMi held its second Security Audit Meeting and continued the audit's early preparations.
- **Community governance:** The biweekly meeting discussed energy-aware scheduling, the GitHub Project board, the RFC process and Issue management.
- **Talent development:** LFX Mentorship 2026 Term 3 concluded, with all four HAMi projects submitted.
- **Technical sharing:** HAMi's Maintainer Track talk from KubeCon NA 2026 was published on the official CNCF YouTube channel.
- **Ecosystem outreach:** CNCF Head of Developer Experience Daniel Krook discussed HAMi in an interview, while the international community continued to share practical experiences with HAMi GPU sharing.

## 01 | HAMi Meeting Highlights

### HAMi Security Audit | November 26

On November 26, HAMi held its second Security Audit Meeting and continued the project's audit preparations.

The meeting covered threat modeling, the audit schedule and follow-up technical communication. Once the initial threat model is complete, the auditor will meet with the project team again, followed by a technical kickoff based on the formal audit schedule.

The community currently plans to complete the audit over roughly two releases, or four to five months, with the goal of finishing in time for KubeCon 2027.

A dedicated Discord channel has been set up so audit participants can share progress and coordinate their work.

### Community Biweekly Meeting | November 25

This week's Global Community Biweekly Meeting covered scheduling strategies, project collaboration and community governance, with several technical proposals moving into follow-up discussions.

- **Energy-aware scheduling strategy**

Community contributor Sankalp proposed introducing an Advisor that considers P95 latency for online inference tasks, batch-job deadlines and energy use when recommending either Binpack or Spread scheduling.

- **GitHub Project Roadmap management**

Shouren introduced a new GitHub Project board. Work previously collected in the Roadmap Issue is being moved to the board, with Sub-issues tracking individual tasks.

The meeting also discussed several possible approaches to using cgroup for resource limits with the new driver. The topic will be explored further.

- **Issue and RFC management**

To address duplicate Issues and proposals that remain unattended for long periods, the meeting discussed improving Issue classification, regularly reviewing the project board and establishing a standard RFC process.

The community is also exploring a dedicated RFC repository or directory to make technical proposal discussions and follow-through more structured.

- **Ecosystem collaboration and developer exchange**

The meeting also shared progress on collaboration around Google TPU, adding HAMi-core to vLLM CI and the GPU Descheduler project.

LFX Mentorship participant Thanh-Loi also discussed plans to share project experience and continue the Observability Lab.

## 02 | Technical Progress This Week

### **Technical Progress This Week**

- **Device-aware preemption:**

The scheduler adds a `/preempt` extension endpoint that identifies lower-priority Pods that should yield resources, improving GPU scheduling for higher-priority workloads.

- **Topology-aware scheduling:**

SuperPod-aware scheduling places Pods from the same distributed workload in the same SuperPod whenever possible while accounting for rack topology.

- **NVIDIA MPS v3:**

The device plugin adds MPS v3 as a new partitioning backend, further extending GPU sharing options. It has been merged but not yet formally released and currently targets the R620 driver branch.

- **Resource isolation improvements:**

ResourceQuota issues were fixed for the Mthreads, Iluvatar, MetaX, Kunlunxin and Ascend device backends. HAMi-core also improved CUDA Graph SM compute limits and GPU memory statistics.

- **Improved observability:**

OpenTelemetry was introduced across key scheduling stages, including admission, Filter, Bind and device allocation.

### **Release and Project Updates**

- **GPU Descheduler v0.0.3 released:**

The release validates GPU capacity and health before migration and fixes deadlocks and Placement occupancy issues.

- **HAMi v2.12 Roadmap:**

Cross-repository tracking work is being split into separate tasks, including MPS v3 and automatic GPU defragmentation.

- **HAMi-DRA:**

Support was added for converting resource requests for Enflame GCU devices.

### **Community Ecosystem and Documentation**

- **HAMi Workshop:**

Nine hands-on chapters were added, combining Colab, kind and HAMi-core exercises to help developers get started.

- **Technical documentation:**

New SLI/SLO guidance and a design document for fractional GPU cost attribution were added to the official website.

- **Community adopters:**

Lintasarta Cloudeka was added to the adopter showcase on the HAMi website.

## 03 | HAMi Community Updates

### LFX Mentorship 2026 Term 3 Concludes

Linux Foundation Mentorship 2026 Term 3 officially concluded on November 27.

All four HAMi projects for the term were submitted, covering practical GPU sharing, GPU memory isolation, HAMi-core performance optimization and GPU observability.

Projects and Mentees in this term:

| Project | Mentee |
| --- | --- |
| GPU Sharing Workshop and Documentation | Junhao Zou (togettoyou) |
| Fix GPU Memory Isolation for Child and SSH Processes | Shivam Kumar (maishivamhoo123) |
| Reduce HAMi-core Initialization Lock Contention | Anshuman Agrawal (iemAnshuman) |
| HAMi GPU Observability - Metrics and Dashboards | Thanh Loi Hoang (loiht2) |

From technical practice to documentation, the four projects cover several important areas of the HAMi ecosystem.

Thank you to all four Mentees for their work during the program, and to the mentors and community maintainers for their guidance and support. We look forward to seeing these results continue to create value for the HAMi community.

### KubeCon NA 2026 Talk Video

On November 20, the video of Mengxuan Li's Maintainer Track talk at KubeCon + CloudNativeCon North America 2026 was published on the official CNCF YouTube channel.

Titled **Optimize Your Heterogeneous AI Cluster**, the talk presented HAMi's technical progress in managing resources across heterogeneous AI clusters.

Topics included:

- **Combined scheduling strategies:** Meeting the scheduling needs of different workloads.
- **Elastic scaling support:** Further improving resource management for GPU clusters.
- **AMD device support:** Extending the management and sharing of heterogeneous GPU devices.
- **Dynamic MIG:** Exploring more flexible ways to partition GPU resources.
- **HAMi DRA:** Introducing a lightweight approach based on Kubernetes DRA and collaboration with scheduling projects including KAI Scheduler and Volcano.

This was HAMi's first Maintainer Track talk since entering the CNCF Incubating stage and highlighted the project's continued exploration of heterogeneous compute management and Kubernetes resource scheduling.

**Watch the talk:**

[Watch the KubeCon NA 2026 talk](https://www.youtube.com/watch?v=fK2SRPUgi1s)

### HAMi Featured in an Interview with CNCF's Head of Developer Experience

On November 23, The Linux Foundation YouTube channel published an interview with CNCF Senior Director of Developer Experience Daniel Krook titled *Kubernetes Is Becoming the AI OS*.

The interview discussed Kubernetes' role in AI infrastructure and the path of open-source AI stacks into production.

HAMi was mentioned as an example of GPU sharing. The discussion covered multi-cluster management and GPU resource sharing, including how HAMi can divide one GPU into multiple virtual GPUs for different workloads to share.

**Watch the interview:**

[Watch the interview with Daniel Krook](https://www.youtube.com/watch?v=kouFFYzDxR4)

### International Developers Continue to Share HAMi Experiences

This week, HAMi also continued to receive attention from international community members and technology partners.

**Mesut Oezdil:**

Shared the GPU Descheduler project, explaining how to specify a Pod's target node and GPU and check resource capacity before migration so the existing workload is not disrupted when capacity is insufficient.

![Mesut Oezdil shares practical experience with GPU Descheduler](/images/blog/hami-community-weekly-vol-03/mesut-oezdil-gpu-descheduler.png "no-caption")

**Julien Semaan:**

Shared a KubeCon NA 2026 technical talk on combining KAI Scheduler with HAMi-core to make time-slicing-based GPU sharing safer.

- [Watch the talk](https://lnkd.in/gcJjUvAt): [https://www.youtube.com/watch?v=Vw7DTM1SV60](https://www.youtube.com/watch?v=Vw7DTM1SV60)

**Sudipto Baral:**

Shared an experience using HAMi in an AMD GPU homelab cluster, focusing on requesting GPU resources through the Pod Spec.

![Sudipto Baral shares experience with HAMi on an AMD GPU cluster](/images/blog/hami-community-weekly-vol-03/sudipto-baral-amd-gpu.png "no-caption")

From community projects to practical use in real environments, more developers are paying attention to HAMi's role in heterogeneous GPU resource management.

## 04 | Upcoming Community Events

### Kubernauts Meetup

HAMi will take part in an **online technical meetup** organized by the Kubernauts community to discuss GPU sharing and sovereign AI infrastructure with developers.

- **Topic:** HAMi Meets OpenKubes: NVIDIA GPU Sharing for Sovereign AI Infrastructure
- **Time:** December 3, 18:00–19:30 CET (December 4, 01:00–02:30 Beijing time)
- **Format:** Online

The session will cover GPU sharing, NVIDIA MIG, HAMi and multi-tenant LLM infrastructure, with discussion of relevant technical practices and applications.

![Kubernauts Meetup: HAMi Meets OpenKubes event cover](/images/blog/hami-community-weekly-vol-03/kubernauts-meetup.jpg "unnumbered-caption")

**Register:**

[https://www.meetup.com/kubernauts/events/317380020/](https://www.meetup.com/kubernauts/events/317380020/)

### KCD Hangzhou

KCD Hangzhou 2026 will take place at Yungu Center in Hangzhou on November 28.

Under the theme **“Cloud Native in the Age of Agents”**, the conference will focus on Agent on Kubernetes, with technical topics including Agent infrastructure, AI observability and AI inference engines. Everyone interested is welcome to attend.

- **Date:** November 28, 2026
- **Venue:** Yungu Core, Yungu Center, Hangzhou

**Event details:**

[https://mp.weixin.qq.com/s/epSUvLcWfQKkdnJZpUJ8Hg](https://mp.weixin.qq.com/s/epSUvLcWfQKkdnJZpUJ8Hg)

![KCD Hangzhou 2026 event poster](/images/blog/hami-community-weekly-vol-03/kcd-hangzhou-2026.png "no-caption")

Thank you to every maintainer, contributor, Mentee and ecosystem partner for your continued participation. HAMi's growth depends on the community building it together. See you next week!
