---
title: "HAMi Community Weekly Vol. 05: Fortschritte bei Google TPU und Updates des DRA-Treibers"
date: "2026-12-14"
excerpt: "Diese HAMi Community Weekly berichtet über Fortschritte beim Google-TPU-Geräte-Backend, k8s-dra-driver v0.2.1, SuperPod-bewusstes Scheduling und NVIDIA-cgroup-Speicherlimits sowie über Community-Treffen, Roadmap-Updates und Aktivitäten rund um die KubeCon Europe 2027."
author: "HAMi 社区"
category: "Community & Events"
coverDisplay: "text"
tags: ["HAMi", "Community Weekly", "Google TPU", "Kubernetes DRA", "KubeCon Europe 2027"]
---

**Diese Ausgabe | 4.–11. Dezember 2026**

In dieser Woche machte die HAMi-Community weitere Fortschritte bei der Unterstützung heterogener Geräte, dem GPU-Ressourcenmanagement, der Scheduling-Optimierung und im Community-Ökosystem.

Die erste Phase des Google-TPU-Geräte-Backends wurde zusammengeführt, und k8s-dra-driver v0.2.1 erschien. Außerdem diskutierte die Community über NVIDIA-cgroup-basierte GPU-Speicherlimits und energiebewusstes GPU-Scheduling.

Zudem wurde das Programm der KubeCon + CloudNativeCon Europe 2027 veröffentlicht. HAMi wird an mehreren technischen Vorträgen und Community-Aktivitäten teilnehmen.

## Die Woche im Überblick

- **Heterogene Geräte:** Die erste Phase des Google-TPU-Geräte-Backends wurde zusammengeführt und erweitert die Verwaltung heterogener Ressourcen in HAMi.
- **Veröffentlichung:** k8s-dra-driver v0.2.1 verbessert Ressourcenzuweisung, Gerätekompatibilität und Upgrade-Tests.
- **Technische Diskussionen:** Die Community diskutierte weiter über NVIDIA-cgroup-Speicherlimits und Strategien für energiebewusstes GPU-Scheduling.
- **Community-Entwicklung:** Das HAMi-Roadmap-Board wurde weiter aktualisiert; die Neugestaltung der Dokumentation und das Sicherheitsaudit kamen planmäßig voran.
- **Ökosystem-Veranstaltungen:** Das Programm der KubeCon Europe 2027 wurde bekannt gegeben, und HAMi wird an fünf zugehörigen technischen Aktivitäten teilnehmen.

![Infografik zur fünften Ausgabe der HAMi Community Weekly](/images/blog/hami-community-weekly-vol-05/weekly-summary-en.webp "no-caption")

## 01 | Technische Fortschritte dieser Woche

### Erste Phase des Google-TPU-Geräte-Backends zusammengeführt

Am 7. Dezember führte die HAMi-Community die erste Phase des Google-TPU-Geräte-Backends zusammen und erweiterte damit die Unterstützung heterogener Rechengeräte.

Das Update umfasst vor allem:

- **TPU-Ressourcenmanagement:** Erkennung von TPU-Ressourcen, Meldung des Gerätezustands, Zuweisungsprotokolle und Scheduling-Funktionen.
- **Ressourcenzuweisung:** TPU-Workloads können Chip-Ressourcen eines Knotens anfordern; für TPU7x-Szenarien werden containerübergreifende Chip-Anfragen unterstützt.
- **Monitoring und Konfiguration:** Metriken für TPU-Chip-Ressourcen sowie Helm-Konfigurationen zum Aktivieren des TPU-Schedulings und zum Anpassen von Ressourcennamen.

Der PR wurde in einer GKE-TPU-Umgebung getestet. Es handelt sich um die erste Phase des Geräte-Backends; die Funktionen werden weiter ausgebaut.

Zugehöriger PR: [HAMi #3489](https://github.com/Project-HAMi/HAMi/pull/3489)

### k8s-dra-driver v0.2.1 veröffentlicht

Am 7. Dezember veröffentlichte die HAMi-Community k8s-dra-driver v0.2.1 und verbesserte damit die GPU-Ressourcenzuweisung auf Basis von Kubernetes DRA.

Die wichtigsten Änderungen:

- **Geräteunterstützung:** Unterstützung im Zusammenhang mit GB10 (DGX Spark).
- **Ressourcenzuweisung:** Korrekturen für die Zuordnung von Ressourcenlimits bei mehreren GPUs mit unterschiedlichen Quoten sowie für die Vorbereitung von Claims, wenn mehrere Anfragen dieselbe GPU nutzen.
- **Bereitstellung und Upgrades:** Verbesserte Multi-Architektur-Builds von libvgpu.so, Veröffentlichung des Helm Charts und Tests von Versions-Upgrades.
- **Komponenten-Updates:** Aktualisierung von HAMi-core und Monitor sowie Nachführung der Upstream-Treiberversionen.

**Release:** [k8s-dra-driver v0.2.1](https://github.com/Project-HAMi/k8s-dra-driver/releases/tag/v0.2.1)

### SuperPod-bewusstes Scheduling weiter verbessert

In dieser Woche schloss die HAMi-Community das zentrale Tracking-Issue für SuperPod-bewusstes Scheduling, nachdem die zugehörigen Scheduler-Verbesserungen zusammengeführt worden waren.

Zuvor hatte die Community an SuperPod-bewusstem Scheduling, einem herstellerneutralen Topologiemodell sowie an Bewertung und Filterung innerhalb derselben Topologiedomäne gearbeitet.

Diese Verbesserungen ermöglichen es dem Scheduler, bei der Ressourcenzuweisung für verteilte Workloads Topologiebeziehungen wie SuperPods und Racks zu berücksichtigen. Ein Teil der Kapazitätsschätzung wird weiterhin separat verfolgt.

Zugehöriges Issue: [HAMi #3295](https://github.com/Project-HAMi/HAMi/issues/3295)

### Diskussion über NVIDIA-cgroup-Speicherlimits wird fortgesetzt

In dieser Woche diskutierte die Community weiter über GPU-Speicherlimits auf Basis von NVIDIA cgroups.

Im Mittelpunkt standen die Beziehungen zwischen cgroup-Speicherlimits und Sharing-Mechanismen wie HAMi-core und MPS sowie die Anpassung an unterschiedliche Treiberumgebungen.

Nach mehreren Diskussionsrunden tendiert die Community zunehmend dazu, cgroup als eigenständiges Backend zu behandeln und darin verschiedene Sharing-Modi zu konfigurieren. Gleichzeitig werden klare Kompatibilitäts- und Fallback-Strategien erörtert.

Der Vorschlag befindet sich auf der Roadmap inzwischen im Status Planned; das konkrete Design und die Implementierung müssen jedoch noch weiter ausgearbeitet werden.

Zugehöriges Issue: [HAMi #3534](https://github.com/Project-HAMi/HAMi/issues/3534)

## 02 | Höhepunkte der Community-Treffen

### Treffen der chinesischen HAMi-Community | 4. Dezember

Das chinesische Community-Treffen behandelte die Neugestaltung der Dokumentation, GPU-Speicherlimits, das Sicherheitsaudit und die Planung künftiger Versionen.

- **Verbesserung der Dokumentation:** Darstellung und Konfigurationshinweise für Seiten zur GPU-Speicherzuweisung sollen verbessert werden; die Überarbeitung der NVIDIA-GPU-Seiten ist bis zum chinesischen Frühlingsfest vorgesehen.
- **Speicherlimit-Lösung:** Die Integration nativer NVIDIA-cgroup-Speicherlimits wird weiter diskutiert; technische Rückmeldungen aus der Community sind willkommen.
- **Sicherheitsaudit:** Das Kick-off-Meeting ist abgeschlossen; regelmäßige Kommunikation und Aufgabenverfolgung folgen.
- **Versionsplanung:** HAMi v2.12 ist vorläufig für die Zeit nach dem Frühlingsfest geplant; ein genauer Termin steht noch nicht fest.
- **Upstream-Zusammenarbeit:** DRA-bezogener Code soll in die Kubernetes-Community eingebracht werden, um die technische Zusammenarbeit voranzutreiben.

### HAMi Community Biweekly Meeting | 9. Dezember

Das englischsprachige Treffen konzentrierte sich auf NVIDIA-Speicherlimits und einen neuen Vorschlag für energiebewusstes GPU-Scheduling.

**Vorschlag für energiebewusstes GPU-Scheduling**

Community-Mitwirkender Sankalp Jha stellte einen Pilotversuch mit dem Titel *Energy-aware Placement for Shared GPUs* vor. Untersucht werden soll, wie unterschiedliche GPU-Platzierungsstrategien den Energieverbrauch senken können, ohne die Leistungsanforderungen der Anwendungen zu verletzen.

Geplant ist ein Vergleich der Strategien Binpack und Spread bei gemischten Online-Inferenz- und Batch-Workloads. Beobachtet werden sollen:

- die P95-Antwortzeit von Online-Inferenzdiensten;
- ob Batch-Jobs ihre Frist einhalten;
- der gesamte GPU-Energieverbrauch bei unterschiedlichen Platzierungsstrategien.

Als erstes Ergebnis sind ein reproduzierbarer Benchmark und ein Werkzeug geplant, das vor der Bereitstellung eine Strategie empfehlen kann.

Das Vorhaben befindet sich noch in der Experimentplanung. Es soll anhand von Community-Feedback weiterentwickelt und als mögliches Thema für LFX Mentorship 2027 Term 1 geprüft werden.

**NVIDIA-Speicherlimits**

Auf der Agenda stand außerdem die projektübergreifende Anpassung von NVIDIA-cgroup-Speicherlimits. Die technische Diskussion wird in GitHub Issue #3534 fortgesetzt.

## 03 | Neuigkeiten aus der HAMi-Community

### HAMi Roadmap wird weiterentwickelt

In dieser Woche koordinierte das Board HAMi Roadmap & Release Tracking weiterhin repositoryübergreifende Aufgaben.

Am Morgen des 11. Dezember umfasste das Board 31 Aufgaben zu NVIDIA MPS v3, Google TPU, automatischer GPU-Defragmentierung, Flexible MIG und weiteren technischen Themen.

Einige Aufgaben sind bereits entwickelt, mehrere Teilaufgaben der automatischen GPU-Defragmentierung haben die Phase Accepted erreicht, und die projektübergreifende Unterstützung für MPS v3 wird weiter vorangetrieben.

Die Community lädt weitere Entwickler ein, die Roadmap zu verfolgen, an Issue-Diskussionen teilzunehmen und Code beizutragen.

**Roadmap:** [HAMi Roadmap & Release Tracking](https://github.com/orgs/Project-HAMi/projects/5)

### Neue technische Blogbeiträge

### HAMi LFX Mentorship

In dieser Woche veröffentlichte die HAMi-Community Thanh Loi Hoangs Erfahrungsbericht zum LFX Mentorship. Der Beitrag blickt auf seine Arbeit im HAMi-Projekt zur GPU-Beobachtbarkeit zurück und beschreibt Praktiken rund um GPU-Ressourcenmetriken, Grafana-Panels, Alarmierungsregeln und OpenTelemetry-Tracing.

Anhand einer realen Open-Source-Entwicklungserfahrung bietet der Artikel außerdem Orientierung für Entwickler, die sich an HAMi oder dem LFX Mentorship beteiligen möchten.

Weiterführender Beitrag: [Mein HAMi LFX Mentorship: Shared GPUs beobachtbar machen](https://project-hami.io/zh/blog/lfx-mentorship-gpu-observability)

#### HAMi-Speicherisolation in der Praxis

Community-Mitwirkender Shivam Kumar veröffentlichte in dieser Woche den technischen Beitrag *Where Did the “No” Go? How a Pod Lost Its GPU Limit over SSH*.

Der Artikel analysiert, wie sich Änderungen an Umgebungsvariablen beim Start neuer Prozesse über SSH, sudo oder ähnliche Wege auf GPU-Speicherlimits auswirken können. Außerdem erläutert er, wie HAMi Quotenkonfigurationen über das schreibgeschützte Mount `/overrideEnv` dauerhaft verfügbar macht, damit die betreffenden Prozesse weiterhin auf die Limits zugreifen können.

Weiterführender Beitrag: [Where Did the “No” Go?](https://medium.com/@maishivamhoo/where-did-the-no-go-how-a-pod-lost-its-gpu-limit-over-ssh-66a90e89edce)

### ONE Summit 2026

Am 10. Dezember sprach Kenji Shimizu von Midokura Japan auf dem ONE Summit 2026 in Tokio darüber, wie Multi-Cluster-Scheduling und HAMi-GPU-Sharing zu energieeffizienterer KI-Infrastruktur beitragen können.

Der Vortrag *Green AI Factory: More Tokens per Watt with Multi Cluster Controller with HAMi GPU Slicing* behandelte Workload-Routing über mehrere Cluster, feingranulares GPU-Sharing und Energieoptimierung.

- **Vortrag:** Green AI Factory: More Tokens per Watt with Multi Cluster Controller with HAMi GPU Slicing
- **Datum:** 10. Dezember 2026
- **Ort:** ONE Summit 2026, Tokio, Japan
- **Sprecher:** Kenji Shimizu (Midokura Japan)

Weiterführendes Material: [Konferenzprogramm](https://onesummit2026.sched.com/event/2fG2A/green-ai-factory-more-tokens-per-watt-with-multi-cluster-controller-with-hami-gpu-slicing-kenji-shimizu-midokura-japan)

### Internationale Entwickler teilen weitere HAMi-Erfahrungen

In dieser Woche tauschte sich die internationale Community über HAMi DRA, GPU-Sharing und mandantenfähiges Ressourcenmanagement aus.

#### **Ivan Porta**

Ivan teilte Hinweise für den Wechsel vom klassischen HAMi-Scheduling zu HAMi-DRA und behandelte ResourceClaims, Ressourcenlimits zur Laufzeit und Unterschiede bei Scheduling-Strategien.

![Ivan Portas Hinweise zur Migration vom klassischen HAMi-Scheduling zu HAMi-DRA](/images/blog/hami-community-weekly-vol-05/ivan-porta-hami-dra-post.png "no-caption")

#### **Avesh Padaya**

Avesh stellte ein GPU-Sharing-Experiment vom Kubernauts Meetup vor. Dabei unterstützte HAMi auf einem einzelnen Knoten mit vier L40S-GPUs zehn Replikate eines Inferenzdienstes. Die Experimentkonfiguration und der Testcode sind öffentlich verfügbar.

Projekt: [https://github.com/Avesh-code/hami-meets-openkubes](https://github.com/Avesh-code/hami-meets-openkubes)

## 04 | Bevorstehende Community-Veranstaltungen

### KubeCon + CloudNativeCon Europe 2027

Die KubeCon + CloudNativeCon Europe 2027 findet vom 15. bis 18. März 2027 in Barcelona, Spanien, statt.

CNCF veröffentlichte in dieser Woche das vollständige Programm. Die HAMi-Community wird an fünf zugehörigen Aktivitäten teilnehmen, die Projektfortschritte, GPU-Virtualisierung, Scheduling heterogener Geräte, Entwicklerpraxis und Community-Zusammenarbeit abdecken.

![Veranstaltungsplakat der KubeCon + CloudNativeCon Europe 2027](/images/blog/hami-community-weekly-vol-05/kubecon-europe-2027.webp "no-caption")

Veranstaltungsdetails: [KubeCon + CloudNativeCon Europe 2027](https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/program/schedule/)

### Pre-KCD Pune Meetup: Isolated Clusters, Shared GPUs

Am 12. Dezember veranstaltet die Docker-Pune-Community in Pune, Indien, ein Pre-KCD Pune 2027 Meetup.

Anish Bista leitet den Praxisworkshop *Isolated Clusters, Shared GPUs: Hands-on Multi-Tenant Kubernetes with Kamaji and HAMi* über mandantenfähige Kubernetes-Cluster und GPU-Sharing.

- **Datum:** 12. Dezember 2026
- **Ort:** Humancloud, Pune, Indien
- **Sprecher:** Anish Bista (KubeRox)

Veranstaltungsdetails: [Docker Pune Meetup](https://www.meetup.com/docker-pune/events/317639679/)

Vielen Dank an alle Maintainer, Mitwirkenden und Community-Partner für ihre kontinuierliche Beteiligung. Bis nächste Woche!
