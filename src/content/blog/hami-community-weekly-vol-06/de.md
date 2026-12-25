---
title: "HAMi-Community-Wochenübersicht 06: WebUI 2.0 und verbessertes Remote-GPU-Scheduling"
date: "2026-12-18"
excerpt: "Diese Ausgabe stellt die Workload-Ansicht und die Scheduling-Diagnose von HAMi-WebUI 2.0 vor. Außerdem geht es um serverweise Kontingentprüfungen und die Korrektur der Geräteregistrierung bei Remote GPU."
author: "HAMi 社区"
category: "Community & Events"
coverDisplay: "text"
tags: ["HAMi","Community-Wochenübersicht","HAMi-WebUI","Remote GPU","GPU-Scheduling"]
---

**Diese Ausgabe | 11.–18. Dezember 2026**

Diese Woche ist **HAMi-WebUI v2.0.0 erschienen**. In der neuen Version lässt sich für jeden Knoten sehen, warum ein Pod den Status Pending hat. Von einem laufenden Pod aus lässt sich zudem die physische GPU finden, auf der er läuft, und erkennen, welche Workloads das Gerät gemeinsam nutzen.

Die Community hat außerdem zwei Remote-GPU-Korrekturen für die Prüfung von Serverkontingenten und die Registrierung von Client-Geräten gemergt. Die Arbeit an der beim letzten Treffen besprochenen Speicherbegrenzung per NVIDIA cgroup hat begonnen.

![Infografik zur HAMi-Community-Wochenübersicht, Ausgabe 06, mit vier gemergten Neuerungen, 315 Commits, 210 gemergten PRs, 19 Mitwirkenden und 15 aktiven Repositories](/images/blog/hami-community-weekly-vol-06/weekly-summary-en.png "no-caption")

## Die Woche im Überblick

- **Neues Release** | HAMi-WebUI 2.0 bietet eine Workload-Ansicht, eine Scheduling-Diagnose und eine Darstellung der MIG-Partitionen.
- **Remote-Scheduling** | Reicht das Kontingent auf dem ersten Server nicht, prüft der Remote-GPU-Scheduler nun weitere Kandidaten.
- **GPU-Speicherverwaltung** | HAMi-core behebt Fälle, in denen die Freigabe eines CUDA-Kontexts das GPU-Speicherkontingent nicht zurückgab.
- **Heterogene Geräte** | Der Scheduler unterscheidet Geräte auf demselben Knoten nach Hersteller und Geräte-ID, damit die Nutzung nicht der falschen GPU zugerechnet wird.
- **Neues aus der Community** | Die Website enthält neue Beispiele zur Konfiguration von NVIDIA-GPU-Speicher und -Rechenleistung. Die Tracking-Issues zweier LFX-Mentorship-Projekte wurden geschlossen.

## 01 | Technische Neuerungen

### HAMi-WebUI 2.0 veröffentlicht

Am 14. Dezember veröffentlichte die HAMi-Community [HAMi-WebUI v2.0.0](https://github.com/Project-HAMi/HAMi-WebUI/releases/tag/v2.0.0). Die neue Version vereint Informationen zu Workloads, Pods und physischen GPUs in einer schreibgeschützten Ansicht.

- **Den richtigen Pod finden** | Von einem Controller wie einem Deployment oder Job aus lassen sich die zugehörigen Pods und ihr Scheduling-Status einsehen.
- **Scheduling-Probleme untersuchen** | Bei einem wartenden Pod zeigt die Oberfläche je Knoten, welche Scheduling-Prüfungen fehlgeschlagen sind und warum.
- **Zuteilungen auf einer GPU prüfen** | Von einem laufenden Pod aus lässt sich seine physische GPU ermitteln und die Ressourcenzuteilung und aktuelle Nutzung der Workloads auf dem Gerät vergleichen. Mit aktiviertem MIG ist auch die Partitionsaufteilung sichtbar.

Für Container ohne MIG werden [die Ausschöpfung des Containerkontingents und die Aktivität der physischen GPU getrennt angezeigt](https://github.com/Project-HAMi/HAMi-WebUI/pull/425). **Wird das Kontingent zu 100 % ausgeschöpft, nutzt der Container seinen gesamten zugewiesenen Anteil.** Wie stark die ganze GPU ausgelastet ist, zeigen die Aktivitätsmetriken des physischen Geräts.

**Hinweis zum Upgrade:** WebUI 2.0 wird in einem einzigen Container bereitgestellt. Es ist mit HAMi 2.10.x und 2.11.x kompatibel und wurde mit v2.10.0 und v2.11.1 getestet. Beim Upgrade von 1.3 hilft die [Upgrade-Checkliste](https://github.com/Project-HAMi/HAMi-WebUI/blob/v2.0.0/docs/releases/v2.0.0.md#upgrade-checklist-13-to-20), die Helm-Werte mit der neuen Konfiguration abzugleichen.

### Remote-GPU-Scheduling prüft das verbleibende Kontingent je Server

Angenommen, zwei Server kommen infrage. Auf dem ersten reicht das Kontingent nicht aus, auf dem zweiten ist noch Kapazität frei. Zuvor konnte der Scheduler die Anfrage schon nach Prüfung des ersten Servers ablehnen. Nach der Korrektur prüft er auch das verbleibende Kontingent auf dem zweiten.

Die zweite Korrektur betrifft die Geräteregistrierung. Wird ein Remote-Client-Knoten gelöscht und unter demselben Namen neu erstellt, entfernt das System den alten Registrierungseintrag. Der Client kann seine Geräte erneut registrieren, auch wenn die Geräteliste unverändert ist.

Zugehörige PRs: [HAMi #3799](https://github.com/Project-HAMi/HAMi/pull/3799) · [HAMi #3716](https://github.com/Project-HAMi/HAMi/pull/3716)

### HAMi-core behebt zwei Probleme bei der Rückgabe von GPU-Speicherkontingenten

In Prozessen mit langer Laufzeit konnte freigegebener GPU-Speicher weiter auf das Kontingent angerechnet werden. Spätere Anforderungen wurden dadurch fälschlich abgelehnt. HAMi-core hat diese Woche zwei Korrekturen dafür gemergt.

- **CUDA-Kontext** | Nachdem ein Kontext erfolgreich zerstört, zurückgesetzt oder endgültig freigegeben wurde, gibt HAMi-core das zugehörige Speicherkontingent zurück.
- **CUDA Graph** | Wird die Aufzeichnung über mehrere Streams ungültig, gibt HAMi-core das von den anderen beteiligten Streams reservierte Kontingent frei.

Zugehörige PRs: [HAMi-core #476](https://github.com/Project-HAMi/HAMi-core/pull/476) · [HAMi-core #497](https://github.com/Project-HAMi/HAMi-core/pull/497)

### Erkennung heterogener Geräte und Kapazitätsschätzung für SuperPods

- **Geräte mehrerer Hersteller unterscheiden**

Geräte unterschiedlicher Hersteller auf demselben Knoten können dieselbe ID haben. Der Scheduler gleicht nun Hersteller und Geräte-ID ab, damit die Nutzung dem richtigen Gerät zugeordnet und beim erneuten NUMA-Abgleich das richtige Gerät gewählt wird.

- **Gerätelisten aktualisieren**

Wenn ein Geräte-Plug-in von Biren, Hygon, Iluvatar CoreX, Vaststream, Ascend oder Kunlun eine leere Liste meldet, löscht der Scheduler die bisherigen Einträge, damit nicht mehr verfügbare Geräte nicht weiter zugeteilt werden.

- **SuperPod-Scheduling**

Manche Init-Container belegen eine GPU noch, nachdem die Anwendungscontainer gestartet sind. Eine diese Woche gemergte Korrektur zählt gleichzeitig belegte Geräte beider Containerarten zum Ressourcenbedarf pro Replikat.

## 02 | Die Community-Treffen im Überblick

### Chinesischsprachiges HAMi-Community-Treffen | 11. Dezember

Shouren stellte die Änderungen in k8s-dra-driver v0.2.1 vor, darunter Geräteunterstützung, GPU-Zuteilung, Bereitstellung und Upgrades.

- **Geräteunterstützung:** Neu ist die Unterstützung für NVIDIA GB10 (DGX Spark).
- **Kontingente für mehrere GPUs:** Bei mehreren GPUs werden GPU-Kontingente und Ressourcenlimits jetzt korrekt zugeordnet.
- **GPU-Sharing:** Behebt ein Problem beim Vorbereiten von ResourceClaims, wenn mehrere Anforderungen dieselbe GPU teilen.
- **Bereitstellung und Upgrades:** Verbessert Builds von libvgpu.so für mehrere Architekturen und den Release-Prozess des Helm-Charts. Ende-zu-Ende-Tests für das Upgrade von v0.2.0 kommen hinzu.
- **Komponenten:** HAMi-core und Monitor wurden aktualisiert. Die Upstream-Treiberversion wird weiter verfolgt.

### Nachtrag zum vorherigen Treffen

Bei den letzten chinesisch- und englischsprachigen Treffen ging es darum, wie sich NVIDIA-cgroup-Speichergrenzen mit Sharing-Mechanismen wie HAMi-core und MPS kombinieren lassen.

Am 15. Dezember reichte archlitchi [HAMi #3739](https://github.com/Project-HAMi/HAMi/pull/3739) ein. Der Eintrag auf der [Roadmap](https://github.com/orgs/Project-HAMi/projects/5) wechselte von „Geplant“ zu „In Arbeit“. Bei Redaktionsschluss war **der PR noch nicht gemergt**. Die Diskussion läuft in [Issue #3534](https://github.com/Project-HAMi/HAMi/issues/3534).

## 03 | Neues aus der HAMi-Community

### Überarbeitete Dokumentation auf der Website

Am 15. Dezember hat die Community die [Dokumentationsänderungen](https://github.com/Project-HAMi/website/pull/1056) von totapotato gemergt. Die Seiten zur Speicherzuteilung und zu Rechenlimits haben jetzt dieselbe Gliederung. Beispiele für verschiedene Verfahren erleichtern den Vergleich beim Einstellen von Speichergrenzen und Rechenanteilen.

### LFX Mentorship | Fortschritte bei zwei GPU-Sharing-Projekten

Die Community hat diese Woche die Tracking-Issues der folgenden Projekte geschlossen. Beide Teilnehmer hatten ihre Abschlussberichte bereits eingereicht.

- **Thanh Loi Hoang**

Das [Projekt zur Observability gemeinsam genutzter GPUs](https://github.com/Project-HAMi/HAMi/issues/2126) begann mit Korrekturen an Monitoring-Metriken und verbesserte danach Grafana-Dashboards, Alarmierung und Tracing. [Zum Projektrückblick](https://project-hami.io/zh/blog/lfx-mentorship-gpu-observability).

- **Shivam Kumar**

Das [Projekt zur Isolation von GPU-Speicher](https://github.com/Project-HAMi/HAMi/issues/2125) untersuchte, warum Speichergrenzen für neue, per SSH gestartete Prozesse unwirksam werden können. Es zeigt, wie ein schreibgeschützter Mount der Datei `/overrideEnv` die Kontingentkonfiguration erhält. [Zum technischen Beitrag](https://medium.com/@maishivamhoo/where-did-the-no-go-how-a-pod-lost-its-gpu-limit-over-ssh-66a90e89edce).

### Entwickler aus aller Welt teilen ihre Erfahrungen mit HAMi

#### Christian Dussol

Warum belegt ein Pod, der nur 4.000 MiB GPU-Speicher braucht, eine ganze T4? An diesem Beispiel zeigt **Christian Dussol**, wie Kubernetes Dynamic Resource Allocation (DRA) Pods GPUs zuteilt und wie HAMi zur Laufzeit Speicherverbrauch und Rechenanteile begrenzt.

**Zum Original:** [https://medium.com/@christian.dussol/understanding-hami-how-kubernetes-pods-share-a-gpu-825a879b6e30](https://medium.com/@christian.dussol/understanding-hami-how-kubernetes-pods-share-a-gpu-825a879b6e30)

#### Yasuyuki Matsushita

Am 16. Dezember berichtete Yasuyuki Matsushita im japanischen Technikmedium Think IT über den Vortrag von **Reza Jelveh** auf dem Open Source Summit Korea. Das Thema reichte von der Wartezeit bis zum ersten Token bis zur Frage, wie mehrere Anwendungen GPUs gemeinsam nutzen können.

**Zum Original:** [https://thinkit.co.jp/article/39826](https://thinkit.co.jp/article/39826)

## 04 | Community-Veranstaltungen

### Docker Pune

Laut [Agenda von Docker Pune](https://www.meetup.com/docker-pune/events/317639679/) leitete **Anish Bista (KubeRox)** am 12. Dezember den ersten Workshop des Pre-KCD Pune 2027 Meetup im indischen Pune. Unter dem Titel *Isolated Clusters, Shared GPUs* zeigte er, wie sich Kubernetes-Cluster verschiedener Mandanten mit Kamaji und HAMi voneinander isolieren und GPUs zugleich gemeinsam nutzen lassen.

Agenda: [https://www.meetup.com/docker-pune/events/317639679/](https://www.meetup.com/docker-pune/events/317639679/)

### CNCF LFX Mentorship 2027: Die Projekteinreichung für die erste Runde startet bald

Interessierte Maintainer und Mentoren können dem [CNCF-Leitfaden für Projektvorschläge](https://github.com/cncf/mentoring/tree/main/programs/lfx-mentorship/2027/01-Mar-May) folgen und für jedes Projekt einen eigenen Vorschlag einreichen.

- **Beginn** | 6. Januar 2027
- **Frist** | 28. Januar um 02:00 Uhr Beijinger Zeit (27. Januar um 18:00 Uhr UTC)

### KubeCon + CloudNativeCon Europe 2027

Die KubeCon + CloudNativeCon Europe 2027 findet vom 15. bis 18. März 2027 in Barcelona, Spanien, statt.

Die CNCF hat diese Woche das vollständige Programm bekannt gegeben. Die HAMi-Community beteiligt sich an fünf Veranstaltungen zu Projektfortschritten, GPU-Virtualisierung, dem Scheduling heterogener Geräte, Entwicklerpraxis und Zusammenarbeit in der Community.

![Veranstaltungsplakat für die KubeCon + CloudNativeCon Europe 2027 vom 15. bis 18. März in Barcelona, Spanien](/images/blog/hami-community-weekly-vol-06/kubecon-europe-2027.png "no-caption")

Veranstaltungsdetails:\
[https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/program/schedule/](https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/program/schedule/)

Danke an alle Maintainer, Mitwirkenden und Community-Mitglieder. Bis nächste Woche!
