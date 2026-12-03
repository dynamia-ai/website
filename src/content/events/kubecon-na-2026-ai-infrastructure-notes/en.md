---
title: "Notes from KubeCon NA 2026: A New Landscape for AI Infrastructure in an Open Ecosystem"
linktitle: "Notes from KubeCon NA 2026"
date: "2026-12-03"
author: "Dynamia"
excerpt: "Reporting from KubeCon NA 2026 in Salt Lake City, Dynamia Co-founder and HAMi author Mengxuan Li shares observations on open source collaboration, heterogeneous compute management, and the evolution of AI infrastructure."
category: "Events"
coverImage: "/images/events/kubecon-na-2026-ai-infrastructure-notes/cover.png"
tags:
  - KubeCon NA 2026
  - HAMi
  - AI Infrastructure
  - Heterogeneous Compute
  - Open Source Ecosystem
---

*Author: Mengxuan Li, Co-founder of Dynamia and HAMi author*

1. A Scene That Exceeded Expectations

Before traveling to Salt Lake City, I kept thinking about one question: after Run:ai became open source, would it affect our development in the North American compute management market to some extent?

Because this involved the team's future strategic direction, some concern was inevitable. North America has always been the market where NVIDIA's ecosystem has the greatest influence, and the vendor's investment in scheduling and virtualization is clear to see. KAI Scheduler and the GPU partitioning components can also be adopted independently. If a team already uses NVIDIA hardware and software, following the vendor's path is a natural choice.

What concerned me more was how teams that already had their own clusters and were running different businesses would make this decision. In GPU virtualization and scheduling, how much new discussion could Dynamia and HAMi generate, and how much room would there be for us?

Once I arrived, I found that the market was far more open to different choices than I had expected. The situation was not quite what I had imagined.

The most immediate impression was that **HAMi is now far better known overseas than I expected.**

It was not only NVIDIA. People from AMD, Google TPU, Microsoft, and AWS teams were already familiar with HAMi, and some teams were actively researching and comparing HAMi with other GPU management solutions. Some developers who were already using HAMi came to the booth with no need for an introduction to its basic features. They went straight to the question: **What are you planning to do next?**

Compared with our previous trip to Europe, another clear change came from ecosystem partners. For example, one cloud platform proactively listed us as a partner and said it was willing to provide rentable cloud test environments so that we could get the solution running first.

Of course, these were my personal interactions at the event and do not amount to statistics. Even so, their frequency genuinely exceeded my expectations.

Alongside these new encounters, some meetings felt more like old friends finally getting together. The LinkedIn team, for example, had learned about HAMi through the open source community and started experimenting with it during the v2.8 period. Many of the later v2.9 optimization requests also came from their feedback on Slack.

Previously, we could only communicate across time zones. This time, we finally met in person at the conference.

Their specific business scenarios and deployments can be developed into case studies later. But the simple fact that they have already been using HAMi in production for some time is more persuasive than any promotion.

**My strongest takeaway from the conference was therefore very simple: we are far more popular than we had imagined.**

![Conversations at the HAMi booth during KubeCon NA 2026](/images/events/kubecon-na-2026-ai-infrastructure-notes/kubecon-na-hami-booth.jpg "no-caption")

## 2. There Is No One-Size-Fits-All Solution

The conversations at the event further strengthened our confidence in our current technology and product direction. Even in the North American market, where vendor technology ecosystems are highly mature, many enterprise users still have clear requirements for open compute management solutions, compatibility with existing clusters, and integration across technology stacks.

Behind HAMi's popularity lies a question worth exploring more deeply: where does the value of our technology actually come from?

We have always believed that there is no single AI infrastructure solution suitable for every user. HAMi's value comes not only from its own capabilities, but also from its position within the broader AI infrastructure stack.

NVIDIA has built a complete technology system spanning hardware, virtualization, resource scheduling, and inference frameworks. For clusters built from scratch according to its recommended architecture, the vendor solution has an inherent and very real advantage.

The approach is somewhat like Apple's: hardware and software are designed together as a complete stack, and the vendor has already handled many things that users would otherwise need to coordinate themselves. If you can adopt the full package, it is certainly convenient. But the existence of Apple's iOS ecosystem does not mean Android cannot thrive. Both have large audiences and substantial room to grow.

From one perspective, HAMi is more like Android: it does not require users to replace what they already have, and it can work with different vendors and different tools.

In real enterprise environments, users may be unable or unwilling to build entirely around one vendor's recommended architecture. What they often have is a cluster that has already been running for years. GPUs may have been purchased in several batches, drivers and Kubernetes may follow different upgrade windows, and migration can be expensive. A cluster also frequently contains more than one type of accelerator: newly purchased cards, previous-generation cards, AMD hardware, and accelerators from Chinese vendors may all coexist.

**The quality of a technical solution ultimately depends on a user's actual environment and requirements. No single solution can cover every scenario, and the long-term value of Dynamia and HAMi comes from the complexity of real enterprise environments.**

We are not trying to replace anyone. We are giving users in these real environments another choice—one that is more dependable and inclusive, and that can coexist with vendor solutions.

That coexistence is not just a slogan. We saw a good example at this ContribFest: since v0.16.4, NVIDIA's KAI Scheduler can use kai-resource-isolator to deliver HAMi-core into a Pod. KAI makes the placement decision, while HAMi-core makes the VRAM limit effective. Each project manages one layer, and the two can be used together.

That is also the layer I increasingly want us to build well.

Enterprises have their own reasons for choosing a scheduler, a GPU vendor, or a model deployment method. Their AI workloads are also constantly changing. Model service platforms must support continually growing token production demands; scientific computing must support compute-intensive tasks; and internal model fine-tuning, evaluation, and agent applications are gradually being connected.

We believe enterprises need infrastructure that can remain compatible with existing environments, support multiple types of compute devices, and continue evolving with their businesses and technology. This is why Dynamia has chosen an open technology path. Through compute virtualization, heterogeneous resource management, scheduling, and ecosystem integration, we hope to help enterprises keep improving their AI infrastructure on top of their existing technology systems while reducing the migration and management costs caused by changes in hardware and software environments.

## 3. Where Does Our Confidence Come From?

The division of responsibilities described above is not accidental. AI infrastructure is a complex, multilayered system, and no single project can solve every problem alone. The more complete an ecosystem becomes, the more its projects need to identify their roles, integrate with one another, and form a competitive end-to-end solution.

HAMi is responsible for layers such as compute virtualization and resource management. It collaborates with other open source projects and is incorporated into shared best practices: upward, it works with schedulers, queues, and inference frameworks; downward, it connects to compute devices from different vendors.

Adapting heterogeneous compute from Chinese vendors is another area in which we invest over the long term. Through technical adaptation, open source contributions, and ecosystem integration, we can help domestic chip vendors bring relevant capabilities and practices into the international open source ecosystem, while giving enterprises a more mature technical path for adopting different types of compute devices.

From the perspective of open source communities, heterogeneous hardware support broadens the range of environments their technical solutions can serve. For domestic chip vendors, mature software adaptation and practical experience can help further develop their ecosystems. For users, it can lower the technical barrier to adopting heterogeneous compute.

Between these three groups, Dynamia plays a connecting role through technical adaptation, open source contribution, and ecosystem integration.

Throughout this process, Dynamia uses HAMi to add support for Chinese GPUs to the international community, while also helping domestic chip vendors bring strong practices into the open source ecosystem.

**The needs of users, communities, and vendors converge here. Users who want to adopt Chinese chips need Dynamia's best practices; communities can serve more environments with support from these chips; and vendors with mature adaptations are more willing to embrace the open source ecosystem.**

On this foundation, Dynamia further develops products for real enterprise production environments.

For enterprises that already operate Kubernetes or OpenShift clusters, HAMi Enterprise provides GPU virtualization, resource isolation, heterogeneous device management, and scheduling, together with enterprise-grade technical support for production environments.

For enterprises that need to manage multiple teams, multiple clusters, and different types of AI workloads, the HAMi Platform provides unified compute resource pools, resource quotas, usage observability, metering and billing, and auditing to support centralized management and ongoing operation of enterprise compute resources.

This reflects a deliberate choice: invest our effort where we are strongest and where the industry has a real need, and create value there that cannot easily be replaced. The three sessions we delivered at this KubeCon were concrete technical expressions of that positioning.

## 4. Three Sessions: Ecosystem, Technology, and Hands-On Practice

### Inference Day: Exploring Inference Service Coordination with Red Hat

Our joint session with Yuchen Fama from Red Hat discussed an architecture built on DRA + Kueue + HAMi + vLLM/llm-d.

What I wanted to explore was a point that is easily overlooked: when an enterprise starts running multiple inference instances on the same GPU, partitioning GPU resources is only one part of the picture. The runtime state of the inference service itself also affects the final performance.

With vLLM, for example, every inference instance maintains its own KV Cache, which stores intermediate computation results generated while the model processes context. If requests are distributed with ordinary round-robin routing, requests with the same prefix may be sent to different instances. The cache cannot be fully reused, which wastes VRAM and may increase time to first token.

llm-d's EPP routes requests according to the cache state of inference instances, sending requests with the same prefix back to an instance that already holds the relevant cache whenever possible.

We ran a set of tests on AMD MI355X hardware. Three vLLM instances each used 30% of HBM. In a test scenario with 128 prefix groups and QPS=8, ordinary round-robin routing achieved a cache hit rate of 45.2%; with EPP, that increased to 92.4%, while TTFT p90 fell from 251 ms to 157 ms.

In a separate capacity test, under service objectives of TTFT no higher than 500 ms and average ITL no higher than 60 ms, goodput increased from 6.5 req/s to 11.8 req/s, about 1.81 times the original result.

These results correspond to a specific combination of hardware, model, and test configuration. They should not be interpreted as evidence that every inference scenario will deliver the same gains. They do show one thing: there is genuine room for coordinated optimization between GPU resource allocation and inference request routing.

Alongside routing, we also compared HAMi-Core and MIG under different inference workloads. In prefill-intensive scenarios with low cache hit rates, HAMi-Core can borrow temporarily idle compute from other tasks. In decode-heavy scenarios where isolation and stability matter more, MIG's hardware isolation also has advantages.

The right choice in an actual deployment depends on the model, workload characteristics, and service objectives.

This is why we had already been participating in llm-d-related work before the conference. If you look only at how much of a GPU has been allocated, it is easy to miss a question enterprises truly care about: with the same hardware, can the system process more requests within the response time required by the business? The compute management layer cannot answer that question alone. Request routing, caching, and the model runtime all need to be considered together before you can see where to go next.

> Dynamia HAMi Enterprise is now compatible with Red Hat OpenShift, and its relevant container component images have passed Red Hat certification. Enterprises already using OpenShift can introduce these compute management capabilities into their existing platform.

![Mengxuan Li and fellow speakers at Cloud Native AI + Inference Day](/images/events/kubecon-na-2026-ai-infrastructure-notes/inference-day.jpg "no-caption")

### Maintainer Track: Optimizing Heterogeneous Clusters

My Maintainer Track session focused on heterogeneous AI cluster optimization and introduced HAMi's progress in scheduling, virtualization, and heterogeneous device support.

The session highlighted four capabilities:

- **Combined scheduling strategies:** supports combinations of strategies such as spread, numa, and mutex, with annotations used to align a Pod's CPU NUMA node and GPU.
- **Flexible-MIG:** after a user declares a VRAM requirement, the scheduler places the Pod and the device plugin dynamically creates the MIG instance, allowing GPU partitioning to follow actual scheduling needs.
- **Remote GPU:** supports access to remote GPU resources so workloads can use GPUs on other nodes.
- **AMD support:** version 2.10 supports AMD GPU partitioning and isolation, AMD-DRA, and related metrics.

As the final slide of my session put it: **Ask for a share, not a card.**

What enterprises and teams may truly need is an on-demand share, not always an entire GPU. Whether the requirement is for a fraction of a GPU, a whole card, multiple cards, or resources across nodes, everything can be allocated and scheduled within one management system.

![Final slide from the HAMi Maintainer Track session](/images/events/kubecon-na-2026-ai-infrastructure-notes/maintainer-track.jpg "no-caption")

### ContribFest: Getting Hands-On from Scratch

The workshop was designed to help participants understand how GPU virtualization works from the ground up. My colleague Reza and I guided everyone through building an environment and running experiments from scratch.

No physical GPU server was required. Participants could run everything directly on a personal computer, using simulated GPUs and a Mock Device Plugin to build an operational Kubernetes environment.

Starting with HAMi installation, participants worked through experiments with GPU sharing and Binpack and Spread scheduling strategies, learned how DRA manages resources, and finally entered the GitHub repository to look for a suitable first contribution task.

We also demonstrated how HAMi can be combined with Volcano and KAI, and how device topology information from vendors including NVIDIA, AMD, MetaX, Kunlunxin, and AWS Neuron can be incorporated into a unified scheduling scoring mechanism.

From the perspective of an open source maintainer, technical presentations are only one part of the work. Helping people genuinely understand and participate in a project deserves our long-term investment.

![Hands-on exchange at the HAMi booth](/images/events/kubecon-na-2026-ai-infrastructure-notes/contribfest.jpg "no-caption")

## 5. Where Do We Go Next?

These sessions offered a concrete sense of HAMi's next stage of technical evolution. Our direction is clear: **first absorb and refine the capabilities we already have, then improve the underlying architecture and resource management around the evolution of the Kubernetes ecosystem and the practical needs of enterprise production environments.**

Based on our observations after returning from this KubeCon, the implementation approach of existing scheduler plugins is gradually becoming insufficient for new capabilities such as preemptive scheduling, batch scheduling, and autoscaling. As Kubernetes scheduling continues to evolve, HAMi also needs to keep improving its underlying scheduling architecture.

We may introduce v3, with a focus on improving support for clusters running Kubernetes v1.34 and later. Enterprise users can choose an appropriate technical path based on their own cluster versions and upgrade cycles, gradually gaining next-generation scheduling capabilities while keeping existing businesses stable.

**On this foundation, Dynamia will further develop the ability to adjust resources dynamically while workloads are running. One example is live workload migration: moving a task running on GPU A to GPU B without interrupting the task.**

For enterprises that need to continuously provide model inference services or run long-lived computing tasks, this can provide greater assurance for resource adjustment, cluster operations, and business continuity. It is also one of the directions in which Dynamia's commercial products can continue to develop.

At a deeper resource management layer, the Maintainer Track also announced several directions now in progress: SuperPod and rack-level topology, allowing inference resources across multiple nodes to be placed and scheduled as a whole; kernel-level isolation based on cgroup and MPS, further improving resource isolation; and Remote GPU at scale, supporting more flexible cross-node resource access.

Coordination for inference scenarios is progressing in parallel. HAMi handles control-plane compute management, while the data plane needs to work with projects such as llm-d. I am also continuing to participate in the llm-d community and hope to further explore coordinated optimization across compute scheduling, inference request routing, and model runtimes.

Of course, adaptation and best practices for heterogeneous compute from Chinese vendors will remain a major area of investment.

## 6. Closing Thoughts

Looking back, my conclusion from this North American trip is that the AI infrastructure ecosystem will not converge on a single choice. New clusters can adopt a complete vendor stack, while many real environments need to evolve steadily on top of their existing drivers, clusters, and chips. These two paths do not conflict, nor do they need to replace one another.

With agents attracting so much attention, nearly every major topic is now being discussed through the lens of agents: how to run them more efficiently, and what security and permission issues they introduce.

Even so, I do not believe that HAMi must redefine its technical direction simply because agents have become a major trend.

**Application patterns keep changing, but the reasonable allocation, management, and use of underlying compute resources remains a long-term problem. What we need to consider is how to make today's compute management capabilities serve these new AI workloads more effectively.**

Kueue, Volcano, llm-d, and HAMi each have their own place, and each advances AI infrastructure at its own technical layer.

HAMi continues to focus on compute virtualization and resource management, adapting downward to devices from different vendors and coordinating upward with schedulers, queues, and inference frameworks.

Building on this foundation, Dynamia turns open source technology into products and solutions for enterprise production environments, continuing to improve heterogeneous compute management, resource scheduling, isolation, and dynamic resource management.

At the beginning of cluster construction, resources need to be allocated. During business operations, they need to be adjusted dynamically. In an era of increasingly diverse AI workloads, we hope to help enterprises establish a compute management system that can adapt to hardware iteration, technological evolution, and business change.

That is where Dynamia and HAMi intend to keep investing.
