---
title: "My HAMi LFX Mentorship Journey: Making Shared GPUs Observable"
date: "2026-12-14"
excerpt: "HAMi LFX Mentorship participant Thanh Loi Hoang reflects on his work in GPU observability, covering monitoring metrics, Grafana dashboards, alerts and runbooks, SLI/SLO design, and OpenTelemetry tracing."
author: "Thanh Loi Hoang"
category: "Community & Events"
coverDisplay: "text"
tags: ["HAMi", "LFX Mentorship", "GPU Observability", "OpenTelemetry", "Open Source"]
---

> This article was contributed by Thanh Loi Hoang, a graduate of the third HAMi community LFX Mentorship term.

I am an LFX Mentorship participant in the HAMi community. [HAMi](https://github.com/Project-HAMi/HAMi) is a CNCF incubating project that allows multiple workloads in a Kubernetes cluster to share the same GPU while setting independent memory and compute limits for each workload.

I am currently pursuing a PhD and also work as a research engineer, focusing primarily on observability for AI infrastructure. The opportunity to work on GPU observability in the HAMi community therefore aligned closely with both my research and technical interests.

## How I Found HAMi

I first learned about HAMi at KubeCon Europe 2025, where a HAMi maintainer gave a technical talk. Efficient GPU utilization is an important topic in AI infrastructure, and I had long been interested in GPU-sharing technology, so I wanted to learn more about the project.

I later attended KubeCon Japan 2026. I met many interesting people and visited many booths there, including HAMi's.

That was where I first met Reza Jelveh, who would later become one of my mentors, and briefly discussed dynamic MIG with him.

A few weeks later, I happened to meet Reza again at Open Source Summit Korea. This time I introduced myself and asked about recent developments in HAMi. Around then, I had seen a HAMi post on LinkedIn recruiting for the LFX Mentorship program, so I asked him about it.

The observability project appealed to me. I already had some experience with Prometheus, Grafana, OpenTelemetry, Kubernetes, and HAMi, but I was not sure whether my knowledge and experience were enough to apply.

Before that, I had submitted two PRs to HAMi-core, but neither had been merged.

When I asked Reza whether I should apply, he offered a piece of encouragement that can be summed up as: **Be confident, trust your abilities, and do not be afraid to try something new.**

Those words stayed with me. After our conversation, I went home and began preparing my application.

I spent nearly a week updating my public profiles and résumé and carefully writing my application letter. I included a project proposal explaining why I wanted to join LFX Mentorship, how the project related to my research background, and how it could help my future work.

I was still nervous after submitting the application. When the acceptance email arrived and I learned that I was one of the four participants selected by HAMi, I was delighted and deeply grateful to the HAMi community for the opportunity.

During the first few weeks, I followed a milestone-based plan prepared by my mentor Mesut Oezdil and kept my mentors informed about my findings and progress at every stage.

In the second week, I submitted my first Issue and PR of the mentorship to the HAMi-DRA repository. The main goal was to make the monitoring metric names conform to Prometheus conventions and stay consistent with other metrics in HAMi ([HAMi-DRA #144](https://github.com/Project-HAMi/HAMi-DRA/pull/144)).

It was a small change, but it was my first successfully merged contribution during LFX Mentorship.

## My Technical Work

Over the following weeks, I worked on several aspects of HAMi observability, including monitoring metric fixes, Grafana dashboard improvements, alerting, service-level indicators, and distributed tracing.

### Fixing Monitoring Metric Issues

Accurate and reliable metrics are the foundation of observability. At this stage, I fixed three monitoring-related issues:

- Container-level metrics remained after a Pod had stopped running ([#3294](https://github.com/Project-HAMi/HAMi/pull/3294));
- The quota usage ratio did not account for the memory factor ([#3339](https://github.com/Project-HAMi/HAMi/pull/3339));
- HAMi-DRA could report an incorrect device index in some cases ([HAMi-DRA #226](https://github.com/Project-HAMi/HAMi-DRA/pull/226)).

I also marked one duplicate metric and one redundant label as deprecated. They are planned for removal in a future release, giving users enough time to update their existing dashboards.

### Improving the Grafana Dashboard

HAMi could already collect and expose many GPU monitoring metrics, but some of them were not yet fully represented in the Grafana dashboard.

I therefore added several panels to the existing [Grafana dashboard](https://project-hami.io/zh/docs/userguide/monitoring/grafana-dashboard), including:

- Actual versus allocated GPU core usage for a Pod;
- Idle container monitoring;
- Resource quota usage by Namespace;
- MIG instance placement.

![Two Pods sharing one GPU: each Pod's GPU core usage alongside its allocated share](/images/blog/hami-lfx-mentorship-gpu-observability-journey/grafana-gpu-core-usage.png "unnumbered-caption")

### Establishing Alerts and Troubleshooting Guides

Users cannot watch a monitoring dashboard at all times. After improving the metrics and visualizations, I shifted my focus to alerting.

I wrote an [Alerting and Runbooks guide](https://project-hami.io/zh/docs/userguide/monitoring/alerting-and-runbooks) containing seven alerting rules, each with a corresponding runbook to help users locate and troubleshoot problems after receiving an alert.

Because HAMi supports many types of hardware and clusters differ in configuration and operating environment, users can adjust the alert thresholds to suit their own circumstances.

### Introducing SLIs and SLOs

Alerts help users detect anomalies quickly, but production users also need to understand how HAMi performs over longer periods.

I therefore proposed six Service Level Indicators (SLIs) based entirely on HAMi's own monitoring metrics ([#3376](https://github.com/Project-HAMi/HAMi/issues/3376)):

- Availability
- Freshness
- Reliability
- Latency
- Correctness
- Completeness

Some of these SLIs can be implemented with existing metrics, while others require new monitoring metrics.

I also wrote an [SLI and SLO guide](https://project-hami.io/zh/docs/next/userguide/monitoring/slis-and-slos) that explains what the indicators mean and how to set Service Level Objectives (SLOs) based on them, helping users continuously evaluate HAMi's performance.

### OpenTelemetry Tracing

Monitoring metrics can tell us how many Pods have failed, but metrics alone are often not enough to determine which Pod failed or at which stage the failure occurred.

That is where tracing becomes useful.

I designed and implemented [OpenTelemetry-based tracing](https://project-hami.io/zh/docs/next/developers/opentelemetry-tracing-design) for GPU Pod scheduling and device allocation in HAMi.

By passing trace context through Pod annotations, we can see the scheduler's Filter and Bind steps and the device plugin's Allocate step in a single trace. The trace also shows the selected node and GPU.

![A trace for one GPU Pod in Jaeger, showing filter and bind spans from hami-scheduler and an allocate span from hami-device-plugin](/images/blog/hami-lfx-mentorship-gpu-observability-journey/jaeger-opentelemetry-trace.png "unnumbered-caption")

**During the 12 weeks of LFX Mentorship, I had** [**30 PRs**](https://github.com/search?q=org%3AProject-HAMi+author%3Aloiht2+is%3Apr+is%3Amerged+merged%3A2026-09-07..2026-11-26&type=pullrequests) **successfully merged across the HAMi, HAMi-DRA, and HAMi website repositories.**

The new Grafana dashboard panels and alerting guide are already available to users in HAMi v2.11.0. The SLI-related metrics and tracing capabilities are planned for the next release, v2.12.0.

## What I Learned

Beyond the technical results, this experience reshaped how I think about participating in open-source projects, collaborating on technology, and designing and delivering features that meet users' needs.

### Progress Step by Step

In our first meeting, Mesut told me not to rush and not to try to understand everything at once.

The learning plan he prepared started with the fundamentals of observability, then gradually moved through HAMi's repositories and eventually expanded into observability across multiple repositories.

This approach made a project that had initially seemed very complex easier to understand. It allowed me to build new knowledge at each stage before moving on to deeper work.

### Give Technical Talks from the Audience's Perspective

Giving a technical talk to engineers is very different from presenting at an academic conference.

Mesut told me that an audience wants genuinely useful information from a technical talk. The message should therefore be as clear and concise as possible and communicate the most important points directly.

Sometimes two or three sentences are enough to explain an issue; it does not need an entire paragraph. Diagrams, real code, and actual runtime results often communicate more effectively than a large amount of prose.

Now, before every technical talk or Issue and PR description, I ask myself: **What do I most want the reader or audience to understand?**

### **Start with One Small PR at a Time**

For new open-source contributors, I recommend beginning with a small PR with a clear goal. Such changes are easier to manage and reduce the review burden on maintainers, making the whole contribution process smoother.

### **Write Tests First, Then Validate on a Real Cluster**

Unit tests are important because they help me verify that the code behaves as expected before I push it.

If I forget to run the tests, HAMi's CI runs them on every PR.

If I miss some test cases, Codecov points out which changed lines are not covered.

Unit tests, however, only cover the cases I have considered. Testing on a real cluster helps uncover issues that unit tests may miss. Before opening a PR, I therefore also build an image and inspect the actual output in a test cluster.

### **Design for General Use Cases**

Working with Reza changed how I think about technical design.

At the time, he was preparing a talk about cross-platform observability for Observability Summit Europe. I ran tests for the talk and shared my findings and opinions.

For example, the HAMi scheduler places Pods on different types of hardware, so its observability features should work across those platforms as well.

I now always ask myself: **Will this design work in other scenarios too?**

### **Write Down and Share What You Learn**

This is something I learned from my mentor Jimmy Song. He often turns what he learns and practices into technical articles and shares them with the community.

Writing is a valuable way to organize knowledge. It helps me revisit what I have learned, deepen my understanding, and retain it longer.

These notes may also help others who are interested in the same technical field.

## Advice for Future Mentees

If you are considering applying to LFX Mentorship, have already become an LFX mentee, or are just beginning to participate in open source, here are some lessons I would like to share.

**1. Trust yourself and take the first step**

If you are hesitant or doubt your abilities as I once did, give yourself a chance and try stepping outside your comfort zone.

**2. Open an Issue before writing code**

When you find something that could be improved, first discuss it with the maintainers through an Issue. Getting feedback before implementation helps confirm whether the idea fits the project's needs and direction.

**3. Follow the project's existing conventions and implementation patterns**

Before writing new code, learn how the project handles similar problems and follow those patterns as closely as possible. This preserves consistency and makes your contribution easier for maintainers to understand and review.

**4. Research existing technical approaches thoroughly**

Before introducing a new feature, study relevant designs and implementations in other open-source projects.

When implementing tracing, for example, I studied how Kubernetes traces the API Server and Kubelet and how Tekton stores trace context in annotations. When designing alerting rules, I also consulted the kubernetes-mixin alerting rules and Prometheus Operator runbooks.

If you still cannot find an existing approach after thorough research, congratulations—you may have found a topic worth exploring in depth.

**5. Communicate proactively with maintainers**

Talk with maintainers about your ideas, share your understanding of the project and what you learn in practice, and do not be afraid to ask when something is unclear.

## Next: Continuing My Open-Source Journey

I will continue working on HAMi observability and gradually explore other technical areas of HAMi, contributing to more projects across the HAMi organization.

I also hope to keep turning what I learn and practice into technical articles, both to reinforce my own knowledge and to share those experiences with people who may find them useful.

## Acknowledgments

I would like to thank my three mentors, **Mesut Oezdil, Reza Jelveh, and Jimmy Song**, for their guidance and help throughout this journey; the HAMi community members for their code reviews and support; and the Linux Foundation's LFX Mentorship program for this valuable opportunity to learn and contribute.

If you use HAMi but find that its current observability capabilities do not provide the GPU runtime information you need, I would be very interested to hear your feedback. You can talk with us through a [GitHub Issue](https://github.com/Project-HAMi/HAMi/issues) or visit the [HAMi community page](https://project-hami.io/zh/community) to find community channels and meeting schedules.

If you are also considering applying to LFX Mentorship, visit the [LFX Mentorship website](https://mentorship.lfx.linuxfoundation.org/) to see which projects are currently open for applications.

**For me, this open-source journey began with a single question to a maintainer.**
