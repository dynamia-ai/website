---
title: "Eine GPU, zwei KI-Dienste: Wie verändern sich Leistung und Fehlerauswirkungen?"
date: "2026-12-01"
excerpt: "Die HAMi-Community vergleicht native Mehrprozessausführung, HAMi und NVIDIA MPS auf einer NVIDIA A100 und untersucht Inferenzdurchsatz, Fehlerisolierung sowie den Zielkonflikt zwischen gemeinsamer Ausführung und Fehlerauswirkungen."
author: "HAMi Community"
category: "Technical Deep Dive"
coverDisplay: "text"
tags: ["HAMi", "GPU-Sharing", "NVIDIA MPS", "vLLM", "Fehlerisolierung"]
---

Mit der wachsenden Zahl von KI-Anwendungen läuft in einem GPU-Cluster eines Unternehmens selten nur ein einziges Modell.

Eine GPU kann gleichzeitig einen Wissensassistenten, einen Online-Kundendienst und weitere Inferenzaufgaben übernehmen. Wenn mehrere KI-Dienste eine GPU gemeinsam nutzen, lassen sich Leerlauf und ungenutzte Kapazität reduzieren.

Damit entstehen jedoch neue Fragen:

- Wie stark beeinflusst die gemeinsame Nutzung einer GPU die Geschwindigkeit mehrerer KI-Dienste?
- Wie unterscheiden sich verschiedene GPU-Sharing-Verfahren in der Praxis?
- Können die übrigen Dienste normal weiterlaufen, wenn einer von ihnen ausfällt?

Diese Fragen lassen sich nicht allein theoretisch beantworten. Sie müssen praktisch getestet werden.

Die HAMi-Community hat deshalb Leistung und Fehlerisolierung beim GPU-Sharing untersucht. Auf NVIDIA-A100-GPUs wurde Qwen3-4B ausgeführt; verglichen wurden native Ausführung, HAMi und auf NVIDIA MPS basierende Sharing-Verfahren.

Im Mittelpunkt stehen zwei Fragen: **Wie verändert sich die Leistung von KI-Diensten, wenn sie eine GPU teilen? Kann ein anderes Programm auf derselben GPU korrekt weiterlaufen, wenn ein Programm einen schwerwiegenden Fehler auslöst?**

Beginnen wir mit dem Testaufbau.

## Grundbegriffe vor den Tests

Angenommen, auf einer NVIDIA A100 sollen zwei KI-Dienste bereitgestellt werden: Dienst A und Dienst B.

Die Leistungstests vergleichen vier Ausführungsarten:

**1. Native Einzelinstanz: ein Dienst auf einer GPU**

Eine Inferenzinstanz verarbeitet alle Anfragen, ohne zusätzlichen Mechanismus für die Verwaltung des GPU-Sharings.

**2. Native Doppelinstanz: zwei unabhängige Dienste auf einer GPU**

Zwei Inferenzinstanzen laufen gleichzeitig und verarbeiten jeweils einen Teil der Anfragen, ohne HAMi oder MPS.

Auch ohne spezielles Sharing-Werkzeug kann eine NVIDIA-GPU mehrere unabhängige CUDA-Programme ausführen. Die native Doppelinstanz ist daher selbst bereits eine Form der gemeinsamen Nutzung.

**3. HAMi: zwei Dienste mit Ressourcenquoten verwalten**

HAMi weist beiden Diensten jeweils GPU-Ressourcenquoten zu, einschließlich GPU-Speicher und Rechenleistung.

**4. NVIDIA MPS: zwei Dienste über den Multi-Process Service ausführen**

NVIDIA MPS ermöglicht mehreren CUDA-Prozessen, eine GPU über einen gemeinsamen Dienst zu nutzen.

Diese vier Varianten bilden die Hauptvergleichsgruppen.

**Warum werden sowohl eine native Einzelinstanz als auch eine native Doppelinstanz getestet?**

Nur so lässt sich unterscheiden, ob eine Leistungsänderung allein dadurch entsteht, dass zwei unabhängige Dienste auf einer GPU laufen, oder ob sie durch einen Mechanismus zur Verwaltung des GPU-Sharings verursacht wird.

Verarbeitet eine GPU beispielsweise acht gleichzeitige Anfragen, bearbeitet die Einzelinstanz alle acht, während jede der beiden Instanzen vier verarbeitet. HAMi und MPS werden mit der nativen Konfiguration verglichen, die ebenfalls zwei Instanzen ausführt.

„HAMi 50 %“ bedeutet im Folgenden, dass jede Instanz 50 % Rechenleistung und ein Limit von 50 % des GPU-Speichers erhält.

Das Team testete außerdem HAMi ohne Rechenlimit: Die GPU-Speicherquote bleibt bestehen, die Begrenzung der Rechenleistung wird jedoch deaktiviert. Dadurch lassen sich der Verwaltungsaufwand selbst und der Effekt der Rechendrosselung getrennt betrachten.

### Zwei Ausführungsmodi: Graph und Eager

**Zwei weitere Begriffe sind wichtig: Graph und Eager.** Dabei handelt es sich um zwei Arten, wie ein KI-Inferenzprogramm GPU-Arbeit ausführt:

- **Graph (CUDA Graph):** Eine Folge von GPU-Operationen wird vorab aufgezeichnet und anschließend wiederholt abgespielt. Das verringert den CPU-Aufwand für die einzelne Übermittlung jeder Operation.
- **Eager:** Die GPU-Operationen werden während der Programmausführung Schritt für Schritt einzeln übermittelt.

**Warum muss zwischen diesen Modi unterschieden werden?**

Sie beeinflussen nicht nur die Inferenzleistung, sondern auch den tatsächlichen Ausführungspfad des GPU-Sharing-Mechanismus.

In der getesteten HAMi-Version 2.10 wird die Begrenzung der Rechenleistung hauptsächlich beim Start eines GPU-Kernels geprüft. CUDA Graph kann aufgezeichnete Operationen wiedergeben, ohne jeden Kernel erneut durch den normalen Startpfad zu schicken.

Der Pfad für die Rechenbegrenzung ist in Graph und Eager bei dieser Version daher nicht vollständig identisch.

**Das Ergebnis von HAMi 50 % im Graph-Modus darf nicht so verstanden werden, als wäre jede GPU-Operation strikt auf 50 % Rechenleistung begrenzt worden.**

## Test 1: Leistung mit festem Cache

Im ersten Experiment werden die Cache-Bedingungen konstant gehalten, um Einflüsse unterschiedlicher Cache-Nutzung möglichst zu reduzieren.

Bei der Inferenz großer Modelle speichert der GPU-Speicher bereits berechnete Zwischenergebnisse im sogenannten KV-Cache. Das Modell kann diese Ergebnisse bei späteren Anfragen wiederverwenden.

Unterschiedliche Cache-Größen oder Wiederverwendung können einen Leistungsvergleich beeinflussen.

Deshalb wird der KV-Cache in diesem Test auf 6 GiB pro Instanz festgelegt, die Wiederverwendung des Präfix-Caches deaktiviert, die maximale Modelllänge auf 4.096 und die maximale Anzahl von Sequenzen auf 32 gesetzt.

Der Test verwendet eine NVIDIA A100 und Qwen3-4B. Jede GPU verarbeitet gleichzeitig acht Anfragen, und jede Konfiguration wird dreimal getestet.

Für MPS kommt hier die ältere Implementierung MPS v2 zum Einsatz.

![Leistungsvergleich bei festem Cache. Höhere Balken bedeuten mehr erzeugten Text pro Sekunde; die schmalen Linien am Balkenende zeigen die Schwankung über drei Testläufe.](/images/blog/gpu-sharing-performance-fault-isolation/image-01-en.jpg "unnumbered-caption")

### Graph-Modus: Höherer Durchsatz mit MPS

Zunächst betrachten wir den Graph-Modus, in dem aufgezeichnete Rechenoperationen wiedergegeben werden.

Der Test liefert folgende Daten:

| Konfiguration | Ausgabe tokens/s/GPU | TTFT p50 | TTFT p99 | TPOT p50 | TPOT p99 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Native Einzelinstanz | 628.57 ± 0.30 | 335.46 | 678.19 | 11.42 | 12.02 |
| Native Doppelinstanz | 335.51 ± 0.02 | 563.53 | 738.61 | 21.71 | 22.4 |
| HAMi-Doppelinstanz (50 %) | 335.87 ± 0.06 | 558.37 | 729.45 | 21.71 | 22.39 |
| Legacy-MPS-Doppelinstanz | 449.36 ± 13.92 | 413.5 | 538.98 | 16.82 | 17.4 |

Ein Token ist eine Grundeinheit, mit der ein Modell Text verarbeitet und erzeugt. Vereinfacht gesagt bedeutet mehr erzeugter Text pro Zeiteinheit einen höheren Gesamtdurchsatz.

Die native Einzelinstanz erreicht den höchsten Durchsatz; die native Doppelinstanz liegt deutlich darunter.

Das zeigt: Selbst bei gleicher Gesamtzahl von Anfragen kann die Verteilung auf zwei unabhängige KI-Dienste zu einem deutlich anderen Ergebnis führen als die Verarbeitung durch einen einzigen Dienst.

Bei gleicher Instanzzahl liegt HAMi 50 % nahe an der nativen Doppelinstanz, während MPS v2 einen höheren Durchsatz erreicht.

### Eager-Modus: Die Unterschiede werden kleiner

Beim Wechsel in den Eager-Modus, in dem Rechenoperationen einzeln übermittelt werden, verändern sich die Ergebnisse:

| Konfiguration | Ausgabe tokens/s/GPU | TTFT p50 | TTFT p99 | TPOT p50 | TPOT p99 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Native Einzelinstanz | 193.95 ± 1.17 | 331.43 | 722.7 | 40.03 | 40.82 |
| Native Doppelinstanz | 185.80 ± 0.73 | 440.87 | 659.38 | 41.52 | 42.73 |
| HAMi-Doppelinstanz (50 %) | 181.67 ± 1.32 | 426.37 | 671.97 | 42.54 | 43.68 |
| Legacy-MPS-Doppelinstanz | 188.51 ± 0.73 | 311.23 | 500.7 | 41.37 | 42.55 |

Die Abstände zwischen den Doppelinstanz-Konfigurationen sind nun deutlich kleiner. HAMi 50 % liefert etwa 2,2 % weniger Durchsatz als die native Doppelinstanz.

**Das Experiment zeigt, dass die Leistung eines GPU-Sharing-Verfahrens stark vom Ausführungsmodus abhängt. Der Durchsatzvorteil von MPS im Graph-Modus schrumpft im Eager-Modus.**

## Test 2: Eine typischere Umgebung für KI-Dienste

Im ersten Experiment waren die Cache-Bedingungen festgelegt. In einem realen KI-Dienst wird der KV-Cache jedoch normalerweise dynamisch zugewiesen und kann zuvor berechnete Ergebnisse wiederverwenden.

Das Team führte deshalb einen weiteren Leistungstest mit Einstellungen durch, die näher an einer Standardbereitstellung liegen.

vLLM läuft dabei über NVIDIA Dynamo mit den Standard-Cache-Einstellungen; die Zahl gleichzeitiger Anfragen wird variiert.

Die Gesamt-Parallelität pro GPU beträgt 2, 4, 8, 16 und 32.

Parallelität bezeichnet hier vereinfacht die Zahl der Anfragen, die der KI-Dienst gleichzeitig verarbeitet.

Verglichen werden native Einzelinstanz, native Doppelinstanz, HAMi 50 %, HAMi ohne Rechenlimit und GPU Fractioning auf Basis von MPS v3.

![Durchsatz der GPU-Sharing-Konfigurationen bei unterschiedlicher Parallelität. Die horizontale Achse zeigt die gleichzeitig verarbeiteten Anfragen, die vertikale Achse die pro Sekunde erzeugten Token. Jede Linie steht für eine Konfiguration; höher bedeutet mehr Durchsatz.](/images/blog/gpu-sharing-performance-fault-isolation/image-02-en.jpg "unnumbered-caption")

Auch dieser Test umfasst Graph und Eager.

### Graph-Modus: Deutlicherer Durchsatzvorteil für MPS

Über die fünf Parallelitätsstufen erreicht GPU Fractioning auf Basis von MPS v3 etwa 25,14 % bis 37,60 % mehr Durchsatz als die native Doppelinstanz.

HAMi 50 % liegt nahezu auf dem Niveau der nativen Doppelinstanz; die Durchsatzabweichung beträgt −0,66 % bis +2,19 %.

Beide Leistungstests zeigen: **MPS erreicht in Graph-Szenarien einen klaren Durchsatzvorteil.**

Graph reduziert bereits den CPU-Aufwand für die einzelne Übermittlung von Rechenoperationen. Im Test bringt der gemeinsame Ausführungsmechanismus von MPS einen weiteren Leistungsvorteil.

### Eager-Modus: Die Leistungsunterschiede schrumpfen

Im Eager-Modus verändert sich das Bild deutlich.

GPU Fractioning liegt relativ zur nativen Doppelinstanz zwischen −2,91 % und +0,92 % und damit in einem ähnlichen Bereich.

HAMi 50 % liefert etwa 4,46 % bis 7,94 % weniger Durchsatz.

HAMi ohne Rechenlimit liegt rund 3,80 % bis 7,42 % unter der nativen Doppelinstanz.

In diesem Ausführungsmodus verursachen HAMis Verwaltung der GPU-Rechenleistung und der zugehörige Ausführungspfad somit einen messbaren Leistungsaufwand.

### Warum die native Einzelinstanz in manchen Tests besonders gut abschneidet

Im zweiten Experiment ist die native Einzelinstanz im Graph-Modus deutlich schneller als die Doppelinstanz-Konfigurationen.

**Ein Grund dafür ist, dass getrennte Instanzen den Cache nicht so direkt wiederverwenden können wie eine einzelne Instanz.**

Bei geringer Parallelität nutzte die native Einzelinstanz viele zuvor berechnete Ergebnisse erneut. Bei keiner Doppelinstanz-Konfiguration wurde dieselbe Wiederverwendung des Präfix-Caches beobachtet.

Die gleiche Gesamtzahl von Anfragen kann daher ein anderes Cache-Verhalten erzeugen, je nachdem, ob ein Dienst sie verarbeitet oder ob sie auf zwei unabhängige Dienste verteilt werden.

**Deshalb müssen native Einzelinstanz und native Doppelinstanz getrennt betrachtet werden. Ihr Unterschied darf nicht einfach als Leistungsverlust von HAMi oder MPS interpretiert werden.**

Zusammen zeigen die beiden Leistungstests: MPS-basiertes Sharing kann in manchen Graph-Szenarien höheren Durchsatz liefern; HAMi hat im Eager-Modus einen gewissen Leistungsaufwand; Ausführungsmodus und Cache-Bedingungen beeinflussen das Ergebnis wesentlich.

Leistung ist jedoch nicht das einzige Kriterium für eine GPU-Sharing-Technologie.

Kann ein anderes Programm weiterlaufen, wenn ein Programm auf der gemeinsam genutzten GPU einen schwerwiegenden Fehler auslöst?

## Test 3: Fehlerisolierung

Angenommen, eine GPU führt zwei KI-Dienste aus: einen internen Wissensassistenten und einen Online-Kundendienst.

Kann der Kundendienst weiterarbeiten, wenn der Wissensassistent einen schwerwiegenden GPU-Fehler auslöst?

Für ein Unternehmen kann diese Frage wichtiger sein als einige Prozentpunkte Leistungsunterschied.

Das Team führt dafür zwei Programme auf derselben GPU aus. Eines simuliert einen Fehler, das andere rechnet kontinuierlich weiter und prüft, ob seine Ausgaben korrekt bleiben.

Zusätzlich läuft auf einer anderen GPU ein gesundes Kontrollprogramm. So lässt sich erkennen, ob sich der Fehler auf Aufgaben auf anderen GPUs auswirkt.

In diesem Experiment wird HAMi ohne Rechenlimit und mit einer GPU-Speicherquote von 20 GiB pro Instanz verwendet. MPS v3 wird in einer gemeinsamen und einer statisch partitionierten Konfiguration getestet; in der gemeinsamen Konfiguration sind `memacct` und `context-share` aktiviert.

Bei der statischen Partitionierung wird ein Teil der Recheneinheiten einer GPU vorab verschiedenen Programmen zugewiesen. Die Aufteilung von Rechenressourcen bedeutet jedoch nicht automatisch, dass alle hardwarenahen Fehler voneinander isoliert sind.

Das Team simuliert vier Situationen und wiederholt jeden Fehler zweimal:

1. **Übermäßige GPU-Speicheranforderung:** Ein Programm versucht, mehr GPU-Speicher als die sichtbare Kapazität anzufordern.
2. **Unzulässiger Schreibzugriff auf GPU-Speicher:** Ein Programm schreibt an eine GPU-Speicheradresse, auf die es nicht zugreifen darf.
3. **GPU-Trap:** Ein Programm löst eine Ausnahme bei der GPU-Ausführung aus.
4. **SIGKILL während der Berechnung:** Ein Programm wird während der GPU-Berechnung zwangsweise beendet.

### Ergebnisse der Fehlertests

| Fehlertyp | Nativ, mehrere Prozesse | HAMi | MPS v3 gemeinsam | MPS v3 statisch partitioniert |
| --- | ---: | ---: | ---: | ---: |
| Übermäßige GPU-Speicheranforderung | 2/2 | 2/2 | 2/2 | 2/2 |
| Unzulässiger GPU-Speicherzugriff | 2/2 | 2/2 | 0/2 | 0/2 |
| GPU-Trap | 2/2 | 2/2 | 0/2 | 0/2 |
| Erzwungene Prozessbeendigung | 2/2 | 2/2 | 0/2 | 0/2 |

*Hinweis: 2/2 bedeutet, dass das gesunde Programm auf derselben GPU in beiden Durchläufen korrekte Ausgaben lieferte. 0/2 bedeutet, dass es in beiden Durchläufen beeinträchtigt wurde.*

Die Ergebnisse lassen sich in zwei Teile gliedern.

**Fordert ein Programm lediglich mehr GPU-Speicher als erlaubt an, behandeln alle Konfigurationen den Fall erfolgreich; das andere Programm auf derselben GPU bleibt unbeeinträchtigt.**

Bei den drei anderen schwerwiegenden Fehlern zeigt sich ein deutlicher Unterschied:

- Native Mehrprozessausführung: Das andere gesunde Programm auf derselben GPU liefert in allen sechs Durchläufen weiterhin korrekte Ergebnisse.
- HAMi: Das andere gesunde Programm auf derselben GPU liefert in allen sechs Durchläufen weiterhin korrekte Ergebnisse.
- MPS v3 im gemeinsamen Modus: Das andere Programm auf derselben GPU ist in allen sechs Durchläufen betroffen.
- MPS v3 mit statischer Partitionierung: Das andere Programm auf derselben GPU ist ebenfalls in allen sechs Durchläufen betroffen.

Anders formuliert: **HAMi erreicht bei diesen drei schwerwiegenden Fehlertypen 6/6, die getesteten MPS-v3-Konfigurationen dagegen 0/6.**

Auch die native Mehrprozesskonfiguration besteht alle sechs Tests. Das gesunde Kontrollprogramm auf einer anderen GPU bleibt in allen 36 relevanten Beobachtungen normal.

MPS v3 besteht außerdem den entsprechenden Test, wenn ein Client über einen sicheren Beendigungspfad beendet wird.

Die Ergebnisse bedeuten daher weder, dass unter MPS jedes Programmende andere Programme beeinträchtigt, noch, dass MPS unter allen Fehlerbedingungen keine Isolierung bietet.

**Das Experiment zeigt, dass verschiedene Sharing-Mechanismen unter den angegebenen schwerwiegenden GPU-Fehlern unterschiedliche Fehlerauswirkungsbereiche haben können.**

Wenn mehrere Geschäftsbereiche GPUs gemeinsam nutzen, sollten Unternehmen daher neben Ressourcenverteilung und Leistung auch berücksichtigen, ob andere Dienste weiterlaufen können, wenn ein Dienst ausfällt.

## Leistung und Fehlerisolierung abwägen

Kehren wir zum Wissensassistenten und zum Online-Kundendienst zurück.

Wenn beide eine GPU teilen, müssen zwei Fragen getrennt beantwortet werden: **Wie viel Inhalt erzeugen beide Dienste zusammen pro Sekunde, und kann einer weiterarbeiten, wenn der andere ausfällt?**

Die A100-Tests erfassen sowohl den Durchsatz als auch das Verhalten des gesunden Programms auf derselben GPU bei den angegebenen Fehlern.

In den Leistungstests erreicht MPS in Graph-Szenarien einen deutlichen Durchsatzvorteil. Das hängt mit seinem gemeinsamen Ausführungsmechanismus zusammen und zeigt, wie sich GPU-Sharing-Technologien bei der Leistungsoptimierung unterscheiden.

In den Fehlertests beeinträchtigen mehrere schwerwiegende GPU-Fehler bei den getesteten MPS-v3-Konfigurationen ein anderes Programm auf derselben GPU. In den nativen Mehrprozess- und HAMi-Konfigurationen liefern die gesunden Programme dagegen weiterhin korrekte Ergebnisse.

**Das macht einen Zielkonflikt sichtbar, der zwischen der Effizienz gemeinsamer Ausführung und dem Fehlerauswirkungsbereich berücksichtigt werden muss.**

Workloads, bei denen Inferenzdurchsatz im Vordergrund steht und der entsprechende Fehlerauswirkungsbereich akzeptabel ist, können MPS-Sharing gezielt bewerten. Für Workloads, die Ressourcenquoten benötigen und bei den angegebenen Fehlern größeren Wert auf unabhängige Ausführung auf derselben GPU legen, kann der HAMi-Core-Modus geprüft werden.

Beide Ansätze müssen sich nicht gegenseitig ausschließen.

Die HAMi-Community plant, MPS v3 in Version 2.12 zu integrieren. Anwender sollen damit mehr Sharing-Mechanismen erhalten; zugleich sollen Konfiguration und Verwaltung vereinfacht werden.

HAMi-Anwender könnten künftig je nach Workload flexibler zwischen der Effizienz gemeinsamer Ausführung und dem Fehlerauswirkungsbereich wählen.

Das Experiment deckt nur bestimmte Hardware, Modelle, Softwareversionen und Fehlerbedingungen ab. Es zeigt weder, dass MPS in jedem Szenario denselben Leistungsvorteil hat, noch beweist es, dass HAMi alle GPU-Fehler isolieren kann.

**Die Wahl eines GPU-Sharing-Verfahrens muss sich letztlich am realen Workload orientieren und Durchsatz, Latenz, Anforderungen an die Ressourcenverwaltung sowie einen akzeptablen Fehlerauswirkungsbereich gemeinsam berücksichtigen.**

Dieser Artikel basiert auf dem öffentlichen Leistungs- und Fehlerisolierungsbericht der HAMi-Community. Die vollständige Testdokumentation, Konfiguration, Reproduktionsskripte und Rohdaten stehen zur unabhängigen Überprüfung bereit.

> **Weiterführende Informationen:**
>
> - [Vollständiger Testbericht](https://project-hami.io/zh/docs/userguide/nvidia-device/gpu-sharing-benchmarks)
> - [Anleitung zur Reproduktion](https://project-hami.io/zh/docs/next/userguide/nvidia-device/gpu-sharing-reproduction)
> - [GitHub: Testcode und Daten von gpu-sharing-benchmarks](https://github.com/Project-HAMi/gpu-sharing-benchmarks)

Wenn Sie HAMi oder NVIDIA MPS einsetzen oder eine mandantenfähige KI-Plattform aufbauen, können Sie die Tests reproduzieren und Ergebnisse mit anderen GPUs, Modellen und Workloads teilen.

Wir freuen uns auch über Diskussionen:

**Wenn mehrere KI-Dienste auf einer GPU laufen: Ist Ihnen die Rechenleistung wichtiger, oder dass die übrigen Dienste weiterlaufen, wenn einer ausfällt?**

Beteiligen Sie sich an der HAMi-Community und erkunden Sie gemeinsam weitere Möglichkeiten des GPU-Sharings.

*Hinweis: Dieser Artikel wurde von der HAMi-Community auf Grundlage eines öffentlichen Leistungs- und Fehlerisolierungsberichts erstellt. Die Ergebnisse gelten für die getestete Hardware, die Softwareversionen und die Versuchskonfiguration und sind keine allgemeingültige Aussage über alle GPU-Sharing-Verfahren.*
