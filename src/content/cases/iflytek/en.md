---
title: "How iFLYTEK Built a Shared Heterogeneous AI Infrastructure with Kubernetes, Volcano, and HAMi"
company: "iflytek"
companyName: "iFLYTEK"
logo: "/redesign/assets/iflytek-logo.png"
date: "2026-12-21"
dateLabel: "2026.12.21"
sourceKind: "CNCF case study · Original edition"
sourceUrl: "https://www.cncf.io/case-studies/iflytek/"
sourceLinkLabel: "Read the CNCF original ↗"
outcomeSourceUrl: "https://www.cncf.io/case-studies/iflytek/"
outcomeSourceLabel: "Key data source: CNCF original ↗"
outcomes:
  - value: "4"
    label: "Workload categories unified"
    detail: "Consolidated onto a single AI infrastructure platform"
  - value: "2"
    label: "GPU models highlighted"
    detail: "NVIDIA T4 and A30 supporting shared research workloads"
  - value: "2"
    label: "Queue types"
    detail: "Enabling guaranteed resource allocation and elastic resource sharing"
---

## Key Takeaways

- One infrastructure platform supports four workload categories: data processing, model training, inference, and research and development.
- Dedicated and shared queues combine minimum resource guarantees with the ability to borrow idle capacity.
- Existing Airflow and Spark workflows are integrated without redesigning their orchestration entry points.
- Existing GPUs, including NVIDIA T4 and A30 devices, are brought into a unified resource-sharing and scheduling system.

Founded in 1999 and headquartered in Hefei, China, iFLYTEK is a publicly listed company specializing in intelligent speech and artificial intelligence. Its businesses span education, healthcare, smart cities, and other sectors.

The AI infrastructure supporting these businesses must handle a mix of data processing, model training, inference services, and research and development workloads. Research jobs that can be rerun or deferred need timely access to GPUs, while production services require predictable resource availability. Both must draw on the same underlying compute capacity.

## Challenge

For an enterprise AI platform to support multiple workloads on shared infrastructure, it must answer three questions: Who can use which resources? When can idle capacity be borrowed? And how can interference and failures be diagnosed and addressed?

At iFLYTEK, these questions were complicated by three practical constraints.

**Workloads have very different requirements.** Research jobs that can be rerun or delayed have different resource needs from production services that require stable performance. A single allocation policy based on exclusive access to entire GPUs is not suitable for both. Data processing and model training also rely on different orchestration tools.

**Existing tools cannot easily be replaced.** Airflow, Spark, and other tools support established business workflows. Requiring every team to migrate to an entirely new orchestration interface would increase engineering effort and migration risk.

**Sharing introduces new operational questions.** Once idle capacity can be borrowed, how should it be reclaimed? Can workloads interfere with one another? Are GPU memory requests appropriately sized? Without execution histories and traceability, teams cannot reliably answer these questions or refine their sharing policies.

## Solution

> “We use Volcano to determine how workloads obtain resources and HAMi-core to control resource usage within shared GPUs. With these responsibilities clearly separated, GPU sharing can be integrated into the platform’s scheduling and tenant-management policies. Different teams can retain their existing execution workflows, while shared resources are governed by clear allocation rules.”
>
> — Jiang Dong, Senior Architect, iFLYTEK

### A Layered Architecture with Clear Responsibilities

The platform uses Kubernetes to manage nodes and the underlying runtime environment. Volcano handles scheduling and orchestration for different types of workloads, while HAMi-core provides fine-grained controls over GPU memory and compute resources.

![Unified orchestration and GPU resource sharing](/redesign/assets/iflytek/unified-orchestration-gpu-sharing.jpg)

In this architecture, Volcano determines how workloads are allocated resources, and HAMi-core governs how those resources are used within a shared GPU. This separation enables fine-grained GPU sharing to work alongside platform-level scheduling and multi-tenant management policies.

### Queue Design: Combining Resource Guarantees with Elastic Sharing

At the organizational level, the platform uses dedicated and shared queues to reflect different business requirements. Each queue can be configured with minimum resource guarantees, maximum resource limits, and weights.

Idle resources can be borrowed by other queues and reclaimed according to predefined policies when needed. This allows resource guarantees and elastic sharing to coexist.

![Multi-tenant queues and resource scheduling](/redesign/assets/iflytek/multi-tenant-queues-scheduling.png)

Borrowing resources, however, involves trade-offs. Reclaiming capacity may trigger workload eviction and recreation. Whether a job can be rerun or interrupted must therefore be considered when designing queue policies. Sharing rules need to reflect business priorities; otherwise, efforts to improve utilization may come at the expense of critical workloads.

### Preserving Existing Workflow Interfaces While Unifying Execution

Rather than requiring business teams to adopt a new orchestration interface, iFLYTEK abstracts individual task operations into **JobTemplates** and represents dependencies between tasks using **JobFlow**. Workflow templates allow common processes to be reused, while patches adjust individual instances when execution parameters, such as container images or datasets, change.

Existing Airflow and Spark workflows retain their orchestration logic and invoke underlying workloads through the corresponding Kubernetes operators. Once workloads run as Pods, Volcano and HAMi-core work together to allocate and control resources.

Upstream and downstream tasks exchange data through storage volumes and other mechanisms. The platform also takes concurrent reads and writes, data consistency, and storage performance constraints into account.

For research and development, engineers can start an execution from a specific node in a workflow and validate changes against a subset of the data, rather than rerunning the entire pipeline for every iteration.

### Scheduling Strategies for Existing GPU Resources

At the scheduling layer, **gang scheduling** coordinates the resource requirements of distributed jobs. **Binpack scheduling** helps reduce resource fragmentation. **Actual workload awareness** accounts for differences between requested resources and observed utilization when deciding where to place workloads.

These mechanisms address two common challenges: having spare capacity in a cluster does not necessarily mean that enough appropriately distributed resources are available to start a large job, and declared resource requests do not always reflect actual runtime usage.

iFLYTEK pools existing GPUs, including NVIDIA T4 and A30 devices, to serve research workloads. An important consideration in adopting HAMi-core was the ability to apply finer-grained controls to GPU memory and compute usage across heterogeneous devices.

### Making Resource Usage Observable and Traceable

Multi-tenant sharing also requires visibility into who is using resources, when workloads encounter problems, and at what stage resource reclamation or workload recreation occurs.

To improve GPU observability, the team integrates monitoring interfaces such as **DCGM** and **DCMI**, adds mappings between devices and Pods, and records Pod creation and termination events. It also collects information at key lifecycle stages to preserve context that periodic monitoring alone might miss.

Execution histories, in turn, inform policy adjustments. Decisions about whether a workload is frequently preempted, whether its GPU memory request is appropriate, and whether it belongs in a dedicated or shared queue can be grounded in actual operational records.

## Impact

**Existing workflow interfaces were preserved.** Airflow, Spark, and other established workflows continue to operate while the underlying compute resources are managed through a common platform. Introducing GPU sharing does not require rebuilding business-facing workflow entry points.

**Resource guarantees coexist with elastic capacity.** Production services receive resources according to their required guarantees, while research workloads can borrow idle capacity. Both workload types can run within the same cluster.

**Existing heterogeneous GPUs are brought into the shared pool.** Devices such as the T4 and A30 can support research workloads through fine-grained resource quotas, rather than remaining unused or being allocated exclusively as whole GPUs when that is inefficient.

**Sharing policies can be evaluated using operational evidence.** Device-to-Pod mappings, lifecycle events, and event-driven data collection provide records that support troubleshooting, cost allocation, and quota adjustments.

## Lessons Learned and Limitations

**User-space resource controls are not equivalent to hardware-level fault isolation.**

HAMi-core uses user-space mechanisms to control GPU resource consumption. When workloads share a physical GPU, teams must still assess interference and failure propagation. These controls should not be treated as equivalent to hardware-level fault isolation.

**Oversubscription requires explicit safeguards.**

Experiments with resource oversubscription in research environments depend on separating experimental and production resources through labels and ensuring that research jobs can tolerate interruption or re-execution. Such policies should not be applied unchanged to production services that require continuous availability. Nor should GPU memory be assumed to support unrestricted oversubscription.

**Sharing policies must reflect business priorities.**

Whether workloads can be rerun or interrupted needs to be reflected in queue design. Otherwise, improvements in utilization may shift operational risk onto critical services.

**GPU sharing requires end-to-end operational policies.**

HAMi provides fine-grained resource controls; Volcano integrates those capabilities with queue management and workload scheduling; and observability data helps teams refine quotas and placement decisions. Evaluating the effectiveness of GPU sharing requires looking at resource guarantees for critical workloads, the effects of resource reclamation, and the ability to trace failures.

For organizations with established schedulers and business workflows, a practical starting point is to classify workloads, define resource quotas and failure boundaries, and then design an integration and validation plan. iFLYTEK’s implementation offers a concrete example of how GPU sharing can be introduced into an existing enterprise AI infrastructure stack.

## Learn More

- [Kubernetes](https://kubernetes.io/)
- [Volcano](https://volcano.sh/)
- [HAMi](https://project-hami.io/)

<div class="case-source-note">
<p>Original: <a href="https://www.cncf.io/case-studies/iflytek/" target="_blank" rel="noopener">How iFLYTEK Built a Shared Heterogeneous AI Infrastructure with Kubernetes, Volcano, and HAMi ↗</a><br>Publisher: Cloud Native Computing Foundation (CNCF) · 2026-12-21</p><p>This edition preserves the source article’s technical information and measurement scope. Architecture diagrams retain their original text. Project status and product information reflect the original publication date.</p><p>The original is used under the <a href="https://www.linuxfoundation.org/legal/terms" target="_blank" rel="noopener">Linux Foundation content terms</a> and <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a>. This edition has been reformatted for this site. All brand marks belong to their respective owners.</p>
</div>
