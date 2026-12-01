---
title: "HAMi Community Weekly Vol. 02: GPU-Defragmentierung, Sharing-Benchmarks und neue Fortschritte in der Community-Zusammenarbeit"
date: "2026-11-20"
excerpt: "Diese HAMi Community Weekly berichtet über den quelloffenen GPU Descheduler, GPU-Sharing-Benchmarks, Verbesserungen an Scheduling und Speicherverwaltung sowie einen Vorschlag für die Community-Roadmap."
author: "Dynamia"
category: "Community & Events"
coverDisplay: "text"
tags: ["HAMi", "Community Weekly", "GPU-Scheduling", "GPU-Sharing", "Community-Zusammenarbeit"]
---

**Diese Ausgabe | 13.–20. November 2026**

In dieser Woche machte die HAMi-Community weitere Fortschritte bei GPU-Scheduling, Ressourcenisolierung, Unterstützung heterogener Geräte und Projektzusammenarbeit.

Von der Veröffentlichung eines Werkzeugs zur GPU-Defragmentierung über Verbesserungen an der CUDA-Graph-GPU-Speicherverwaltung und den Scheduling-Mechanismen bis zu einem Vorschlag für die Verwaltung der Community-Roadmap gab es in mehreren technischen Bereichen neue Fortschritte.

![Technische Fortschritte und GitHub-Zahlen der zweiten HAMi Community Weekly](/images/blog/hami-community-weekly-vol-02/weekly-summary-en.png "no-caption")

## Die Woche im Überblick

- **Neues Open-Source-Werkzeug:** HAMi GPU Descheduler wurde veröffentlicht.
- **Leistungstests:** Der Bericht zu Leistung und Fehlerisolierung von GPU-Sharing-Lösungen wurde aktualisiert. Er vergleicht die praktische Leistung von HAMi, NVIDIA MPS und weiteren Lösungen in unterschiedlichen Ausführungsmodi.
- **Scheduling und Ressourcenverwaltung:** Mehrere Verbesserungen wurden zusammengeführt, darunter die Validierung der Scheduler-Konfiguration, die Freigabe von RemoteGPU-Ressourcen und GPU-Speicherquotenprüfungen für CUDA Graph.
- **Community-Zusammenarbeit:** Jimmy Song schlug vor, die HAMi-Roadmap und den Fortschritt der Releases zentral in einem öffentlichen GitHub Project zu verwalten.

## 01 | Neuigkeiten aus der HAMi-Community

### HAMi GPU Descheduler: GPU-Fragmentierung in Kubernetes-Clustern automatisch bereinigen

Ein technischer Blogbeitrag über HAMi GPU Descheduler, gemeinsam verfasst von Community Manager Jimmy Song und dem Yixin-Inferenzteam, ist auf der Community-Website erschienen. Er erläutert ausführlich, wie GPU-Fragmentierung in Kubernetes-Clustern mit deklarativem Scheduling bereinigt werden kann.

Das Projekt ist inzwischen Open Source. Die Community untersucht außerdem Möglichkeiten zur automatischen Erkennung und Verwaltung von GPU-Fragmentierung.

- Technischer Blog: [HAMi GPU Descheduler: GPU-Fragmentierung in Kubernetes-Clustern automatisch bereinigen](https://project-hami.io/zh/blog/hami-gpu-descheduler)
- Projekt: [Project-HAMi/gpu-descheduler](https://github.com/Project-HAMi/gpu-descheduler)

### Aktualisierter Testbericht zu Leistung und Fehlerisolierung von GPU-Sharing-Lösungen

In dieser Woche aktualisierte die HAMi-Community den technischen Bericht *Leistung und Fehlerisolierung von Sharing-Lösungen*. Anhand von vLLM-Inferenztests vergleicht der Bericht die Leistung von HAMi, NVIDIA MPS und weiteren GPU-Sharing-Lösungen in unterschiedlichen Ausführungsmodi.

- Technischer Bericht: [Leistung und Fehlerisolierung von Sharing-Lösungen](https://project-hami.io/zh/docs/userguide/nvidia-device/gpu-sharing-benchmarks)

### Scheduling, GPU-Speicherverwaltung und Unterstützung heterogener Geräte

In dieser Woche wurden mehrere PRs in HAMi und zugehörigen Komponenten zusammengeführt. Die technischen Verbesserungen betreffen vor allem Scheduling-Stabilität, GPU-Ressourcenverwaltung, CUDA-Graph-GPU-Speicherkontrolle und die Unterstützung heterogener Geräte.

**Scheduling-Mechanismen und Ressourcenfreigabe**

- Eine Offline-Validierung der Scheduler-Konfiguration hilft Anwendern, Konfigurationsprobleme vor der Bereitstellung zu erkennen (#3422).
- Die Freigabe reservierter Ressourcen nach einem fehlgeschlagenen Schreiben von RemoteGPU-Annotationen in der Filter-Phase wurde korrigiert (#3433).
- Die Aktualisierung von RemoteGPU-Tracking und Standby-Replikatstatus nach dem Scheduling eines Pods auf einen anderen Node wurde korrigiert (#3470).
- Ein Histogramm für die Dauer der Scheduling-Zuweisung verbessert die Beobachtbarkeit des Scheduling-Prozesses (#3463).

**CUDA-Graph-GPU-Speicherverwaltung**

- Der reservierte CUDA-Graph-GPU-Speicherpool und der Lebenszyklus seiner Ausgaben werden nachverfolgt (HAMi-core #411).
- Vor der Graph-Ausführung wurde eine GPU-Speicherquotenprüfung ergänzt (HAMi-core #412).
- Die Semantik von Per-Thread-Streams bleibt im CUDA Hook erhalten (HAMi-core #405).

Diese Verbesserungen stärken die GPU-Speicherverwaltung und Quotenkontrolle in CUDA-Graph-Szenarien weiter

**Unterstützung heterogener Geräte und WebUI**

- Die Unterstützung für das Tecorigin-GPU-Backend wurde zusammengeführt (#3369) und schafft eine Grundlage für weitere Integrationen inländischer heterogener Rechenressourcen.
- Der Hygon-`resourcePrefix` verbessert die Kompatibilität bei DCU/HCU-Upgrades (#3375).
- Das AMD Device Plugin erhielt einen neuen Modus zur gemeinsamen Nutzung von Compute Units; Anwendungscontainer können die Compute Unit des Init-Containers wiederverwenden (amd-device-plugin #265 und #267).
- Die Verarbeitung gemeinsamer Konfigurationen im AMD DRA Driver wurde verbessert (#55).
- Die HAMi WebUI erhielt Ansichten für Inventar und Metriken physischer Beschleunigerkarten; außerdem wurden Darstellungsprobleme beim GPU-Speicher von NVIDIA MIG korrigiert (#347 und #356).

Alle oben genannten Codeänderungen wurden in dieser Woche zusammengeführt. Das Zusammenführen von Code bedeutet nicht, dass eine Funktion bereits Teil einer offiziellen Version ist; der konkrete Nutzungsumfang richtet sich weiterhin nach den Release- und Kompatibilitätshinweisen der jeweiligen Komponenten.

### Vorschlag zur zentralen Verwaltung der HAMi-Roadmap mit einem GitHub Project

In dieser Woche erstellte Community-Mitwirkender Jimmy Song [Issue #3480](https://github.com/Project-HAMi/HAMi/issues/3480). Darin schlägt er ein öffentliches GitHub Project vor, um Projekt-Roadmaps und Release-Fortschritt über die HAMi-Repositories hinweg zentral zu verwalten.

Der Vorschlag orientiert sich am Volcano Release Tracking und soll ein öffentliches Projektboard auf Organisationsebene schaffen.

Die wichtigsten Planungen umfassen:

- **Einheitliche Aufgabenstatus:** Status wie Triaging, Accepted, Planned, In progress, In review und Done sollen den Fortschritt abbilden.
- **Detailliertere Aufgabeninformationen:** Aufgaben sollen nach Version, technischem Bereich, Priorität, Aufwand und Zieldatum verwaltet werden.
- **Mehrere Ansichten:** Geplant sind eine Gesamtübersicht, Versionsansichten, Ansichten nach technischem Bereich, eine Ansicht nicht zugewiesener Aufgaben und eine Roadmap.
- **Repository-übergreifende Abdeckung:** Derzeit sind 20 Project-HAMi-Repositories mit dem Projektboard verknüpft.
- **Klare Aufgabenverantwortung:** Die Verknüpfung tatsächlicher Issues, PRs und Unteraufgaben soll Repository-übergreifende Entwicklung transparenter machen.

Das öffentliche GitHub Project befindet sich weiterhin in der Vorschlags- und Diskussionsphase. Noch zu klären sind die Verantwortlichen für die einzelnen technischen Bereiche, der Release Manager für v2.12 und ein Mechanismus für die langfristige Pflege des Boards.

Maintainer, Mitwirkende und Community-Mitglieder sind eingeladen, den Issue zu kommentieren und sich an der Diskussion zu beteiligen:

[Proposal: Use a public GitHub Project for HAMi roadmap and release tracking #3480](https://github.com/Project-HAMi/HAMi/issues/3480)

## 02 | Community-Fragen und weitere Themen

Neben den zusammengeführten technischen Verbesserungen wurden in dieser Woche auch neue technische Fragen und Anforderungen diskutiert. Sie betreffen GPU-Ressourcenquoten, SM-Limits, den DRA-Lebenszyklus und die Unterstützung heterogener Geräte.

Zu den wichtigen Themen gehören:

- **GPU-Ressourcenquoten**
- **Reservierung von GPU-Ressourcen**
- **SM-Ressourcenlimits**
- **DRA-Ressourcenlebenszyklus**
- **Anfragen zur Hardware-Unterstützung**

Vielen Dank an alle Maintainer, Mitwirkenden und Community-Partner für die kontinuierliche Beteiligung. Bis nächste Woche!
