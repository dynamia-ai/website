---
title: "HAMi Community Weekly Vol. 04: Veröffentlichung von v2.11.1, Remote-GPU-Sharing und Rückblick auf das LFX Mentorship"
date: "2026-12-07"
excerpt: "Diese HAMi Community Weekly berichtet über die Veröffentlichung von v2.11.1, Remote-GPU-Sharing mit mehreren Clients, Vulkan-Speicherlimits und Scheduling-Verbesserungen sowie über Ergebnisse des LFX Mentorship, Community-Governance und aktuelle Veranstaltungen."
author: "HAMi社区"
category: "Community & Events"
coverDisplay: "text"
tags: ["HAMi", "Community Weekly", "HAMi v2.11.1", "Remote GPU", "LFX Mentorship"]
---

**Diese Ausgabe | 27. November – 4. Dezember 2026**

In dieser Woche machte die HAMi-Community weitere Fortschritte bei Versionspflege, GPU-Ressourcenmanagement, Unterstützung heterogener Geräte und im Entwicklerökosystem.

HAMi v2.11.1 wurde offiziell veröffentlicht. Gleichzeitig gab es neue Fortschritte beim Remote-GPU-Sharing mit mehreren Clients, bei Vulkan-Speicherlimits und beim topologiebewussten Scheduling. Außerdem erschien der Rückblick auf LFX Mentorship 2026 Term 3, und mehrere internationale Technik-Communitys tauschten sich über HAMi aus.

Hier ist der Rückblick auf die Höhepunkte der HAMi-Community in dieser Woche.

![Grafik zur vierten Ausgabe der HAMi Community Weekly](/images/blog/hami-community-weekly-vol-04/weekly-summary-en.png "unnumbered-caption")

## Die Woche im Überblick

- **Veröffentlichung:** HAMi v2.11.1 wurde offiziell veröffentlicht und verbessert die Kompatibilität mit Hygon-Geräten sowie die Unterstützung von vLLM CI durch HAMi-core.
- **Technische Fortschritte:** Verbesserungen für Remote-GPU-Sharing mit mehreren Clients, Vulkan-Speicherlimits, ResourceQuota-Prüfungen und topologiebewusstes Scheduling wurden zusammengeführt.
- **Entwicklerförderung:** Der Rückblick auf die dritte Runde des LFX Mentorship erschien; vier Mentees führten mehr als 70 PRs in fünf Repositories zusammen.
- **Open-Source-Projekt:** Die neue gemeinsame DRA-Bibliothek dra-lib wurde als Open Source veröffentlicht und erreichte Version v0.1.0.
- **Community-Ökosystem:** Der Rückblick auf LFX Mentorship 2026 Term 3 wurde veröffentlicht; auf der HAMi-Website kamen eine Fallstudie der Bank of Ningbo und neue Community-Anwender hinzu.
- **Technischer Austausch:** HAMi war bei internationalen Community-Veranstaltungen wie dem Kubernauts Meetup und dem Cloud Native AI Summit Europe vertreten.

## 01 | HAMi-Community-Treffen

### Treffen der chinesischen HAMi-Community | 27. November

Im Treffen ging es vor allem um folgende Themen:

- **Versionspflege:** Die Community besprach eine Korrektur für die Kompatibilität mit Hygon-Geräten, die mit v2.11.1 veröffentlicht wurde.
- **Neugestaltung der Dokumentationsseite:** Die Community prüfte ein kartenbasiertes, interaktives Design, um Informationen zu Hardware und Scheduler-Konfiguration besser darzustellen.
- **GitHub Project:** Ein öffentliches Board soll Roadmap, Issues und Aufgabenfortschritt verwalten.
- **Community-Zusammenarbeit:** Die Abläufe für die Übernahme von Issues, die Freigabe durch Maintainer und die Verwaltung repositoryübergreifender Aufgaben wurden weiterentwickelt.

## 02 | Technische Fortschritte dieser Woche

### HAMi v2.11.1 veröffentlicht

Am 1. Dezember veröffentlichte HAMi offiziell Version v2.11.1 mit zwei wesentlichen Verbesserungen für Kompatibilität und Integration:

- **Kompatibilität mit Hygon-Geräten:** Die Hygon-Konfiguration `resourceName` wurde für Cluster ergänzt, die noch das ältere HAMi-DCU-Device-Plugin verwenden.
- **HAMi-core-Update:** Die HAMi-core-Komponente wurde aktualisiert, um den Einsatz in der vLLM-CI-Umgebung zu unterstützen.

**Release:** [https://github.com/Project-HAMi/HAMi/releases/tag/v2.11.1](https://github.com/Project-HAMi/HAMi/releases/tag/v2.11.1)

### Remote-GPU-Sharing mit mehreren Clients

HAMi erzielte in dieser Woche neue Fortschritte bei Remote GPU. Verbesserungen, durch die mehrere Pods die GPU eines Lupine-Servers gemeinsam nutzen können, wurden zusammengeführt.

Die Funktion unterstützt die Ressourcenzuweisung anhand der GPU-Anzahl. Wenn der entsprechende Mechanismus zur Bibliotheksinjektion aktiv ist, können GPU-Ressourcen auch gemäß dem angeforderten Grafikspeicher geteilt werden.

Diese Verbesserung ist Teil der im HAMi-v2.12-Roadmap geplanten Unterstützung mehrerer Remote-GPU-Clients. Die zugehörigen Mechanismen für das Ressourcenmanagement werden weiter ausgebaut.

Zugehöriger PR: [https://github.com/Project-HAMi/HAMi/pull/3468](https://github.com/Project-HAMi/HAMi/pull/3468)

### Vulkan-Speicherlimits

HAMi-core ergänzte in dieser Woche einen impliziten Vulkan-Layer und erprobt damit weitere Möglichkeiten für das GPU-Ressourcenmanagement von Vulkan-Workloads.

Die Verbesserungen umfassen:

- Verarbeitung der Vulkan-Gerätezuordnung und Abfragen von Speichereigenschaften.
- Durchsetzung von Speicherlimits bei Aufrufen von `vkAllocateMemory`.
- Explizite Aktivierung über `HAMI_VULKAN_ENABLE=1`.

Der implizite Vulkan-Layer ist derzeit standardmäßig deaktiviert. Limits für die SM-Rechenleistung sind noch nicht implementiert; diese Funktionen werden weiterentwickelt.

Zugehöriger PR: [https://github.com/Project-HAMi/HAMi-core/pull/466](https://github.com/Project-HAMi/HAMi-core/pull/466)

### Verbesserungen an Scheduling und Ressourcenmanagement

In dieser Woche wurden mehrere technische Verbesserungen zusammengeführt:

- **Ressourcenquoten:** Verbesserte ResourceQuota-Prüfungen und Verwaltung von Namespace-Quoten für Enflame vGCU und Remote GPU.
- **Scheduling-Optimierung:** Ein Deadlock bei der Ressourcenreservierung für PodGroup wurde behoben; außerdem wurden die NVLink-Topologiezuweisung und das hierarchische Topologie-Scheduling verbessert.
- **Präemptions-Scheduling:** PDB-Aspekte sowie neue Metriken für Präemptionsergebnisse und -dauer wurden ergänzt.
- **Beobachtbarkeit:** Das Helm Chart erhielt eine OpenTelemetry-Tracing-Konfiguration; die Zustandsprüfungen für heterogene Geräte wurden verbessert.
- **HAMi-WebUI:** Die Umstellung auf die Architektur 2.0 wurde mit einheitlichen API-Routen und einem vereinheitlichten Frontend-Technologie-Stack fortgesetzt.

Die Verfügbarkeit einzelner Funktionen richtet sich nach der offiziell veröffentlichten Version der jeweiligen Komponente.

### Neues Projekt dra-lib veröffentlicht v0.1.0

Am 1. Dezember stellte die HAMi-Community dra-lib als Open Source bereit. Die gemeinsame Go-Bibliothek für Kubernetes-DRA-Treiber bietet eine einheitliche Checkpoint API, dauerhafte Speicherung des Ressourcenstatus und die Migration älterer Formate.

Zugehörige DRA-Treiber für AMD und Ascend verwenden die gemeinsame Bibliothek inzwischen.

**Projekt:** [https://github.com/Project-HAMi/dra-lib](https://github.com/Project-HAMi/dra-lib)

## 03 | Neuigkeiten aus der HAMi-Community

### Technischer HAMi-×-Red-Hat-OpenShift-AI-Livestream

Am 3. Dezember veranstalteten Red Hat und Dynamia gemeinsam einen technischen Livestream über die Integration von HAMi mit OpenShift AI und das GPU-Ressourcenmanagement bei wechselndem Datenverkehr in AI-Inferenzszenarien.

Die Aufzeichnung ist jetzt verfügbar.

**Aufzeichnung ansehen:** [https://weixin.qq.com/sph/AgKOs3zUd](https://weixin.qq.com/sph/AgKOs3zUd)

### Rückblick auf den KubeCon-NA-2026-Vortrag

Der Vortrag **„DRA + Kueue + HAMi + vLLM: A Production Architecture for Scheduler-Agnostic GPU Sharing“** von Mengxuan Li von Dynamia und Yuchen Fama von Red Hat ist jetzt auf dem offiziellen CNCF-YouTube-Kanal verfügbar.

Der Vortrag zeigt eine Produktionsarchitektur aus DRA + Kueue + HAMi Webhook + vLLM und bietet damit eine Referenz für Teams, die GPU-Sharing in ein vorhandenes Kubernetes-Scheduling-System integrieren möchten.

**Vortrag ansehen:** [https://www.youtube.com/watch?v=25-T55UHv54](https://www.youtube.com/watch?v=25-T55UHv54)

### Rückblick auf LFX Mentorship 2026 Term 3 veröffentlicht

Für diese Runde des LFX Mentorship gingen 597 Bewerbungen von 511 Personen ein. Alle vier Mentees schlossen ihre Projekte ab und führten mehr als 70 PRs in fünf Code-Repositories zusammen.

Die Projekte behandelten:

- Workshop und Dokumentation zu GPU-Sharing
- Isolierung des GPU-Speichers für Kindprozesse
- Leistungsverbesserungen bei der Initialisierung von HAMi-core
- GPU-Beobachtbarkeit

Vielen Dank an die Mentees, Mentoren und Community-Maintainer für ihren gemeinsamen Einsatz.

### HAMi-Roadmap und Community-Governance

Am 4. Dezember umfasste das HAMi-Roadmap-Board 29 Aufgaben zu Google TPU, NVIDIA MPS v3, Remote GPU, topologiebewusstem Scheduling und weiteren Themen.

- Contributor saiyam1814 wurde offiziell Reviewer des HAMi-Hauptrepositorys.
- Die Community ergänzte einen technischen Vorschlag für einen geschichteten Scheduler-Kern, der die Trennung von Scheduling-Logik und Anpassungsschichten untersucht.

**Roadmap:** [https://github.com/orgs/Project-HAMi/projects/5](https://github.com/orgs/Project-HAMi/projects/5)

### Neue Fallstudie und neuer Anwender auf der HAMi-Website

- **Bank of Ningbo:** Berichtete über den Einsatz von HAMi und Higress für das Management heterogener Rechenressourcen und Modellinferenzdienste in einer AI-Infrastruktur für den Finanzsektor.
- **Todea:** Berichtete über den Einsatz von HAMi auf Google Kubernetes Engine (GKE), um NVIDIA-GPUs gemeinsam zu nutzen und vLLM auszuführen.

> Weitere Informationen gibt es auf der [HAMi-Website](https://project-hami.io/).

### **Diskussionen internationaler Entwickler**

Entwickler diskutierten GPU-Sharing-Architekturen wie HAMi, KAI Scheduler und NVIDIA MPS und verglichen die Ressourcenzuweisung, das GPU-Speichermanagement und die Durchsetzung von Laufzeitlimits der verschiedenen Ansätze.

**Dr. Stefan Schimanski**

Ausgehend von der Code-Implementierung verglich er Gerätezuweisung, Speicherverwaltung und Laufzeitbegrenzung in vier Architekturen: Standalone HAMi, KAI + HAMi-core, NVIDIA Device Plugin + MPS und KAI + GPU Fractioning.

![Vergleich von Dr. Stefan Schimanski zu vier Kubernetes-GPU-Sharing-Architekturen](/images/blog/hami-community-weekly-vol-04/stefan-schimanski-gpu-sharing-comparison.png "no-caption")

**Olivier Calzi**

Er teilte Notizen zu KAI Scheduler und plant, die Software zusammen mit HAMi in seiner persönlichen GPU-Umgebung zu testen.

![Notizen von Olivier Calzi zu KAI Scheduler](/images/blog/hami-community-weekly-vol-04/olivier-calzi-kai-hami-notes.png "no-caption")

## 04 | Aktuelle Community-Veranstaltungen

### ONE Summit 2026

Kenji Shimizu von Midokura Japan wird über das Routing von AI-Workloads über mehrere Rechenzentren hinweg mit MultiKueue, Karmada und HAMi sprechen.

- **Datum:** 10. Dezember 2026
- **Ort:** Tokio, Japan

### Kubernauts Meetup

Avesh Padaya berichtete über Erfahrungen mit NVIDIA MIG, HAMi und mandantenfähiger LLM-Infrastruktur und untersuchte Möglichkeiten zur Integration von HAMi mit OpenKubes.

- **Vortrag:** HAMi Meets OpenKubes: NVIDIA GPU Sharing for Sovereign AI Infrastructure
- **Zeit:** 3. Dezember 2026, 18:00–19:30 Uhr MEZ
- **Format:** Online-Meetup

### Cloud Native AI Summit Europe

Todea-Gründer Ivan Porta stellte den GPU-Sharing-Mechanismus von HAMi und das Zusammenspiel mit Kubernetes DRA vor.

- **Vortrag:** DRA Allocates, But Who Enforces? Closing the GPU Sharing Gap with HAMi
- **Zeit:** 3. Dezember 2026, 14:00–14:25 Uhr Ortszeit
- **Ort:** Acacia 1, Paris, Frankreich

### Cloud Native Belgium Meetup

Olivier Calzi stellte den GPU-Sharing-Mechanismus von HAMi vor und erläuterte technische Ansätze wie Time-slicing, MPS und MIG.

- **Vortrag:** Project Hami: How to Slice Your GPU
- **Datum:** 26. November 2026
- **Ort:** Aikido Security, Gent, Belgien

## 06 | Inhalte aus der Community

### Vergleich von MIG, Time-Slicing und HAMi

Am 1. Dezember veröffentlichte der YouTube-Kanal Practical ML by lizvladi ein Lehrvideo über die Partitionierung von GPU-Ressourcen, das die Funktionsweisen von MIG, Time-slicing und HAMi vergleicht.

**Video:** [https://www.youtube.com/watch?v=6K0yu0bpqVM](https://www.youtube.com/watch?v=6K0yu0bpqVM)

![Videocover zu GPU Management Part 3: GPU Partitioning](/images/blog/hami-community-weekly-vol-04/gpu-partitioning-video.png "no-caption")

### GitHub Trending Digest

Am 4. Dezember stellte der YouTube-Kanal GitHub Trending Digest HAMi in seiner aktuellen Übersicht beliebter Open-Source-Projekte vor. Das Video erläuterte HAMis GPU-Virtualisierung, das Scheduling heterogener Geräte, die Isolation von GPU-Speicher und Rechenleistung sowie die Zusammenarbeit mit Projekten des Kubernetes-Scheduling-Ökosystems wie Volcano und Kueue.

**Video:** [https://www.youtube.com/watch?v=CWYTiYLCDx4](https://www.youtube.com/watch?v=CWYTiYLCDx4)

Vielen Dank an alle Maintainer, Contributors und Partner im Ökosystem für ihre kontinuierliche Beteiligung.

Bis nächste Woche!
