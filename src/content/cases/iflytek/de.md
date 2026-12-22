---
title: "Wie iFLYTEK mit Kubernetes, Volcano und HAMi eine gemeinsam genutzte heterogene KI-Infrastruktur aufbaute"
company: "iflytek"
companyName: "iFLYTEK"
logo: "/redesign/assets/iflytek-logo.png"
date: "2026-12-21"
dateLabel: "2026.12.21"
sourceKind: "CNCF-Fallstudie · Übersetzte Fassung"
sourceUrl: "https://www.cncf.io/case-studies/iflytek/"
sourceLinkLabel: "CNCF-Original lesen ↗"
outcomeSourceUrl: "https://www.cncf.io/case-studies/iflytek/"
outcomeSourceLabel: "Schlüsseldatenquelle: CNCF-Original ↗"
outcomes:
  - value: "4"
    label: "Konsolidierte Workload-Kategorien"
    detail: "Auf einer einzigen KI-Infrastrukturplattform konsolidiert"
  - value: "2"
    label: "Genannte GPU-Modelle"
    detail: "NVIDIA T4 und A30 für gemeinsam genutzte Forschungs-Workloads"
  - value: "2"
    label: "Warteschlangentypen"
    detail: "Für garantierte Ressourcenzuweisung und elastisches Ressourcen-Sharing"
---

## Wichtigste Erkenntnisse

- Eine einzige Infrastrukturplattform unterstützt vier Workload-Kategorien: Datenverarbeitung, Modelltraining, Inferenz sowie Forschung und Entwicklung.
- Dedizierte und gemeinsam genutzte Warteschlangen kombinieren garantierte Mindestressourcen mit der Möglichkeit, ungenutzte Kapazitäten auszuleihen.
- Bestehende Airflow- und Spark-Workflows werden integriert, ohne ihre Orchestrierungs-Einstiegspunkte neu zu gestalten.
- Vorhandene GPUs, darunter NVIDIA T4 und A30, werden in ein einheitliches System für Ressourcen-Sharing und Scheduling eingebunden.

iFLYTEK wurde 1999 gegründet, hat seinen Hauptsitz in Hefei (China) und ist ein börsennotiertes Unternehmen, das auf intelligente Sprachtechnologie und künstliche Intelligenz spezialisiert ist. Die Geschäftsfelder umfassen Bildung, Gesundheitswesen, Smart Cities und weitere Branchen.

Die KI-Infrastruktur für diese Geschäftsbereiche muss eine Mischung aus Datenverarbeitung, Modelltraining, Inferenzdiensten sowie Forschungs- und Entwicklungs-Workloads bewältigen. Forschungsjobs, die erneut ausgeführt oder verschoben werden können, benötigen zeitnahen Zugang zu GPUs, während Produktivdienste eine verlässliche Ressourcenverfügbarkeit erfordern. Beide müssen auf dieselbe zugrunde liegende Rechenkapazität zugreifen.

## Herausforderungen

Damit eine KI-Plattform für Unternehmen mehrere Workloads auf einer gemeinsam genutzten Infrastruktur unterstützen kann, muss sie drei Fragen beantworten: Wer darf welche Ressourcen nutzen? Wann dürfen ungenutzte Kapazitäten ausgeliehen werden? Und wie lassen sich gegenseitige Beeinträchtigungen und Ausfälle diagnostizieren und beheben?

Bei iFLYTEK wurden diese Fragen durch drei praktische Rahmenbedingungen zusätzlich erschwert.

**Workloads stellen sehr unterschiedliche Anforderungen.** Forschungsjobs, die erneut ausgeführt oder verzögert werden können, haben andere Ressourcenbedarfe als Produktivdienste, die eine stabile Leistung benötigen. Eine einzige Zuweisungsrichtlinie auf Basis der exklusiven Nutzung ganzer GPUs eignet sich nicht für beide. Zudem stützen sich Datenverarbeitung und Modelltraining auf unterschiedliche Orchestrierungswerkzeuge.

**Bestehende Werkzeuge lassen sich nicht ohne Weiteres ersetzen.** Airflow, Spark und andere Tools tragen etablierte Geschäfts-Workflows. Würde jedes Team auf eine völlig neue Orchestrierungsschnittstelle migrieren müssen, stiegen Entwicklungsaufwand und Migrationsrisiko.

**Gemeinsame Nutzung wirft neue Betriebsfragen auf.** Sobald ungenutzte Kapazitäten ausgeliehen werden können, stellt sich die Frage, wie sie wieder zurückgefordert werden sollen. Können sich Workloads gegenseitig beeinträchtigen? Sind die angeforderten GPU-Speichermengen angemessen dimensioniert? Ohne Ausführungshistorien und Nachvollziehbarkeit können Teams diese Fragen nicht verlässlich beantworten und ihre Sharing-Richtlinien nicht gezielt verfeinern.

## Lösung

> „Wir nutzen Volcano, um festzulegen, wie Workloads Ressourcen erhalten, und HAMi-core, um die Ressourcennutzung innerhalb gemeinsam genutzter GPUs zu steuern. Durch diese klare Aufgabentrennung lässt sich GPU-Sharing in die Scheduling- und Mandantenverwaltungsrichtlinien der Plattform integrieren. Verschiedene Teams können ihre bestehenden Ausführungs-Workflows beibehalten, während gemeinsam genutzte Ressourcen klaren Zuweisungsregeln unterliegen.“
>
> — Jiang Dong, Senior Architect, iFLYTEK

### Eine geschichtete Architektur mit klarer Aufgabentrennung

Die Plattform nutzt Kubernetes zur Verwaltung der Knoten und der zugrunde liegenden Laufzeitumgebung. Volcano übernimmt das Scheduling und die Orchestrierung für unterschiedliche Workload-Typen, während HAMi-core eine feingranulare Steuerung von GPU-Speicher und Rechenleistung bereitstellt.

![Einheitliche Orchestrierung und GPU-Ressourcen-Sharing](/redesign/assets/iflytek/unified-orchestration-gpu-sharing.jpg)

In dieser Architektur bestimmt Volcano, wie Workloads Ressourcen zugewiesen werden, während HAMi-core regelt, wie diese Ressourcen innerhalb einer gemeinsam genutzten GPU verwendet werden. Durch diese Trennung arbeitet feingranulares GPU-Sharing Hand in Hand mit plattformweitem Scheduling und Mandantenverwaltungsrichtlinien.

### Warteschlangen-Design: Ressourcengarantien und elastisches Sharing verbinden

Auf Organisationsebene nutzt die Plattform dedizierte und gemeinsam genutzte Warteschlangen, um unterschiedliche Geschäftsanforderungen abzubilden. Für jede Warteschlange lassen sich garantierte Mindestressourcen, maximale Obergrenzen und Gewichtungen konfigurieren.

Ungenutzte Ressourcen können von anderen Warteschlangen ausgeliehen und bei Bedarf nach vordefinierten Richtlinien zurückgefordert werden. So können Ressourcengarantien und elastische gemeinsame Nutzung nebeneinander bestehen.

![Mandantenfähige Warteschlangen und Ressourcen-Scheduling](/redesign/assets/iflytek/multi-tenant-queues-scheduling.png)

Das Ausleihen von Ressourcen ist jedoch mit Abwägungen verbunden. Die Rückforderung von Kapazitäten kann die Verdrängung (Eviction) und Neuerstellung von Workloads auslösen. Beim Entwurf von Warteschlangenrichtlinien muss daher berücksichtigt werden, ob ein Job erneut ausgeführt oder unterbrochen werden darf. Sharing-Regeln müssen Geschäftsprioritäten widerspiegeln; andernfalls könnten Maßnahmen zur Steigerung der Auslastung zulasten kritischer Workloads gehen.

### Bestehende Workflow-Schnittstellen erhalten und Ausführung vereinheitlichen

Anstatt von den Geschäftsteams den Umstieg auf eine neue Orchestrierungsschnittstelle zu verlangen, abstrahiert iFLYTEK einzelne Aufgabenoperationen in **JobTemplates** und bildet Abhängigkeiten zwischen Aufgaben über **JobFlow** ab. Workflow-Vorlagen ermöglichen die Wiederverwendung gängiger Abläufe, während Patches einzelne Instanzen anpassen, wenn sich Ausführungsparameter wie Container-Images oder Datensätze ändern.

Bestehende Airflow- und Spark-Workflows behalten ihre Orchestrierungslogik bei und rufen die zugrunde liegenden Workloads über die entsprechenden Kubernetes-Operatoren auf. Sobald Workloads als Pods laufen, arbeiten Volcano und HAMi-core zusammen, um Ressourcen zuzuweisen und zu steuern.

Vor- und nachgelagerte Aufgaben tauschen Daten über Storage Volumes und andere Mechanismen aus. Dabei berücksichtigt die Plattform auch gleichzeitige Lese- und Schreibzugriffe, Datenkonsistenz sowie Leistungsbeschränkungen des Speichers.

In Forschung und Entwicklung können Ingenieure eine Ausführung an einem bestimmten Knoten im Workflow starten und Änderungen anhand einer Teilmenge der Daten validieren, statt bei jeder Iteration die gesamte Pipeline erneut auszuführen.

### Scheduling-Strategien für vorhandene GPU-Ressourcen

Auf der Scheduling-Ebene koordiniert **Gang Scheduling** den Ressourcenbedarf verteilter Jobs. **Binpack Scheduling** hilft, Ressourcenfragmentierung zu verringern. **Actual Workload Awareness** berücksichtigt bei Platzierungsentscheidungen Unterschiede zwischen angeforderten Ressourcen und der tatsächlich beobachteten Auslastung.

Diese Mechanismen lösen zwei verbreitete Probleme: Freie Kapazitäten im Cluster bedeuten nicht zwangsläufig, dass genügend geeignet verteilte Ressourcen zum Starten eines großen Jobs verfügbar sind; zudem spiegeln deklarierte Ressourcenanforderungen nicht immer den tatsächlichen Verbrauch zur Laufzeit wider.

iFLYTEK fasst vorhandene GPUs, darunter NVIDIA T4 und A30, in einem gemeinsamen Pool für Forschungs-Workloads zusammen. Ein wesentlicher Grund für die Einführung von HAMi-core war die Möglichkeit, GPU-Speicher und Rechenleistung über heterogene Geräte hinweg feingranularer zu steuern.

### Ressourcennutzung beobachtbar und nachvollziehbar machen

Mandantenfähiges Sharing erfordert zudem Transparenz darüber, wer Ressourcen nutzt, wann bei Workloads Probleme auftreten und in welcher Phase Ressourcen zurückgefordert oder Workloads neu erstellt werden.

Um die GPU-Observability zu verbessern, integriert das Team Monitoring-Schnittstellen wie **DCGM** und **DCMI**, ergänzt Zuordnungen zwischen Geräten und Pods und protokolliert Erstellungs- und Beendigungsereignisse von Pods. Außerdem werden Informationen an zentralen Lebenszyklus-Stationen erfasst, um Kontext zu bewahren, der bei rein periodischem Monitoring verloren gehen könnte.

Die Ausführungshistorien liefern wiederum die Grundlage für Richtlinienanpassungen. Entscheidungen darüber, ob ein Workload häufig verdrängt wird, ob seine GPU-Speicheranforderung angemessen ist und ob er in eine dedizierte oder gemeinsam genutzte Warteschlange gehört, lassen sich so auf reale Betriebsdaten stützen.

## Wirkung und Ergebnisse

**Bestehende Workflow-Schnittstellen blieben erhalten.** Airflow, Spark und andere etablierte Workflows laufen weiter, während die zugrunde liegenden Rechenressourcen über eine gemeinsame Plattform verwaltet werden. Für die Einführung von GPU-Sharing müssen geschäftsnahe Workflow-Einstiegspunkte nicht neu aufgebaut werden.

**Ressourcengarantien und elastische Kapazitäten bestehen nebeneinander.** Produktivdienste erhalten Ressourcen gemäß ihren erforderlichen Garantien, während Forschungs-Workloads ungenutzte Kapazitäten ausleihen können. Beide Workload-Typen lassen sich im selben Cluster betreiben.

**Vorhandene heterogene GPUs werden in den gemeinsamen Pool integriert.** Geräte wie die T4 und A30 können Forschungs-Workloads über feingranulare Ressourcenkontingente unterstützen, statt ungenutzt zu bleiben oder dort ineffizient exklusiv als ganze GPUs zugewiesen zu werden.

**Sharing-Richtlinien lassen sich anhand realer Betriebsdaten bewerten.** Zuordnungen zwischen Geräten und Pods, Lebenszyklusereignisse und ereignisgesteuerte Datenerfassung liefern Nachweise für Fehleranalyse, Kostenzuordnung und Kontingentanpassungen.

## Erkenntnisse und Grenzen

**Ressourcensteuerung im User-Space ist nicht gleichbedeutend mit Fehlerisolation auf Hardware-Ebene.**

HAMi-core nutzt Mechanismen im User-Space, um den GPU-Ressourcenverbrauch zu steuern. Wenn Workloads sich eine physische GPU teilen, müssen Teams weiterhin gegenseitige Beeinträchtigungen und Fehlerausbreitung bewerten. Diese Steuerungsmechanismen sollten nicht als gleichwertig mit einer Hardware-Fehlerisolation betrachtet werden.

**Überbuchung erfordert klare Schutzmechanismen.**

Experimente zur Ressourcenüberbuchung in Forschungsumgebungen setzen voraus, dass experimentelle und produktive Ressourcen über Labels getrennt werden und Forschungsjobs Unterbrechungen oder erneute Ausführungen tolerieren können. Solche Richtlinien sollten nicht unverändert auf Produktivdienste angewendet werden, die eine durchgängige Verfügbarkeit erfordern. Ebenso darf nicht davon ausgegangen werden, dass GPU-Speicher unbegrenzt überbucht werden kann.

**Sharing-Richtlinien müssen Geschäftsprioritäten abbilden.**

Ob Workloads erneut ausgeführt oder unterbrochen werden können, muss im Warteschlangen-Design berücksichtigt werden. Andernfalls können Auslastungssteigerungen das Betriebsrisiko auf kritische Dienste verlagern.

**GPU-Sharing erfordert durchgängige Betriebsrichtlinien.**

HAMi stellt feingranulare Ressourcensteuerungen bereit, Volcano verbindet diese Fähigkeiten mit Warteschlangenverwaltung und Workload-Scheduling, und Observability-Daten helfen Teams dabei, Kontingente und Platzierungsentscheidungen zu verfeinern. Um die Wirksamkeit von GPU-Sharing zu bewerten, müssen Ressourcengarantien für kritische Workloads, die Auswirkungen von Ressourcenrückforderungen sowie die Nachvollziehbarkeit von Fehlern betrachtet werden.

Für Organisationen mit etablierten Schedulern und Geschäfts-Workflows besteht ein praxisnaher Einstieg darin, Workloads zu klassifizieren, Ressourcenkontingente und Fehlergrenzen zu definieren und anschließend einen Integrations- und Validierungsplan zu entwerfen. Die Umsetzung von iFLYTEK bietet ein konkretes Beispiel dafür, wie sich GPU-Sharing in einen bestehenden KI-Infrastruktur-Stack im Unternehmen einführen lässt.

## Weitere Informationen

- [Kubernetes](https://kubernetes.io/)
- [Volcano](https://volcano.sh/)
- [HAMi](https://project-hami.io/)

<div class="case-source-note">
<p>Original: <a href="https://www.cncf.io/case-studies/iflytek/" target="_blank" rel="noopener">How iFLYTEK Built a Shared Heterogeneous AI Infrastructure with Kubernetes, Volcano, and HAMi ↗</a><br>Herausgeber: Cloud Native Computing Foundation (CNCF) · 2026-12-21</p><p>Diese lokalisierte Fassung übernimmt die technischen Informationen und den Messumfang des Originalartikels. Sie ist keine offizielle CNCF-Übersetzung. Architekturdiagramme behalten ihren Originaltext. Projektstatus und Produktangaben beziehen sich auf das ursprüngliche Veröffentlichungsdatum.</p><p>Das Original wird unter den <a href="https://www.linuxfoundation.org/legal/terms" target="_blank" rel="noopener">Inhaltsbedingungen der Linux Foundation</a> und <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a> verwendet. Diese Fassung wurde übersetzt und neu gestaltet. Alle Marken gehören ihren jeweiligen Inhabern.</p>
</div>
