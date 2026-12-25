---
title: "Serving 200 Million Users: How SNOW’s 1,000-GPU Cluster Handled 7× Traffic"
date: "2026-12-25"
excerpt: "SNOW used HAMi to share one GPU between fine-tuning and inference, and combined proactive autoscaling with KEDA and hybrid cloud capacity to handle seven times its normal traffic when its on-premises cluster filled up."
author: "Dynamia"
category: "Case Study"
coverDisplay: "text"
tags: ["SNOW","HAMi","KEDA","GPU sharing","AI imaging"]
---

In November 2026, SNOW Corp., part of South Korea's NAVER Group, rolled out updates to its three imaging apps, SNOW, B612, and EPIK. B612's AI Flash feature gained two new effects, Soft and G7.

AI imaging companies can schedule feature releases in advance. It's much harder to predict which filter will catch on or how many users will rush to try it.

**How much compute should a company provision to handle sudden spikes while keeping everyday operating costs under control?**

In late March 2025, GPT-4o gained native image generation, and Ghibli-style AI images spread rapidly across social media. In early April, SNOW gave free users of its SNOW and EPIK apps limited access to a Japanese animation-style AI filter.

The trend soon put SNOW's infrastructure to the test. One Saturday morning, **SNOW's traffic tripled in just three hours.**

Autoscaling handled the extra requests at first. As more image generation jobs arrived, the on-premises GPU cluster approached capacity and some requests were throttled.

SNOW operates a cluster of more than 1,000 NVIDIA A100 GPUs. It runs more than 400 models and over 1,200 AI workflows, providing generative AI features to over 200 million users worldwide across its three apps.

**Once the on-premises cluster had reached capacity, how did SNOW manage to handle seven times its normal traffic?**

The answer starts with what happens behind the scenes after a user taps “Generate.”

![SNOW, EPIK, and B612, with the personalized filter workflow that fine-tunes the model and runs inference on the same GPU](/images/blog/snow-gpu-sharing-image-generation/snow-hami-workflow-en.png "no-caption")

## How much compute does one tap on “Generate” take?

The work that happens after a user taps “Generate” depends on the filter they choose.

Some filters in SNOW's apps only need to run inference with an existing model. Some personalized filters first fine-tune the model on the user's photos to capture their individual features, then use the fine-tuned model to generate a set of images.

The two kinds of work have different compute and GPU memory requirements, and they occupy the GPU for different lengths of time. Even if the total number of requests per minute stays constant, a change in which filters people prefer can change how many GPUs each service needs.

Early on, SNOW deployed services with Docker. Operations staff estimated demand and manually assigned GPUs to services on each server.

**That setup struggled to keep up with changes in user preferences.** As one filter lost momentum, its GPUs would gradually sit idle while requests for another filter might already be queueing. Moving idle GPUs to the busier service required a manual change.

Even when GPUs became available in time, new service instances needed about 60 seconds to warm up their models. If scaling waited for a backlog to form, the existing instances still had to handle incoming requests for the next minute.

## HAMi lets training and inference share a GPU

The amount of cloud compute needed at peak times depends directly on how many requests the on-premises cluster can process.

### If one GPU is enough, why request two?

In SNOW's personalized filters, for example, the training container first fine-tunes the model on the user's photos. The inference container then uses that model to generate a set of images. The two stages run in sequence, so one GPU can handle both.

When SNOW moved to Kubernetes, it deployed the two containers in one Pod. In the deployment example shared by the SNOW team, the training and inference containers each have a line with `nvidia.com/gpu: 1`, so each requests its own GPU.

**Fine-tuning and inference happen one after the other, but the scheduler has to satisfy both containers' requests before the Pod starts.**

With whole-GPU allocation, the scheduler had to find two idle GPUs on the same server to deploy the instance.

![SNOW's fine-tuning and inference workflow and its whole-GPU allocation configuration](/images/blog/snow-gpu-sharing-image-generation/snow-training-inference-en.png "unnumbered-caption")

### Lower migration cost without changing application code

Under whole-GPU allocation, each instance would occupy an extra GPU. To keep running fine-tuning and inference on a single GPU under that constraint, the team would have had to substantially rewrite its application code.

**To address the problem, SNOW adopted HAMi, a CNCF open-source project started and maintained by Dynamia.**

HAMi can work alongside Kubernetes' native kube-scheduler. When a Pod needs to share a GPU, HAMi selects an appropriate node and physical GPU based on the containers' resource requests and the available capacity on each device, then generates the corresponding device configuration.

SNOW installed HAMi with Helm and set the two containers' GPU requirements in the service's Helm chart. **With HAMi's GPU virtualization, both requests can map to the same physical GPU.**

After the containers start, the training container fine-tunes the model on that GPU, and the inference container then uses it to generate images. SNOW kept its existing workflow without changing the application code.

![On the left, both containers' GPU requests are assigned to the same physical GPU, GPU A](/images/blog/snow-gpu-sharing-image-generation/hami-gpu-allocation.png "unnumbered-caption")

### Scale out using idle GPUs scattered across servers

**Compared with whole-GPU allocation, this type of workflow went from needing two physical GPUs per instance to one, a reduction of 50%.**

Suppose two servers each have one idle GPU and enough other resources. Under the old allocation scheme, the two GPUs were on separate servers and could not meet a single Pod's request. With HAMi, each server can run an additional instance.

In SNOW's autoscaling workflow, Kubernetes adjusts the service's replica count using workload metrics from KEDA. When a popular filter needs more instances, the new Pods use the GPU sharing settings in the deployment template.

HAMi assigns GPUs to new instances based on available node resources. Operations staff no longer have to bind devices one server at a time, and single idle GPUs on separate nodes can handle additional requests. This reduces the impact of resource fragmentation on scaling.

## Handling seven times the traffic while cutting idle capacity

That Saturday morning, SNOW used autoscaling in its on-premises cluster to handle the first wave of requests. As local GPUs filled up, the team expanded the image generation service into the cloud. On-premises and cloud instances processed jobs from the same queue.

The image generation service stayed up during the expansion. **At the peak, SNOW processed seven times its usual traffic.**

SNOW reported that with proactive autoscaling, **average GPU usage time fell by 55% per production cluster**. During peak traffic, **user-facing errors caused by GPU capacity constraints fell by 85%**.

![How traffic changed as the Ghibli-style filter went viral](/images/blog/snow-gpu-sharing-image-generation/snow-traffic-spike-en.png "unnumbered-caption")

### Allocating compute on demand across on-premises and cloud

At KubeCon + CloudNativeCon Japan 2026, SNOW AI engineer Jeonghyun Kim and Dynamia's Reza Jelveh shared how SNOW manages a GPU cluster of this size.

SNOW deployed Kubernetes clusters in two on-premises regions to schedule GPUs across servers. For workflows that fine-tune a model before running inference, the team uses HAMi to let two containers share one physical GPU.

### Scaling before jobs back up

Can GPU utilization tell you when to scale out? SNOW found that filters vary in both compute requirements and processing time. Even at similar GPU utilization, two services can have very different capacity to take on more jobs.

SNOW distributes image generation jobs through RabbitMQ. The programs that pick up jobs from the queue are called consumers. If all jobs have been picked up, the waiting queue is empty even though consumers may still be busy with previous requests.

SNOW gauges how busy the service is by dividing jobs that have been picked up but not acknowledged as complete by the number of active consumers. KEDA supplies that metric to Kubernetes.

**When the ratio exceeds a preset threshold, the system starts new instances even if no jobs are waiting, leaving time for model warm-up.**

When traffic subsides, the platform initially keeps the instances that have already warmed up. It gradually scales in once requests keep declining, freeing GPUs for other workflows.

![GPU allocation and traffic before and after autoscaling](/images/blog/snow-gpu-sharing-image-generation/snow-proactive-autoscaling-en.png "unnumbered-caption")

### Cloud instances take over when on-premises GPUs are full

When the on-premises clusters reach capacity, SNOW can expand the service into two additional cloud regions.

The team uses GitOps to manage deployments across clusters. The on-premises and cloud environments use the same Helm chart, with environment parameters adjusted by region to deploy the same image generation service in the cloud.

**On-premises and cloud instances share a RabbitMQ job queue.** Cloud instances can take jobs as soon as their models are warmed up. They can also pick up jobs submitted before the cloud expansion, as long as no other instance has claimed them yet.

## How can AI imaging companies evaluate GPU sharing and scheduling?

SNOW's experience with its GPU cluster offers an approach other companies can try. Start with one filter's workflow and find out how much compute an instance needs. Then use workload measurements to decide when to scale and how many instances to add.

The number of GPUs each instance requests determines which nodes are available for scaling. In SNOW's personalized filter workflow, running fine-tuning and inference sequentially on one GPU made it possible to run another instance on a node with only one idle device.

Companies can use their existing clusters and real workloads to answer three questions.

**1. Which workflows are suitable for GPU sharing?**

Map the order of steps such as model fine-tuning and image generation, along with their GPU memory and compute requirements. Verify that generation speed and stability meet business needs when several containers share one GPU.

**2. How many requests can the existing cluster handle at peak times?**

Look at where idle GPUs are available and how long models take to warm up. Compare how many instances each allocation approach can add and how many requests it can handle per minute while meeting image generation latency requirements.

**3. What is the compute cost per 1,000 images?**

Run the tests with the same model, resolution, and generation parameters, and make sure output quality, success rate, and latency meet their targets. Add the share of local GPU cost allocated to the workload and its cloud GPU charges during the test. Divide the total by the number of images successfully generated during that period, then multiply by 1,000.

**SNOW's case illustrates the value of HAMi in an enterprise workload.**

The team set GPU sharing rules in its deployment template and kept the existing fine-tuning and inference flow without changing application code. New instances inherit the configuration whenever the service scales, so operations staff no longer bind GPUs server by server.

**Dynamia's Enterprise and Platform editions, built on open-source HAMi, set GPU resource management policies based on the memory and compute needs of each workload. They bring compute allocation and model deployment together so that enterprises can use existing compute to provide model services their applications can rely on.**

It's still difficult to predict when the next filter will go viral. Before launch, the team can look at the unit cost of comparable filters, along with image generation latency and request success rates at peak traffic, to **decide how much on-premises compute to reserve and when to expand into the cloud, keeping the image generation experience reliable while controlling everyday operating costs.**
