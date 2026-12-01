---
title: "Dynamia-Fallstudie | Preisgekrönte Finanzpraxis mit fast 10.000 Beschleunigern: Wie HAMi heterogene Rechenressourcen verwaltet"
date: "2026-12-01"
excerpt: "Die China Merchants Bank verwaltet mit Kubernetes und HAMi fast 10.000 heterogene Beschleuniger, führt 99 % der Ressourcen auf einer Plattform zusammen, steigert die durchschnittliche GPU-Auslastung von 35 % auf über 60 % und validiert feingranulares Sharing sowie topologiebewusstes Scheduling in einer preisgekrönten Produktionsumgebung."
author: "Dynamia"
category: "Case Study"
coverDisplay: "text"
tags: ["HAMi", "China Merchants Bank", "CNCF", "Heterogene Rechenressourcen", "GPU-Sharing", "Topologiebewusstes Scheduling"]
---

**Während der Keynote auf der diesjährigen KubeCon China gab die Cloud Native Computing Foundation (CNCF) den Gewinner des Reference Architecture Award und den Sieger ihres End User Case Study Competition bekannt.**

**Die China Merchants Bank gewann beide Auszeichnungen mit ihrer Produktionspraxis zur einheitlichen Verwaltung heterogener Rechenressourcen im Umfang von fast 10.000 Beschleunigern und einer integrierten Plattform für Training und Inferenz.**

In der Bekanntgabe erklärte CNCF-CTO Chris Aniszczyk, die Praxis der Bank zeige, wie eine offene, kombinierbare Architektur auf Basis von Open-Source-Projekten bei großflächigem Einsatz messbare Effizienzgewinne erzielen kann.

Laut den offiziellen Fallstudienunterlagen der CNCF verwaltet die China Merchants Bank inzwischen 99 % ihrer Beschleunigerressourcen über eine einheitliche Plattform. Fast 10.000 heterogene Beschleuniger tragen Training, Modell-Feinabstimmung, Online-Inferenz und weitere Aufgaben in einer gemeinsamen Umgebung.

Mit dieser Lösung stieg die durchschnittliche GPU-Auslastung von 35 % auf mehr als 60 %. Bei vergleichbaren Modellen und Services sanken die Inferenzkosten pro Million Token um mehr als 60 %.

Je tiefer AI in Finanzprozesse vordringt, desto vielfältigere Aufgaben müssen AI-Plattformen von Unternehmen tragen.

Großes Modelltraining, Modell-Feinabstimmung, Online-Inferenz und interne AI-Anwendungen stellen jeweils andere Anforderungen an Leistung, Kapazität und Scheduling der Rechenressourcen.

Gleichzeitig stammen die eingesetzten AI-Beschleuniger häufig von unterschiedlichen Herstellern und unterscheiden sich in Hardwarearchitektur, Treibern und Ressourcenverwaltung.

**Heterogene Rechenressourcen auf vorhandener Hardware einheitlich zu verwalten und sinnvoll zuzuweisen und zugleich einen stabilen Betrieb von Training und Inferenz sicherzustellen, ist daher eine zentrale Aufgabe beim Aufbau von AI-Infrastruktur in Unternehmen.**

Um die wachsenden Geschäftsanforderungen zu erfüllen, baute die China Merchants Bank auf ihrer vorhandenen Hardware mit Kubernetes und HAMi eine einheitliche Plattform für Verwaltung und Scheduling von AI-Rechenressourcen auf.

In diesem System übernimmt HAMi—das von Dynamia initiierte und kontinuierlich gepflegte Open-Source-Projekt—die Verwaltung heterogener Geräte und die Zuweisung von Rechenleistung für die integrierte Trainings- und Inferenzplattform.

Das Engineering-Team von Dynamia arbeitet fortlaufend mit der China Merchants Bank zusammen und validiert Geräteintegration, Ressourcen-Sharing und Scheduling-Funktionen gemeinsam in der realen Umgebung der Bank.

## Welche Herausforderungen entstehen bei Beschleunigern mehrerer Hersteller?

Für die AI-Plattform einer Bank bedeutet Ressourcenverwaltung mehr, als Geräte lediglich an einen Cluster anzubinden. Sie muss auch den Ressourcenbedarf unterschiedlicher Geschäftsbereiche und die Unterschiede der zugrunde liegenden Hardware berücksichtigen.

Mit der Geschäftsentwicklung führte die China Merchants Bank schrittweise mehrere Arten von AI-Beschleunigern ein. Da diese Geräte unterschiedlich verwaltet werden, standen im Produktionsbetrieb drei Herausforderungen im Vordergrund:

- **Verteilte Ressourcenverwaltung:**

  Jeder Hersteller stellt eigene Device Plugins, Software-Stacks und Verwaltungswerkzeuge bereit. Erfordert jeder Gerätetyp einen eigenen Kubernetes-Cluster, muss die Plattform mehrere Scheduling-Regeln, Monitoring-Systeme und Betriebsprozesse pflegen, was den Verwaltungsaufwand erhöht.

- **Training reagiert empfindlich auf die Hardwaretopologie:**

  Einige Trainings-Nodes verwenden Hochgeschwindigkeitsverbindungen zwischen mehreren Chips. Die physischen Verbindungen beeinflussen die Ausführungseffizienz. Kennt der Scheduler die zugrunde liegende Topologie nicht, kann er Aufgaben ungünstig platzieren, den Kommunikationsaufwand erhöhen und sogar Treiberfehler auslösen.

- **Unflexible Zuweisung verschwendet Ressourcen:**

  Inferenz, Modell-Feinabstimmung sowie Entwicklung und Tests benötigen häufig keine vollständige GPU oder NPU. Bei Ganzgeräte-Zuweisung nutzt eine Aufgabe möglicherweise nur einen Teil der Ressourcen, blockiert das gesamte Gerät aber über lange Zeit.

Um diese Probleme zu lösen, arbeiten die China Merchants Bank und Dynamia auf Grundlage realer Produktionsanforderungen kontinuierlich an der Integration inländischer Geräte, der NPU-Partitionierung und dem Scheduling von Supernode-Aufgaben.

Die Engineering-Teams von Dynamia arbeiteten direkt in den Projekten der Bank, um Integrationsanforderungen und Betriebsumgebungen verschiedener Hersteller zu verstehen und auf dieser Basis Lösungsdesign und Funktionsanpassung mit HAMi voranzutreiben. Die China Merchants Bank stellte Geräte und Validierungsumgebungen bereit. Gemeinsam prüften beide Teams Kompatibilität, Stabilität und Nutzbarkeit der Community-Implementierungen, brachten Produktionsprobleme und Nutzungserfahrungen in die Community zurück und verbesserten die relevanten Funktionen fortlaufend.

**Durch die Verbindung von Anforderungen, Entwicklung und gemeinsamer Validierung sammelten beide Teams wiederverwendbare Erfahrungen bei Geräteintegration und Prüfung, die auch als Referenz für weitere Beschleuniger dienen.**

Die China Merchants Bank brauchte mehr als ein Werkzeug zur GPU-Zuweisung: erforderlich war ein System, das unterschiedliche Gerätetypen einheitlich verwaltet, die Hardwaretopologie versteht und Ressourcen flexibel nach den Anforderungen der Aufgaben verteilt.

## Mit HAMi eine einheitliche Compute-Plattform aufbauen

Zur Lösung dieser Probleme führte die China Merchants Bank HAMi in ihren bestehenden Kubernetes-Stack ein und integrierte Verwaltung heterogener Ressourcen, Geräte-Scheduling und feingranulares Ressourcen-Sharing in eine Plattform.

Die Gesamtarchitektur besteht aus drei Ebenen:

- **Geschäfts- und Serviceebene:** Trägt großes Modelltraining, AI-Inferenzservices, Modell-Feinabstimmung und interne AI-Anwendungen.
- **HAMi-Scheduling-Ebene:** Verantwortet das Pooling heterogener Ressourcen, topologiebewusstes Scheduling, GPU/NPU-Sharing und die Abstraktion von Geräten mehrerer Hersteller.
- **Infrastrukturebene:** Bindet AI-Beschleuniger verschiedener Hersteller, Multi-Node-Cluster und Hochgeschwindigkeitsnetze an.

In dieser Architektur können Geschäftsteams Rechenressourcen weiterhin über vertraute Kubernetes-Workflows anfordern, während HAMi die Verwaltung und Zuweisung der unterschiedlichen Geräte im Hintergrund übernimmt.

Die Plattform muss deshalb nicht für jede neue Hardwareart ein eigenständiges Ressourcenmanagement neu aufbauen und bleibt offen für weitere Beschleuniger.

![HAMi verwaltet verschiedene Rechenressourcen einheitlich für Modelltraining, Online-Inferenz, Modell-Feinabstimmung und AI-Anwendungen](/images/blog/cmb-award-winning-hami-case-study/multi-device-en.png "no-caption")

## Feingranulare Ressourcenpartitionierung für bedarfsgerechte Zuweisung

Nachdem verschiedene Gerätetypen einheitlich verwaltet werden konnten, rückte die Frage in den Mittelpunkt, wie begrenzte Rechenressourcen mehr Geschäftsaufgaben tragen können.

Im Produktionsbetrieb unterscheiden sich die GPU-Anforderungen von Modelltraining, Online-Inferenz, Modell-Feinabstimmung, Entwicklung und Tests. Manche Aufgaben benötigen nur einen Teil von Speicher und Rechenleistung. Ganzgeräte-Zuweisung kann deshalb dazu führen, dass ein Gerät zwar vergeben, aber nicht vollständig ausgelastet ist.

Die HAMi-Komponente vNPU-Core bietet feingranulare Ressourcenpartitionierung, damit mehrere Aufgaben eine GPU entsprechend ihrem jeweiligen Bedarf gemeinsam nutzen können.

In dieser Implementierung beträgt die kleinste Partition **1 GB GPU-Speicher und 1 % Rechenleistung**.

Unternehmen können Ressourcen damit flexibel nach dem tatsächlichen Bedarf zuweisen, Geschäftsanforderungen erfüllen, ungenutzte Kapazität durch Ganzgeräte-Zuweisung reduzieren und mehr Aufgaben auf vorhandener Hardware ausführen.

Für Institute wie Banken, die mehrere Arten von AI-Aufgaben gleichzeitig betreiben, schafft die bedarfsgerechte Zuweisung zudem mehr Spielraum bei der Ressourcenplanung zwischen Training, Inferenz und Entwicklung.

![HAMi vNPU-Core ersetzt Ganzgeräte-Zuweisung durch feingranulare Partitionen, sodass mehrere Aufgaben eine GPU gemeinsam nutzen](/images/blog/cmb-award-winning-hami-case-study/fine-grained-en.png "no-caption")

## Topologiebewusstes Scheduling senkt den Kommunikationsaufwand

Für großes Modelltraining ist ausreichende Rechenleistung wichtig—doch ebenso entscheidend ist der Ort, an dem eine Aufgabe ausgeführt wird.

Einige Trainings-Nodes der China Merchants Bank verwenden Dual-Chip-Module, in denen mehrere Chips über Hochgeschwindigkeitsverbindungen eine logische Einheit bilden. Kennt der Scheduler diese Verbindungen nicht, kann er Aufgaben über verschiedene Module verteilen, den Kommunikationsaufwand erhöhen und sogar Treiberfehler auslösen.

Dynamia und die China Merchants Bank passten deshalb die Geräteerkennung und Scheduling-Funktionen von HAMi an die reale Hardwareumgebung an und erweiterten sie. Der Scheduler erkennt die physischen Beziehungen zwischen Chips und weist Ressourcen passend zur Modulstruktur zu.

Nach der Optimierung erreichte **die relevante Supernode-Hardware eine Aufnahmequote von 100 % in den Ressourcenpool**, sodass geeignete Hardware einheitlich verwaltet und geplant werden kann.

Zusätzlich zu den Verbindungen innerhalb eines Geräts optimierten beide Teams das Scheduling für die Netzwerktopologie zwischen Nodes. Erkennt der Scheduler die Netzwerklage der Nodes, kann er Aufgaben mit hohem Kommunikationsbedarf bevorzugt auf näher beieinanderliegenden Systemen platzieren.

**Mehrstufiges topologiebewusstes Scheduling senkte die Wahrscheinlichkeit einer Node-übergreifenden Platzierung um 30 %** und reduzierte damit einen Teil der Kommunikationsengpässe im verteilten Training.

Von Chipverbindungen innerhalb eines Geräts bis zu den Netzbeziehungen zwischen Nodes bezieht HAMi die Hardwaretopologie in Scheduling-Entscheidungen ein. Die Platzierung berücksichtigt damit nicht nur die Ressourcenmenge, sondern auch die physische Umgebung und Laufzeiteffizienz.

![Topologiebewusstes Scheduling ersetzt Modul-übergreifende Platzierung durch gepaarte Zuweisung innerhalb eines Moduls und reduziert Kommunikationsaufwand](/images/blog/cmb-award-winning-hami-case-study/topology-en.png "no-caption")

## **Wie Finanzunternehmen heterogenes Compute-Management bewerten können**

Die Praxis der China Merchants Bank bietet Finanzunternehmen eine Referenz für heterogene AI-Compute-Plattformen: unterschiedliche Beschleunigertypen einheitlich verwalten und Ressourcen passend zum Geschäftsbedarf flexibel zuweisen, um die Nutzungseffizienz zu steigern.

Wenn auch Ihr Team Schwierigkeiten bei der Integration verschiedener Gerätetypen, niedrige Ressourcenauslastung oder ineffizientes Trainings-Scheduling erlebt, kann es ausgehend von bestehenden Clustern und Workloads gemeinsam mit Dynamia einen Optimierungspfad bewerten:

- **Mehrere Hardwarearten:** Prüfen, ob neue Geräte in einen bestehenden Kubernetes-Cluster integriert werden und vorhandene Verwaltungs- und Scheduling-Prozesse wiederverwenden können.
- **Unflexible Ressourcenverteilung:** Anhand realer Workloads validieren, ob GPU-Sharing die Anforderungen an Speicher, Latenz und Durchsatz erfüllt.
- **Ineffizientes Trainings-Scheduling:** Mit Blick auf die Hardwaretopologie Potenziale für gruppierte Gerätezuweisung und topologiebewusstes Scheduling bewerten.

Als Initiator und langfristiger Maintainer von HAMi wird Dynamia Produktionsanforderungen von Unternehmen weiterhin in die Open-Source-Entwicklung einbringen und HAMi durch Geräteanpassung, Funktionsentwicklung und gemeinsame Validierung bei der Verwaltung heterogener Geräte, beim Ressourcen-Sharing und beim intelligenten Scheduling weiterentwickeln.
