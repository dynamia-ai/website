---
title: "Dynamia Shares Heterogeneous Compute Scheduling Practices at MetaX MACA 2026"
date: "2026-12-26"
excerpt: "Mengxuan Li shares how HAMi handles GPU sharing and topology-aware scheduling on MetaX GPUs."
author: "Dynamia"
---

On December 26, the MACA 2026 Open Source Annual Conference, held under the theme “Open Source with MetaX,” took place at Raycom InfoTech Park in Beijing’s Zhongguancun. MetaX, the AI Infra Open Source Community, and Raycom InfoTech Park co-organized the event.

**At the “New Voices in Open Source” session, Dynamia co-founder and CTO Mengxuan Li, a core author of HAMi, represented the project and presented its approach to resource sharing and scheduling on MetaX GPUs.**

Founded by Dynamia’s Xiao Zhang and Mengxuan Li, HAMi is a Cloud Native Computing Foundation (CNCF) incubating project. It was also **one of the first priority projects in the Youth Open Source Special Fund’s seed program**.

With HAMi, developers can manage, schedule, and share GPUs from multiple vendors across a Kubernetes cluster.

Dynamia and MetaX have worked together and exchanged ideas on heterogeneous compute management on several occasions.

In July, at MetaX’s invitation, Dynamia and the HAMi community joined the World Artificial Intelligence Conference (WAIC 2026) to share lessons from supporting multiple chip architectures and managing heterogeneous compute.

In October, at MetaX’s Open Source Workshop at the 26th China International Industry Fair, the HAMi community continued the discussion with developers and enterprise teams, focusing on GPU sharing, isolation, and heterogeneous scheduling.

At the annual conference, Li used scheduling examples from two MetaX GPU servers to explain two problems enterprises often encounter when deploying models.

![Dynamia co-founder and CTO Mengxuan Li, a core HAMi author, presenting at the MACA conference](/images/events/dynamia-metax-maca-2026-recap/mengxuan-li-maca-talk.webp "unnumbered-caption")

## Choosing GPUs for multi-GPU workloads and making use of spare capacity

In a single cluster, a model may be too large to fit on one GPU, while other workloads need only part of a card. Li used two examples to show how HAMi handles both cases.

In the first example, two users each submit a workload that needs two GPUs working together. If each workload gets exclusive access to its devices, all four cards are allocated. Other workloads cannot use the remaining memory and compute, even if there is spare capacity on every card.

With HAMi, developers can specify both the memory and compute needed on each card when requesting GPUs, without changing application code or container images. On MetaX GPUs, the smallest allocation increments are **1 MB of memory and 1% of compute**.

Suppose the first workload is assigned GPUs 0 and 1. If those two cards still have enough memory and compute for the second workload, HAMi can place both workloads on the same pair, leaving GPUs 2 and 3 available to other workloads.

![Comparison of exclusive and shared GPU allocation for two workloads](/images/events/dynamia-metax-maca-2026-recap/gpu-sharing-comparison.png "no-caption")

**If a workload needs four GPUs on an eight-GPU server, does it matter which four it gets?**

In the server topology Li presented, the eight MetaX GPUs were arranged in two groups of four. Within each group, the cards were connected via high-speed MetaXLink.

If two cards are selected from each group, some inference data must travel between the groups over PCIe. If all four cards are in one group, their communication can go through MetaXLink.

**HAMi’s topology-aware scheduling can recognize the connections between GPUs. When resources allow, it prioritizes four cards in the same group to reduce cross-group communication.**

![Topology of eight MetaX GPUs in two groups, with four cards connected via MetaXLink in each group](/images/events/dynamia-metax-maca-2026-recap/metaxlink-topology.png "no-caption")

## From joint integration to shared maintenance

In both examples, the number of GPUs a workload needs is known. When companies deploy models in practice, they often need to test different inference configurations on the target hardware before choosing a deployment. That was the starting point for Dynamia and MetaX’s work on distributed inference.

**In September, Dynamia and MetaX completed the integration of MetaX’s C-series GPUs with llm-d, the cloud-native framework for distributed inference. It was the first time llm-d included a GPU developed in China in its official support list.**

Dynamia handled development on the llm-d side, end-to-end validation, and upstream collaboration. MetaX provided the test environment, the vLLM-MetaX inference image, and technical support for its MXMACA software stack.

Using vLLM, the teams verified single-GPU inference with Qwen3-14B and inference with DeepSeek-R1-Distill-Llama-70B on one server with eight GPUs. The llm-d community published the measured results for both configurations as a reference for enterprise deployments.

The teams also verified a deployment of Qwen3-14B with separated prefill and decode (PD disaggregation). One inference instance processes the input and another generates the response step by step.

As inference frameworks evolve, companies also need to know whether their deployments will keep working on newer versions. Engineers from both Dynamia and MetaX now maintain the integration in the llm-d community and share responsibility for its ongoing development.

## What comes next

Li closed the presentation by outlining the next areas of collaboration.

In HAMi, the team plans to expand topology-aware scheduling for MetaX SuperNodes and support GPU virtualization and partitioning for the C600. In llm-d, the teams will continue exploring PD-disaggregated deployments with SGLang.

On hardware testing, Li proposed adding MetaX GPUs to the continuous integration pipelines for both HAMi and llm-d. This would help developers catch potential compatibility problems as code changes and resolve them earlier in the community.

From GPU sharing and scheduling with HAMi to distributed inference with llm-d, Dynamia looks forward to continuing its work with MetaX and other open-source developers. Together, they can keep contributing code, deployment configurations, and test results validated on GPUs developed in China to upstream projects.

We hope that when companies deploy a model on a GPU developed in China for the first time, they can start from configurations the community has verified. When they scale from one card to several or upgrade inference frameworks, they can also make decisions based on up-to-date tests on physical hardware.

**Turning what one team learns into work that other teams can reuse is why Dynamia and MetaX continue to contribute to open source.**
