---
title: "Dynamia × Red Hat Joint Livestream"
linktitle: "Dynamia × Red Hat: HAMi Enterprise on OpenShift"
date: '2026-12-03'
excerpt: >-
  Dynamia HAMi Enterprise is now deeply integrated with Red Hat OpenShift, with its container images certified by Red Hat. Enterprises can add GPU sharing, resource isolation and flexible scheduling to their existing platform to improve AI infrastructure efficiency.
author: Dynamia
tags:
  - Red Hat
  - OpenShift
  - HAMi Enterprise
  - GPU Sharing
  - AI Infrastructure
category: Events
language: en
coverImage: /images/events/dynamia-red-hat-openshift-livestream/redhat-ecosystem-directory.png
---

**Time:** December 3, 2026, 20:00 (China Standard Time)

**Channel:** Dynamia WeChat Channels account

**Dynamia HAMi Enterprise has completed deep compatibility and integration work with Red Hat OpenShift. Its related container component images have passed Red Hat certification and are now listed in the Red Hat Ecosystem Catalog.**

Organizations already using OpenShift can add GPU sharing, resource isolation and on-demand allocation to their existing platform, assigning suitable compute resources to different types of AI workloads.

As large models move into production at scale, enterprise compute clusters are taking on more kinds of work at the same time.

Token factories must continuously serve model inference requests. AI for Science workloads need resources for compute-intensive jobs. Fine-tuning, evaluation and industry agents are also being added across the enterprise.

Within the same cluster, some jobs need a full GPU or several GPUs, while lightweight inference may use only part of a GPU's memory and compute capacity.

**How to allocate GPUs on demand while preserving established security and operations processes has become a central challenge as enterprises scale their AI services.**

Red Hat is a leading provider of open-source software solutions. OpenShift is Red Hat's hybrid cloud application platform, enabling enterprise teams to deploy applications in their own data centers or in the cloud while managing access control, runtime monitoring and day-to-day operations.

This integration brings HAMi Enterprise GPU resource management into that environment, giving organizations already using OpenShift a practical deployment path to follow.

![HAMi Enterprise and its certified container components in the Red Hat Ecosystem Catalog](/images/events/dynamia-red-hat-openshift-livestream/redhat-ecosystem-directory.png)

## Allocate GPUs by model requirements in an existing OpenShift cluster

Enterprises can run applications on OpenShift and deploy models through OpenShift AI, which is built on OpenShift, or through an existing model-serving system.

**This integration focuses on the GPU resource management layer.**

Dynamia has integrated the GPU sharing, resource isolation and scheduling capabilities of HAMi Enterprise with OpenShift so platform teams can configure compute resources according to the needs of each model.

When using OpenShift AI, teams can select a preconfigured hardware profile during model deployment, submit the corresponding GPU resource request and let HAMi Enterprise complete the allocation.

For example, the same model-serving platform may run embedding and ranking models alongside generative models with higher GPU-memory requirements. Teams can let shareable instances request memory and compute fractions on demand while reserving full GPUs or multiple GPUs for workloads that require exclusive access.

Once the models are running, teams can compare requested and actual resource usage and review latency and throughput to decide how the next group of models should be configured.

## What the OpenShift integration adds for GPU sharing

GPU sharing components need access to devices and files on the host. The device plugin must be able to run on GPU nodes, related components need access to shared directories, and monitoring must be able to locate the actual driver paths.

Each of these requirements must fit OpenShift security policies and node configuration.

The collaboration began with the open-source HAMi project. HAMi was initiated by Dynamia's founding team, which continues to contribute to its core maintenance, and is now a CNCF Incubating project.

Dynamia's engineering team implemented and iterated the OpenShift deployment solution. The work included configuring the required permissions for the device plugin through Security Context Constraints (SCC), providing optional SELinux label initialization for shared directories, and adjusting node and driver settings for the device plugin and monitoring components.

Red Hat engineers helped refine the security configuration and verified installation and component startup in an OpenShift environment equipped with an NVIDIA A10. The related changes have been merged into the upstream HAMi project.

Building on this work, Dynamia completed the **OpenShift deployment integration for HAMi Enterprise** and provides security maintenance, issue fixes and technical support.

The Red Hat Ecosystem Catalog marks the compatibility between HAMi Enterprise 2.10.0 and the listed OpenShift versions as **Partner Validated**. It also separately lists the container component images certified by Red Hat. Enterprises can use the catalog to check product versions, compatible environments and deployment materials.

![Finding Dynamia HAMi Enterprise in the OpenShift software catalog](/images/events/dynamia-red-hat-openshift-livestream/openshift-software-catalog.png)

![Configuring parameters in the OpenShift Helm interface and deploying Dynamia HAMi Enterprise with the installation guide](/images/events/dynamia-red-hat-openshift-livestream/openshift-helm-install.png)

## Which enterprises should consider this solution?

Organizations that already use or plan to adopt OpenShift and want to add GPU sharing, isolation and scheduling to their existing platform can begin by evaluating HAMi Enterprise in the following scenarios.

- **Building a token factory or enterprise model-serving platform**

  A cluster may run embedding, ranking and generative model services at the same time. Teams can first determine which instances can share GPUs and which require full or multiple GPUs, then adjust resource profiles based on memory usage, response time and throughput.

- **Multiple teams sharing a GPU cluster**

  Scientific computing, model fine-tuning, evaluation and online inference have different resource requirements. Teams can select two representative workloads and verify whether each receives the required GPU resources and whether isolation and runtime behavior remain acceptable when resources are shared.

- **AI workloads preparing to enter production**

  An enterprise may want to preserve its existing OpenShift release approval, security configuration and monitoring processes. It can begin with a service approaching production and validate GPU resource requests, allocation and usage observability. Dynamia provides ongoing security maintenance, issue fixes and technical support for HAMi Enterprise.

## Start with one model and see how the GPU is allocated

When evaluating GPU sharing, start with a model service that has clear business metrics. Compare requested and actual resource usage on a set of nodes, then test latency and throughput with request volumes close to peak traffic.

This gives the platform team practical evidence for deciding which models can share GPUs and which should retain full GPUs.

**At 20:00 on December 3, Dynamia founder and CEO Xiao Zhang and R&D Manager Jiahao Cai will join Red Hat's “8 O'Clock Class” livestream.** Together with Red Hat Senior Ecosystem Solutions Architect Xiyi Zhao, they will discuss the integration.

The livestream will begin with the deployment of one model and demonstrate how to select a resource profile in OpenShift AI, request GPUs through Dynamia HAMi Enterprise and inspect actual usage after deployment.

If you use OpenShift or are exploring GPU resource management and elastic scaling for AI inference services, follow Dynamia on WeChat Channels and reserve the livestream to learn about the complete workflow from platform deployment to production workloads.
