---
title: "Warum GPU-Auslastung in die Irre führen kann: Von 100 % zu den Kosten pro Million Token"
date: "2026-12-10"
excerpt: "Ausgehend von der Messweise der GPU-Auslastung untersucht dieser Beitrag typische Fehlschlüsse bei hoher Auslastung, Warteschlangen und Ressourcenkonkurrenz. Er zeigt, wie Inferenzmetriken, Ressourcenzuweisung und die Kosten pro Million qualifizierter Ausgabe-Token eine vollständigere Bewertung der GPU-Effizienz ermöglichen."
author: "Jimmy Song"
category: "Technical Deep Dive"
coverDisplay: "text"
tags: ["GPU-Auslastung", "KI-Inferenz", "HAMi", "Token-Kosten", "GPU-Monitoring"]
---

Die GPU-Auslastung gehört im täglichen Betrieb eines GPU-Clusters häufig zu den ersten Kennzahlen, die betrachtet werden. Sie ist leicht verständlich, einfach verfügbar und dient in vielen Monitoring-Dashboards als wichtiger Hinweis auf den Betriebszustand eines Geräts.

Beim Betrieb von KI-Inferenzdiensten können jedoch Situationen wie diese auftreten:

- Die GPU-Auslastung liegt bereits nahe 100 %, trotzdem warten Nutzer länger auf das erste Wort und das Modell erzeugt nicht deutlich mehr Token pro Sekunde.
- Die GPU-Auslastung ist nicht hoch, neue Inferenzanfragen müssen aber weiterhin warten.
- Die Gesamtauslastung des Clusters sieht gut aus, während die Anfragelatenz für einige Nutzer stetig steigt.

Hinter diesen Beobachtungen können Probleme auf unterschiedlichen Ebenen stehen, etwa die GPU-Speicherbandbreite, Warteschlangen oder Ressourcenkonkurrenz. Wer allein anhand der GPU-Auslastung entscheidet, ob genügend Ressourcen vorhanden sind oder der Cluster erweitert werden muss, übersieht leicht den tatsächlichen Leistungsengpass.

Für einen Cluster mit KI-Inferenzdiensten sind in Wirklichkeit drei miteinander verbundene Fragen entscheidend:

- Wie viel Zeit arbeitet die GPU?
- Wie viel nutzbare Inferenzausgabe entsteht in dieser Zeit?
- Wie viele Ressourcen und welche Kosten sind nötig, um diese Ausgabe bereitzustellen?

Die üblicherweise genannte GPU-Auslastung beantwortet vor allem die erste Frage.

Dieser Beitrag beginnt mit der Messweise der GPU-Auslastung und untersucht anschließend anhand praktischer Inferenzszenarien, wie sich die Effizienz von GPU-Ressourcen bewerten lässt und wie Ressourcenteilung, feingranulare Planung und mehrdimensionales Monitoring zu einer sinnvolleren Verwaltung der GPU-Ressourcen im Cluster beitragen können.

## 1. Wie wird die GPU-Auslastung tatsächlich berechnet?

Nehmen wir `nvidia-smi` von NVIDIA als Beispiel. Die dort üblicherweise angezeigte Kennzahl GPU-Util wird über die NVML (NVIDIA Management Library) des Treibers ermittelt.

Laut NVML-Definition bezeichnet die GPU-Auslastung den Zeitanteil im jüngsten Abtastfenster, in dem mindestens ein GPU-Kernel ausgeführt wurde.

Ein Kernel lässt sich vereinfacht als ein Rechenprogramm verstehen, das zur Ausführung an die GPU übergeben wird.

Angenommen, ein Abtastfenster dauert eine Sekunde und während 0,8 Sekunden wird mindestens ein Kernel ausgeführt. Dann beträgt die GPU-Auslastung 80 %. Selbst wenn mehrere Kernel gleichzeitig ausgeführt werden, wird dieser Zeitraum nur einmal gezählt.

Je nach Gerätemodell liegt das NVML-Abtastfenster üblicherweise zwischen 1/6 Sekunde und einer Sekunde.

![Wie ein Abtastfenster kontinuierliche oder zeitweise GPU-Aktivität in einen Prozentwert umwandelt](/images/blog/gpu-utilization-cost-per-million-tokens/util-sampling-window-de.png "unnumbered-caption")

Das bedeutet auch: Selbst wenn ein Kernel nur einen Teil der Recheneinheiten der GPU nutzt, kann GPU-Util 100 % erreichen oder sich diesem Wert annähern, sofern der Kernel während des gesamten Abtastfensters läuft.

Ein GPU-Util-Wert von 100 % bedeutet daher nicht automatisch, dass:

- alle Recheneinheiten der GPU vollständig arbeiten;
- die GPU ihre theoretische Rechenleistungsgrenze erreicht hat;
- die GPU-Speicherbandbreite vollständig genutzt wird; oder
- der aktuelle Inferenzdienst seinen maximalen Durchsatz erreicht hat.

Die Abtastung des Geräts unterscheidet sich zudem von der Erfassung und Aggregation in einem Monitoring-System. Ein Minutenmittelwert kann vollkommen stabil aussehen, während auf kürzeren Zeitskalen dennoch Ressourcenkonkurrenz und Anfragelatenzen auftreten.

### Welche weiteren GPU-Metriken sind wichtig?

Wer NVIDIA-GPUs mit DCGM Exporter überwacht, kann die folgenden Metriken heranziehen, um den Betriebszustand des Geräts genauer zu analysieren:

| Metrik | Was sie hauptsächlich abbildet |
| --- | --- |
| GPU-Util | Zeitanteil, in dem die GPU einen Kernel ausführt |
| SM-Aktivität | Durchschnittlicher Zeitanteil, in dem auf den SMs der GPU aktive Warps vorhanden sind |
| Speicher-I/O-Aktivität | Anteil der Taktzyklen mit Datenübertragung an der Speicherschnittstelle |
| GPU-Speicher-I/O-Rate | Rate, mit der die GPU tatsächlich Daten im GPU-Speicher liest und schreibt |
| Belegter GPU-Speicher | Umfang des verwendeten GPU-Speichers |

Ein SM, also ein Streaming Multiprocessor, ist eine Hardwareeinheit der GPU, die parallele Berechnungen ausführt.

Die Aktivität der GPU-Speicherschnittstelle darf nicht unmittelbar mit der tatsächlichen Auslastung der Speicherbandbreite gleichgesetzt werden. Um festzustellen, ob sich die Speicherbandbreite ihrer Leistungsgrenze nähert, müssen die gemessenen Lese- und Schreibraten zusätzlich mit dem Bandbreiten-Basiswert des Geräts verglichen werden.

Diese Metriken beschreiben den GPU-Zustand aus den Perspektiven Rechenaktivität, Datenübertragung und Ressourcenkapazität. Erst gemeinsam vermitteln sie ein umfassenderes Bild von der tatsächlichen Nutzung der GPU-Ressourcen.

[NVIDIA-NVML-Definition der Auslastung](https://docs.nvidia.com/deploy/archive/R515/nvml-api/structnvmlUtilization__t.html) · [NVIDIA-DCGM-Leistungsmetriken](https://docs.nvidia.com/datacenter/dcgm/latest/learn/modules/profiling.html)

## 2. Wann vermittelt die Auslastung ein falsches Bild?

In der KI-Inferenz hängt die Effizienz eines Modells unter anderem von Rechenleistung, GPU-Speicherkapazität, Speicherbandbreite, Anfrageparallelität und Inferenz-Engine ab.

Betrachten wir drei typische Situationen.

### 1. Die GPU-Auslastung ist hoch, aber die Token-Ausgabe steigt nicht

Während der Decode-Phase, in der ein großes Sprachmodell schrittweise Token erzeugt, müssen Modellgewichte und Kontext-Cache üblicherweise wiederholt gelesen werden.

In manchen Inferenzszenarien, insbesondere wenn die GPU-Speicherbandbreite zum wichtigsten Engpass wird, kann die Geschwindigkeit der Token-Erzeugung begrenzt bleiben, obwohl die GPU durchgehend aktiv ist.

GPU-Util kann dann dauerhaft hoch sein, ohne dass der Inferenzdurchsatz entsprechend steigt.

Bei der Fehlersuche helfen der Lese- und Schreibdurchsatz des GPU-Speichers, die SM-Aktivität und die Zahl der ausgegebenen Token pro Sekunde, den Leistungsengpass des aktuellen Workloads genauer einzugrenzen.

### 2. Die GPU-Auslastung ist niedrig, neue Anfragen warten jedoch

Bei Inferenz mit langen Kontexten verwendet das Modell einen KV-Cache, um die Key- und Value-Informationen früherer Token zu speichern. Mit wachsender Kontextlänge und steigender Zahl gleichzeitiger Anfragen nimmt auch der Bedarf an GPU-Speicher für den KV-Cache zu.

Wenn nicht genügend KV-Cache-Speicher verfügbar ist, kann die Inferenz-Engine die Zahl der gleichzeitig verarbeiteten Anfragen begrenzen. Neue Anfragen landen dann in einer Warteschlange.

Auch CPU-Tokenisierung, Datenvorbereitung und andere Verarbeitungsschritte können die Inferenzeffizienz begrenzen.

In dieser Situation liefern Wartezeit, KV-Cache-Auslastung und Time to First Token häufig direktere Hinweise für die Diagnose.

GPU-Leerlauf in einer nachfrageschwachen Phase kann selbstverständlich eine normale Kapazitätsreserve sein. Ob sich solche Ressourcen zusätzlich teilen oder zurückgewinnen lassen, muss auch anhand des Lastverhaltens zu Spitzenzeiten beurteilt werden.

### 3. Die Mittelwerte sehen gut aus, doch bei einzelnen Diensten steigt die Latenz

Wenn mehrere Inferenzdienste dieselbe GPU nutzen, können unterschiedliche Workloads gleichzeitig auf Recheneinheiten, GPU-Speicherbandbreite und andere Hardwareressourcen zugreifen.

Selbst wenn die Auslastung der gesamten GPU stabil bleibt, kann sich die tatsächliche Leistung einzelner Dienste deutlich unterscheiden. So kann etwa die Token-Ausgaberate eines Modells schwanken, wenn sich die Last eines anderen Modells ändert.

In einer gemeinsam genutzten GPU-Umgebung sollte deshalb neben dem Gesamtzustand des Geräts auch die Leistung einzelner Modelle, Mandanten und Dienstreplikate beobachtet werden.

Zwei Inferenzmetriken sind dabei besonders wichtig:

- **TTFT (Time to First Token):** die Zeit zwischen dem Absenden einer Anfrage und dem Empfang des ersten Ausgabe-Tokens.
- **ITL (Inter-Token Latency):** der Zeitabstand zwischen zwei aufeinanderfolgenden Ausgabe-Token.

Perzentile wie P95 können zeigen, ob langsamere Anfragen durch Ressourcenkonkurrenz beeinträchtigt werden. In Verbindung mit den Monitoring-Daten der zugehörigen GPU lässt sich das Problem anschließend genauer lokalisieren.

## 3. Auf welcher Ebene kann HAMi die Effizienz verbessern?

Angenommen, in einem Cluster laufen zwei Modelldienste mit relativ geringem Datenverkehr. Da die Plattform ganze GPUs zuweist, belegt jeder Dienst eine eigene GPU.

Wenn die Gewichte und Caches beider Modelle gemeinsam in den Speicher einer GPU passen und die Spitzenlast nach der Zusammenlegung weiterhin die Leistungsanforderungen beider Dienste erfüllt, kommen diese Dienste für eine gemeinsame GPU-Nutzung infrage.

In einer Hardwareumgebung mit den erforderlichen Sharing-Funktionen kann Kubernetes mithilfe von HAMi den Workloads entsprechend ihrem tatsächlichen Bedarf GPU-Speicher und Rechenanteile zuweisen. Geeignete Workloads lassen sich dadurch auf derselben GPU bereitstellen.

Die zuvor separat belegte zweite GPU kann dann für andere Modelle oder Entwicklungsaufgaben verwendet werden. Wenn die Clusterkapazität es zulässt, kann gegebenenfalls auch ein Knoten herunter skaliert werden.

Dieser Vorgang verbessert vor allem die Effizienz der Ressourcenzuweisung auf Clusterebene. Die tatsächliche Inferenzleistung nach der Zusammenlegung muss weiterhin durch Anwendungsmonitoring und Lasttests geprüft werden.

Für eine umfassendere Bewertung der Ressourcenteilung lässt sich das Monitoring eines GPU-Inferenzdienstes in drei Ebenen gliedern.

![Geräte-, Ressourcenzuweisungs- und Inferenzanwendungsmetriken gemeinsam betrachten](/images/blog/gpu-utilization-cost-per-million-tokens/metric-layers-de.png "unnumbered-caption")

**Geräteebene: Wie arbeitet die GPU tatsächlich?**

Werkzeuge wie DCGM Exporter liefern Gerätekennzahlen wie GPU-Auslastung, SM-Aktivität, Speicherbelegung, Leistungsaufnahme und Temperatur. Damit wird der Zustand der zugrunde liegenden Hardware sichtbar.

**Ressourcenzuweisungsebene: Wie werden GPU-Ressourcen verteilt?**

Ressourcenverwaltungskomponenten wie HAMi zeigen die Speicher- und Rechenanteile verschiedener Workloads sowie die gemeinsame Nutzung einer einzelnen GPU. So wird erkennbar, wie Ressourcen im Cluster zugewiesen und verwendet werden.

**Inferenzanwendungsebene: Welchen Dienst erhalten die Nutzer tatsächlich?**

Metriken von Inferenz-Engines wie vLLM zeigen Warteschlangen, Token-Durchsatz, Time to First Token, Inter-Token Latency und KV-Cache-Auslastung. Damit lässt sich das tatsächliche Dienstverhalten bewerten.

Prometheus, Grafana und ähnliche Monitoring-Werkzeuge können diese drei Ebenen anhand von Kennungen wie GPU UUID, Pod und Namespace in einem gemeinsamen Zeitfenster miteinander verknüpfen.

Nachdem zwei Modelldienste auf derselben GPU bereitgestellt wurden, kann beispielsweise geprüft werden, ob:

- die zuvor belegte GPU-Ressource tatsächlich freigegeben wurde;
- auf der gemeinsam genutzten GPU deutliche Konkurrenz um Speicherbandbreite oder Rechenressourcen auftritt;
- Durchsatz oder Tail-Latenz eines der beiden Modelle beeinträchtigt werden; und
- die Dienstleistung bei überlappenden Lastspitzen weiterhin die Anforderungen erfüllt.

Batching-Effizienz, KV-Cache-Verwaltung, Anfrage-Routing und ähnliche Aspekte müssen weiterhin mit den Funktionen der Inferenz-Engine und der Dienstebene optimiert werden.

In der Produktion müssen GPU-Ressourcenverwaltung und die Optimierung des Inferenzdienstes zusammenspielen, damit sich die gesamte Ressourceneffizienz des Clusters genauer bewerten und verbessern lässt.

[HAMi-Community-Lab: vLLM auf einer gemeinsam genutzten GPU ausführen](https://project-hami.io/tutorials/labs/hami-vllm) · [vLLM-Metriken für den Produktionsbetrieb](https://docs.vllm.ai/en/latest/usage/metrics/)

## 4. Von der GPU-Auslastung zu den Kosten pro Million Token

Bei einem Online-KI-Inferenzdienst kann eine höhere Effizienz der GPU-Ressourcen letztlich zu einem von zwei Ergebnissen führen:

Mit demselben GPU-Einsatz werden mehr Token geliefert, die die Dienstanforderungen erfüllen, oder dieselbe Dienstleistung wird mit weniger GPU-Ressourcen aufrechterhalten.

Zusätzlich zur GPU-Auslastung können wir daher eine Kennzahl verwenden, die näher an der tatsächlichen Ausgabe des Inferenzdienstes liegt: **GPU-Kosten pro Million qualifizierter Ausgabe-Token.**

Sie wird wie folgt berechnet:

**GPU-Kosten pro Million qualifizierter Ausgabe-Token = GPU-Kosten des Dienstes im selben Zeitraum ÷ Zahl der qualifizierten Ausgabe-Token × 1.000.000**

Ein „qualifiziertes Ausgabe-Token“ kann hier als Ausgabe-Token definiert werden, das dem Nutzer im Rahmen einer erfolgreich abgeschlossenen Anfrage bereitgestellt wird, die zugleich das vereinbarte Latenzziel erfüllt.

GPU-Aufwand für fehlgeschlagene Anfragen, Wiederholungen und nicht wirksam ausgelieferte Anfragen muss weiterhin in die Kosten einfließen. Auch ungenutzte Ressourcen und für Lastspitzen reservierte Kapazität sind einzubeziehen, solange dadurch Kosten entstehen.

Ein hypothetisches Beispiel:

Jede GPU kostet 3 US-Dollar pro Stunde. Liefern zwei GPUs in einer Stunde zwei Millionen qualifizierte Ausgabe-Token, betragen die GPU-Kosten 3 US-Dollar pro Million Token.

Wenn durch Sharing nur noch eine GPU benötigt wird und diese in einer Stunde weiterhin zwei Millionen qualifizierte Token liefert, sinken die Kosten auf 1,50 US-Dollar pro Million.

Führt Ressourcenkonkurrenz jedoch dazu, dass nur 800.000 Token aus rechtzeitig abgeschlossenen Anfragen stammen, steigen die Kosten auf 3,75 US-Dollar pro Million.

Obwohl in beiden Fällen eine GPU eingespart wird, hängt das Ergebnis davon ab, wie viel qualifizierte Ausgabe nach der Zusammenlegung noch bereitgestellt wird.

### Wie lassen sich verschiedene Ansätze genauer vergleichen?

Damit Testergebnisse vergleichbar bleiben, sollten bei der Bewertung verschiedener Ressourcenzuweisungen die folgenden Bedingungen möglichst gleich sein:

- Modell und Anforderungen an die Ausgabequalität;
- Anfrageverkehr und Merkmale der gleichzeitigen Last;
- Längenverteilung der Eingabe- und Ausgabe-Token;
- Anforderungen an TTFT, ITL und Fehlerrate; und
- GPU-Kosten sowie die Methode zur Verteilung der Kosten gemeinsam genutzter Ressourcen.

Auch Eingabe-Token verbrauchen Rechenressourcen und müssen deshalb erfasst werden. Wenn ein Unternehmen Eingabe- und Ausgabe-Token getrennt berechnet, können die entsprechenden Kennzahlen separat ausgewiesen und die Kostenverteilung ausdrücklich festgelegt werden.

In einer Cloud-Umgebung sinkt die tatsächliche Rechnung üblicherweise nicht, solange der Knoten nach Freigabe der GPU weiterläuft. Die Kosten gehen möglicherweise erst zurück, wenn der Knoten herunterskaliert oder beendet wird.

In einem eigenen GPU-Cluster können freigegebene Ressourcen stattdessen andere Workloads aufnehmen, die Dienstkapazität der vorhandenen Infrastruktur erhöhen oder die Anschaffung weiterer GPUs zumindest hinauszögern.

Eine vollständige Berechnung der Kosten eines Inferenzdienstes sollte außerdem CPU, Host, Netzwerk, Betrieb und weitere damit verbundene Aufwände berücksichtigen.

## 5. Zusammenfassung

Die GPU-Auslastung ist eine wichtige Kennzahl für den Betriebszustand des Geräts. In der KI-Inferenz müssen jedoch auch Ressourcenzuweisung, Modellverhalten und tatsächliche Dienstqualität berücksichtigt werden, um die Effizienz der GPU-Ressourcen umfassender zu beurteilen.

GPU-Util zeigt die Aktivitätszeit des Geräts. Die Zuweisungsperspektive von HAMi hilft, zusammenlegbare Workloads zu erkennen. Inferenzmetriken prüfen die Nutzererfahrung, und die Kosten pro Million qualifizierter Ausgabe-Token bewerten schließlich das Ergebnis.

Bei einem Online-Modelldienst besteht das Ziel darin, unter Einhaltung der Anforderungen an Latenz, Erfolgsrate und Qualität die Zahl der qualifizierten Token pro eingesetztem Dollar zu maximieren.
