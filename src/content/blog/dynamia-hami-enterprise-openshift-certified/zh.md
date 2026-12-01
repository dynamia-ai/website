---
title: '密瓜智能 HAMi 企业版容器通过红帽认证，助力 OpenShift 灵活管理 AI 算力'
date: '2026-12-01'
excerpt: '密瓜智能 HAMi 企业版完成红帽 OpenShift 深度兼容与适配，相关容器组件镜像已通过红帽认证并上架红帽生态系统目录。文章介绍了在 OpenShift 环境中接入 GPU 共享、资源隔离与按需分配的部署路径。'
author: '密瓜智能'
tags:
  - HAMi
  - Red Hat OpenShift
  - GPU 资源管理
category: 'Integration & Ecosystem'
coverDisplay: 'text'
---

**近日，密瓜智能（Dynamia）HAMi 企业版与红帽 OpenShift 完成深度兼容与适配，相关容器组件镜像已通过红帽认证，并上架红帽生态系统目录。**

已经使用 OpenShift 的企业，可以在现有平台上引入 GPU 共享、资源隔离和按需分配能力，为不同类型的 AI 工作负载配置合适的算力。

随着大模型进入规模化生产，企业算力集群开始同时承担更多任务。

Token 工厂需要持续承接模型推理请求，科学智能场景需要为计算密集型任务提供资源，企业内部的微调、评测和行业智能体也在陆续接入。

同一个集群里，有的任务需要整卡甚至多卡，有的轻量推理只需要一部分显存和算力。

**如何让这些任务按需用卡，同时延续已有的安全与运维流程，成为企业扩大 AI 服务规模时要解决的问题。**

红帽 Red Hat 是全球领先的开源软件解决方案提供商，OpenShift 是红帽提供的混合云应用平台，企业团队可以用它在自有数据中心或云上部署应用，管理访问权限、运行监控和日常运维。

此次适配把 HAMi 企业版的 GPU 资源管理能力接进这套环境，让已经采用 OpenShift 的企业有一条可参考的部署路径。

![红帽生态系统目录中的 HAMi 企业版及已认证容器组件](/images/blog/dynamia-hami-enterprise-openshift-certified/redhat-ecosystem-directory.png "unnumbered-caption")

## 在现有 OpenShift 集群里，按模型需求分配 GPU

企业可以用 OpenShift 承载应用，通过基于 OpenShift 构建的 OpenShift AI 或已有的模型服务系统部署模型。

**本次适配落在 GPU资源管理这一环。**

密瓜智能将 HAMi 企业版的 GPU 共享、资源隔离和调度能力接入 OpenShift，让平台团队可以按不同模型的需要配置算力。

使用 OpenShift AI 时，团队可以在部署模型时选择预先配置的硬件规格，发出相应的 GPU 资源请求，再由 HAMi 企业版完成分配。

例如，同一个模型服务平台既运行向量化和排序模型，也运行显存需求较高的生成模型。团队可以先让适合共享的实例按需申请显存和算力份额，为有独占需求的任务保留整卡或多卡。

模型跑起来后，团队可以对照资源申请量和实际用量，再结合延迟与吞吐表现，判断下一批模型该怎么配置。

## 把 GPU 共享接进去，这次适配做了什么

GPU 共享组件需要访问主机上的设备和文件。设备插件要能在 GPU 节点上运行，相关组件要能读取共享目录，监控也要能找到实际的驱动路径。

这些环节都需要与 OpenShift 的安全策略和节点配置衔接。

这次合作始于开源项目 HAMi，HAMi 由密瓜智能创始团队发起并持续参与核心维护，目前是 CNCF 孵化项目。

密瓜智能工程团队实现并迭代了 OpenShift 部署方案，包括通过安全上下文约束（Security Context Constraints，SCC）为设备插件配置所需权限为设备插件配置所需权限、为共享目录提供可选的 SELinux 标签初始化，以及调整设备插件和监控组件的节点与驱动配置。

红帽工程师参与完善安全配置，并在配有 NVIDIA A10 的 OpenShift 环境中验证了安装和组件启动。相关改动已合入HAMi 上游项目。

在此基础上，密瓜智能进一步完成了 **HAMi 企业版的 OpenShift 部署适配**，并提供安全维护、问题修复和技术支持。

红帽生态系统目录将 HAMi 企业版 2.10.0 与所列 OpenShift 版本的兼容关系标注为 **Partner Validated**，并单独列出通过红帽认证的容器组件镜像。企业可以通过目录核对产品版本、兼容环境和部署资料。

![在 OpenShift 软件目录中搜索并找到 Dynamia HAMi Enterprise](/images/blog/dynamia-hami-enterprise-openshift-certified/openshift-software-directory.png "unnumbered-caption")

![参考安装文档，通过 OpenShift Helm 界面配置参数，完成 Dynamia HAMi Enterprise 的安装部署](/images/blog/dynamia-hami-enterprise-openshift-certified/openshift-helm-installation.png "unnumbered-caption")

## 这套方案适合哪些企业

如果企业已经使用或计划采用 OpenShift，希望在现有平台上引入 GPU 共享、隔离和调度，可以优先从以下场景评估 HAMi 企业版。

- **正在建设 Token 工厂或企业模型服务平台**

集群同时运行向量化、排序和生成模型等服务。团队可以先验证哪些实例适合共享 GPU、哪些需要整卡或多卡，再根据显存用量、响应时间和吞吐调整资源规格。

- **多个团队共用 GPU 集群**

科研计算、模型微调、评测和在线推理对资源的要求各不相同。团队可以选两类典型任务，验证它们能否获得所需的 GPU 资源，以及共享后的资源隔离和运行表现是否符合预期。

- **AI 工作负载准备进入生产**

企业希望沿用 OpenShift 已有的上线审批、安全配置和监控流程，可以先选一项即将上线的服务，验证 GPU 资源申请、分配与用量观测。密瓜智能为 HAMi 企业版提供持续的安全维护、问题修复和技术支持。

## 从一个模型开始，看看 GPU 怎么分

评估 GPU 共享时，可以先选一项业务指标明确的模型服务，在一组节点上对照资源申请量和实际用量，再用接近高峰期的请求量验证延迟和吞吐。

这样，平台团队就有了判断哪些模型适合共享、哪些需要保留整卡的实际依据。

**12 月 3 日 20:00，密瓜智能创始人兼 CEO 张潇、研发经理蔡佳昊将做客红帽「八点一课」直播间**，与红帽生态系统高级解决方案架构师赵锡漪一起聊聊这次适配。

直播将从一个模型的部署讲起，演示如何在 OpenShift AI 上选择资源规格、通过 Dynamia HAMi 企业版申请 GPU，以及部署后在哪里看实际用量。

如果你正在使用 OpenShift，或正在探索 AI 推理服务的 GPU 资源管理与弹性扩容，欢迎关注密瓜智能，点击预约直播入口，一起了解从平台部署到实际业务运行的完整实践。
