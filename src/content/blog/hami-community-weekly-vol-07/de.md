---
title: "HAMi-Community-Wochenübersicht 07: GPU-Defragmentierung mit einzelnen Pod-Migrationen und CNCF-Fallstudie zu iFLYTEK"
date: "2026-12-25"
excerpt: "Diese Ausgabe berichtet über einzelne Pod-Migrationen im HAMi GPU Descheduler, die gemergte harte Speichergrenze per NVIDIA cgroup und die CNCF-Fallstudie zum GPU-Sharing bei iFLYTEK."
author: "HAMi 社区"
category: "Community & Events"
coverDisplay: "text"
tags: ["HAMi","Community-Wochenübersicht","GPU-Defragmentierung","NVIDIA cgroup","iFLYTEK"]
---

**Diese Ausgabe | 18.–25. Dezember 2026**

Diese Woche hat die Community den Code zur GPU-Defragmentierung im **HAMi GPU Descheduler** gemergt. Damit lassen sich Migrationspläne vorab prüfen und Pods einzeln verschieben. Auch die in der letzten Ausgabe erwähnte **harte Grenze für NVIDIA-GPU-Speicher per cgroup** wurde gemergt.

## Die Woche im Überblick

- **Topologiebewusstes Scheduling** | Bei strikten Topologievorgaben prüft der Scheduler zuerst, ob eine einzige Topologiedomäne die gesamte Workload-Gruppe aufnehmen kann.
- **GPU-Speicherüberwachung** | Eine neue Metrik in vGPUmonitor zählt pro Gerät, wie oft Speicheranforderungen wegen einer Limitüberschreitung abgelehnt wurden.
- **Neues Release** | mock-device-plugin v1.0.2 verbessert die Ressourcenregistrierung für simulierte Geräte von Ascend und Hygon.
- **Praxisbeispiel** | Die CNCF hat eine Fallstudie dazu veröffentlicht, wie iFLYTEK mit Volcano und HAMi GPUs gemeinsam nutzt.
- **Veranstaltung** | Am 26. Dezember stellt HAMi auf dem MetaX MACA Open-Source-Jahrestreffen 2026 in Beijing Erfahrungen mit GPU-Sharing und Scheduling vor.

![Infografik zur HAMi-Community-Wochenübersicht, Ausgabe 07, mit vier gemergten Neuerungen, 584 Commits, 290 gemergten PRs, 40 Mitwirkenden und 16 aktiven Repositories](/images/blog/hami-community-weekly-vol-07/weekly-summary-en.png "no-caption")

## 01 | Technische Neuerungen

### Zwei neue Modi für die GPU-Defragmentierung: Vorschau und Ausführung

- **DryRun** | Der Migrationsplan lässt sich über die API, Ereignisse und Metriken prüfen. Pods werden dabei nicht vom Knoten verdrängt.
- **Execute** | Es wird jeweils ein Pod verschoben. Der Descheduler wartet auf den laufenden Ersatz-Pod, bevor er den nächsten Schritt plant. Nach einer fehlgeschlagenen Migration folgt eine Wartezeit.

Defragmentierung und GPU-Reservierungen sind standardmäßig deaktiviert. Reservierungen unterstützen MIG derzeit nicht.

Zugehörige PRs: [gpu-descheduler #83](https://github.com/Project-HAMi/gpu-descheduler/pull/83) · [#98](https://github.com/Project-HAMi/gpu-descheduler/pull/98) · [#103](https://github.com/Project-HAMi/gpu-descheduler/pull/103) · [HAMi #3905](https://github.com/Project-HAMi/HAMi/pull/3905)

### Harte Speichergrenzen per cgroup für NVIDIA-GPUs gemergt

Am 22. Dezember hat die Community [PR #3739](https://github.com/Project-HAMi/HAMi/pull/3739) von **archlitchi** gemergt. Wenn Treiber und Container-Runtime die Anforderungen erfüllen, lässt sich für NVIDIA-GPUs per cgroup eine harte Speicherobergrenze setzen. Für die Zuteilung der Rechenleistung stehen Zeitscheiben oder MPS v3 zur Wahl.

### Topologiebewusstes Scheduling prüft die Kapazität für die gesamte Gruppe

Müssen alle Pods eines verteilten Jobs in derselben Topologiedomäne laufen und werden GPUs zunächst nur einem Teil der Pods zugeteilt, können die übrigen bei fehlender Kapazität auf unbestimmte Zeit warten.

Der diese Woche gemergte [PR #3574](https://github.com/Project-HAMi/HAMi/pull/3574) ändert die Reihenfolge. Bei strikten Topologievorgaben prüft der Scheduler zuerst, ob die Domäne genügend Ressourcen für die ganze Gruppe hat. Erst dann bindet er den ersten Pod. Domänen-Leases verhindern, dass mehrere Gruppen gleichzeitig dieselbe Kapazität beanspruchen.

### Abgelehnte Speicheranforderungen pro Gerät zählen

Eine Speicheranforderung kann fehlschlagen, obwohl die Auslastungskurve das Limit noch nicht erreicht hat. Hat ein Container noch 1 GiB seines Kontingents frei und fordert 2 GiB an, wird die Anfrage abgelehnt, ohne dass die belegte Speichermenge steigt.

HAMi-core zählt solche Ablehnungen nun je Gerät. vGPUmonitor exportiert den Zähler als `hami_vgpu_memory_limit_refusals_total`.

Bei älteren HAMi-core-Versionen kann die Metrik fehlen. Bei der Fehlersuche ist daher zwischen einem fehlenden Messwert und dem Zählerstand null zu unterscheiden.

Zugehörige PRs: [HAMi-core #528](https://github.com/Project-HAMi/HAMi-core/pull/528) · [HAMi #3873](https://github.com/Project-HAMi/HAMi/pull/3873)

### mock-device-plugin v1.0.2 veröffentlicht

Am 23. Dezember wurde das Plug-in für simulierte Geräte [mock-device-plugin v1.0.2](https://github.com/Project-HAMi/mock-device-plugin/releases/tag/v1.0.2) veröffentlicht. Es verbessert die Registrierung von Ascend AI Core und Hygon dcucores, unterstützt ältere und neuere vNPU-Konfigurationen und registriert auch Ressourcen, die erst nach dem Start des Plug-ins erscheinen.

## 02 | Die Community-Treffen im Überblick

### Chinesischsprachiges HAMi-Community-Treffen | 18. Dezember

Auf dem Programm standen die Bereitstellung von Inferenzclustern, die Unterstützung heterogener Geräte und automatisierte Tests.

- **Schlanke Bereitstellung**\
  Einige Hochschulen möchten Inferenzcluster direkt mit Containern aufsetzen, ohne Kubernetes bereitzustellen. Die Community prüft, welche Lösung dafür infrage kommt.
- **Begrenzung der Rechenleistung auf Ascend 310P**\
  Die Community hat die Korrektur für die Leistungsbegrenzung bei synchroner Inferenz auf dem 310P3 geprüft. Die Ergebnisse des erneuten Tests auf dem 310P1 stehen noch aus.
- **Jetson-Orin-Unterstützung**\
  Weil in der Testumgebung die NVML-Schnittstelle fehlt, diskutierte die Community, den GPU-Ressourcenverbrauch mit Hooks und MPS zu begrenzen.
- **Dokumentation zur GPU-Kompatibilität**\
  Entwickler teilten ihre Testergebnisse für Qwen 8B und 32B. Die geprüften GPU-Modelle sollen in die offizielle Dokumentation aufgenommen werden.
- **Verbesserte Ende-zu-Ende-Tests**\
  Vor einem Testlauf werden Ressourcen eines abgebrochenen Durchlaufs automatisch bereinigt, damit sie das anschließende Scheduling nicht beeinträchtigen.

### Zweiwöchentliches englischsprachiges HAMi-Treffen | 23. Dezember

Beim englischsprachigen Treffen ging es um GPU-Reservierungen bei der Verdrängung von Workloads, die Erkennung inaktiver Container und Meldungen bei fehlgeschlagenem Scheduling.

- **Gründe für Scheduling-Fehler anzeigen**\
  Einheitliche Fehlermeldungen für Ascend, NeuronCore und SuperPod. Zudem wird behoben, dass bei manchen abgelehnten Anfragen kein Grund angezeigt wurde.
- **MPS v3 mit mehreren GPUs**\
  Bei inkompatiblen GPU-Kombinationen wird nicht mehr fälschlich ein zu kleines Kontingent gemeldet.

## 03 | Neues aus der HAMi-Community

### CNCF veröffentlicht iFLYTEK-Fallstudie zu GPU-Sharing

Am 21. Dezember veröffentlichte die CNCF die [iFLYTEK-Fallstudie](https://www.cncf.io/case-studies/iflytek/). Sie zeigt, wie das Unternehmen mit Kubernetes, Volcano und HAMi GPUs über mehrere Workloads hinweg teilt.

Damit konnte iFLYTEK vorhandene GPUs wie die T4 und A30 in einem gemeinsamen Ressourcenpool zusammenführen. Die bisherigen Airflow- und Spark-Workflows blieben bestehen.

### LFX Mentorship | Zwei HAMi-Teilnehmer stellen ihre Projektergebnisse vor

Am 21. Dezember veröffentlichte die CNCF den [Rückblick auf die dritte Runde des LFX Mentorship 2026](https://www.cncf.io/blog/2026/12/21/cncf-celebrates-successful-mentees-from-lfx-mentorship-2026-term-3/). Zwei Teilnehmer der HAMi-Projekte stellten ihre Ergebnisse zur GPU-Observability und zur Isolation von GPU-Speicher vor.

- [**Thanh-Loi Hoang**](https://github.com/Project-HAMi/HAMi/issues/2126#issuecomment-7211627492) **| Ablauf des GPU-Schedulings nachvollziehen**

OpenTelemetry verknüpft die Knotenauswahl, die Pod-Bindung und die GPU-Zuteilung. So lassen sich Verzögerungen beim Scheduling eingrenzen. Außerdem wurden die Monitoring-Alarme verbessert. Für sieben Alarme gibt es nun Anleitungen zur Analyse und Behebung.

- [**Shivam Kumar**](https://github.com/Project-HAMi/HAMi/issues/2125#issuecomment-7094129937) **| GPU-Speicherisolation für Kindprozesse**

Bei Prozessen, die über SSH, sudo oder cron gestartet wurden, konnte die Speichergrenze unwirksam werden. Die Weitergabe des Kontingents wurde verbessert, damit HAMi-core es vorrangig aus einer schreibgeschützten Datei lesen kann. In HAMi v2.11.0 ist diese Funktion standardmäßig aktiv.

### HAMi auf der InfoQ-Liste „Globaler Durchbruch des Jahres“

InfoQ hat kürzlich seine Technologieranglisten für China 2026 veröffentlicht. **HAMi, das Open-Source-Projekt zur Verwaltung heterogener Rechenressourcen, steht auf der Liste „Globaler Durchbruch des Jahres“.**

Danke an alle, die weltweit Code beisteuern, die Dokumentation verbessern und Veranstaltungen für HAMi organisieren, und an alle Anwender, die über ihre Erfahrungen im Produktivbetrieb berichten.

## 04 | Kommende Community-Veranstaltungen

### MetaX MACA Open-Source-Jahrestreffen 2026

Das MetaX MACA Open-Source-Jahrestreffen findet am **Samstag, 26. Dezember, von 13:00 bis 18:00 Uhr** im Ronghui, Ebene B2, Gebäude B des Raycom InfoTech Park in Beijing statt.

**Mengxuan Li**, Mitgründer und CTO von Dynamia und einer der Hauptautoren von HAMi, zeigt an Beispielen mit MetaX-GPUs, wie Speicher und Rechenleistung auf einer gemeinsam genutzten GPU zugeteilt werden und wie topologiebewusstes Scheduling bei Jobs mit mehreren GPUs funktioniert. Wer in Beijing ist, ist zum Austausch vor Ort willkommen.

### CNCF LFX Mentorship 2027: Projekteinreichung für die erste Runde

Maintainer und Mentoren können ab **6. Januar 2027** Projekte einreichen. Die Frist endet am **28. Januar um 02:00 Uhr Beijinger Zeit**.

Danke an alle Maintainer, Mitwirkenden und Community-Mitglieder, die sich einbringen. Bis nächste Woche!
