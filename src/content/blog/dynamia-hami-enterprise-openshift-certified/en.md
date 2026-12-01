---
title: 'Dynamia HAMi Enterprise Containers Earn Red Hat Certification, Helping OpenShift Manage AI Compute Flexibly'
date: '2026-12-01'
excerpt: 'Dynamia HAMi Enterprise has completed deep compatibility work and integration with Red Hat OpenShift, with its container component images now Red Hat certified and listed in the Red Hat Ecosystem Catalog. This article explains a deployment path for GPU sharing, resource isolation, and on-demand allocation in OpenShift environments.'
author: 'Dynamia'
tags:
  - HAMi
  - Red Hat OpenShift
  - GPU Resource Management
category: 'Integration & Ecosystem'
coverDisplay: 'text'
---

**Dynamia HAMi Enterprise recently completed deep compatibility work and integration with Red Hat OpenShift. Its container component images have passed Red Hat certification and are now listed in the Red Hat Ecosystem Catalog.**

Organizations already using OpenShift can introduce GPU sharing, resource isolation, and on-demand allocation on their existing platform, configuring suitable compute resources for different types of AI workloads.

As large models move into production at scale, enterprise compute clusters are beginning to handle more tasks at the same time.

Token factories need to continuously serve model inference requests, AI for Science scenarios need resources for compute-intensive tasks, and internal fine-tuning, evaluation, and industry agents are also coming online.

Within the same cluster, some tasks need a full GPU or even multiple GPUs, while lightweight inference may need only part of the memory and compute capacity.

**Allowing these workloads to use GPUs on demand while preserving existing security and operations processes has become an issue enterprises must address as they scale AI services.**

Red Hat is a leading global provider of open source software solutions. OpenShift is Red Hat's hybrid cloud application platform, which enterprise teams can use to deploy applications in their own data centers or in the cloud while managing access control, operational monitoring, and routine maintenance.

This integration brings HAMi Enterprise GPU resource management into that environment, giving organizations already using OpenShift a deployment path they can follow.

![HAMi Enterprise and its certified container components in the Red Hat Ecosystem Catalog](/images/blog/dynamia-hami-enterprise-openshift-certified/redhat-ecosystem-directory.png "unnumbered-caption")

## Allocate GPUs by Model Requirements in an Existing OpenShift Cluster

Organizations can use OpenShift to host applications and deploy models through OpenShift AI, which is built on OpenShift, or through an existing model-serving system.

**This integration focuses on GPU resource management.**

Dynamia integrated HAMi Enterprise GPU sharing, resource isolation, and scheduling capabilities with OpenShift so platform teams can configure compute resources around the needs of different models.

When using OpenShift AI, teams can choose a preconfigured hardware profile during model deployment, request the corresponding GPU resources, and let HAMi Enterprise handle allocation.

For example, the same model-serving platform may run embedding and reranking models alongside generative models with higher memory requirements. Teams can let suitable instances request GPU memory and compute shares on demand while reserving full GPUs or multiple GPUs for workloads that need exclusive access.

After the models are running, teams can compare requested and actual resource usage and combine that data with latency and throughput results to decide how the next group of models should be configured.

## What This Integration Did to Bring in GPU Sharing

GPU-sharing components need access to devices and files on the host. The device plugin must be able to run on GPU nodes, related components must be able to read shared directories, and monitoring must be able to locate the actual driver path.

Each of these elements must align with OpenShift security policies and node configuration.

This collaboration began with the open source HAMi project, which was initiated by Dynamia's founding team, whose members continue to participate in its core maintenance. HAMi is currently a CNCF Incubating project.

Dynamia's engineering team implemented and iterated on an OpenShift deployment approach. This included using Security Context Constraints (SCC) to give the device plugin the required permissions, providing optional SELinux label initialization for shared directories, and adjusting node and driver configuration for the device plugin and monitoring components.

Red Hat engineers helped refine the security configuration and verified installation and component startup in an OpenShift environment equipped with NVIDIA A10 GPUs. The related changes have been merged into the upstream HAMi project.

On that basis, Dynamia completed the **OpenShift deployment integration for HAMi Enterprise** and provides security maintenance, issue fixes, and technical support.

The Red Hat Ecosystem Catalog marks the compatibility between HAMi Enterprise 2.10.0 and the listed OpenShift versions as **Partner Validated**, and separately lists the Red Hat-certified container component images. Organizations can use the catalog to verify product versions, compatible environments, and deployment materials.

![Searching the OpenShift software catalog and locating Dynamia HAMi Enterprise](/images/blog/dynamia-hami-enterprise-openshift-certified/openshift-software-directory.png "unnumbered-caption")

![Following the installation documentation and configuring parameters in the OpenShift Helm interface to deploy Dynamia HAMi Enterprise](/images/blog/dynamia-hami-enterprise-openshift-certified/openshift-helm-installation.png "unnumbered-caption")

## Which Organizations Is This Solution For?

Organizations that already use or plan to adopt OpenShift and want to introduce GPU sharing, isolation, and scheduling on their existing platform can start by evaluating HAMi Enterprise in the following scenarios.

- **Building a Token Factory or Enterprise Model-Serving Platform**

The cluster runs services such as embedding, reranking, and generative models at the same time. Teams can first verify which instances are suitable for GPU sharing and which need a full GPU or multiple GPUs, then adjust resource profiles based on GPU memory usage, response time, and throughput.

- **Multiple Teams Sharing a GPU Cluster**

Scientific computing, model fine-tuning, evaluation, and online inference have different resource requirements. Teams can select two representative workloads and verify whether each receives the required GPU resources and whether resource isolation and runtime performance after sharing meet expectations.

- **Preparing AI Workloads for Production**

Organizations that want to retain their existing OpenShift release approval, security configuration, and monitoring processes can start with one service that is about to go live and verify GPU resource requests, allocation, and usage observability. Dynamia provides ongoing security maintenance, issue fixes, and technical support for HAMi Enterprise.

## Start with One Model and See How Its GPUs Are Allocated

When evaluating GPU sharing, teams can start with a model service that has clear business metrics, compare requested and actual resource usage on a group of nodes, and then validate latency and throughput under request volumes close to peak traffic.

This gives platform teams practical evidence for deciding which models are suitable for sharing and which should retain full GPUs.

**At 20:00 on December 3, Dynamia founder and CEO Zhang Xiao and R&D Manager Cai Jiahao will join Red Hat's “8 PM Class” livestream,** together with Red Hat Ecosystem Senior Solution Architect Zhao Xiyi, to discuss this integration.

The livestream will begin with the deployment of a single model and demonstrate how to select a resource profile in OpenShift AI, request GPUs through Dynamia HAMi Enterprise, and view actual usage after deployment.

If you are using OpenShift or exploring GPU resource management and elastic scaling for AI inference services, follow Dynamia and use the livestream reservation entry to learn about the complete path from platform deployment to real business operations.
