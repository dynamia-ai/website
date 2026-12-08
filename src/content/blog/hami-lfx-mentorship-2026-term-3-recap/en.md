---
title: "Graduation Recap | LFX Mentorship 2026 Term 3 Concludes Successfully"
date: "2026-12-08"
excerpt: "This recap follows four HAMi mentees through 12 weeks of open-source work in LFX Mentorship 2026 Term 3, covering GPU-sharing documentation, memory isolation, HAMi-core performance optimization, and GPU observability."
author: "HAMi 社区"
category: "Community & Events"
coverDisplay: "text"
tags: ["HAMi", "LFX Mentorship", "Open Source Community", "GPU Sharing", "GPU Observability"]
---

On November 27, 2026, LFX Mentorship 2026 Term 3 officially concluded, with all four HAMi community mentees successfully completing the program.

Since applications opened in August, the HAMi community received 597 applications from 511 applicants. One mentee was selected for each of four technical projects, and the 12-week mentorship program officially began on September 7.

Over the past three months, the four mentees took an active role in HAMi development, testing, documentation, and community collaboration. Together, they merged more than 70 PRs across five code repositories, and some of their technical work has already shipped in HAMi v2.11.0.

Let us look back at the outcomes of this LFX Mentorship term.

![Overview of the LFX Mentorship 2026 Term 3 project outcomes](/images/blog/hami-lfx-mentorship-2026-term-3-recap/term-3-outcomes-en.png "no-caption")

## 1. About LFX Mentorship

LFX Mentorship is an open-source mentorship program run by the Linux Foundation. Through hands-on work in real open-source projects and guidance from mentors, it helps developers gain technical experience, learn open-source collaboration, and gradually become part of the global open-source community.

As a CNCF Incubating project, HAMi participates in LFX Mentorship to give developers practical opportunities to explore cloud-native technologies, GPU virtualization, and heterogeneous resource scheduling while advancing technical work around the project's real development needs.

## 2. Four Projects and Their Technical Outcomes

This HAMi LFX Mentorship term covered four areas: hands-on GPU-sharing training and documentation, GPU memory isolation, HAMi-core performance optimization, and GPU observability.

### Hands-On GPU-Sharing Course and Documentation

**Mentee:** Zou Junhao (@togettoyou)

**Mentors:** Jimmy Song, Reza Jelveh

**Project Issue:** website #656

For developers new to HAMi, the journey from understanding the fundamentals of GPU sharing to setting up an environment, allocating resources, and deploying a real application requires a step-by-step learning path.

While reviewing the existing Tutorials documentation, Junhao found that the community had already accumulated a number of hands-on labs, but the labs used different runtime environments and did not yet form a relatively complete learning path.

He worked with his mentors on a plan for the website documentation and hands-on course, then completed several improvements:

- Added a Concepts section to help users understand HAMi's core technologies;
- Improved the Choose your setup page with a feature support matrix verified against the source code;
- Wrote deployment guides for Tencent Cloud TKE, Alibaba Cloud ACK, and Huawei Cloud CCE, and validated them on the actual platforms;
- Built a nine-chapter hands-on GPU-sharing course in the hami-workshop repository, covering topics from GPU resource allocation to troubleshooting.

The course uses free Google Colab and kind environments, allowing learners to complete the labs without preparing their own GPU hardware.

**From documentation to scheduling performance optimization**

While writing documentation and reading the source code, Junhao also found ineffective configurations and redundant Pod deep-copy operations in the HAMi scheduler, and began optimizing them.

After the redundant deep-copy operations were removed, a KWOK simulation with 128 nodes and 4,096 Pods produced the following results:

| Test metric | Before optimization | After optimization | Change |
| --- | --- | --- | --- |
| Scheduling throughput | 14.33 Pod/s | 24.69 Pod/s | Up 72.2% |
| End-to-end P99 latency | 862.4 ms | 396.8 ms | Down 54.0% |
| Memory allocated per new Pod | 124.29 MiB | 9.49 MiB | Down 92.4% |

Across the mentorship term, Junhao submitted 23 PRs, 22 of which were merged. His work further improved HAMi's developer learning experience, documentation system, and scheduling performance.

### Improving GPU Memory Isolation

**Mentee:** Shivam Kumar (@maishivamhoo123)

**Mentors:** Mengxuan Li, Jimmy Song

**Project Issue:** HAMi #2125

In GPU-sharing scenarios, ensuring that different processes respect their assigned GPU memory quotas is fundamental to effective resource isolation.

HAMi previously passed GPU resource limits to HAMi-core mainly through environment variables. When processes were started through SSH, sudo, cron, or similar methods, those variables were not always inherited completely, allowing some processes to exceed the Pod's GPU memory limit.

Shivam reproduced the issue in an NVIDIA A16 GPU environment and further found that resource limits must be initialized before the first process creates the shared region.

After discussing the issue with his mentors and designing a technical approach, he introduced a file-based mechanism for delivering resource limits:

- The Device Plugin writes and mounts a resource-limit file;
- HAMi-core reads the resource-limit information from that file;
- The limitDelivery configuration supports switching back to environment-variable delivery on a per-node or per-Pod basis.

The fix **shipped in HAMi v2.11.0 and is enabled by default**.

In NVIDIA A16 and H100 test environments, processes started through kubectl exec, SSH, sudo, cron, and other methods all remained within the 3000 MiB Pod GPU memory quota set for the tests.

After completing the core implementation, Shivam added end-to-end tests (E2E) and a user guide, further strengthening the feature's validation and usage documentation.

### Reducing HAMi-core Initialization Overhead

**Mentee:** Anshuman Agrawal (@iemAnshuman)

**Mentors:** Mengxuan Li, Shouren Yang

**Project Issue:** HAMi #1662

When many processes initialize CUDA concurrently, HAMi-core's original implementation required each process to hold a lock while creating a CUDA Context and query the host PID through NVML.

With multiple processes starting at the same time, this flow could create lock contention and increase initialization time and CPU overhead.

Anshuman began by building a reproducible performance test environment. He developed a dedicated benchmark tool to record initialization latency, CPU time, and memory overhead for concurrent processes, and published the related test scripts and raw data.

After several rounds of technical discussion and validation, he introduced a Host PID Broker mechanism in the Device Plugin, along with a corresponding client and Context-latency instrumentation in HAMi-core. This reduced the CUDA Context creation and NVML calls required when retrieving host PIDs.

In a benchmark using four NVIDIA A100 GPUs and 64 concurrent processes:

- **cuInit initialization time** fell from 45.63 seconds with the Broker disabled to 3.09 seconds after the optimization, close to native CUDA's 2.79 seconds;
- After further optimizing the utilization monitoring thread's polling mechanism, the cumulative time for cuInit and the first Context fell to 27.15 seconds;
- Per-process CPU time fell from 21.38 seconds to 7.25 seconds.

The optimization process was not straightforward. Midway through the project, Anshuman's first approach was actually slower than the original implementation. By recording the results honestly and reassessing the bottlenecks, he and his mentors identified a better direction.

**In his final project summary, he shared one lesson: measure your change before you defend it.**

The project will continue with tests at larger process counts and on real Kubernetes nodes, alongside further improvements to the HAMi-core client documentation.

### Improving GPU Observability

**Mentee:** Thanh Loi Hoang (@loiht2)

**Mentors:** Mesut Oezdil, Reza Jelveh, Jimmy Song

**Project Issue:** HAMi #2126

As GPU clusters support a wider range of workloads, users need a more accurate view of resource allocation, actual utilization, GPU memory usage, and anomalies in the scheduling process.

During this mentorship term, Loi carried out systematic work on HAMi's GPU observability stack.

He first reviewed and optimized the existing monitoring metrics, standardized metric names and label conventions across HAMi-DRA and HAMi, fixed an issue where vGPUmonitor continued reporting terminated Pods, and improved the quota-memory conversion logic.

He then completed several additional pieces of work:

- **Grafana dashboards:** Cover GPU resource allocation, utilization, memory, quotas, MIG, and other monitoring dimensions;
- **Alerting guide:** Provides seven alerting rules and corresponding troubleshooting guides (Runbooks);
- **Service Level Indicators (SLIs):** Establishes six SLIs that rely only on HAMi's own monitoring metrics;
- **OpenTelemetry tracing:** Connects the Filter, Bind, and Allocate stages of a GPU Pod into a complete Trace, helping users analyze resource scheduling and allocation.

During development, validation on a real cluster also showed Loi that unit tests alone can miss issues in actual runtime environments. Since then, he has checked the real monitoring metrics on the test cluster before submitting each PR.

Across the mentorship term, Loi merged **30 PRs**, the highest number among this term's mentees, with tests accompanying every code change.

The related metric fixes and deprecations have shipped in HAMi v2.11.0. The remaining changes are in the master branch and are planned for release with v2.12.0.

## 3. Twelve Weeks of Open-Source Practice and Growth

From technical design and source-code review to implementation, performance testing, documentation, and code review, the four mentees took part in the complete development process for several real open-source projects.

They also encountered practical challenges along the way: limited test hardware, early performance optimizations that did not meet expectations, differences between unit-test results and behavior on real clusters, and technical approaches that had to be adjusted in response to community feedback.

These challenges are also part of everyday open-source development.

Through technical discussions, code reviews, and access to testing resources, the mentors helped the mentees refine their approaches. The mentees, in turn, turned what they learned into testing tools, technical documentation, and code contributions that future community developers can build on.

Limited testing hardware was a common challenge across several projects in this term. Based on that experience, the HAMi community plans to prepare testing hardware before the next mentorship term begins so that mentees have stronger development and validation support.

We are also pleased that all four mentees said they intend to continue contributing to the HAMi community after completing their projects.

## 4. Thank You for Every Open-Source Contribution

Congratulations to Zou Junhao, Shivam Kumar, Anshuman Agrawal, and Thanh Loi Hoang on successfully completing this LFX Mentorship term.

Thank you to the five community mentors for their guidance and support over the past 12 weeks:

- Mengxuan Li
- Jimmy Song
- Shouren Yang
- Mesut Oezdil
- Reza Jelveh

Special thanks to Mesut Oezdil for handling a large share of the PR reviews during this term, and to @spencercjh, @maverick-woo, @CodeHotel, and the other community contributors who joined the technical discussions and code reviews.

We also thank the Linux Foundation and CNCF for supporting LFX Mentorship and creating opportunities for developers around the world to take part in open-source projects and gain technical experience.

As the HAMi community continues to grow, we look forward to welcoming more developers interested in cloud-native technologies, GPU virtualization, heterogeneous resource management, and AI infrastructure.

Whether you contribute code, improve documentation, share your experience, or join an Issue discussion, every contribution deserves to be seen.

We hope to meet you in the next open-source journey.
