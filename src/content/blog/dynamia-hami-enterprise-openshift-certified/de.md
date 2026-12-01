---
title: 'Dynamia HAMi Enterprise erhält Red-Hat-Zertifizierung für Container und erleichtert die flexible Verwaltung von KI-Rechenleistung in OpenShift'
date: '2026-12-01'
excerpt: 'Dynamia HAMi Enterprise wurde umfassend mit Red Hat OpenShift kompatibel gemacht und integriert; die Images der Container-Komponenten sind nun von Red Hat zertifiziert und im Red Hat Ecosystem Catalog gelistet. Der Beitrag erläutert einen Bereitstellungspfad für GPU-Sharing, Ressourcenisolierung und bedarfsgerechte Zuweisung in OpenShift-Umgebungen.'
author: 'Dynamia'
tags:
  - HAMi
  - Red Hat OpenShift
  - GPU-Ressourcenmanagement
category: 'Integration & Ecosystem'
coverDisplay: 'text'
---

**Dynamia HAMi Enterprise wurde kürzlich umfassend mit Red Hat OpenShift kompatibel gemacht und integriert. Die Images der Container-Komponenten haben die Red-Hat-Zertifizierung erhalten und sind jetzt im Red Hat Ecosystem Catalog gelistet.**

Unternehmen, die OpenShift bereits einsetzen, können auf ihrer bestehenden Plattform GPU-Sharing, Ressourcenisolierung und bedarfsgerechte Zuweisung einführen und so für unterschiedliche KI-Workloads geeignete Rechenressourcen konfigurieren.

Mit dem Übergang großer Modelle in den breiten Produktivbetrieb übernehmen Rechencluster in Unternehmen immer mehr Aufgaben gleichzeitig.

Token-Fabriken müssen fortlaufend Modellinferenz-Anfragen bedienen, AI-for-Science-Szenarien benötigen Ressourcen für rechenintensive Aufgaben, und auch internes Fine-Tuning, Evaluierungen sowie branchenspezifische Agenten werden nach und nach angebunden.

Im selben Cluster benötigen einige Aufgaben eine vollständige GPU oder sogar mehrere GPUs, während leichte Inferenzaufgaben nur einen Teil des Speichers und der Rechenleistung beanspruchen.

**Diese Workloads bedarfsgerecht mit GPUs zu versorgen und zugleich bestehende Sicherheits- und Betriebsprozesse beizubehalten, ist eine Aufgabe, die Unternehmen beim Ausbau ihrer KI-Services lösen müssen.**

Red Hat ist ein weltweit führender Anbieter von Open-Source-Softwarelösungen. OpenShift ist die Hybrid-Cloud-Anwendungsplattform von Red Hat, mit der Unternehmen Anwendungen im eigenen Rechenzentrum oder in der Cloud bereitstellen sowie Zugriffsrechte, Betriebsüberwachung und den laufenden Betrieb verwalten können.

Diese Integration bindet das GPU-Ressourcenmanagement von HAMi Enterprise in diese Umgebung ein und bietet Unternehmen, die OpenShift bereits nutzen, einen nachvollziehbaren Bereitstellungspfad.

![HAMi Enterprise und die zertifizierten Container-Komponenten im Red Hat Ecosystem Catalog](/images/blog/dynamia-hami-enterprise-openshift-certified/redhat-ecosystem-directory.png "unnumbered-caption")

## GPUs in einem bestehenden OpenShift-Cluster nach Modellbedarf zuweisen

Unternehmen können Anwendungen auf OpenShift betreiben und Modelle über das auf OpenShift aufbauende OpenShift AI oder über ein vorhandenes Model-Serving-System bereitstellen.

**Diese Integration setzt beim GPU-Ressourcenmanagement an.**

Dynamia hat die Funktionen von HAMi Enterprise für GPU-Sharing, Ressourcenisolierung und Scheduling in OpenShift integriert, damit Plattformteams die Rechenleistung entsprechend den Anforderungen unterschiedlicher Modelle konfigurieren können.

Bei der Nutzung von OpenShift AI können Teams während der Modellbereitstellung ein vorkonfiguriertes Hardwareprofil auswählen, die entsprechenden GPU-Ressourcen anfordern und HAMi Enterprise die Zuweisung übernehmen lassen.

Beispielsweise kann dieselbe Model-Serving-Plattform Embedding- und Reranking-Modelle sowie generative Modelle mit höherem Speicherbedarf betreiben. Teams können geeignete Instanzen Speicher- und Rechenanteile bedarfsgerecht anfordern lassen und vollständige oder mehrere GPUs für Aufgaben mit exklusivem Bedarf reservieren.

Nachdem die Modelle laufen, können Teams die angeforderten Ressourcen mit der tatsächlichen Nutzung vergleichen und diese Daten mit Latenz- und Durchsatzwerten kombinieren, um die Konfiguration der nächsten Modellgruppe festzulegen.

## Was für die Einbindung von GPU-Sharing angepasst wurde

GPU-Sharing-Komponenten benötigen Zugriff auf Geräte und Dateien des Hosts. Das Device Plugin muss auf GPU-Knoten ausgeführt werden können, zugehörige Komponenten müssen gemeinsame Verzeichnisse lesen können, und das Monitoring muss den tatsächlichen Treiberpfad finden.

Alle diese Elemente müssen mit den Sicherheitsrichtlinien und der Knotenkonfiguration von OpenShift abgestimmt sein.

Die Zusammenarbeit begann mit dem Open-Source-Projekt HAMi, das vom Gründungsteam von Dynamia initiiert wurde, dessen Mitglieder sich weiterhin an der Kernwartung beteiligen. HAMi ist derzeit ein CNCF-Projekt im Incubating-Status.

Das Engineering-Team von Dynamia implementierte und verfeinerte einen Bereitstellungsansatz für OpenShift. Dazu gehörten die erforderlichen Berechtigungen für das Device Plugin über Security Context Constraints (SCC), eine optionale Initialisierung von SELinux-Labels für gemeinsame Verzeichnisse sowie Anpassungen an der Knoten- und Treiberkonfiguration für das Device Plugin und die Monitoring-Komponenten.

Red-Hat-Ingenieure halfen bei der Verbesserung der Sicherheitskonfiguration und prüften Installation und Komponentenstart in einer OpenShift-Umgebung mit NVIDIA-A10-GPUs. Die zugehörigen Änderungen wurden in das Upstream-Projekt HAMi übernommen.

Auf dieser Grundlage schloss Dynamia die **OpenShift-Bereitstellungsintegration für HAMi Enterprise** ab und bietet Sicherheitswartung, Fehlerbehebungen und technischen Support.

Der Red Hat Ecosystem Catalog kennzeichnet die Kompatibilität von HAMi Enterprise 2.10.0 mit den aufgeführten OpenShift-Versionen als **Partner Validated** und listet die von Red Hat zertifizierten Images der Container-Komponenten separat auf. Unternehmen können im Katalog Produktversionen, kompatible Umgebungen und Bereitstellungsunterlagen prüfen.

![Suche nach Dynamia HAMi Enterprise im OpenShift-Softwarekatalog](/images/blog/dynamia-hami-enterprise-openshift-certified/openshift-software-directory.png "unnumbered-caption")

![Konfiguration der Parameter in der OpenShift-Helm-Oberfläche anhand der Installationsdokumentation zur Bereitstellung von Dynamia HAMi Enterprise](/images/blog/dynamia-hami-enterprise-openshift-certified/openshift-helm-installation.png "unnumbered-caption")

## Für welche Unternehmen eignet sich diese Lösung?

Unternehmen, die OpenShift bereits einsetzen oder dessen Einführung planen und auf ihrer bestehenden Plattform GPU-Sharing, Isolierung und Scheduling einführen möchten, können HAMi Enterprise zunächst in den folgenden Szenarien bewerten.

- **Aufbau einer Token-Fabrik oder einer unternehmensweiten Model-Serving-Plattform**

Im Cluster laufen gleichzeitig Services wie Embedding-, Reranking- und generative Modelle. Teams können zunächst prüfen, welche Instanzen sich für GPU-Sharing eignen und welche eine vollständige GPU oder mehrere GPUs benötigen. Anschließend können sie die Ressourcenprofile anhand von GPU-Speichernutzung, Antwortzeit und Durchsatz anpassen.

- **Mehrere Teams teilen sich einen GPU-Cluster**

Wissenschaftliches Rechnen, Modell-Fine-Tuning, Evaluierung und Online-Inferenz haben unterschiedliche Ressourcenanforderungen. Teams können zwei typische Workloads auswählen und prüfen, ob beide die benötigten GPU-Ressourcen erhalten und ob Ressourcenisolierung und Laufzeitverhalten nach dem Sharing die Erwartungen erfüllen.

- **Vorbereitung von KI-Workloads auf den Produktivbetrieb**

Unternehmen, die ihre bestehenden Freigabe-, Sicherheits- und Monitoring-Prozesse in OpenShift beibehalten möchten, können mit einem kurz vor dem Go-live stehenden Service beginnen und GPU-Ressourcenanforderung, Zuweisung und Nutzungsbeobachtung prüfen. Dynamia bietet für HAMi Enterprise fortlaufende Sicherheitswartung, Fehlerbehebungen und technischen Support.

## Mit einem Modell beginnen und die GPU-Zuweisung betrachten

Bei der Bewertung von GPU-Sharing können Teams mit einem Modellservice beginnen, der klare Geschäftskennzahlen besitzt, auf einer Gruppe von Knoten die angeforderten Ressourcen mit der tatsächlichen Nutzung vergleichen und anschließend Latenz und Durchsatz mit einem Anfragevolumen nahe der Spitzenlast prüfen.

Damit erhalten Plattformteams eine praktische Grundlage für die Entscheidung, welche Modelle sich für Sharing eignen und welche vollständige GPUs behalten sollten.

**Am 3. Dezember um 20:00 Uhr sind Dynamia-Gründer und CEO Zhang Xiao sowie R&D Manager Cai Jiahao im Red-Hat-Livestream „8 PM Class“ zu Gast,** um gemeinsam mit Zhao Xiyi, Senior Solution Architect im Red-Hat-Ökosystem, über diese Integration zu sprechen.

Der Livestream beginnt mit der Bereitstellung eines einzelnen Modells und zeigt, wie in OpenShift AI ein Ressourcenprofil ausgewählt, über Dynamia HAMi Enterprise eine GPU angefordert und nach der Bereitstellung die tatsächliche Nutzung eingesehen wird.

Wenn Sie OpenShift einsetzen oder GPU-Ressourcenmanagement und elastische Skalierung für KI-Inferenzservices untersuchen, folgen Sie Dynamia und nutzen Sie den Reservierungseinstieg für den Livestream, um den vollständigen Weg von der Plattformbereitstellung bis zum realen Geschäftsbetrieb kennenzulernen.
