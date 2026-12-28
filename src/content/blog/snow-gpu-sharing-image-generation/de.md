---
title: "200 Millionen Nutzer weltweit: Wie SNOW mit 1.000 GPUs siebenfachen Traffic bewältigte"
date: "2026-12-25"
excerpt: "SNOW nutzt mit HAMi dieselbe GPU für Feinabstimmung und Inferenz. Mit vorausschauendem Autoscaling über KEDA und zusätzlicher Cloud-Kapazität bewältigte SNOW bei ausgelastetem lokalem Cluster das Siebenfache des üblichen Traffics."
author: "Dynamia"
category: "Case Study"
coverDisplay: "text"
tags: ["SNOW","HAMi","KEDA","GPU-Sharing","KI-Bildanwendungen"]
---

Im November 2026 aktualisierte SNOW Corp., ein Unternehmen des südkoreanischen NAVER-Konzerns, seine drei Foto- und Video-Apps SNOW, B612 und EPIK. Die Funktion „AI Flash“ in B612 erhielt zwei neue Effekte, Soft und G7.

Anbieter von KI-Bildanwendungen können neue Funktionen im Voraus planen. Welcher Filter plötzlich beliebt wird und wie viele Menschen ihn in kurzer Zeit ausprobieren werden, lässt sich deutlich schwerer vorhersehen.

**Wie viel Rechenleistung sollte ein Unternehmen vorhalten, um plötzliche Lastspitzen aufzufangen und die laufenden Kosten im Griff zu behalten?**

Ende März 2025 erhielt GPT-4o eine integrierte Bildgenerierung. Bilder im Ghibli-Stil verbreiteten sich schnell in den sozialen Medien. Anfang April gab SNOW einen KI-Filter im japanischen Animationsstil in den Apps SNOW und EPIK für kostenlose Nutzer in begrenztem Umfang frei.

Der Trend stellte SNOWs Infrastruktur bald auf die Probe. An einem Samstagmorgen **verdreifachte sich der Traffic innerhalb von nur drei Stunden.**

Zunächst konnte die automatische Skalierung die zusätzlichen Anfragen auffangen. Als immer mehr Bildgenerierungsaufträge eintrafen, erreichte der lokale GPU-Cluster seine Kapazitätsgrenze. Ein Teil der Anfragen wurde daraufhin gedrosselt.

SNOW betreibt einen Cluster mit mehr als 1.000 NVIDIA A100 GPUs. Darauf laufen über 400 Modelle und mehr als 1.200 KI-Workflows. Über die drei Apps stellt der Cluster mehr als 200 Millionen Nutzern weltweit generative KI-Funktionen zur Verfügung.

**Wie schaffte es SNOW, beim bereits ausgelasteten lokalen Cluster das Siebenfache des üblichen Traffics zu bewältigen?**

Die Antwort beginnt bei der Frage, was im Hintergrund passiert, wenn jemand auf „Generieren“ tippt.

![Die drei Apps SNOW, EPIK und B612 sowie der Ablauf eines personalisierten Filters mit Feinabstimmung und Inferenz auf derselben GPU](/images/blog/snow-gpu-sharing-image-generation/snow-hami-workflow-en.png "no-caption")

## Wie viel Rechenleistung braucht ein Tipp auf „Generieren“?

Welche Berechnungen nach einem Tipp auf „Generieren“ nötig sind, hängt vom gewählten Filter ab.

Einige Filter in SNOWs Apps erzeugen Bilder, indem sie mit einem vorhandenen Modell eine Inferenz ausführen. Manche personalisierte Filter stimmen das Modell zunächst anhand der hochgeladenen Fotos auf die Merkmale der Person ab. Das feinabgestimmte Modell erzeugt anschließend eine Reihe von Bildern.

Die beiden Aufgabenarten brauchen unterschiedlich viel GPU-Rechenleistung und -Speicher und belegen die GPU unterschiedlich lange. Selbst bei konstanter Gesamtzahl der Anfragen pro Minute kann sich also ändern, wie viele GPUs jeder Dienst braucht, wenn sich die Vorlieben für Filter verschieben.

Anfangs stellte SNOW seine Dienste mit Docker bereit. Das Betriebsteam schätzte die Last und wies den Diensten die GPUs auf jedem Server manuell zu.

**Bei wechselnden Vorlieben kam die manuelle Zuteilung schwer hinterher.** Verlor ein Filter an Beliebtheit, blieben die dafür vorgesehenen GPUs nach und nach ungenutzt, während sich für einen anderen Filter womöglich bereits Anfragen stauten. Das Betriebsteam musste die freien GPUs von Hand umverteilen.

Selbst wenn rechtzeitig GPUs verfügbar waren, brauchten neue Dienstinstanzen etwa 60 Sekunden, bis ihre Modelle aufgewärmt waren. Wurde erst bei einem Rückstau skaliert, mussten die bisherigen Instanzen die neuen Anfragen noch eine weitere Minute lang bearbeiten.

## Mit HAMi teilen sich Training und Inferenz eine GPU

Wie viel zusätzliche Cloud-Rechenleistung zur Spitzenzeit nötig ist, hängt direkt davon ab, wie viele Anfragen der lokale Cluster verarbeiten kann.

### Wenn eine GPU genügt, warum zwei anfordern?

Bei den personalisierten Filtern von SNOW stimmt der Trainingscontainer beispielsweise zuerst das Modell anhand der hochgeladenen Fotos fein ab. Anschließend erzeugt der Inferenzcontainer mit diesem Modell eine Reihe von Bildern. Die Schritte laufen nacheinander, sodass eine GPU ausreicht.

Bei der Migration auf Kubernetes brachte SNOW die beiden Container in demselben Pod unter. Im Bereitstellungsbeispiel des SNOW-Teams steht sowohl beim Trainings- als auch beim Inferenzcontainer `nvidia.com/gpu: 1`. Somit fordert jeder Container eine GPU an.

**Feinabstimmung und Inferenz laufen nacheinander. Der Scheduler muss jedoch beide Ressourcenanforderungen gleichzeitig erfüllen, bevor der Pod startet.**

Bei der damaligen Zuteilung ganzer GPUs musste der Scheduler zwei freie GPUs auf demselben Server finden, um diese Instanz bereitzustellen.

![SNOWs Workflow für Feinabstimmung und Inferenz und die Konfiguration der Zuteilung ganzer GPUs](/images/blog/snow-gpu-sharing-image-generation/snow-training-inference-en.png "unnumbered-caption")

### Geringerer Migrationsaufwand ohne Änderungen am Anwendungscode

Bei der Zuteilung ganzer GPUs hätte jede Instanz eine zusätzliche GPU belegt. Um Feinabstimmung und Inferenz unter dieser Vorgabe weiterhin auf einer GPU auszuführen, hätte SNOW den Anwendungscode weitgehend umbauen müssen.

**Um das Problem zu lösen, führte SNOW HAMi ein, ein von Dynamia gestartetes und betreutes Open-Source-Projekt der CNCF.**

HAMi kann parallel zum nativen Kubernetes-Scheduler kube-scheduler arbeiten. Wenn ein Pod eine GPU gemeinsam nutzen soll, wählt HAMi anhand der Container-Anforderungen und der freien Ressourcen je GPU einen passenden Knoten und eine physische GPU aus. Danach erzeugt es die entsprechende Gerätekonfiguration.

SNOW installierte HAMi mit Helm und konfigurierte den GPU-Bedarf beider Container im Helm-Chart des Dienstes. **Durch HAMis GPU-Virtualisierung können beide Anforderungen derselben physischen GPU zugeordnet werden.**

Nach dem Start stimmt der Trainingscontainer das Modell auf dieser GPU fein ab. Anschließend erzeugt der Inferenzcontainer dort die Bilder. SNOW behielt seinen bisherigen Workflow bei, ohne den Anwendungscode zu ändern.

![Im linken Diagramm werden die GPU-Anforderungen beider Container derselben physischen GPU A zugeordnet](/images/blog/snow-gpu-sharing-image-generation/hami-gpu-allocation.png "unnumbered-caption")

### Mit einzelnen freien GPUs auf mehreren Servern skalieren

**Im Vergleich zur Zuteilung ganzer GPUs sank der Bedarf bei diesem Workflow pro Instanz von zwei physischen GPUs auf eine, also um 50 %.**

Angenommen, auf zwei Servern ist jeweils eine GPU frei und auch die übrigen Ressourcen reichen aus. Bei der bisherigen Zuteilung lagen die GPUs auf verschiedenen Servern und konnten die Anforderung desselben Pods nicht gemeinsam erfüllen. Mit HAMi lässt sich auf jedem der beiden Server eine zusätzliche Instanz starten.

Beim Autoscaling von SNOW passt Kubernetes die Zahl der Dienstreplikate anhand der von KEDA bereitgestellten Lastmetriken an. Benötigt ein beliebter Filter mehr Instanzen, übernehmen die neuen Pods die Einstellungen für GPU-Sharing aus der Bereitstellungsvorlage.

HAMi weist den neuen Instanzen entsprechend den freien Knotenressourcen GPUs zu. Das Betriebsteam muss Geräte nicht mehr Server für Server binden. Auch einzelne freie GPUs auf verschiedenen Knoten können zusätzliche Anfragen bearbeiten. Dadurch fällt die Ressourcenfragmentierung beim Skalieren weniger ins Gewicht.

## Siebenfachen Traffic bewältigen und im Alltag weniger Kapazität ungenutzt lassen

An jenem Samstagmorgen fing SNOW die erste Welle mit der automatischen Skalierung im lokalen Cluster auf. Als die lokalen GPUs nach und nach ausgelastet waren, weitete das Team den Bildgenerierungsdienst auf die Cloud aus. Lokale und Cloud-Instanzen arbeiteten die Aufträge aus der Warteschlange gemeinsam ab.

Der Dienst blieb während der Erweiterung verfügbar. **Auf dem Höhepunkt verarbeitete SNOW das Siebenfache des üblichen Traffics.**

Nach Angaben von SNOW sank mit dem vorausschauenden Autoscaling **die durchschnittliche GPU-Nutzungsdauer je Produktivcluster um 55 %**. In Spitzenzeiten gingen **die nutzerseitigen Fehler durch GPU-Kapazitätsengpässe um 85 % zurück**.

![Entwicklung des Traffics, als der Filter im Ghibli-Stil viral ging](/images/blog/snow-gpu-sharing-image-generation/snow-traffic-spike-en.png "unnumbered-caption")

### Rechenleistung vor Ort und in der Cloud nach Bedarf einsetzen

Auf der KubeCon + CloudNativeCon Japan 2026 stellten Jeonghyun Kim, KI-Ingenieur bei SNOW, und Reza Jelveh von Dynamia vor, wie SNOW seinen GPU-Cluster betreibt.

SNOW betreibt Kubernetes-Cluster in zwei lokalen Regionen und koordiniert die GPU-Zuteilung auf den Servern. Bei Workflows, die mit der Feinabstimmung beginnen und danach Inferenz ausführen, lässt das Team mit HAMi zwei Container eine physische GPU teilen.

### Skalieren, bevor sich Aufträge stauen

Lässt sich an der GPU-Auslastung erkennen, wann zusätzliche Instanzen nötig sind? SNOW stellte fest, dass Filter unterschiedlich viel Rechenarbeit leisten und unterschiedlich lange dafür brauchen. Selbst bei ähnlicher GPU-Auslastung können zwei Dienste sehr unterschiedlich viele weitere Aufträge annehmen.

SNOW verteilt die Bildgenerierungsaufträge über RabbitMQ. Die Programme, die Aufträge aus der Warteschlange übernehmen, heißen Consumer. Sind alle Aufträge abgeholt, wartet dort zwar kein Auftrag mehr. Die Consumer können aber noch mit den zuvor übernommenen Anfragen beschäftigt sein.

SNOW misst die Auslastung anhand des Verhältnisses von übernommenen, aber noch nicht als erledigt bestätigten Aufträgen zu aktiven Consumern. Die Autoscaling-Komponente KEDA stellt Kubernetes diese Metrik bereit.

**Überschreitet der Wert einen festgelegten Grenzwert, startet das System neue Instanzen, auch wenn noch kein Auftrag in der Warteschlange liegt. So bleibt Zeit zum Aufwärmen der Modelle.**

Sinkt der Traffic, behält die Plattform zunächst die bereits aufgewärmten Instanzen bei. Erst bei einem anhaltenden Rückgang der Anfragen fährt sie die Zahl der Instanzen schrittweise herunter und gibt GPUs für andere Workflows frei.

![GPU-Zuteilung und Traffic vor und nach dem Aktivieren der automatischen Skalierung](/images/blog/snow-gpu-sharing-image-generation/snow-proactive-autoscaling-en.png "unnumbered-caption")

### Bei ausgelasteten lokalen GPUs übernehmen Cloud-Instanzen

Erreichen die lokalen Cluster ihre Kapazitätsgrenze, kann SNOW den Dienst auf zwei zusätzliche Cloud-Regionen ausweiten.

Das Team verwaltet die Bereitstellung aller Cluster gemeinsam per GitOps. Lokal und in der Cloud verwendet es dasselbe Helm-Chart. Mit regionalen Umgebungsparametern lässt sich der identische Bildgenerierungsdienst in der Cloud bereitstellen.

**Lokale und Cloud-Instanzen greifen auf dieselbe RabbitMQ-Warteschlange zu.** Cloud-Instanzen übernehmen Aufträge direkt nach dem Aufwärmen. Auch Anfragen, die vor dem Hochskalieren abgeschickt wurden, können sie übernehmen, solange noch keine andere Instanz den Auftrag abgeholt hat.

## Wie können KI-Bildanbieter GPU-Sharing und Scheduling bewerten?

SNOWs GPU-Cluster zeigt einen Ansatz, den andere Unternehmen erproben können. Anhand des Workflows eines Filters lässt sich zunächst bestimmen, wie viel Rechenleistung eine einzelne Instanz benötigt. Anhand der gemessenen Last lässt sich anschließend entscheiden, ab wann und um wie viele Instanzen skaliert werden soll.

Wie viele GPUs eine Instanz anfordert, bestimmt unmittelbar, welche Knoten beim Skalieren zur Verfügung stehen. Indem Feinabstimmung und Inferenz bei SNOWs personalisierten Filtern nacheinander auf derselben GPU laufen, steht auch auf einem Knoten mit nur einer freien GPU Platz für eine weitere Instanz zur Verfügung.

Mit dem vorhandenen Cluster und der tatsächlichen Betriebslast können Unternehmen drei Fragen untersuchen.

**1. Welche Workflows eignen sich für GPU-Sharing?**

Dazu die Abfolge von Modellfeinabstimmung und Bildgenerierung sowie den Bedarf an GPU-Speicher und Rechenleistung erfassen. Dann prüfen, ob die Bildgenerierung schnell und stabil genug bleibt, wenn mehrere Container eine GPU teilen.

**2. Wie viele Anfragen kann der vorhandene Cluster bei Spitzenlast bearbeiten?**

Dazu die Verteilung freier GPUs und die Aufwärmzeit der Modelle berücksichtigen. Anschließend vergleichen, wie viele Instanzen sich bei den verschiedenen Zuteilungsverfahren ergänzen lassen und wie viele Anfragen pro Minute sie innerhalb der vorgegebenen Latenz bearbeiten.

**3. Wie hoch sind die Rechenkosten je 1.000 Bilder?**

Für die Tests dasselbe Modell, dieselbe Auflösung und dieselben Generierungsparameter verwenden und prüfen, ob Bildqualität, Erfolgsquote und Latenz die Ziele erfüllen. Danach die dem Dienst zugeordneten lokalen GPU-Kosten und die Cloud-GPU-Kosten des Testzeitraums addieren. Die Summe durch die Zahl der erfolgreich erzeugten Bilder im selben Zeitraum teilen und mit 1.000 multiplizieren.

**SNOWs Beispiel zeigt, welchen Nutzen HAMi für einen konkreten Unternehmens-Workflow hat.**

Das Team hinterlegte die Regeln zum GPU-Sharing in der Bereitstellungsvorlage. Feinabstimmung und Inferenz konnten wie bisher ablaufen, ohne Änderungen am Anwendungscode. Beim Skalieren übernehmen neue Instanzen die Einstellungen automatisch. Das Betriebsteam braucht GPUs nicht mehr einzeln an die Server zu binden.

**Die auf dem quelloffenen HAMi aufbauende Enterprise- und Platform-Edition von Dynamia richten die GPU-Ressourcenverwaltung am Speicher- und Rechenbedarf der jeweiligen Aufgaben aus. Sie verbinden die Zuteilung der Rechenleistung mit der Modellbereitstellung, damit Unternehmen ihre vorhandene Rechenleistung für Modelldienste nutzen können, auf die ihre Anwendungen zuverlässig zugreifen.**

Wann der nächste Filter viral geht, bleibt schwer vorhersehbar. Vor der Veröffentlichung kann sich das Team an den Stückkosten vergleichbarer Filter sowie an der Latenz und Erfolgsquote bei Spitzenlast orientieren. So lässt sich **entscheiden, wie viel lokale Rechenleistung vorzuhalten ist und wann die Cloud hinzukommen sollte, damit Bilder zuverlässig erzeugt und die laufenden Kosten begrenzt werden.**
