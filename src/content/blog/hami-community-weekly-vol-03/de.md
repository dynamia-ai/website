---
title: "HAMi Community Weekly Vol. 03: Vorbereitung des Sicherheitsaudits, Abschluss des LFX Mentorship und wachsende technische Reichweite"
date: "2026-11-27"
excerpt: "Diese HAMi Community Weekly berichtet über Fortschritte beim Sicherheitsaudit und in der Community-Governance, den Abschluss von LFX Mentorship 2026 Term 3, KubeCon-Vorträge und Beiträge aus der internationalen Community sowie über anstehende Veranstaltungen."
author: "Dynamia"
category: "Community & Events"
coverDisplay: "text"
tags: ["HAMi", "Community Weekly", "Community-Governance", "LFX Mentorship", "KubeCon"]
---

**Diese Ausgabe | 20.–27. November 2026**

In dieser Woche machte die HAMi-Community weitere Fortschritte bei Sicherheits-Governance, Entwicklerförderung und technischem Austausch im Ökosystem.

Von den ersten Vorbereitungen auf das Sicherheitsaudit und Gesprächen über neue Mechanismen der Community-Zusammenarbeit bis zum Abschluss der LFX-Mentorship-Projekte und der Veröffentlichung eines KubeCon-Vortragsvideos stärkt HAMi das Projekt und sein Community-Ökosystem kontinuierlich weiter.

Hier ist der Rückblick auf die aktuellen Entwicklungen in der HAMi-Community.

![Technische Fortschritte und GitHub-Zahlen der dritten HAMi Community Weekly](/images/blog/hami-community-weekly-vol-03/weekly-summary-en.png "no-caption")

## Die Woche im Überblick

- **Sicherheitsaudit:** HAMi hielt das zweite Security Audit Meeting ab und setzte die Vorbereitungen auf das Audit fort.
- **Community-Governance:** Im zweiwöchentlichen Treffen ging es um energiebewusstes Scheduling, das GitHub Project Board, den RFC-Prozess und das Issue-Management.
- **Entwicklerförderung:** LFX Mentorship 2026 Term 3 wurde abgeschlossen; alle vier HAMi-Projekte wurden eingereicht.
- **Technischer Austausch:** Das Video des HAMi-Vortrags im Maintainer Track der KubeCon NA 2026 erschien auf dem offiziellen CNCF-YouTube-Kanal.
- **Ökosystem und Reichweite:** CNCF Head of Developer Experience Daniel Krook sprach in einem Interview über HAMi, während Mitglieder der internationalen Community weitere Erfahrungen mit HAMi GPU-Sharing teilten.

## 01 | Aus den HAMi-Treffen

### HAMi Security Audit | 26. November

Am 26. November hielt HAMi das zweite Security Audit Meeting ab und setzte die Vorbereitungen auf das Sicherheitsaudit des Projekts fort.

Das Treffen behandelte Bedrohungsmodellierung, Audit-Zeitplan und anschließende technische Abstimmungen. Nach Abschluss des ersten Bedrohungsmodells wird sich die prüfende Stelle erneut mit dem Projektteam abstimmen. Anschließend ist ein technischer Auftakt gemäß dem endgültigen Audit-Zeitplan vorgesehen.

Die Community plant derzeit, das gesamte Audit über ungefähr zwei Releases beziehungsweise vier bis fünf Monate abzuschließen. Ziel ist ein Abschluss rechtzeitig zur KubeCon 2027.

Für den Austausch von Fortschritten und die Koordination aller Audit-Beteiligten wurde ein eigener Discord-Kanal eingerichtet.

### Community Biweekly Meeting | 25. November

Das Global Community Biweekly Meeting dieser Woche behandelte Scheduling-Strategien, Projektzusammenarbeit und Community-Governance. Mehrere technische Vorschläge gingen in die weitere Diskussion.

- **Energiebewusste Scheduling-Strategie**

Community-Mitwirkender Sankalp schlug einen Advisor vor, der die P95-Latenz von Online-Inferenzaufgaben, Fristen von Batch-Jobs und den Energieverbrauch berücksichtigt, um zwischen den Scheduling-Strategien Binpack und Spread zu wählen.

- **GitHub Project Roadmap verwalten**

Shouren stellte ein neues GitHub Project Board vor. Aufgaben, die zuvor in einem zentralen Roadmap Issue gesammelt waren, werden in das Board verschoben; Sub-issues verfolgen den Fortschritt einzelner Arbeiten.

Außerdem wurden mehrere mögliche Ansätze besprochen, mit cgroup in der neuen Treiberumgebung Ressourcen zu begrenzen. Das Thema soll weiter untersucht werden.

- **Issue- und RFC-Management**

Angesichts doppelter Issues und lange unbeachteter Vorschläge ging es um eine bessere Klassifizierung von Issues, regelmäßige Überprüfungen des Project Boards und die Einführung eines standardisierten RFC-Prozesses.

Die Community prüft auch ein eigenes RFC-Repository oder -Verzeichnis, damit technische Vorschläge strukturierter diskutiert und weiterverfolgt werden können.

- **Zusammenarbeit im Ökosystem und Entwickleraustausch**

Das Treffen informierte außerdem über die Zusammenarbeit rund um Google TPU, die Aufnahme von HAMi-core in vLLM CI und den Fortschritt des GPU-Descheduler-Projekts.

LFX-Mentorship-Teilnehmer Thanh-Loi berichtete zudem über Pläne, Projekterfahrungen weiterzugeben und das Observability Lab fortzuführen.

## 02 | Technische Fortschritte dieser Woche

### **Technische Fortschritte dieser Woche**

- **Gerätebewusste Präemption:**

Der Scheduler erhält den Erweiterungsendpunkt `/preempt`. Er erkennt Pods mit niedrigerer Priorität, die Ressourcen freigeben sollen, und verbessert dadurch die GPU-Zuweisung für Aufgaben mit höherer Priorität.

- **Topologiebewusstes Scheduling:**

SuperPod-bewusstes Scheduling platziert Pods desselben verteilten Jobs möglichst im selben SuperPod und berücksichtigt dabei die Rack-Topologie.

- **NVIDIA MPS v3:**

Das Device Plugin erhält MPS v3 als neues Partitionierungs-Backend und erweitert damit die Möglichkeiten für GPU-Sharing. Die Änderung wurde bereits zusammengeführt, aber noch nicht offiziell veröffentlicht, und ist derzeit für den Treiberzweig R620 ausgelegt.

- **Verbesserte Ressourcenisolierung:**

ResourceQuota-Probleme in den Geräte-Backends für Mthreads, Iluvatar, MetaX, Kunlunxin und Ascend wurden behoben. HAMi-core verbesserte zudem die Begrenzung der SM-Rechenleistung für CUDA Graph sowie die Statistik zum GPU-Speicher.

- **Bessere Beobachtbarkeit:**

OpenTelemetry wurde in wichtigen Scheduling-Phasen eingeführt, darunter Admission, Filter, Bind und Gerätezuweisung.

### **Versions- und Projektneuigkeiten**

- **GPU Descheduler v0.0.3 veröffentlicht:**

Die Version prüft GPU-Kapazität und -Zustand vor einer Migration und behebt Deadlocks sowie Probleme mit der Placement-Belegung.

- **HAMi v2.12 Roadmap:**

Repository-übergreifende Arbeiten werden in einzelne Tracking-Aufgaben aufgeteilt, darunter MPS v3 und die automatische Defragmentierung von GPUs.

- **HAMi-DRA:**

Die Umwandlung von Ressourcenanforderungen für Enflame-GCU-Geräte wird nun unterstützt.

### **Community-Ökosystem und Dokumentation**

- **HAMi Workshop:**

Neun praktische Kapitel mit Übungen in Colab, kind und HAMi-core helfen Entwicklern beim Einstieg.

- **Technische Dokumentation:**

Auf der offiziellen Website wurden ein SLI/SLO-Leitfaden und ein Designdokument zur Kostenzuordnung bei anteilig genutzten GPUs ergänzt.

- **Anwender aus der Community:**

Lintasarta Cloudeka wurde in die Anwenderübersicht auf der HAMi-Website aufgenommen.

## 03 | Neues aus der HAMi-Community

### LFX Mentorship 2026 Term 3 abgeschlossen

Linux Foundation Mentorship 2026 Term 3 endete offiziell am 27. November.

Alle vier HAMi-Projekte dieser Runde wurden eingereicht. Sie behandeln GPU-Sharing-Praxis, GPU-Speicherisolierung, Leistungsoptimierung von HAMi-core und GPU-Beobachtbarkeit.

Projekte und Mentees dieser Runde:

| Projekt | Mentee |
| --- | --- |
| GPU Sharing Workshop and Documentation | Junhao Zou (togettoyou) |
| Fix GPU Memory Isolation for Child and SSH Processes | Shivam Kumar (maishivamhoo123) |
| Reduce HAMi-core Initialization Lock Contention | Anshuman Agrawal (iemAnshuman) |
| HAMi GPU Observability - Metrics and Dashboards | Thanh Loi Hoang (loiht2) |

Von der technischen Praxis bis zur Dokumentation decken die vier Projekte mehrere wichtige Bereiche des HAMi-Ökosystems ab.

Vielen Dank an alle vier Mentees für ihren Einsatz im Programm sowie an die Mentoren und Community-Maintainer für ihre Anleitung und Unterstützung. Wir freuen uns darauf, dass diese Ergebnisse der HAMi-Community auch künftig weiteren Nutzen bringen.

### Video des Vortrags auf der KubeCon NA 2026

Am 20. November erschien auf dem offiziellen CNCF-YouTube-Kanal das Video von Mengxuan Lis Vortrag im Maintainer Track der KubeCon + CloudNativeCon North America 2026.

Unter dem Titel **Optimize Your Heterogeneous AI Cluster** stellte der Vortrag technische Fortschritte von HAMi bei der Ressourcenverwaltung in heterogenen KI-Clustern vor.

Behandelt wurden:

- **Kombinierte Scheduling-Strategien:** Scheduling-Anforderungen unterschiedlicher Workloads.
- **Unterstützung für elastische Skalierung:** Weiterentwicklung der Ressourcenverwaltung in GPU-Clustern.
- **Unterstützung für AMD-Geräte:** Ausbau der Verwaltung und gemeinsamen Nutzung heterogener GPU-Geräte.
- **Dynamisches MIG:** Untersuchung flexiblerer Möglichkeiten zur Aufteilung von GPU-Ressourcen.
- **HAMi DRA:** Vorstellung eines schlanken Ansatzes auf Basis von Kubernetes DRA sowie der Zusammenarbeit mit Scheduling-Projekten wie KAI Scheduler und Volcano.

Es war HAMis erster Vortrag im Maintainer Track seit dem Eintritt in die CNCF-Incubating-Phase und zeigte die fortlaufende Arbeit des Projekts an der Verwaltung heterogener Rechenressourcen und dem Kubernetes-Ressourcen-Scheduling.

**Vortrag ansehen:**

[Vortrag von der KubeCon NA 2026 ansehen](https://www.youtube.com/watch?v=fK2SRPUgi1s)

### HAMi im Interview mit dem CNCF Head of Developer Experience

Am 23. November veröffentlichte der YouTube-Kanal der Linux Foundation ein Interview mit Daniel Krook, CNCF Senior Director of Developer Experience, unter dem Titel *Kubernetes Is Becoming the AI OS*.

Im Interview ging es um die Rolle von Kubernetes in der KI-Infrastruktur und darum, wie Open-Source-KI-Technologie-Stacks den Weg in den Produktivbetrieb finden.

HAMi wurde als Beispiel für GPU-Sharing erwähnt. Besprochen wurden Multi-Cluster-Management und die gemeinsame Nutzung von GPU-Ressourcen, darunter die Aufteilung einer GPU in mehrere virtuelle GPUs mit HAMi, die verschiedene Workloads gemeinsam verwenden können.

**Interview ansehen:**

[Interview mit Daniel Krook ansehen](https://www.youtube.com/watch?v=kouFFYzDxR4)

### Internationale Entwickler teilen weitere Erfahrungen mit HAMi

Auch in dieser Woche erhielt HAMi weiter Aufmerksamkeit von internationalen Community-Mitgliedern und Technologiepartnern.

**Mesut Oezdil:**

Stellte das GPU-Descheduler-Projekt vor und erklärte, wie sich Zielknoten und Ziel-GPU eines Pods festlegen und die Ressourcenkapazität vor der Migration prüfen lassen, damit eine unzureichende Kapazität bestehende Workloads nicht beeinträchtigt.

![Mesut Oezdil berichtet über praktische Erfahrungen mit GPU Descheduler](/images/blog/hami-community-weekly-vol-03/mesut-oezdil-gpu-descheduler.png "no-caption")

**Julien Semaan:**

Teilte einen technischen Vortrag von der KubeCon NA 2026 darüber, wie sich Time-Slicing-basiertes GPU-Sharing durch die Kombination von KAI Scheduler und HAMi-core sicherer gestalten lässt.

- [Vortrag ansehen](https://lnkd.in/gcJjUvAt): [https://www.youtube.com/watch?v=Vw7DTM1SV60](https://www.youtube.com/watch?v=Vw7DTM1SV60)

**Sudipto Baral:**

Berichtete über den Einsatz von HAMi in einem Homelab-Cluster mit AMD-GPUs und konzentrierte sich darauf, GPU-Ressourcen bedarfsgerecht über die Pod Spec anzufordern.

![Sudipto Baral berichtet über HAMi in einem AMD-GPU-Cluster](/images/blog/hami-community-weekly-vol-03/sudipto-baral-amd-gpu.png "no-caption")

Von Community-Projekten bis zum Einsatz in realen Umgebungen interessieren sich immer mehr Entwickler für HAMis Rolle bei der Verwaltung heterogener GPU-Ressourcen.

## 04 | Anstehende Community-Veranstaltungen

### Kubernauts Meetup

HAMi nimmt an einem von der Kubernauts-Community organisierten **technischen Online-Treffen** teil, um mit Entwicklern über GPU-Sharing und souveräne KI-Infrastruktur zu sprechen.

- **Thema:** HAMi Meets OpenKubes: NVIDIA GPU Sharing for Sovereign AI Infrastructure
- **Zeit:** 3. Dezember, 18:00–19:30 Uhr CET (4. Dezember, 01:00–02:30 Uhr Pekinger Zeit)
- **Format:** Online

Die Veranstaltung behandelt GPU-Sharing, NVIDIA MIG, HAMi und mandantenfähige LLM-Infrastruktur sowie damit verbundene technische Erfahrungen und Anwendungen.

![Veranstaltungsbild des Kubernauts Meetups „HAMi Meets OpenKubes“](/images/blog/hami-community-weekly-vol-03/kubernauts-meetup.jpg "unnumbered-caption")

**Anmeldung:**

[https://www.meetup.com/kubernauts/events/317380020/](https://www.meetup.com/kubernauts/events/317380020/)

### KCD Hangzhou

Die KCD Hangzhou 2026 findet am 28. November im Yungu Center in Hangzhou statt.

Unter dem Motto **„Cloud Native in the Age of Agents“** befasst sich die Konferenz mit Agent on Kubernetes. Zu den technischen Themen gehören Agent-Infrastruktur, KI-Beobachtbarkeit und KI-Inferenz-Engines. Interessierte sind herzlich willkommen.

- **Datum:** 28. November 2026
- **Ort:** Yungu Core, Yungu Center, Hangzhou

**Weitere Informationen:**

[https://mp.weixin.qq.com/s/epSUvLcWfQKkdnJZpUJ8Hg](https://mp.weixin.qq.com/s/epSUvLcWfQKkdnJZpUJ8Hg)

![Veranstaltungsplakat der KCD Hangzhou 2026](/images/blog/hami-community-weekly-vol-03/kcd-hangzhou-2026.png "no-caption")

Vielen Dank an alle Maintainer, Mitwirkenden, Mentees und Partner im Ökosystem für ihr anhaltendes Engagement. HAMis Wachstum beruht auf der gemeinsamen Arbeit der Community. Bis nächste Woche!
