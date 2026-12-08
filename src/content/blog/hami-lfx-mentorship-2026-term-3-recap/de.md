---
title: "Abschlussrückblick | LFX Mentorship 2026 Term 3 erfolgreich beendet"
date: "2026-12-08"
excerpt: "Dieser Rückblick begleitet vier HAMi-Mentees durch zwölf Wochen Open-Source-Arbeit im LFX Mentorship 2026 Term 3 und fasst Ergebnisse zu GPU-Sharing-Dokumentation, Speicherisolierung, HAMi-core-Performance und GPU-Beobachtbarkeit zusammen."
author: "HAMi 社区"
category: "Community & Events"
coverDisplay: "text"
tags: ["HAMi", "LFX Mentorship", "Open-Source-Community", "GPU-Sharing", "GPU-Beobachtbarkeit"]
---

Am 27. November 2026 endete LFX Mentorship 2026 Term 3 offiziell. Alle vier Mentees aus der HAMi-Community schlossen das Programm erfolgreich ab.

Seit dem Bewerbungsstart im August erhielt die HAMi-Community 597 Bewerbungen von 511 Personen. Für jedes der vier technischen Projekte wurde jeweils ein Mentee ausgewählt; am 7. September begann das zwölfwöchige Mentoring-Programm.

In den vergangenen drei Monaten beteiligten sich die vier Mentees intensiv an Entwicklung, Tests, Dokumentation und Community-Zusammenarbeit bei HAMi. Über fünf Code-Repositories hinweg wurden mehr als 70 PRs zusammengeführt; ein Teil der technischen Ergebnisse wurde bereits mit HAMi v2.11.0 veröffentlicht.

Werfen wir einen Blick auf die Ergebnisse dieses LFX-Mentorship-Durchgangs.

![Überblick über die Projektergebnisse von LFX Mentorship 2026 Term 3](/images/blog/hami-lfx-mentorship-2026-term-3-recap/term-3-outcomes-en.png "no-caption")

## 1. Über LFX Mentorship

LFX Mentorship ist ein Open-Source-Mentoring-Programm der Linux Foundation. Durch praktische Arbeit an realen Open-Source-Projekten und die Begleitung durch Mentoren hilft es Entwicklern, technische Erfahrung zu sammeln, offene Zusammenarbeit kennenzulernen und schrittweise Teil der weltweiten Open-Source-Community zu werden.

Als CNCF-Incubating-Projekt beteiligt sich HAMi an LFX Mentorship, um Entwicklern praktische Einblicke in Cloud-Native-Technologien, GPU-Virtualisierung und die Planung heterogener Ressourcen zu ermöglichen. Gleichzeitig treibt das Programm technische Arbeiten voran, die aus realen Anforderungen des Projekts entstehen.

## 2. Vier Projekte und ihre technischen Ergebnisse

Dieser HAMi-LFX-Mentorship-Durchgang behandelte vier Bereiche: praktische GPU-Sharing-Schulungen und Dokumentation, GPU-Speicherisolierung, Performance-Optimierung von HAMi-core sowie GPU-Beobachtbarkeit.

### Praxisnaher GPU-Sharing-Kurs und Dokumentation

**Mentee:** Zou Junhao (@togettoyou)

**Mentoren:** Jimmy Song, Reza Jelveh

**Projekt-Issue:** website #656

Für Entwickler, die HAMi zum ersten Mal kennenlernen, führt der Weg vom Verständnis der Grundlagen des GPU-Sharings über den Aufbau einer Umgebung und die Ressourcenzuweisung bis zur Bereitstellung einer echten Anwendung. Dafür ist ein schrittweiser Lernpfad erforderlich.

Bei der Durchsicht der bestehenden Tutorials stellte Junhao fest, dass die Community bereits mehrere praktische Übungen aufgebaut hatte. Die Übungen verwendeten jedoch unterschiedliche Laufzeitumgebungen und bildeten noch keinen durchgängigen Lernpfad.

Gemeinsam mit seinen Mentoren entwickelte er einen Plan für die Website-Dokumentation und den Praxiskurs und setzte mehrere Verbesserungen um:

- Ergänzung eines Concepts-Bereichs, der Nutzern die Kerntechnologien von HAMi vermittelt;
- Erweiterung der Seite Choose your setup um eine anhand des Quellcodes geprüfte Funktionsmatrix;
- Erstellung von Bereitstellungsanleitungen für Tencent Cloud TKE, Alibaba Cloud ACK und Huawei Cloud CCE sowie Validierung auf den jeweiligen Plattformen;
- Aufbau eines neun Kapitel umfassenden GPU-Sharing-Praxiskurses im Repository hami-workshop, von der GPU-Ressourcenzuweisung bis zur Fehlerbehebung.

Der Kurs nutzt kostenlose Umgebungen mit Google Colab und kind. Lernende können die Übungen daher auch ohne eigene GPU-Hardware durchführen.

**Von der Dokumentation zur Optimierung der Scheduling-Performance**

Beim Schreiben der Dokumentation und Lesen des Quellcodes entdeckte Junhao außerdem unwirksame Konfigurationen und redundante Deep-Copy-Operationen für Pods im HAMi-Scheduler und begann, diese zu optimieren.

Nach dem Entfernen der redundanten Deep-Copy-Operationen ergab eine KWOK-Simulation mit 128 Knoten und 4.096 Pods folgende Ergebnisse:

| Testmetrik | Vor der Optimierung | Nach der Optimierung | Veränderung |
| --- | --- | --- | --- |
| Scheduling-Durchsatz | 14,33 Pod/s | 24,69 Pod/s | um 72,2 % gestiegen |
| End-to-End-P99-Latenz | 862,4 ms | 396,8 ms | um 54,0 % gesunken |
| Speicherzuweisung pro neuem Pod | 124,29 MiB | 9,49 MiB | um 92,4 % gesunken |

Während des gesamten Mentoring-Programms reichte Junhao 23 PRs ein, von denen 22 zusammengeführt wurden. Seine Arbeit verbesserte die Lernerfahrung für HAMi-Entwickler, das Dokumentationssystem und die Scheduling-Performance weiter.

### Verbesserung der GPU-Speicherisolierung

**Mentee:** Shivam Kumar (@maishivamhoo123)

**Mentoren:** Mengxuan Li, Jimmy Song

**Projekt-Issue:** HAMi #2125

In GPU-Sharing-Szenarien ist es eine wichtige Grundlage wirksamer Ressourcenisolierung, dass verschiedene Prozesse ihre jeweils zugewiesenen GPU-Speicherquoten einhalten.

HAMi übermittelte GPU-Ressourcenlimits zuvor hauptsächlich über Umgebungsvariablen an HAMi-core. Wenn Prozesse über SSH, sudo, cron oder ähnliche Wege gestartet wurden, wurden diese Variablen nicht immer vollständig übernommen. Dadurch konnten einzelne Prozesse das GPU-Speicherlimit ihres Pods überschreiten.

Shivam reproduzierte das Problem in einer Umgebung mit NVIDIA-A16-GPUs und stellte zusätzlich fest, dass die Ressourcenlimits initialisiert werden müssen, bevor der erste Prozess den gemeinsam genutzten Speicherbereich anlegt.

Nach Gesprächen mit seinen Mentoren und dem Entwurf einer technischen Lösung führte er einen dateibasierten Mechanismus zur Übermittlung von Ressourcenlimits ein:

- Das Device Plugin schreibt und mountet eine Datei mit den Ressourcenlimits;
- HAMi-core liest die Ressourcenlimits aus dieser Datei;
- Über die Konfiguration limitDelivery kann pro Knoten oder Pod zur Übermittlung über Umgebungsvariablen zurückgewechselt werden.

Die Korrektur wurde **mit HAMi v2.11.0 veröffentlicht und ist standardmäßig aktiviert**.

In Testumgebungen mit NVIDIA A16 und H100 blieben Prozesse, die über kubectl exec, SSH, sudo, cron und weitere Methoden gestartet wurden, innerhalb der im Test festgelegten GPU-Speicherquote von 3000 MiB pro Pod.

Nach Abschluss der Kernimplementierung ergänzte Shivam End-to-End-Tests (E2E) und eine Benutzeranleitung und verbesserte damit die Validierung und Nutzungsdokumentation der Funktion.

### Verringerung des Initialisierungsaufwands von HAMi-core

**Mentee:** Anshuman Agrawal (@iemAnshuman)

**Mentoren:** Mengxuan Li, Shouren Yang

**Projekt-Issue:** HAMi #1662

Wenn viele Prozesse gleichzeitig CUDA initialisieren, musste in der ursprünglichen HAMi-core-Implementierung jeder Prozess beim Erstellen eines CUDA Context eine Sperre halten und die Host-PID über NVML abfragen.

Beim gleichzeitigen Start mehrerer Prozesse konnte dieser Ablauf zu Sperrkonflikten führen und Initialisierungszeit sowie CPU-Aufwand erhöhen.

Anshuman begann mit dem Aufbau einer reproduzierbaren Performance-Testumgebung. Er entwickelte ein eigenes Benchmark-Werkzeug, das Initialisierungslatenz, CPU-Zeit und Speicheraufwand paralleler Prozesse erfasst, und veröffentlichte die zugehörigen Testskripte und Rohdaten.

Nach mehreren Runden technischer Diskussion und Validierung führte er im Device Plugin einen Host-PID-Broker ein. In HAMi-core ergänzte er den zugehörigen Client sowie eine Messung der Context-Latenz. Dadurch waren beim Ermitteln der Host-PID weniger CUDA-Context-Erstellungen und NVML-Aufrufe erforderlich.

In einem Benchmark mit vier NVIDIA-A100-GPUs und 64 parallelen Prozessen:

- sank die **cuInit-Initialisierungszeit** bei deaktiviertem Broker von 45,63 Sekunden auf 3,09 Sekunden nach der Optimierung und lag damit nahe an den 2,79 Sekunden des nativen CUDA;
- sank nach einer weiteren Optimierung des Polling-Mechanismus im Auslastungs-Monitoring-Thread die kumulierte Zeit für cuInit und den ersten Context auf 27,15 Sekunden;
- sank die CPU-Zeit pro Prozess von 21,38 Sekunden auf 7,25 Sekunden.

Der Optimierungsprozess verlief nicht geradlinig. In der Mitte des Projekts war Anshumans erster Ansatz sogar langsamer als die ursprüngliche Implementierung. Indem er die Ergebnisse offen dokumentierte und die Engpässe neu analysierte, fand er gemeinsam mit seinen Mentoren eine bessere Richtung.

**In seiner Abschlusszusammenfassung teilte er eine Erkenntnis: Miss deine Änderung, bevor du sie verteidigst.**

Das Projekt wird mit Tests bei größeren Prozesszahlen und auf realen Kubernetes-Knoten fortgesetzt. Außerdem soll die Dokumentation des HAMi-core-Clients weiter verbessert werden.

### Verbesserung der GPU-Beobachtbarkeit

**Mentee:** Thanh Loi Hoang (@loiht2)

**Mentoren:** Mesut Oezdil, Reza Jelveh, Jimmy Song

**Projekt-Issue:** HAMi #2126

Da GPU-Cluster immer vielfältigere Workloads ausführen, benötigen Nutzer einen genaueren Überblick über Ressourcenzuweisung, tatsächliche Auslastung, GPU-Speichernutzung und Auffälligkeiten im Scheduling-Prozess.

Während dieses Mentorship-Durchgangs arbeitete Loi systematisch an der GPU-Beobachtbarkeit von HAMi.

Zunächst überprüfte und optimierte er die bestehenden Monitoring-Metriken, vereinheitlichte Metriknamen und Label-Konventionen in HAMi-DRA und HAMi, behob ein Problem, bei dem vGPUmonitor bereits beendete Pods weiter meldete, und verbesserte die Umrechnung der Speicherquote.

Darauf aufbauend setzte er weitere Arbeiten um:

- **Grafana-Dashboards:** Decken GPU-Ressourcenzuweisung, Auslastung, Speicher, Quoten, MIG und weitere Monitoring-Dimensionen ab;
- **Alarmierungsleitfaden:** Enthält sieben Alarmierungsregeln und die zugehörigen Anleitungen zur Fehlerbehebung (Runbooks);
- **Service Level Indicators (SLIs):** Definiert sechs SLIs, die ausschließlich auf HAMis eigenen Monitoring-Metriken basieren;
- **OpenTelemetry-Tracing:** Verknüpft die Schritte Filter, Bind und Allocate eines GPU-Pods zu einem vollständigen Trace und unterstützt so die Analyse von Ressourcenplanung und -zuweisung.

Bei der Validierung auf einem realen Cluster stellte Loi außerdem fest, dass Unit-Tests allein Probleme in tatsächlichen Laufzeitumgebungen übersehen können. Seitdem prüft er vor jedem PR zusätzlich die realen Monitoring-Metriken im Testcluster.

Während des Mentorship-Durchgangs wurden von Loi **30 PRs** zusammengeführt, mehr als von jedem anderen Mentee in dieser Runde. Jede Codeänderung enthielt passende Tests.

Die zugehörigen Metrik-Korrekturen und Deprecations wurden mit HAMi v2.11.0 veröffentlicht. Die übrigen Änderungen befinden sich im master-Branch und sind für v2.12.0 vorgesehen.

## 3. Zwölf Wochen Open-Source-Praxis und Wachstum

Von technischem Lösungsdesign und Quellcodeanalyse über Implementierung und Performance-Tests bis zu Dokumentation und Code-Reviews durchliefen die vier Mentees den vollständigen Entwicklungsprozess mehrerer realer Open-Source-Projekte.

Dabei begegneten ihnen auch praktische Herausforderungen: zu wenig Testhardware, erste Performance-Optimierungen, die nicht die erwarteten Ergebnisse erreichten, Unterschiede zwischen Unit-Tests und realen Cluster-Ergebnissen sowie technische Ansätze, die aufgrund von Community-Feedback angepasst werden mussten.

Auch diese Herausforderungen gehören zur täglichen Open-Source-Entwicklung.

Durch technische Diskussionen, Code-Reviews und die Bereitstellung von Testressourcen halfen die Mentoren den Mentees, ihre Lösungen schrittweise zu verbessern. Die Mentees überführten ihre Erfahrungen wiederum in Testwerkzeuge, technische Dokumentation und Codebeiträge, auf denen künftige Community-Entwickler aufbauen können.

Fehlende Testhardware war eine gemeinsame Herausforderung mehrerer Projekte in diesem Durchgang. Auf Grundlage dieser Erfahrung plant die HAMi-Community, vor Beginn der nächsten Mentorship-Runde Testhardware bereitzustellen, damit Mentees bessere Bedingungen für Entwicklung und Validierung haben.

Wir freuen uns auch darüber, dass alle vier Mentees nach Abschluss ihrer Projekte weiter zur HAMi-Community beitragen möchten.

## 4. Danke für jeden Open-Source-Beitrag

Herzlichen Glückwunsch an Zou Junhao, Shivam Kumar, Anshuman Agrawal und Thanh Loi Hoang zum erfolgreichen Abschluss dieses LFX-Mentorship-Durchgangs.

Vielen Dank an die fünf Community-Mentoren für ihre Begleitung und Unterstützung in den vergangenen zwölf Wochen:

- Mengxuan Li
- Jimmy Song
- Shouren Yang
- Mesut Oezdil
- Reza Jelveh

Ein besonderer Dank gilt Mesut Oezdil, der in diesem Durchgang einen großen Teil der PR-Reviews übernommen hat, sowie @spencercjh, @maverick-woo, @CodeHotel und allen weiteren Community-Mitwirkenden, die sich an technischen Diskussionen und Code-Reviews beteiligt haben.

Außerdem danken wir der Linux Foundation und CNCF für ihre Unterstützung von LFX Mentorship und dafür, Entwicklern weltweit Möglichkeiten zur Mitarbeit an Open-Source-Projekten und zum Sammeln technischer Erfahrung zu eröffnen.

Mit dem weiteren Wachstum der HAMi-Community freuen wir uns auf mehr Entwickler, die sich für Cloud-Native-Technologien, GPU-Virtualisierung, heterogenes Ressourcenmanagement und AI-Infrastruktur interessieren.

Ob Codebeitrag, verbesserte Dokumentation, geteilte Praxiserfahrung oder Teilnahme an einer Issue-Diskussion: Jeder Beitrag verdient Sichtbarkeit.

Wir hoffen, euch bei der nächsten Open-Source-Reise wiederzusehen.
