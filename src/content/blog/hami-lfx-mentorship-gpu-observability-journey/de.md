---
title: "Meine HAMi-LFX-Mentorship-Reise: Shared GPUs beobachtbar machen"
date: "2026-12-14"
excerpt: "HAMi-LFX-Mentorship-Teilnehmer Thanh Loi Hoang blickt auf seine Arbeit an der GPU-Beobachtbarkeit zurück: Monitoring-Metriken, Grafana-Dashboards, Alerts und Runbooks, SLI/SLO-Design sowie OpenTelemetry-Tracing."
author: "Thanh Loi Hoang"
category: "Community & Events"
coverDisplay: "text"
tags: ["HAMi", "LFX Mentorship", "GPU-Beobachtbarkeit", "OpenTelemetry", "Open Source"]
---

> Dieser Beitrag stammt von Thanh Loi Hoang, einem Absolventen der dritten Runde des LFX Mentorship in der HAMi-Community.

Ich bin Teilnehmer des LFX Mentorship in der HAMi-Community. [HAMi](https://github.com/Project-HAMi/HAMi) ist ein CNCF-Projekt im Incubating-Status. Es ermöglicht mehreren Workloads in einem Kubernetes-Cluster, dieselbe GPU gemeinsam zu nutzen und für jeden Workload eigene Grenzen für Grafikspeicher und Rechenleistung festzulegen.

Derzeit promoviere ich und arbeite zugleich als Research Engineer. Mein Schwerpunkt liegt auf der Beobachtbarkeit von KI-Infrastruktur. Die Möglichkeit, in der HAMi-Community an der GPU-Beobachtbarkeit zu arbeiten, passte daher sehr gut zu meinem Forschungsgebiet und meinen technischen Interessen.

## Wie ich zu HAMi kam

Zum ersten Mal hörte ich auf der KubeCon Europe 2025 von HAMi. Dort hielt ein HAMi-Maintainer einen technischen Vortrag. Die effiziente Nutzung von GPUs ist ein wichtiges Thema für KI-Infrastruktur, und GPU-Sharing interessierte mich schon lange. Deshalb wollte ich mehr über das Projekt erfahren.

Später besuchte ich die KubeCon Japan 2026. Dort lernte ich viele interessante Menschen kennen und besuchte zahlreiche Stände, darunter auch den von HAMi.

Dort traf ich zum ersten Mal Reza Jelveh, der später einer meiner Mentoren wurde, und sprach kurz mit ihm über dynamisches MIG.

Einige Wochen später begegnete ich Reza zufällig erneut, diesmal auf dem Open Source Summit Korea. Ich stellte mich vor und fragte ihn nach den jüngsten Entwicklungen bei HAMi. Etwa zu dieser Zeit hatte ich auf LinkedIn einen HAMi-Aufruf für das LFX-Mentorship-Programm gesehen und erkundigte mich deshalb bei ihm danach.

Das Thema Beobachtbarkeit sprach mich sehr an. Ich hatte bereits Erfahrung mit Prometheus, Grafana, OpenTelemetry, Kubernetes und HAMi, war mir aber nicht sicher, ob mein Wissen und meine Erfahrung für eine Bewerbung ausreichen würden.

Zuvor hatte ich zwei PRs bei HAMi-core eingereicht, doch keiner davon war zusammengeführt worden.

Als ich Reza fragte, ob ich mich bewerben sollte, ermutigte er mich sinngemäß: **Sei selbstbewusst, vertraue deinen Fähigkeiten und habe keine Angst, etwas Neues auszuprobieren.**

Diese Worte blieben mir im Gedächtnis. Nach unserem Gespräch ging ich nach Hause und begann, meine Bewerbung vorzubereiten.

Fast eine Woche lang aktualisierte ich meine öffentlichen Profile und meinen Lebenslauf und formulierte sorgfältig mein Bewerbungsschreiben. Ich fügte einen Projektvorschlag bei, in dem ich erklärte, warum ich am LFX Mentorship teilnehmen wollte, wie das Thema zu meinem Forschungshintergrund passte und wie es meine künftige Arbeit unterstützen könnte.

Auch nach dem Absenden war ich noch nervös. Als die Zusage von LFX kam und ich erfuhr, dass ich zu den vier von HAMi ausgewählten Teilnehmern gehörte, freute ich mich sehr und war der HAMi-Community für diese Gelegenheit äußerst dankbar.

In den ersten Wochen folgte ich einem von meinem Mentor Mesut Oezdil erstellten Meilensteinplan und tauschte mich in jeder Phase zeitnah mit meinen Mentoren über Erkenntnisse und Fortschritte aus.

In der zweiten Woche reichte ich mein erstes Issue und meinen ersten PR des Mentorship im HAMi-DRA-Repository ein. Ziel war es, die Namen der Monitoring-Metriken an die Prometheus-Konventionen anzupassen und mit den übrigen Metriken des HAMi-Projekts abzustimmen ([HAMi-DRA #144](https://github.com/Project-HAMi/HAMi-DRA/pull/144)).

Es war nur eine kleine Änderung, aber zugleich mein erster erfolgreich zusammengeführter Beitrag während des LFX Mentorship.

## Meine technische Arbeit

In der folgenden Zeit arbeitete ich an verschiedenen Aspekten der HAMi-Beobachtbarkeit: an Korrekturen für Monitoring-Metriken, Verbesserungen des Grafana-Dashboards, Alarmierung, Service-Level-Indikatoren und verteiltem Tracing.

### Probleme mit Monitoring-Metriken beheben

Korrekte und zuverlässige Metriken sind die Grundlage der Beobachtbarkeit. In dieser Phase behob ich drei Probleme:

- Metriken auf Container-Ebene blieben erhalten, nachdem ein Pod beendet worden war ([#3294](https://github.com/Project-HAMi/HAMi/pull/3294));
- Bei der Berechnung des Quotennutzungsgrads wurde der Speicherfaktor nicht berücksichtigt ([#3339](https://github.com/Project-HAMi/HAMi/pull/3339));
- HAMi-DRA konnte in bestimmten Fällen einen falschen Geräteindex melden ([HAMi-DRA #226](https://github.com/Project-HAMi/HAMi-DRA/pull/226)).

Außerdem markierte ich eine doppelte Metrik und ein redundantes Label als veraltet. Beide sollen in einer späteren Version entfernt werden, sodass Nutzer ausreichend Zeit haben, ihre vorhandenen Dashboards anzupassen.

### Das Grafana-Dashboard verbessern

HAMi konnte bereits zahlreiche GPU-Metriken erfassen und bereitstellen, doch einige davon waren im Grafana-Dashboard noch nicht ausreichend dargestellt.

Deshalb ergänzte ich das bestehende [Grafana-Dashboard](https://project-hami.io/zh/docs/userguide/monitoring/grafana-dashboard) um mehrere Panels, darunter:

- Tatsächliche und zugewiesene GPU-Kernnutzung eines Pods im Vergleich;
- Monitoring inaktiver Container;
- Nutzung von Ressourcenquoten nach Namespace;
- Platzierung von MIG-Instanzen.

![Zwei Pods teilen sich eine GPU: die GPU-Kernnutzung jedes Pods neben seinem zugewiesenen Anteil](/images/blog/hami-lfx-mentorship-gpu-observability-journey/grafana-gpu-core-usage.png "unnumbered-caption")

### Alerts und Leitfäden zur Fehlerbehebung aufbauen

Nutzer können nicht ständig ein Monitoring-Dashboard beobachten. Nachdem ich Metriken und Visualisierungen verbessert hatte, verlagerte ich meinen Schwerpunkt daher auf Alarmierung.

Ich schrieb einen Leitfaden zu [Alerting und Runbooks](https://project-hami.io/zh/docs/userguide/monitoring/alerting-and-runbooks). Er enthält sieben Alarmierungsregeln und für jede Regel ein passendes Runbook, das Nutzern nach einem Alert bei der Eingrenzung und Behebung des Problems hilft.

Da HAMi verschiedene Hardwaretypen unterstützt und sich Cluster in Konfiguration und Betriebsumgebung unterscheiden, können Nutzer die Schwellenwerte an ihre eigene Umgebung anpassen.

### SLIs und SLOs einführen

Alerts helfen dabei, Störungen schnell zu erkennen. Für den Produktivbetrieb müssen Nutzer jedoch auch verstehen, wie sich HAMi über längere Zeiträume verhält.

Deshalb schlug ich sechs Service Level Indicators (SLIs) vor, die vollständig auf den eigenen Monitoring-Metriken von HAMi beruhen ([#3376](https://github.com/Project-HAMi/HAMi/issues/3376)):

- Verfügbarkeit (Availability)
- Aktualität (Freshness)
- Zuverlässigkeit (Reliability)
- Latenz (Latency)
- Korrektheit (Correctness)
- Vollständigkeit (Completeness)

Einige dieser SLIs lassen sich mit bestehenden Metriken umsetzen, andere benötigen neue Monitoring-Metriken.

Außerdem schrieb ich einen [Leitfaden zu SLIs und SLOs](https://project-hami.io/zh/docs/next/userguide/monitoring/slis-and-slos). Er erläutert die Bedeutung der Indikatoren und zeigt, wie daraus Service Level Objectives (SLOs) abgeleitet werden können, damit Nutzer die Leistung von HAMi fortlaufend bewerten können.

### OpenTelemetry-Tracing

Monitoring-Metriken können zeigen, wie viele Pods fehlgeschlagen sind. Um herauszufinden, welcher Pod betroffen ist und in welcher Phase der Fehler auftrat, reichen Metriken allein jedoch oft nicht aus.

Genau hier hilft Tracing.

Ich entwarf und implementierte ein [OpenTelemetry-basiertes Tracing](https://project-hami.io/zh/docs/next/developers/opentelemetry-tracing-design) für das Scheduling und die Gerätezuweisung von GPU-Pods in HAMi.

Indem der Trace-Kontext über Pod-Annotations weitergegeben wird, können wir in einem einzigen Trace die Filter- und Bind-Schritte des Schedulers sowie den Allocate-Schritt des Device Plugins sehen. Der Trace zeigt außerdem den ausgewählten Knoten und die GPU.

![Ein Trace eines GPU-Pods in Jaeger mit Filter- und Bind-Spans von hami-scheduler sowie einem Allocate-Span von hami-device-plugin](/images/blog/hami-lfx-mentorship-gpu-observability-journey/jaeger-opentelemetry-trace.png "unnumbered-caption")

**Während der zwölf Wochen des LFX Mentorship wurden insgesamt** [**30 meiner PRs**](https://github.com/search?q=org%3AProject-HAMi+author%3Aloiht2+is%3Apr+is%3Amerged+merged%3A2026-09-07..2026-11-26&type=pullrequests) **in den Repositories von HAMi, HAMi-DRA und der HAMi-Website zusammengeführt.**

Die neuen Grafana-Panels und der Alerting-Leitfaden stehen Nutzern bereits seit HAMi v2.11.0 zur Verfügung. Die SLI-bezogenen Metriken und Tracing-Funktionen sind für die nächste Version v2.12.0 vorgesehen.

## Was ich gelernt habe

Neben den technischen Ergebnissen hat diese Erfahrung meinen Blick darauf verändert, wie man sich an Open-Source-Projekten beteiligt, technisch zusammenarbeitet und Funktionen entwickelt und ausliefert, die den Bedürfnissen der Nutzer entsprechen.

### Schritt für Schritt vorgehen

In unserem ersten Treffen sagte Mesut mir, ich solle nichts überstürzen und nicht versuchen, alles auf einmal zu verstehen.

Der von ihm erstellte Lernplan begann mit den Grundlagen der Beobachtbarkeit, führte dann schrittweise durch die verschiedenen HAMi-Repositories und erweiterte sich schließlich auf eine repositoryübergreifende Beobachtbarkeit.

Dieser Aufbau machte ein zunächst sehr komplex wirkendes Projekt leichter verständlich. Ich konnte in jeder Phase neue Erkenntnisse gewinnen und darauf aufbauend tiefer einsteigen.

### Technische Vorträge aus Sicht des Publikums halten

Ein technischer Vortrag für Ingenieure unterscheidet sich stark von einem Vortrag auf einer wissenschaftlichen Konferenz.

Mesut erklärte mir, dass das Publikum aus einem technischen Vortrag wirklich nützliche Informationen mitnehmen möchte. Deshalb sollte die Darstellung so klar und prägnant wie möglich sein und die wichtigsten Aussagen direkt vermitteln.

Manchmal genügen zwei oder drei Sätze, um ein Problem zu erklären; ein ganzer Absatz ist nicht nötig. Diagramme, echter Code und tatsächliche Laufzeitergebnisse vermitteln Informationen häufig besser als viel Fließtext.

Heute frage ich mich vor jedem technischen Vortrag und vor jeder Issue- oder PR-Beschreibung: **Was sollen Leser oder Zuhörer vor allem verstehen?**

### **Zu Beginn jeweils nur einen kleinen PR einreichen**

Neuen Open-Source-Mitwirkenden empfehle ich, zunächst einen kleinen PR mit einem klaren Ziel einzureichen. Solche Änderungen lassen sich leichter verwalten, reduzieren den Aufwand für die Maintainer und machen den gesamten Beitragsprozess reibungsloser.

### **Zuerst Tests schreiben, dann auf einem echten Cluster prüfen**

Unit-Tests sind wichtig, weil ich damit vor dem Push prüfen kann, ob sich der Code wie erwartet verhält.

Wenn ich vergesse, die Tests auszuführen, übernimmt das HAMi-CI für jeden PR.

Wenn ich Testfälle übersehe, zeigt Codecov, welche geänderten Zeilen nicht abgedeckt sind.

Unit-Tests decken jedoch nur die Fälle ab, an die ich gedacht habe. Tests auf einem echten Cluster helfen dabei, Probleme zu finden, die Unit-Tests möglicherweise übersehen. Vor einem PR baue ich deshalb zusätzlich ein Image und prüfe die tatsächliche Ausgabe in einem Testcluster.

### **Für allgemeine Anwendungsfälle entwerfen**

Die Zusammenarbeit mit Reza veränderte meine Herangehensweise an technische Designs.

Damals bereitete er für den Observability Summit Europe einen Vortrag über plattformübergreifende Beobachtbarkeit vor. Ich führte Tests für den Vortrag aus und teilte meine Erkenntnisse und Einschätzungen.

Der HAMi-Scheduler platziert Pods beispielsweise auf unterschiedlichen Hardwaretypen. Deshalb sollten auch seine Observability-Funktionen auf all diesen Plattformen funktionieren.

Heute frage ich mich immer: **Funktioniert dieses Design auch in anderen Szenarien?**

### **Gelerntes aufschreiben und teilen**

Das habe ich von meinem Mentor Jimmy Song gelernt. Er verarbeitet seine Lern- und Praxiserfahrungen regelmäßig in technischen Artikeln und teilt sie mit der Community.

Schreiben ist eine gute Methode, Wissen zu ordnen. Es hilft mir, Gelerntes erneut zu betrachten, mein Verständnis zu vertiefen und es länger zu behalten.

Solche Aufzeichnungen können außerdem anderen helfen, die sich für dasselbe technische Gebiet interessieren.

## Ratschläge für künftige Mentees

Wenn du über eine Bewerbung für das LFX Mentorship nachdenkst, bereits LFX-Mentee bist oder gerade erst mit Open Source beginnst, möchte ich folgende Erfahrungen weitergeben.

**1. Vertraue dir selbst und wage den ersten Schritt**

Wenn du wie ich damals zögerst oder an deinen Fähigkeiten zweifelst, gib dir eine Chance und verlasse deine Komfortzone.

**2. Eröffne vor dem Programmieren ein Issue**

Wenn du etwas findest, das verbessert werden könnte, besprich es zunächst über ein Issue mit den Maintainern. Feedback vor der Implementierung hilft zu klären, ob die Idee zu den Bedürfnissen und zur Ausrichtung des Projekts passt.

**3. Folge den bestehenden Konventionen und Implementierungsmustern des Projekts**

Bevor du neuen Code schreibst, solltest du verstehen, wie das Projekt ähnliche Probleme löst, und diesen Mustern möglichst folgen. Das hält den Code konsistent und erleichtert den Maintainern das Verständnis und die Prüfung deines Beitrags.

**4. Recherchiere bestehende technische Ansätze gründlich**

Bevor du eine neue Funktion einführst, solltest du relevante Designs und Implementierungen in anderen Open-Source-Projekten untersuchen.

Für die Tracing-Implementierung habe ich etwa analysiert, wie Kubernetes API Server und Kubelet verfolgt und wie Tekton Trace-Kontext in Annotations speichert. Beim Entwurf der Alarmierungsregeln habe ich außerdem die Regeln von kubernetes-mixin und die Runbooks des Prometheus Operators herangezogen.

Wenn du trotz gründlicher Recherche keinen bestehenden Ansatz findest, herzlichen Glückwunsch: Vielleicht hast du ein Thema entdeckt, das eine vertiefte Untersuchung verdient.

**5. Kommuniziere aktiv mit den Maintainern**

Sprich mit den Maintainern über deine Ideen, teile dein Verständnis des Projekts und deine praktischen Erkenntnisse und scheue dich nicht zu fragen, wenn etwas unklar ist.

## Nächster Schritt: meine Open-Source-Reise fortsetzen

Ich werde weiter an der Beobachtbarkeit von HAMi arbeiten, nach und nach weitere technische Bereiche erkunden und zu mehr Projekten innerhalb der HAMi-Organisation beitragen.

Außerdem möchte ich meine Lern- und Praxiserfahrungen weiterhin in technischen Artikeln festhalten. So festige ich mein eigenes Wissen und teile die Erfahrungen zugleich mit Menschen, denen sie helfen können.

## Danksagung

Ich danke meinen drei Mentoren **Mesut Oezdil, Reza Jelveh und Jimmy Song** für ihre Anleitung und Unterstützung auf dieser Reise, den Mitgliedern der HAMi-Community für Code-Reviews und Hilfe sowie dem LFX-Mentorship-Programm der Linux Foundation für diese wertvolle Gelegenheit zum Lernen und Mitwirken.

Wenn du HAMi verwendest, aber die vorhandenen Observability-Funktionen nicht alle benötigten Informationen zum GPU-Betrieb liefern, freue ich mich sehr über Feedback. Du kannst dich über ein [GitHub Issue](https://github.com/Project-HAMi/HAMi/issues) mit uns austauschen oder auf der [HAMi-Community-Seite](https://project-hami.io/zh/community) die Kommunikationskanäle und Termine der Community-Treffen finden.

Wenn du selbst über eine Bewerbung für das LFX Mentorship nachdenkst, findest du auf der [Website des LFX Mentorship](https://mentorship.lfx.linuxfoundation.org/) aktuell ausgeschriebene Projekte.

**Für mich begann diese Open-Source-Reise mit einer einzigen Frage an einen Maintainer.**
