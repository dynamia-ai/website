---
title: "Kubernetes v1.38 ist da: Wie weit ist das GPU-Ressourcenmanagement?"
date: "2026-12-17"
excerpt: "Dieser Beitrag beleuchtet die Fortschritte von Kubernetes v1.38 bei Dynamic Resource Allocation und Workload-aware Scheduling und zeigt anhand von HAMi-DRA und HAMi-core, wie sich das GPU-Ressourcenmanagement von der Zuweisung bis zur Laufzeitdurchsetzung entwickelt."
author: "HAMi 社区"
category: "Technical Deep Dive"
coverDisplay: "text"
tags: ["Kubernetes", "DRA", "HAMi", "GPU-Scheduling", "Workload-aware Scheduling"]
---

**Am 16. Dezember 2026 wurde Kubernetes v1.38 unter dem Motto „The Lotus of the Heart“ offiziell veröffentlicht.**

Das Release umfasst 69 Erweiterungen: 12 erreichten den Status Stable, 28 den Status Beta und 29 den Status Alpha.

Von den zwölf Erweiterungen, die Stable erreicht haben, stehen drei in direktem Zusammenhang mit Dynamic Resource Allocation (DRA). Gleichzeitig entwickelt Kubernetes das Workload-aware Scheduling weiter und integriert Funktionen wie Gang Scheduling und Topologiebewusstsein stärker in Job und Deployment.

## 1. Was sind die wichtigsten Neuerungen in v1.38?

Die offizielle Release-Ankündigung hebt fünf Gruppen von Neuerungen hervor.

- **Ressourcenmanagement auf Pod-Ebene (Stable):** Ressourcenbudgets auf Pod-Ebene festlegen und CPU- sowie Arbeitsspeicherzuweisungen im laufenden Betrieb anpassen.
- **Partitionierbare DRA-Geräte (Stable):** Workloads können ein vollständiges Gerät oder eine seiner Partitionen anfordern.
- **Streaming-Kommunikation für kubectl (Stable):** Befehle wie exec und port-forward verwenden bevorzugt WebSocket.
- **Workload-aware Scheduling (Beta):** Anforderungen an Gang Scheduling und Netzwerktopologie direkt in einem Job deklarieren.
- **Dynamische Pods (Alpha):** Geeignete Linux-Pods können während des Betriebs reguläre Container und bestimmte lokale temporäre Volumes hinzufügen oder entfernen.

Weiterführender Link: [https://kubernetes.io/blog/2026/12/16/kubernetes-v1-38-release/](https://kubernetes.io/blog/2026/12/16/kubernetes-v1-38-release/)

## 2. Welche Änderungen sind für HAMi relevant?

Für die HAMi-Community, die sich seit Langem mit GPU-Sharing und dem Scheduling heterogener Ressourcen beschäftigt, sind die Fortschritte von Kubernetes v1.38 bei DRA und Workload-aware Scheduling besonders relevant.

Die beiden Technologien betreffen unterschiedliche Ebenen des GPU-Ressourcenmanagements. **Dynamic Resource Allocation (DRA)** beeinflusst, wie GPU-Speicher, Rechenleistung und Hardwarepartitionen zugewiesen werden. **Workload-aware Scheduling** bestimmt dagegen, wie mehrere Pods in verteiltem Training und in Inferenzdiensten gemeinsam platziert werden.

### Drei DRA-Erweiterungen erreichen Stable

Bereits in Kubernetes v1.34 erreichte die zentrale DRA-API den Status Stable und stellte einen einheitlichen Mechanismus zur Beschreibung und Anforderung heterogener Geräte wie GPUs und NPUs bereit.

Mit DRA können Gerätetreiber Geräteinformationen über `ResourceSlice` veröffentlichen, während Workloads ihren Ressourcenbedarf über `ResourceClaim` deklarieren.

Auf dieser Grundlage hat Kubernetes Funktionen für Device-Sharing, Hardwarepartitionierung und die Verwaltung der Gerätebereitschaft weiter ausgebaut.

**In v1.38 haben die folgenden drei Funktionen, die in v1.36 den Beta-Status erreichten, offiziell den Status Stable erhalten.**

- **Consumable Capacity**

Mehrere Workloads können über jeweils eigene `ResourceClaim` einen Teil desselben Geräts anfordern, selbst wenn sie aus unterschiedlichen Namespaces stammen. Der Scheduler bilanziert die bereits zugewiesenen Ressourcen und stellt sicher, dass die Summe die für das Gerät deklarierte Kapazität nicht überschreitet.

- **Partitionable Devices**

Gerätetreiber können Kubernetes mehrere Partitionierungsschemata für dasselbe physische Gerät beschreiben. Der Scheduler erkennt über gemeinsame Zähler Ressourcenkonflikte zwischen Partitionen und verhindert, dass sich überschneidende Partitionen gleichzeitig zugewiesen werden. Zu den offiziell genannten Anwendungsfällen gehört das bedarfsgesteuerte Erstellen von NVIDIA-MIG-Instanzen.

- **Device Binding Conditions**

Der Scheduler kann warten, bis eine externe Infrastruktur die Gerätevorbereitung abgeschlossen hat, bevor ein Pod an einen Knoten gebunden wird. Schlägt die Vorbereitung fehl, kann der Scheduler die Ressourcenzuweisung rückgängig machen und den Pod erneut einplanen.

### Workload-aware Scheduling wird weiter ausgebaut

Neben dem Management von Geräteressourcen macht Kubernetes v1.38 auch beim Scheduling von AI-Workloads mehrere Fortschritte.

Das klassische Kubernetes-Scheduling trifft Entscheidungen hauptsächlich für einzelne Pods. Verteiltes Training und Multi-Node-Inferenz erfordern jedoch in der Regel, dass mehrere Pods gemeinsam ausgeführt werden, und stellen Anforderungen an Ressourcenmenge, Platzierung und Netzwerktopologie.

Um diese Anforderungen zu erfüllen, entwickelt Kubernetes das Workload-aware Scheduling kontinuierlich weiter. In v1.37 hatten Gang Scheduling und Workload-aware Preemption bereits den Beta-Status erreicht.

**Darauf aufbauend verbessert v1.38 das topologiebewusste Scheduling weiter und treibt die native Integration von Workload-aware Scheduling mit Job und Deployment voran.**

#### Integration von topologiebewusstem Scheduling mit Job

Über das Feld `spec.scheduling` eines Jobs können Benutzer Scheduling-Anforderungen direkt deklarieren. Dazu gehören die für Gang Scheduling erforderliche Mindestanzahl an Pods und die Netzwerktopologiebedingungen, die diese Pods erfüllen müssen.

Die CompositePodGroup-API kann außerdem Scheduling-Beziehungen zwischen mehreren Pod-Gruppen koordinieren und so die Bereitstellungsanforderungen komplexer verteilter Workloads besser unterstützen.

#### Deployment: natives Workload-aware Scheduling

Kubernetes v1.38 führt erstmals eine native Integration mit Deployment ein.

Benutzer können Anforderungen an Gang Scheduling und Topologieplatzierung direkt über `spec.scheduling` deklarieren. Die Deployment- und ReplicaSet-Controller verwalten dann automatisch den Lebenszyklus von Workload- und PodGroup-Ressourcen.

Diese Neuerung deckt auch langfristig laufende Online-Inferenzszenarien wie Multi-GPU-Modellbereitstellung und Prefill/Decode-Disaggregation ab.

Die Funktion befindet sich derzeit noch im Alpha-Status. Wenn Gang Scheduling aktiviert ist, wird nur die Aktualisierungsstrategie `Recreate` unterstützt; Rolling Updates sind noch nicht verfügbar.

### Versionsvergleich der GPU-Ressourcenmanagementfunktionen

Insgesamt haben alle drei DRA-Erweiterungen in Kubernetes v1.38 den Status Stable erreicht, während sich die Funktionen für Workload-aware Scheduling weiterhin in unterschiedlichen Reifephasen befinden.

Die folgende Tabelle fasst zusammen, wie sich der Reifegrad dieser Funktionen zwischen v1.37 und v1.38 verändert hat und ob sie in v1.38 standardmäßig aktiviert sind.

![Versionsvergleich der GPU-Ressourcenmanagementfunktionen in Kubernetes v1.37 und v1.38](/images/blog/kubernetes-v1-38-gpu-resource-management/dra-feature-status-en.png "no-caption")

Obwohl die drei DRA-Funktionen standardmäßig aktiviert sind, erfordert ihre tatsächliche Nutzung weiterhin die Unterstützung des jeweiligen Gerätetreibers. Funktionen für Workload-aware Scheduling müssen derzeit noch manuell aktiviert werden.

Referenz: [Kubernetes-Dokumentation zu Feature Gates](https://kubernetes.io/docs/reference/command-line-tools-reference/feature-gates/?utm_source=chatgpt.com)

## 3. Was Kubernetes v1.38 über die Entwicklung des GPU-Ressourcenmanagements zeigt

Ein Blick auf die jüngsten Kubernetes-Releases zeigt, dass die Unterstützung für AI-Workloads in zwei Richtungen kontinuierlich vertieft wird.

Einerseits lassen sich Geräteressourcen immer feiner beschreiben und zuweisen. Andererseits erweitert der Scheduler seinen Betrachtungsbereich von einzelnen Pods auf vollständige Workloads.

Zusammen eröffnen diese Veränderungen eine neue Perspektive auf die künftige Entwicklung des GPU-Ressourcenmanagements.

### Schnittstellen für heterogene Geräteressourcen werden standardisiert

Von der Stabilisierung der zentralen DRA-API in v1.34 bis zu Consumable Capacity, Partitionable Devices und Device Binding Conditions in v1.38 vervollständigt Kubernetes schrittweise einen allgemeinen Ressourcenmanagementmechanismus für heterogene Geräte.

Gerätehersteller und Ressourcenmanagementprojekte können über eine einheitliche API Geräteeigenschaften, zuweisbare Kapazität, Hardwarepartitionen und Bereitschaftsbedingungen beschreiben. Der Kubernetes-Scheduler übernimmt anschließend die Zuordnung und Zuweisung der Ressourcen.

GPUs und NPUs verschiedener Hersteller unterscheiden sich weiterhin in Hardwarearchitektur, Treiberschnittstellen und Mechanismen zur Ressourcenisolierung. Nachdem der Scheduler Ressourcen zugewiesen hat, erfordert die präzise Durchsetzung dieser Grenzen während der Containerausführung weiterhin entsprechende Hard- und Softwaremechanismen.

Bei der NVIDIA-GPU-Sharing-Lösung von HAMi-DRA bilanziert und verteilt beispielsweise der Kubernetes-Scheduler die Ressourcenanteile, während HAMi-core während der Containerausführung die Grenzen für GPU-Speicher und Rechenleistung durchsetzt.

![Zusammenspiel von Kubernetes DRA und HAMi-core bei Zuweisung und Durchsetzung von GPU-Ressourcen](/images/blog/kubernetes-v1-38-gpu-resource-management/hami-dra-architecture-en.png "no-caption")

**Mit der Reifung der vorgelagerten Ressourcenmanagementschnittstellen bleiben die Anpassung heterogener Geräte, die Ressourcenisolierung zur Laufzeit und die Leistungsabsicherung in Sharing-Szenarien wichtige technische Schwerpunkte des GPU-Ressourcenmanagements.**

### GPU-Scheduling erstreckt sich zunehmend auf vollständige Workloads

Mit der zunehmenden Verbreitung von verteiltem Training und Multi-Node-Inferenz beeinflussen die Kommunikationseffizienz zwischen GPUs und die Koordination zwischen Aufgaben die Gesamtleistung von Workloads immer stärker.

Vor diesem Hintergrund muss GPU-Scheduling Ressourcenbedingungen auf mehreren Ebenen berücksichtigen.

- **Auf Clusterebene** muss geprüft werden, ob mehrere Pods gemeinsam eingeplant werden können und ob ihre Knoten die Anforderungen an die Netzwerktopologie erfüllen.
- **Auf Knotenebene** müssen die Verbindungen zwischen GPUs sowie die NUMA-Affinität zwischen CPUs und GPUs berücksichtigt werden.

Kubernetes v1.38 hebt das topologiebewusste Scheduling in den Beta-Status und verbessert damit das Workload-Scheduling auf Clusterebene weiter.

Innerhalb eines Knotens hat auch HAMi seine Topologiefunktionen kontinuierlich verbessert. Der mit HAMi v2.11 eingeführte NUMA-Refit-Mechanismus koordiniert beispielsweise die GPU-Gerätezuweisung stärker mit den Anforderungen an die CPU-NUMA-Affinität.

**Künftig wird die Verbindung von Workload-Scheduling auf Clusterebene mit der Gerätezuweisung innerhalb eines Knotens eine wichtige Aufgabe sein, um die Effizienz verteilter AI-Workloads zu steigern.**

### Online-Inferenz treibt die Entwicklung des Kubernetes-Schedulings voran

Gang Scheduling und Topologiebewusstsein wurden zuvor häufiger für verteiltes Training und High-Performance Computing eingesetzt.

Da die Inferenz großer Modelle zunehmend Multi-Node- und Multi-GPU-Bereitstellungen sowie Architekturen wie Prefill/Decode-Disaggregation nutzt, stellen Online-Inferenzdienste höhere Anforderungen an Ressourcenverhältnisse, Kommunikationseffizienz und koordiniertes Scheduling mehrerer Rechenkomponenten.

Kubernetes v1.38 führt erstmals eine native Unterstützung von Workload-aware Scheduling für Deployment ein. Auch die offizielle Release-Ankündigung erwähnt ausdrücklich Multi-GPU-Modellbereitstellung und Prefill/Decode-Disaggregation.

Im Vergleich zu einmalig ausgeführten Trainingsjobs müssen langfristig laufende Inferenzdienste außerdem Schwankungen des Anfragevolumens, Aktualisierungen von Modellversionen und die Dienstverfügbarkeit bewältigen.

Wenn Gang Scheduling für Deployment aktiviert ist, wird derzeit nur die Recreate-Strategie unterstützt. Bei Rolling Updates, elastischer Skalierung und Dienstkontinuität besteht weiterhin Verbesserungsbedarf, während zugleich die koordinierte Planung mehrerer Replikate gewährleistet werden muss.

**Mit dem weiteren Wachstum der Online-Inferenz bleibt die Scheduling-Optimierung rund um Dienstlatenz, Durchsatz, Ressourcenelastizität und Rechenkosten ein wichtiges Thema der AI-Infrastruktur.**

**Referenzen**

- [Offizielle Release-Ankündigung zu Kubernetes v1.38](https://kubernetes.io/blog/2026/12/16/kubernetes-v1-38-release/?utm_source=chatgpt.com)
- [Fortschritte beim Workload-aware Scheduling in Kubernetes v1.37](https://kubernetes.io/blog/2026/09/08/kubernetes-v1-37-advancing-workload-aware-scheduling/?utm_source=chatgpt.com)
- [HAMi Device Plugin und DRA](https://project-hami.io/zh/docs/core-concepts/device-plugin-and-dra?utm_source=chatgpt.com)
- [Release Notes zu HAMi v2.11.0](https://project-hami.io/blog/hami-v2-11-0-release)
