---
title: "Warum enthält NVIDIAs Leitfaden zur gemeinsamen GPU-Nutzung HAMi?"
coverTitle: "HAMi in NVIDIAs GPU-Sharing-Leitfaden"
date: "2026-12-17"
excerpt: "Auf Grundlage des GPU-Sharing-Leitfadens, der Bereitstellungsbeispiele und der Benchmark-Daten von NVIDIA Dynamo erläutert dieser Beitrag die Einbindung von HAMi in Multi-Modell-Szenarien und betrachtet Bereitstellungsdichte, Durchsatz, Fehlerisolation, Ressourcenbeobachtung und Servicekosten."
author: "Dynamia"
category: "Technical Deep Dive"
coverDisplay: "text"
tags: ["NVIDIA Dynamo", "HAMi", "GPU-Sharing", "KAI-Scheduler", "KI-Inferenz"]
---

### **Kurzfassung**

**1.** Der GPU-Sharing-Leitfaden von NVIDIA Dynamo stellt mit Time-Slicing, HAMi, MPS und MIG vier Verfahren vor und bietet Kubernetes-Bereitstellungsanleitungen für HAMi sowie MPS-basierte GPU Fractions. Dieser Beitrag konzentriert sich darauf, wie HAMi eingebunden wird und für welche Szenarien es geeignet ist.

**2.** Leistungsdaten müssen immer zusammen mit den Testbedingungen betrachtet werden. Bei gleicher Parallelität je Modellinstanz betrieb KAI + HAMi mit derselben Anzahl von GPUs doppelt so viele Modellinstanzen und erreichte 80 %–91 % des Gesamtdurchsatzes der Variante mit exklusiven GPUs.

> HAMi selbst erhöht die Latenz lediglich um 1,1 % in der Enterprise-Version und um 2,1 % in der Open-Source-Version.

**3.** Neben dem Durchsatz sollten bei der Auswahl auch Bereitstellungsdichte, Fehlerisolation, Ressourcenbeobachtung und Servicekosten berücksichtigt werden. Wenn ein Unternehmen viele Modelle dauerhaft online halten und deren Ressourcenverbrauch getrennt verwalten möchte, sollte HAMi in die Bewertung einbezogen werden.

## Warum benötigt Dynamo GPU-Sharing?

Dynamo ist ein Open-Source-Inferenz-Framework, das in NVIDIA-Produktionsumgebungen breit eingesetzt und von NVIDIA offiziell bevorzugt wird. Es arbeitet mit Inferenz-Engines wie vLLM und SGLang zusammen und bietet Request-Routing, Cache-Verwaltung, die Trennung von Prefill und Decode sowie elastische Skalierung. So unterstützt es Teams dabei, Modell-Inferenzdienste zu organisieren und zu betreiben.[1]

Mit zunehmender Modellgröße werden Bereitstellungen über mehrere GPUs, mehrere Knoten und sogar Supernodes immer häufiger.

Für Teams, die Dynamo einsetzen, ergibt sich daher eine naheliegende Frage: **Wenn ein Modell nicht einmal mehr auf eine einzelne GPU passt, warum sollte man sich dann mit GPU-Partitionierung beschäftigen?**

Der Grund ist, dass Dynamo auch die Bereitstellungseffizienz und die Gesamtbetriebskosten (TCO) kleinerer Modelle berücksichtigt.

Das entspricht der tatsächlichen Struktur von Modellservices in Unternehmen.

Eine KI-Anwendung umfasst häufig mehrere Modelle: feinabgestimmte Modelle für verschiedene Kunden, Hilfsmodelle für Einbettungen und Sicherheitsprüfungen neben dem Hauptmodell oder eine Gruppe von Modellen, die in demselben Geschäftssystem unterschiedliche Aufgaben übernehmen. Jedes davon kann nur einen Teil einer GPU benötigen.

Ressourcenbedarf, Anfragerate und Lastverlauf dieser Modelle unterscheiden sich. Einige Modelle benötigen eine exklusive GPU oder sogar koordinierte Berechnungen über mehrere GPUs. Andere benötigen nur eine bestimmte Menge GPU-Speicher und Rechenleistung. Wieder andere müssen zwar ständig online sein, weisen aber deutliche Lastspitzen und -täler auf.

Wenn jedes Modell eine GPU exklusiv belegt, können ungenutzte Ressourcen keine anderen Workloads bedienen und bleiben damit ebenfalls ungenutzt.

Für solche Anforderungen beschreibt die Dynamo-Dokumentation vier GPU-Sharing-Verfahren: natives Time-Slicing, HAMi, MPS und MIG. Darüber hinaus stellt sie Kubernetes-Bereitstellungspfade, Konfigurationsbeispiele und Performance-Testmaterialien für MPS-basierte GPU Fractions und die empfohlene HAMi-Variante bereit.[2][3][4][5]

**HAMi wurde unter der Federführung von Dynamia initiiert und wird kontinuierlich weiterentwickelt. Es bietet Dynamo-Anwendern eine feingranulare Zuweisung und Verwaltung von GPU-Ressourcen. Der offizielle Bereitstellungsleitfaden stellt bestehenden Dynamo-Nutzern außerdem einen nachvollziehbaren Integrationspfad bereit.**[3]

Im Folgenden betrachten wir anhand des offiziellen Bereitstellungsbeispiels und der Testdaten, wie sich diese Kombination im praktischen Betrieb verhält, für welche Modelle sie geeignet ist und ob eine gemeinsam genutzte GPU die geschäftlichen Anforderungen erfüllen kann.[3]

## Best Practices für HAMi mit Dynamo?

Im offiziellen Bereitstellungsbeispiel werden zwei Qwen3-4B-Modellinstanzen getrennt bereitgestellt. Jede besitzt einen eigenen Service-Endpunkt, während beide dieselbe zugrunde liegende GPU gemeinsam nutzen.

In dieser Architektur organisiert Dynamo den Modell-Inferenzdienst, vLLM führt die Inferenz aus, verarbeitet Anfragen und erzeugt Tokens, während HAMi die GPU-Ressourcen zuteilt und die Ressourcenlimits der einzelnen Modellinstanzen zur Laufzeit durchsetzt.

Bei der Bereitstellung können Nutzer den benötigten GPU-Speicher und die Rechenquote in der Modellkonfiguration angeben. Das offizielle Beispiel weist jeder Instanz 20.000 MiB GPU-Speicher und ein Rechenlimit von 50 % zu.

HAMi platziert die Modellinstanzen entsprechend den verfügbaren GPU-Ressourcen und setzt die jeweiligen Limits anschließend zur Laufzeit über HAMi-core durch. Die beiden Instanzen können getrennt bereitgestellt werden, unabhängig Anfragen empfangen und die GPU gemäß ihren eigenen Ressourcenquoten gemeinsam nutzen. Der offizielle Leitfaden beschreibt Installation, Konfiguration und Überprüfung im Detail.[3]

Teams, die bereits KAI-Scheduler verwenden, können GPU-Sharing auch durch die Kombination von KAI und HAMi umsetzen: KAI übernimmt die Planung, HAMi setzt die Ressourcenlimits zur Laufzeit durch. Der im Folgenden beschriebene NVIDIA-Dynamo-Performance-Test verwendet genau diese Kombination.[5]

## Was geschieht nach dem Sharing mit Leistung und Kosten?

GPU-Sharing kann die Bereitstellungsdichte von Modellen erhöhen. Für ein Unternehmen reicht es jedoch nicht aus, lediglich zu wissen, dass eine GPU mehr Modelle ausführen kann.

Wie viele Anfragen kann das System bei gleicher Hardwareinvestition verarbeiten und wie viele Tokens erzeugen? Können die Antwortzeiten nach dem Teilen einer GPU durch mehrere Modelle weiterhin die geschäftlichen Anforderungen erfüllen? Gemeinsam bestimmen diese Kennzahlen den praktischen Wert einer geteilten Bereitstellung.

Der Performance-Anhang von Dynamo zeigt die Veränderung bei Modellkapazität und Gesamtdurchsatz des Knotens. Die Fehlertests ergänzen die Betriebsgrenzen der verschiedenen Sharing-Verfahren.

### Wie viele Modelle können dieselben GPU-Ressourcen tragen?

Der offizielle Performance-Test von NVIDIA Dynamo vergleicht verschiedene Modell-Bereitstellungsverfahren auf demselben Server mit acht GPUs.

Der Test verwendet acht NVIDIA A100 mit jeweils 40 GB sowie das Modell Qwen3-4B. Die Gruppe mit vollständigen GPUs betreibt acht Instanzen, während die beiden Sharing-Konfigurationen jeweils 16 Instanzen ausführen. Jede Anfrage umfasst 2.048 Eingabe-Tokens und 256 Ausgabe-Tokens; die Wiederverwendung des Präfix-Caches zwischen Anfragen ist deaktiviert.

Im offiziellen Performance-Anhang verwenden alle drei Bereitstellungsverfahren dieselbe Parallelität je Modellinstanz. Da die Sharing-Gruppen doppelt so viele Modellinstanzen ausführen, verarbeitet der Knoten gleichzeitig auch doppelt so viele Anfragen.[4]

![Gesamtdurchsatz des Knotens bei gleicher Parallelität je Modell, nach dem Dynamo-Anhang neu gezeichnet; Datenquelle \[4\]](/images/blog/nvidia-dynamo-gpu-sharing-hami/dynamo-throughput-en.png "unnumbered-caption")

Bei einer Parallelität von eins je Modellinstanz erzeugt die Gruppe mit vollständigen GPUs beispielsweise 891 Tokens pro Sekunde, KAI + HAMi 809 und GPU Fractions 1.155.

Über den gesamten Anhang hinweg betreibt KAI + HAMi doppelt so viele Modellinstanzen und erreicht dabei etwa 80 %–91 % des Gesamtdurchsatzes der Voll-GPU-Bereitstellung.[4]

**Für Modelle, die dauerhaft online bleiben müssen, aber eine relativ geringe tatsächliche Last haben, kann Sharing gegen einen gewissen Durchsatzverlust die Anzahl der Modelle erhöhen, die ein bestehender GPU-Cluster betreiben kann. Die Antwortzeiten unter Spitzenlast müssen weiterhin die geschäftlichen Anforderungen erfüllen.**

### Wie sind die Leistungsunterschiede der Sharing-Verfahren zu verstehen?

Im Experiment mit KAI + HAMi wird nur der GPU-Speicher begrenzt; die Rechenaufgaben mehrerer Modellinstanzen werden vom CUDA-Treiber per Time-Slicing ausgeführt. GPU Fractions nutzt dagegen MPS, damit Rechenaufgaben verschiedener Modelle parallel auf der GPU ausgeführt werden können.

Die Leistungsunterschiede im offiziellen Test ergeben sich daher gemeinsam aus dem GPU-Sharing-Mechanismus, der Ausführungsweise der Berechnungen und der Modell-Bereitstellungskonfiguration.[2][4][5]

Um den zusätzlichen Laufzeitaufwand von HAMi isoliert zu messen, sollte HAMi unter demselben Time-Slicing-Mechanismus mit mehreren direkt in einer nativen GPU-Umgebung ausgeführten Aufgaben verglichen werden. Modell, Ressourcenkonfiguration und Anfragelast müssen dabei konstant bleiben.

Der offizielle Dynamo-Performance-Test zeigt die Gesamtleistung verschiedener Bereitstellungsverfahren. Die Unterschiede beim Durchsatz können nicht vollständig HAMi selbst zugeschrieben werden.[4][6]

### Von der Bereitstellungsdichte zu den Kosten pro Million Tokens

Auch die Kosten müssen im Kontext dieses Anhangs berechnet werden.

Angenommen, ein Unternehmen muss gleichzeitig 16 Modellinstanzen mit derselben Konfiguration wie im Experiment betreiben. Bei einer exklusiven GPU pro Modell wären zwei Server mit jeweils acht GPUs erforderlich. Mit der im Experiment verwendeten Sharing-Bereitstellung lassen sich diese Modelle auf einem einzigen Acht-GPU-Server betreiben.

Für Unternehmen, die viele Modelle langfristig online halten müssen, ergibt sich daraus die Möglichkeit, bei erfüllten Geschäftsanforderungen die Hardwareinvestition zu verringern.

Die Zahl der bereitgestellten Modelle ist jedoch nur eine Dimension der Kostenanalyse. Unternehmen, die kontinuierlich KI-Inferenzdienste anbieten, müssen auch die Kosten pro Million Ausgabe-Tokens betrachten und dabei Serverinvestition, tatsächlichen Token-Durchsatz, Geschäftslast und Servicequalität gemeinsam berücksichtigen.

Bei niedrigen Anfrageraten oder zeitlich versetzten Lastspitzen verschiedener Workloads kann Sharing ungenutzte Kapazität reduzieren.

Mit wachsender Last müssen Teams Durchsatz, Antwortlatenz und Ressourceneinsatz unter Sharing erneut bewerten und entscheiden, ob einzelne Modelle exklusive GPUs oder zusätzliche Rechenkapazität benötigen.

## Was ist in der Produktion außerdem zu beachten?

### Fehlerisolation

Neben Leistung und Kosten muss ein Unternehmen bei mehreren Modellen auf derselben GPU verstehen, wie weit sich ein Fehler einer einzelnen Modellinstanz auswirken kann.

HAMi erhält für jeden Prozess einen eigenen CUDA-Kontext. In den getesteten Fehlerszenarien, darunter illegale GPU-Speicherzugriffe, konnten andere fehlerfreie Prozesse weiterlaufen.

In der für dieses Experiment verwendeten GPU-Fractions-Konfiguration besitzen die Modelle zwar getrennte Ressourcenquoten, sind im Hintergrund jedoch mit demselben MPS-Serviceprozess (MPS Server) verbunden.

Einige schwerwiegende Fehler dieser Art können über den gemeinsamen Dienst andere Modellinstanzen auf derselben GPU beeinträchtigen.[7]

![Fehlertests der HAMi-Community; die Zahlen geben an, wie oft fehlerfreie Prozesse in zwei Durchläufen weiterhin korrekte Ausgaben lieferten; Quelle \[6\]](/images/blog/nvidia-dynamo-gpu-sharing-hami/fault-isolation-en.png "unnumbered-caption")

Weitere Tests der HAMi-Community veranschaulichen das Fehlerverhalten unterschiedlicher Sharing-Verfahren:[6]

Bei einer Überbelegung des GPU-Speichers lieferten die fehlerfreien Prozesse in den Gruppen Native, HAMi und MPS v3 shared in jeweils 2/2 Durchläufen korrekte Ausgaben. Bei illegalen GPU-Speicherschreibzugriffen und dem erzwungenen Beenden eines Prozesses während der Berechnung erreichten Native und HAMi weiterhin 2/2, MPS v3 shared dagegen 0/2.

Das ähnelt einem Verteilerkasten mit einem eigenen Leitungsschutzschalter je Stromkreis: Fällt ein Stromkreis aus, kann der andere weiterarbeiten. Löst dagegen der gemeinsam genutzte Hauptschalter aus, stehen beide still.

Wenn ein Unternehmen in der Produktion Modelle für verschiedene Geschäftsservices auf derselben GPU betreibt, ist die Frage, ob andere Services nach dem Ausfall eines einzelnen Services weiterlaufen können, ein wichtiges Auswahlkriterium für das Sharing-Verfahren.

**Auch die softwarebasierte Fehlerisolation hat Grenzen. Modellreplikate mit Primär- und Bereitschaftsfunktion sollten weiterhin auf verschiedene GPUs oder Knoten verteilt werden. Für Workloads mit strengen Anforderungen an Mandanten- oder Hardwareisolation können zusätzlich MIG oder exklusive GPUs geprüft werden.[7]**

### Ressourcenbeobachtung

Testergebnisse müssen auch in den täglichen Betrieb eingeordnet werden. Sobald mehrere Modelle eine GPU gemeinsam nutzen, müssen Unternehmen und Teams wissen, wie viele GPU-Ressourcen jede Modellinstanz angefordert hat, wie viele sie tatsächlich verwendet und bei welchen Services die Quoten dauerhaft überdimensioniert sind.

HAMi unterstützt die Beobachtung von GPU-Ressourcenquoten und tatsächlicher Nutzung auf Container-Ebene und liefert damit Daten für spätere Ressourcenanpassungen.

Ein Modellservice kann beispielsweise 8 GiB GPU-Speicher anfordern, langfristig aber nur etwa 2 GiB nutzen. Nach Berücksichtigung der Spitzenlast und einer angemessenen betrieblichen Sicherheitsreserve verfügt das Betriebsteam über eine Grundlage, die Quote zu reduzieren und Kapazität für andere Services auf derselben GPU freizugeben.

In einer MPS-Umgebung können manche Monitoring-Werkzeuge die GPU-Nutzung der Client-Prozesse dem gemeinsamen Serviceprozess zurechnen. Für Informationen auf Client-Ebene sind dann entsprechende Werkzeuge und Schnittstellen erforderlich.[8][9]

Auch dies ist ein betrieblicher Zielkonflikt bei der Auswahl eines Sharing-Verfahrens.

## **Geeignete Szenarien und Management für Unternehmen**

**Teams, die mehrere Modellservices in Kubernetes ausführen, deren Ressourcen getrennt begrenzen, die Nutzung unabhängig beobachten und Fehler auf Prozessebene isolieren möchten, können HAMi vorrangig evaluieren.**

Workloads, bei denen eine effiziente parallele Ausführung mehrerer Rechenaufgaben wichtiger ist und der entsprechende Fehlerwirkungsbereich akzeptiert werden kann, können auch MPS-basierte GPU Fractions prüfen.[2][3]

In der hier zitierten Version der offiziellen Dokumentation sind GPU Fractions weiterhin als experimentell gekennzeichnet. Sie benötigen NVIDIA-Treiber r615 oder neuer und setzen KAI-Scheduler- und Node-Agent-Komponenten voraus, die noch nicht in den Upstream übernommene Änderungen enthalten.

Teams sollten die Kompatibilität dieser Komponenten mit ihren bestehenden Clustern umfassend prüfen, bevor sie sie in der Produktion einsetzen.[2][3]

Mit der wachsenden Vielfalt von KI-Anwendungen müssen GPU-Cluster in Unternehmen häufig Online-Inferenz, Modelltraining, Fine-Tuning und Forschungs- oder Entwicklungsversuche gleichzeitig ausführen.

Wie Ressourcen zwischen verschiedenen Workloads verteilt werden, wie kritische Services Prioritätsschutz erhalten und wie die Ressourcennutzung kontinuierlich beobachtet und angepasst wird, sind zentrale Fragen bei einer Bereitstellung in großem Maßstab.

Auf Grundlage des Open-Source-Fundaments von HAMi bietet Dynamia mit Dynamia Enterprise for HAMi zusätzliche Funktionen für das GPU-Ressourcenmanagement in produktiven Unternehmensumgebungen, darunter:

- **Verwaltung von GPU-Ressourcenpools:** Nutzungsbereiche für unterschiedliche Geschäftsbereiche und Teams festlegen.
- **Aufgabenpriorität und Preemption:** Auf unterstützten NVIDIA-GPUs und Softwareversionen die Ressourcennutzung von Aufgaben unterschiedlicher Priorität koordinieren, einschließlich des Anhaltens niedriger priorisierter Aufgaben und ihrer späteren Fortsetzung.
- **Turbo-Betriebsmodus:** Laufzeitoptimierungen für Geschäftsszenarien mit niedrigen Latenzanforderungen bereitstellen.
- **Dynamisches MIG-Management:** Hardwarepartitionen auf unterstützten Geräten und Versionen flexibel verwalten, um unterschiedliche Isolationsanforderungen zu erfüllen.[10]

Von der Quote eines einzelnen Modells bis zu den Nutzungsregeln mehrerer Teams können tatsächliche Nutzung und Serviceleistung als Grundlage für Anpassungen dienen. Mit wachsender Modellzahl können Unternehmen damit Ressourcen und Ausbau planen, sodass geteilte Bereitstellungen das Geschäftswachstum weiterhin unterstützen.

## Fazit

Die Best Practices von NVIDIA Dynamo für GPU-Sharing zeigen das Zusammenspiel von Inferenz-Service-Framework, Inferenz-Engines und GPU-Ressourcenmanagement. Dynamo organisiert Modell-Inferenzdienste; Inferenz-Engines wie vLLM führen Modelle aus und optimieren die Inferenzleistung; HAMi stellt darunter eine feingranulare Zuweisung, Durchsetzung und Beobachtung von GPU-Ressourcen bereit.

Teams, die Multi-Modell-Serviceplattformen aufbauen oder KI-Inferenz in großem Maßstab betreiben, können anhand ihrer Modelleigenschaften, Lastverläufe und Kostenziele sowie des offiziellen NVIDIA-Dynamo-Leitfadens HAMi in realen Geschäftsszenarien weiter validieren. Sie können sich außerdem an Dynamia wenden, um Enterprise-KI-Infrastrukturlösungen für ihre konkreten Anforderungen zu besprechen.

## Quellen

**[1] Offizielle Einführung in NVIDIA Dynamo**

[https://docs.nvidia.com/dynamo/latest/](https://docs.nvidia.com/dynamo/latest/)

**[2] NVIDIA-Dynamo-Verfahren für GPU-Sharing und geeignete Szenarien**

[https://docs.nvidia.com/dynamo/dev/gpu-sharing/overview](https://docs.nvidia.com/dynamo/dev/gpu-sharing/overview)

**[3] NVIDIA-Dynamo-Leitfaden für Kubernetes-GPU-Sharing**

[https://docs.nvidia.com/dynamo/dev/gpu-sharing/set-up-gpu-sharing](https://docs.nvidia.com/dynamo/dev/gpu-sharing/set-up-gpu-sharing)

**[4] NVIDIA-Dynamo-Performance-Auswertung und Anhang zum Gesamtdurchsatz bei gleicher Parallelität je Modell**

[https://docs.nvidia.com/dynamo/many-model-serving/interpreting-gpu-sharing-results#appendix-node-throughput-at-equal-per-model-concurrency](https://docs.nvidia.com/dynamo/many-model-serving/interpreting-gpu-sharing-results#appendix-node-throughput-at-equal-per-model-concurrency)

**[5] Experimentelle NVIDIA-Dynamo-Bereitstellung mit KAI + HAMi**

[https://docs.nvidia.com/dynamo/many-model-serving/deploy-the-kai-ha-mi-experiment](https://docs.nvidia.com/dynamo/many-model-serving/deploy-the-kai-ha-mi-experiment)

**[6] Performance- und Fehlerisolationstests der HAMi-Community**

[https://project-hami.io/docs/userguide/nvidia-device/gpu-sharing-benchmarks](https://project-hami.io/docs/userguide/nvidia-device/gpu-sharing-benchmarks)

**[7] NVIDIA-Dynamo-Tests und Bereitstellungshinweise zur Fehlerisolation**

[https://docs.nvidia.com/dynamo/dev/gpu-sharing/fault-isolation](https://docs.nvidia.com/dynamo/dev/gpu-sharing/fault-isolation)

**[8] HAMi-Beobachtbarkeit und Metriken zur Echtzeitnutzung**

[https://project-hami.io/docs/core-concepts/observability](https://project-hami.io/docs/core-concepts/observability)

[https://project-hami.io/docs/userguide/monitoring/real-time-device-usage](https://project-hami.io/docs/userguide/monitoring/real-time-device-usage)

**[9] NVIDIA-MPS-Werkzeuge und Schnittstellenreferenz**

[https://docs.nvidia.com/deploy/mps/latest/appendix-tools-and-interface-reference.html](https://docs.nvidia.com/deploy/mps/latest/appendix-tools-and-interface-reference.html)

**[10] Dynamia Enterprise for HAMi**

[https://dynamia.ai/zh/products/hami-enterprise](https://dynamia.ai/zh/products/hami-enterprise)
