---
title: "Dynamia × Red Hat: Gemeinsamer Livestream"
linktitle: "Dynamia × Red Hat: HAMi Enterprise auf OpenShift"
date: '2026-12-03'
excerpt: >-
  Dynamia HAMi Enterprise wurde umfassend an Red Hat OpenShift angepasst; die zugehörigen Container-Images sind von Red Hat zertifiziert. Unternehmen können ihre bestehende Plattform um GPU-Sharing, Ressourcenisolierung und flexibles Scheduling ergänzen und so ihre KI-Rechenressourcen effizienter verwalten.
author: Dynamia
tags:
  - Red Hat
  - OpenShift
  - HAMi Enterprise
  - GPU-Sharing
  - KI-Infrastruktur
category: Events
language: de
coverImage: /images/events/dynamia-red-hat-openshift-livestream/redhat-ecosystem-directory.png
---

**Zeit:** 3. Dezember 2026, 20:00 Uhr (China Standard Time)

**Kanal:** WeChat-Channels-Konto von Dynamia

**Dynamia HAMi Enterprise wurde umfassend an Red Hat OpenShift angepasst und integriert. Die Images der zugehörigen Container-Komponenten haben die Red-Hat-Zertifizierung bestanden und sind nun im Red Hat Ecosystem Catalog gelistet.**

Unternehmen, die OpenShift bereits einsetzen, können ihre bestehende Plattform um GPU-Sharing, Ressourcenisolierung und bedarfsgerechte Zuweisung ergänzen und unterschiedlichen KI-Workloads geeignete Rechenressourcen bereitstellen.

Da große Modelle zunehmend in großem Maßstab produktiv eingesetzt werden, müssen Rechencluster in Unternehmen immer mehr Aufgaben gleichzeitig übernehmen.

Token-Fabriken bedienen fortlaufend Inferenzanfragen. AI-for-Science-Szenarien benötigen Ressourcen für rechenintensive Aufgaben. Gleichzeitig kommen unternehmensinternes Fine-Tuning, Evaluierungen und branchenspezifische Agenten hinzu.

Im selben Cluster brauchen einige Aufgaben eine vollständige GPU oder mehrere GPUs, während eine leichte Inferenz nur einen Teil des GPU-Speichers und der Rechenleistung benötigt.

**Die bedarfsgerechte GPU-Zuweisung bei gleichzeitiger Beibehaltung bestehender Sicherheits- und Betriebsprozesse wird damit zu einer zentralen Aufgabe beim Ausbau von KI-Services.**

Red Hat ist ein führender Anbieter von Open-Source-Softwarelösungen. OpenShift ist die Hybrid-Cloud-Anwendungsplattform von Red Hat. Unternehmen können damit Anwendungen im eigenen Rechenzentrum oder in der Cloud bereitstellen sowie Zugriffsrechte, Laufzeitüberwachung und den täglichen Betrieb verwalten.

Die Integration bindet die GPU-Ressourcenverwaltung von HAMi Enterprise in diese Umgebung ein und bietet Unternehmen, die OpenShift bereits einsetzen, einen nachvollziehbaren Bereitstellungspfad.

![HAMi Enterprise und die zertifizierten Container-Komponenten im Red Hat Ecosystem Catalog](/images/events/dynamia-red-hat-openshift-livestream/redhat-ecosystem-directory.png)

## GPUs im bestehenden OpenShift-Cluster passend zum Modellbedarf zuweisen

Unternehmen können Anwendungen auf OpenShift betreiben und Modelle über OpenShift AI, das auf OpenShift aufbaut, oder über ein vorhandenes Model-Serving-System bereitstellen.

**Diese Integration setzt bei der Verwaltung der GPU-Ressourcen an.**

Dynamia hat GPU-Sharing, Ressourcenisolierung und Scheduling von HAMi Enterprise in OpenShift integriert. Plattformteams können die Rechenressourcen dadurch entsprechend den Anforderungen verschiedener Modelle konfigurieren.

Bei der Nutzung von OpenShift AI können Teams während der Modellbereitstellung ein vorkonfiguriertes Hardwareprofil auswählen, die entsprechende GPU-Ressourcenanforderung stellen und die Zuweisung durch HAMi Enterprise ausführen lassen.

So kann dieselbe Model-Serving-Plattform beispielsweise Embedding- und Ranking-Modelle sowie generative Modelle mit höherem GPU-Speicherbedarf ausführen. Für gemeinsam nutzbare Instanzen lassen sich Speicher- und Rechenanteile bedarfsgerecht anfordern, während vollständige oder mehrere GPUs für Aufgaben mit exklusivem Bedarf reserviert bleiben.

Nach dem Start der Modelle können Teams angeforderte und tatsächlich genutzte Ressourcen vergleichen und anhand von Latenz und Durchsatz entscheiden, wie weitere Modelle konfiguriert werden sollten.

## Was die OpenShift-Integration für das GPU-Sharing leistet

GPU-Sharing-Komponenten benötigen Zugriff auf Geräte und Dateien des Hosts. Das Device Plugin muss auf GPU-Knoten laufen können, weitere Komponenten müssen gemeinsame Verzeichnisse lesen können und das Monitoring muss die tatsächlichen Treiberpfade finden.

All diese Punkte müssen mit den Sicherheitsrichtlinien und der Knotenkonfiguration von OpenShift abgestimmt werden.

Die Zusammenarbeit begann mit dem Open-Source-Projekt HAMi. HAMi wurde vom Gründungsteam von Dynamia initiiert, das sich weiterhin an der Kernwartung beteiligt, und ist heute ein CNCF-Incubating-Projekt.

Das Engineering-Team von Dynamia implementierte und verbesserte die OpenShift-Bereitstellungslösung. Dazu gehörten die erforderlichen Berechtigungen für das Device Plugin über Security Context Constraints (SCC), eine optionale Initialisierung von SELinux-Labels für gemeinsame Verzeichnisse sowie Anpassungen der Knoten- und Treiberkonfiguration für Device Plugin und Monitoring-Komponenten.

Red-Hat-Ingenieure halfen bei der Verbesserung der Sicherheitskonfiguration und prüften Installation und Komponentenstart in einer OpenShift-Umgebung mit NVIDIA A10. Die zugehörigen Änderungen wurden in das Upstream-Projekt HAMi übernommen.

Auf dieser Grundlage schloss Dynamia die **OpenShift-Bereitstellungsintegration für HAMi Enterprise** ab und bietet Sicherheitswartung, Fehlerbehebungen und technischen Support.

Der Red Hat Ecosystem Catalog kennzeichnet die Kompatibilität von HAMi Enterprise 2.10.0 mit den aufgeführten OpenShift-Versionen als **Partner Validated**. Die von Red Hat zertifizierten Images der Container-Komponenten werden separat aufgeführt. Unternehmen können im Katalog Produktversionen, kompatible Umgebungen und Bereitstellungsunterlagen prüfen.

![Dynamia HAMi Enterprise im OpenShift-Softwarekatalog suchen und finden](/images/events/dynamia-red-hat-openshift-livestream/openshift-software-catalog.png)

![Parameter in der OpenShift-Helm-Oberfläche konfigurieren und Dynamia HAMi Enterprise anhand der Installationsanleitung bereitstellen](/images/events/dynamia-red-hat-openshift-livestream/openshift-helm-install.png)

## Für welche Unternehmen eignet sich die Lösung?

Unternehmen, die OpenShift bereits einsetzen oder einführen möchten und ihre Plattform um GPU-Sharing, Isolierung und Scheduling ergänzen wollen, können HAMi Enterprise zunächst in den folgenden Szenarien bewerten.

- **Aufbau einer Token-Fabrik oder einer unternehmensweiten Model-Serving-Plattform**

  Ein Cluster kann Embedding-, Ranking- und generative Modelle gleichzeitig ausführen. Teams können zunächst prüfen, welche Instanzen GPUs gemeinsam nutzen können und welche vollständige oder mehrere GPUs benötigen. Anschließend lassen sich die Ressourcenprofile anhand von Speichernutzung, Antwortzeit und Durchsatz anpassen.

- **Mehrere Teams nutzen gemeinsam einen GPU-Cluster**

  Wissenschaftliches Rechnen, Fine-Tuning, Evaluierung und Online-Inferenz stellen unterschiedliche Anforderungen an Ressourcen. Teams können zwei typische Aufgaben auswählen und prüfen, ob sie die benötigten GPU-Ressourcen erhalten und ob Ressourcenisolierung und Laufzeitverhalten bei gemeinsamer Nutzung den Erwartungen entsprechen.

- **KI-Workloads stehen vor dem Produktivbetrieb**

  Unternehmen möchten möglicherweise bestehende OpenShift-Prozesse für Freigabe, Sicherheitskonfiguration und Monitoring weiterverwenden. Sie können mit einem Service beginnen, der kurz vor dem Produktivstart steht, und GPU-Anforderung, Zuweisung und Nutzungsbeobachtung prüfen. Dynamia bietet für HAMi Enterprise fortlaufende Sicherheitswartung, Fehlerbehebungen und technischen Support.

## Mit einem Modell beginnen und die GPU-Zuweisung prüfen

Für die Bewertung von GPU-Sharing empfiehlt sich zunächst ein Model-Service mit klaren Geschäftskennzahlen. Auf einer Knotengruppe lassen sich angeforderte und tatsächlich genutzte Ressourcen vergleichen; anschließend werden Latenz und Durchsatz mit einem Anfragevolumen nahe der Spitzenlast geprüft.

Damit erhält das Plattformteam eine praktische Grundlage für die Entscheidung, welche Modelle GPUs gemeinsam nutzen können und für welche vollständige GPUs reserviert werden sollten.

**Am 3. Dezember um 20:00 Uhr sind Dynamia-Gründer und CEO Xiao Zhang sowie R&D Manager Jiahao Cai zu Gast im Red-Hat-Livestream „8 O'Clock Class“.** Gemeinsam mit Xiyi Zhao, Senior Ecosystem Solutions Architect bei Red Hat, sprechen sie über die Integration.

Der Livestream beginnt mit der Bereitstellung eines Modells und zeigt, wie sich in OpenShift AI ein Ressourcenprofil auswählen, über Dynamia HAMi Enterprise eine GPU anfordern und nach der Bereitstellung die tatsächliche Nutzung prüfen lässt.

Wenn Sie OpenShift einsetzen oder GPU-Ressourcenverwaltung und elastische Skalierung für KI-Inferenzservices prüfen, folgen Sie Dynamia auf WeChat Channels und reservieren Sie den Livestream, um den vollständigen Ablauf von der Plattformbereitstellung bis zum produktiven Workload kennenzulernen.
