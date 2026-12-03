---
title: "Notizen von der KubeCon NA 2026: Eine neue KI-Infrastrukturlandschaft im offenen Ökosystem"
linktitle: "Notizen von der KubeCon NA 2026"
date: "2026-12-03"
author: "Dynamia"
excerpt: "Von der KubeCon NA 2026 in Salt Lake City berichtet Dynamia-Mitgründer und HAMi-Autor Mengxuan Li über Open-Source-Zusammenarbeit, heterogenes Rechenressourcenmanagement und die Entwicklung der KI-Infrastruktur."
category: "Events"
coverImage: "/images/events/kubecon-na-2026-ai-infrastructure-notes/cover.png"
tags:
  - KubeCon NA 2026
  - HAMi
  - KI-Infrastruktur
  - Heterogene Rechenleistung
  - Open-Source-Ökosystem
---

*Autor: Mengxuan Li, Mitgründer von Dynamia und HAMi-Autor*

1. Ein Vor-Ort-Erlebnis weit über den Erwartungen

Vor meiner Reise nach Salt Lake City beschäftigte mich immer wieder eine Frage: Würde die Öffnung von Run:ai als Open Source unsere Entwicklung auf dem nordamerikanischen Markt für Rechenressourcenmanagement in gewissem Maß beeinflussen?

Da es dabei um die künftige strategische Ausrichtung unseres Teams ging, waren Sorgen unvermeidlich. Nordamerika ist seit jeher der Markt mit dem stärksten Einfluss des NVIDIA-Ökosystems. Die Investitionen des Herstellers in Scheduling und Virtualisierung sind unübersehbar, und KAI Scheduler sowie die Komponenten zur GPU-Partitionierung lassen sich auch unabhängig einsetzen. Wenn ein Team ohnehin NVIDIA-Hardware und -Software nutzt, ist es naheliegend, dem Ansatz des Herstellers zu folgen.

Mich interessierte vor allem, wie Teams entscheiden würden, die bereits eigene Cluster betreiben und unterschiedliche Anwendungen ausführen. Wie viele neue Diskussionen könnten Dynamia und HAMi künftig im Bereich GPU-Virtualisierung und Scheduling anstoßen, und wie viel Raum würde es für uns geben?

Vor Ort stellte ich fest, dass der Markt wesentlich offener für unterschiedliche Optionen war, als ich erwartet hatte. Die Lage war anders, als ich sie mir vorgestellt hatte.

Mein unmittelbarster Eindruck war: **HAMi ist heute außerhalb Chinas deutlich bekannter, als ich erwartet hatte.**

Nicht nur bei NVIDIA: Auch Teams von AMD, Google TPU, Microsoft und AWS kannten HAMi bereits. Einige untersuchten aktiv die Unterschiede zwischen HAMi und anderen GPU-Managementlösungen. Manche Entwickler, die HAMi schon einsetzten, brauchten am Stand keine Einführung in die Grundfunktionen. Sie fragten direkt: **Was plant ihr als Nächstes?**

Im Vergleich zu unserer früheren Europareise zeigte sich eine weitere deutliche Veränderung bei den Ökosystempartnern. Eine Cloud-Plattform führte uns beispielsweise von sich aus als Partner und bot an, mietbare Cloud-Testumgebungen bereitzustellen, damit wir die Lösung zunächst zum Laufen bringen konnten.

Natürlich waren dies meine persönlichen Begegnungen auf der Veranstaltung und keine statistische Erhebung. Ihre Häufigkeit übertraf dennoch deutlich meine Erwartungen.

Neben diesen neuen Kontakten fühlten sich manche Treffen an wie ein Wiedersehen mit alten Freunden. Das LinkedIn-Team etwa kannte HAMi bereits aus der Open-Source-Community und begann in der Zeit von v2.8 damit zu experimentieren. Viele spätere Optimierungsanforderungen für v2.9 entstanden ebenfalls aus seinem Feedback auf Slack.

Früher konnten wir nur über Zeitzonen hinweg kommunizieren. Dieses Mal trafen wir uns endlich persönlich auf der Konferenz.

Die konkreten Geschäftsszenarien und Deployments können später zu Fallstudien ausgearbeitet werden. Doch allein die Tatsache, dass HAMi dort bereits seit einiger Zeit in Produktionsumgebungen läuft, sagt mehr als jede Werbung.

**Meine wichtigste Erkenntnis aus dieser Konferenz war daher sehr einfach: Wir sind deutlich gefragter, als wir selbst gedacht hatten.**

![Gespräche am HAMi-Stand während der KubeCon NA 2026](/images/events/kubecon-na-2026-ai-infrastructure-notes/kubecon-na-hami-booth.jpg "no-caption")

## 2. Es gibt keine universelle Lösung

Die Gespräche vor Ort stärkten unser Vertrauen in unsere derzeitige technische und produktstrategische Richtung. Selbst auf dem nordamerikanischen Markt mit seinen sehr ausgereiften Herstellerökosystemen haben viele Unternehmen einen klaren Bedarf an offenen Lösungen für das Rechenressourcenmanagement, Kompatibilität mit bestehenden Clustern und Integration über verschiedene Technologie-Stacks hinweg.

Hinter der Beliebtheit von HAMi steht eine Frage, die eine genauere Betrachtung verdient: Woher stammt der Wert unserer Technologie eigentlich?

Wir sind seit Langem überzeugt, dass es keine einzige KI-Infrastrukturlösung gibt, die für alle Anwender passt. Der Wert von HAMi beruht nicht nur auf seinen eigenen Funktionen, sondern auch auf seiner Position im gesamten KI-Infrastruktur-Stack.

NVIDIA hat ein vollständiges Technologiesystem aufgebaut, das von Hardware und Virtualisierung über Ressourcen-Scheduling bis zu Inference-Frameworks reicht. Für Cluster, die von Grund auf nach der empfohlenen Architektur aufgebaut werden, bietet die Herstellerlösung einen natürlichen und sehr konkreten Vorteil.

Der Ansatz ähnelt ein wenig Apple: Hardware und Software werden gemeinsam als vollständiges Paket entwickelt, und vieles, was Anwender sonst selbst koordinieren müssten, hat der Hersteller bereits gelöst. Wer das gesamte Paket übernehmen kann, hat es tatsächlich bequem. Doch Apples iOS-Ökosystem bedeutet nicht, dass Android keinen Erfolg haben kann. Beide haben eine große Nutzerschaft und erheblichen Entwicklungsspielraum.

Aus einer bestimmten Perspektive ähnelt HAMi eher Android: Bestehendes muss nicht ersetzt werden, und HAMi kann mit unterschiedlichen Herstellern und Werkzeugen zusammenarbeiten.

In realen Unternehmensumgebungen können oder wollen Anwender ihre Infrastruktur nicht unbedingt vollständig nach der empfohlenen Architektur eines einzelnen Herstellers aufbauen. Häufig verfügen sie über Cluster, die bereits seit Jahren laufen. GPUs wurden möglicherweise in mehreren Chargen beschafft, Treiber und Kubernetes haben unterschiedliche Upgrade-Zeitfenster, und Migrationen sind teuer. Oft gibt es im Cluster auch mehr als einen Beschleunigertyp: neue und ältere GPU-Generationen, AMD-Hardware und Beschleuniger chinesischer Anbieter können gleichzeitig vorhanden sein.

**Wie gut eine technische Lösung ist, hängt letztlich von der tatsächlichen Umgebung und den Anforderungen des Anwenders ab. Keine einzelne Lösung deckt alle Szenarien ab. Der langfristige Wert von Dynamia und HAMi entsteht gerade aus der Komplexität realer Unternehmensumgebungen.**

Wir wollen niemanden ersetzen. Wir geben Anwendern in diesen realen Umgebungen eine weitere, verlässlichere und offenere Option, die mit Herstellerlösungen koexistieren kann.

Diese Koexistenz ist kein Schlagwort. Auf der diesjährigen ContribFest gab es ein gutes Beispiel: Seit v0.16.4 kann NVIDIAs KAI Scheduler über den kai-resource-isolator HAMi-core in einen Pod einbringen. KAI trifft die Platzierungsentscheidung, während HAMi-core dafür sorgt, dass das VRAM-Limit tatsächlich greift. Beide Projekte übernehmen jeweils eine Schicht und lassen sich gemeinsam einsetzen.

Genau diese Schicht möchte ich zunehmend gut ausbauen.

Unternehmen haben jeweils eigene Gründe dafür, welchen Scheduler und welche GPU-Marke sie wählen und wie sie Modelle bereitstellen. Auch ihre KI-Workloads verändern sich laufend. Modellservice-Plattformen müssen den stetig wachsenden Bedarf an Token-Produktion abdecken, wissenschaftliche Anwendungen rechenintensive Aufgaben unterstützen, und internes Modell-Finetuning, Evaluierung sowie Agentenanwendungen werden schrittweise angebunden.

Wir sind überzeugt, dass Unternehmen eine Infrastruktur brauchen, die mit bestehenden Umgebungen kompatibel ist, unterschiedliche Rechengeräte unterstützt und sich mit Geschäft und Technik weiterentwickelt. Deshalb hat Dynamia einen offenen technischen Weg gewählt. Mit Rechenvirtualisierung, heterogenem Ressourcenmanagement, Scheduling und Ökosystemintegration wollen wir Unternehmen dabei helfen, ihre KI-Infrastruktur auf dem bestehenden Technologie-Stack weiterzuentwickeln und die Migrations- und Verwaltungskosten zu senken, die durch Veränderungen bei Hard- und Software entstehen.

## 3. Woher kommt unser Vertrauen?

Die zuvor beschriebene Arbeitsteilung ist kein Zufall. KI-Infrastruktur ist ein komplexes System aus mehreren Schichten, und kein einzelnes Projekt kann alle Probleme allein lösen. Je vollständiger ein Ökosystem wird, desto wichtiger ist es, dass die einzelnen Projekte ihre Rolle finden, sich integrieren und gemeinsam eine wettbewerbsfähige Gesamtlösung bilden.

HAMi übernimmt darin Aufgaben wie Rechenvirtualisierung und Ressourcenmanagement. Es arbeitet mit anderen Open-Source-Projekten zusammen und wird gegenseitig in Best Practices eingebunden: nach oben mit Schedulern, Queues und Inference-Frameworks, nach unten mit Rechengeräten verschiedener Hersteller.

Die Anpassung an heterogene Rechenhardware chinesischer Anbieter ist ebenfalls ein langfristiges Investitionsfeld. Durch technische Anpassungen, Open-Source-Beiträge und Ökosystemintegration können wir chinesischen Chipherstellern helfen, ihre Fähigkeiten und Erfahrungen in das internationale Open-Source-Ökosystem einzubringen. Gleichzeitig erhalten Unternehmen einen ausgereifteren technischen Weg für den Einsatz unterschiedlicher Rechengeräte.

Aus Sicht der Open-Source-Community erweitert die Unterstützung heterogener Hardware den Einsatzbereich ihrer Lösungen. Für chinesische Chiphersteller tragen ausgereifte Softwareanpassungen und Praxiserfahrungen zur Weiterentwicklung ihrer Ökosysteme bei. Für Anwender sinkt die technische Einstiegshürde für heterogene Rechenleistung.

Dynamia verbindet diese drei Gruppen durch technische Anpassung, Open-Source-Beiträge und Ökosystemintegration.

Dabei nutzt Dynamia HAMi, um die internationale Community um Unterstützung für chinesische GPUs zu ergänzen, und hilft zugleich chinesischen Chipherstellern, bewährte Verfahren in das Open-Source-Ökosystem einzubringen.

**Hier treffen die Anforderungen von Anwendern, Communities und Herstellern aufeinander. Anwender, die chinesische Chips einsetzen möchten, brauchen Dynamias Best Practices. Communities können mit der Unterstützung dieser Chips mehr Umgebungen bedienen. Und Hersteller mit ausgereiften Anpassungen öffnen sich eher dem Open-Source-Ökosystem.**

Auf dieser Grundlage entwickelt Dynamia Produkte für reale Produktionsumgebungen von Unternehmen.

Unternehmen, die bereits Kubernetes- oder OpenShift-Cluster betreiben, erhalten mit HAMi Enterprise GPU-Virtualisierung, Ressourcenisolierung, Verwaltung heterogener Geräte und Scheduling sowie technischen Support auf Enterprise-Niveau für Produktionsumgebungen.

Unternehmen, die mehrere Teams, Cluster und unterschiedliche KI-Workloads verwalten müssen, erhalten mit der HAMi Platform einheitliche Rechenressourcenpools, Ressourcenquoten, Nutzungsbeobachtung, Messung und Abrechnung sowie Auditing. Damit unterstützt sie die zentrale Verwaltung und den kontinuierlichen Betrieb unternehmensweiter Rechenressourcen.

Dahinter steht eine bewusste Entscheidung: Wir investieren dort, wo unsere größte Stärke liegt und wo die Branche einen echten Bedarf hat, und schaffen dort schwer ersetzbaren Wert. Die drei Vorträge auf dieser KubeCon waren konkrete technische Ausprägungen dieser Positionierung.

## 4. Drei Beiträge: Ökosystem, Technik und praktische Arbeit

### Inference Day: Zusammenarbeit bei Inference-Services mit Red Hat

Unser gemeinsamer Vortrag mit Yuchen Fama von Red Hat behandelte eine Architektur aus DRA + Kueue + HAMi + vLLM/llm-d.

Ich wollte einen Punkt untersuchen, der leicht übersehen wird: Wenn ein Unternehmen mehrere Inference-Instanzen auf derselben GPU ausführt, ist die Aufteilung der GPU-Ressourcen nur ein Teil des Problems. Auch der Laufzeitzustand des Inference-Service beeinflusst die letztliche Performance.

Bei vLLM verwaltet beispielsweise jede Inference-Instanz ihren eigenen KV Cache. Darin werden Zwischenergebnisse gespeichert, die während der Kontextverarbeitung des Modells entstehen. Werden Anfragen mit gewöhnlichem Round-Robin-Routing verteilt, können Anfragen mit demselben Präfix bei unterschiedlichen Instanzen landen. Der Cache wird dann nicht vollständig wiederverwendet, was VRAM verschwendet und die Zeit bis zum ersten Token verlängern kann.

EPP von llm-d routet Anfragen anhand des Cache-Zustands der Inference-Instanzen. Anfragen mit demselben Präfix werden nach Möglichkeit wieder an eine Instanz gesendet, die den entsprechenden Cache bereits besitzt.

Wir führten eine Testreihe auf AMD MI355X durch. Drei vLLM-Instanzen nutzten jeweils 30 % des HBM. In einem Testszenario mit 128 Präfixgruppen und QPS=8 erreichte gewöhnliches Round-Robin-Routing eine Cache-Trefferrate von 45,2 %. Mit EPP stieg sie auf 92,4 %, während TTFT p90 von 251 ms auf 157 ms sank.

In einem weiteren Kapazitätstest, mit Servicezielen von höchstens 500 ms TTFT und höchstens 60 ms durchschnittlicher ITL, stieg der Goodput von 6,5 req/s auf 11,8 req/s und damit auf etwa das 1,81-Fache.

Diese Ergebnisse gelten für eine konkrete Kombination aus Hardware, Modell und Testkonfiguration. Sie bedeuten nicht, dass jedes Inference-Szenario denselben Vorteil erzielt. Sie zeigen jedoch deutlich, dass zwischen GPU-Ressourcenzuteilung und Inference-Request-Routing echtes Potenzial für abgestimmte Optimierung besteht.

Zusätzlich zum Routing verglichen wir HAMi-Core und MIG unter verschiedenen Inference-Workloads. In Prefill-intensiven Szenarien mit niedriger Cache-Trefferrate kann HAMi-Core vorübergehend ungenutzte Rechenleistung anderer Aufgaben mitverwenden. In Decode-lastigen Szenarien, in denen Isolation und Stabilität wichtiger sind, bietet auch die Hardwareisolierung von MIG Vorteile.

Die richtige Wahl für ein reales Deployment hängt vom Modell, den Workload-Eigenschaften und den Servicezielen ab.

Deshalb beteiligten wir uns bereits vor der Konferenz an Arbeiten rund um llm-d. Wer nur betrachtet, wie viel GPU-Kapazität zugeteilt wurde, übersieht leicht eine für Unternehmen entscheidende Frage: Kann dieselbe Hardware innerhalb der vom Geschäft geforderten Antwortzeit mehr Anfragen bearbeiten? Diese Frage lässt sich nicht allein auf der Ebene des Rechenressourcenmanagements beantworten. Request-Routing, Cache und Modelllaufzeit müssen gemeinsam betrachtet werden, bevor klar wird, wie es weitergehen sollte.

> Dynamia HAMi Enterprise ist nun mit Red Hat OpenShift kompatibel; die relevanten Container-Komponenten-Images sind von Red Hat zertifiziert. Unternehmen, die OpenShift bereits einsetzen, können diese Rechenressourcenmanagement-Funktionen in ihre bestehende Plattform integrieren.

![Mengxuan Li und weitere Referenten beim Cloud Native AI + Inference Day](/images/events/kubecon-na-2026-ai-infrastructure-notes/inference-day.jpg "no-caption")

### Maintainer Track: Heterogene Cluster optimieren

Mein Beitrag im Maintainer Track behandelte die Optimierung heterogener KI-Cluster und stellte HAMis Fortschritte bei Scheduling, Virtualisierung und Unterstützung heterogener Geräte vor.

Im Mittelpunkt standen vier Funktionen:

- **Kombinierte Scheduling-Strategien:** Kombinationen von Strategien wie spread, numa und mutex werden unterstützt; über Annotations lassen sich CPU-NUMA-Knoten und GPU eines Pods aufeinander abstimmen.
- **Flexible-MIG:** Nachdem ein Anwender den VRAM-Bedarf angegeben hat, platziert der Scheduler den Pod und das Device Plugin erzeugt dynamisch eine MIG-Instanz. So passt sich die GPU-Partitionierung an den tatsächlichen Scheduling-Bedarf an.
- **Remote GPU:** Unterstützt den Zugriff auf entfernte GPU-Ressourcen, sodass Workloads GPUs auf anderen Nodes nutzen können.
- **AMD-Unterstützung:** Version 2.10 unterstützt AMD-GPU-Partitionierung und -Isolation, AMD-DRA sowie zugehörige Metriken.

Wie es auf der letzten Folie meines Vortrags hieß: **Ask for a share, not a card.**

Was Unternehmen und Teams tatsächlich benötigen, ist womöglich ein Anteil nach Bedarf und nicht immer eine vollständige GPU. Ob ein Teil einer GPU, eine ganze Karte, mehrere Karten oder Ressourcen über mehrere Nodes hinweg: Alles lässt sich in einem einheitlichen Managementsystem zuteilen und schedulen.

![Abschlussfolie des HAMi-Maintainer-Track-Vortrags](/images/events/kubecon-na-2026-ai-infrastructure-notes/maintainer-track.jpg "no-caption")

### ContribFest: Praktischer Einstieg von Grund auf

Der Workshop sollte den Teilnehmenden die Funktionsweise der GPU-Virtualisierung von Grund auf vermitteln. Mein Kollege Reza und ich führten sie durch den Aufbau einer Umgebung und die ersten Experimente.

Ein physischer GPU-Server war dafür nicht erforderlich. Alles ließ sich direkt auf einem persönlichen Computer ausführen. Mit simulierten GPUs und einem Mock Device Plugin entstand eine praktisch nutzbare Kubernetes-Umgebung.

Nach der Installation von HAMi erprobten die Teilnehmenden schrittweise GPU-Sharing sowie Binpack- und Spread-Scheduling, lernten die Ressourcenverwaltung mit DRA kennen und wechselten schließlich in das GitHub-Repository, um eine passende erste Contribution-Aufgabe zu finden.

Außerdem zeigten wir die Kombination von HAMi mit Volcano und KAI sowie die Einbindung von Gerätetopologien verschiedener Hersteller wie NVIDIA, AMD, MetaX, Kunlunxin und AWS Neuron in einen einheitlichen Mechanismus zur Scheduling-Bewertung.

Aus Sicht eines Open-Source-Maintainers sind technische Vorträge nur ein Teil der Arbeit. Es verdient langfristige Investitionen, Menschen ein Projekt wirklich verstehen und daran mitwirken zu lassen.

![Praktischer Austausch am HAMi-Stand](/images/events/kubecon-na-2026-ai-infrastructure-notes/contribfest.jpg "no-caption")

## 5. Wohin geht die nächste Phase?

Diese Beiträge vermittelten einen konkreten Eindruck von der nächsten Stufe der technischen Entwicklung von HAMi. Unsere Richtung ist klar: **Zuerst wollen wir die vorhandenen Fähigkeiten gut aufnehmen und ausreifen. Anschließend verbessern wir die zugrunde liegende Architektur und das Ressourcenmanagement entlang der Entwicklung des Kubernetes-Ökosystems und der praktischen Anforderungen von Unternehmensproduktionsumgebungen.**

Unsere Beobachtungen nach dieser KubeCon zeigen, dass der Implementierungsansatz bestehender Scheduler-Plugins neue Funktionen wie Preemption Scheduling, Batch Scheduling und Autoscaling zunehmend nicht mehr ausreichend unterstützt. Mit der weiteren Entwicklung der Kubernetes-Schedulingmechanismen muss HAMi auch seine zugrunde liegende Schedulingarchitektur kontinuierlich verbessern.

Möglicherweise führen wir v3 ein, mit einem Schwerpunkt auf besserer Unterstützung für Cluster ab Kubernetes v1.34. Unternehmen können anhand ihrer Cluster-Versionen und Upgrade-Zyklen einen geeigneten technischen Weg wählen und schrittweise Schedulingfunktionen der nächsten Generation erhalten, während bestehende Anwendungen stabil weiterlaufen.

**Auf dieser Grundlage wird Dynamia die dynamische Anpassung von Ressourcen während der Laufzeit von Workloads weiterentwickeln. Ein Beispiel ist die Live-Migration von Workloads: Eine auf GPU A laufende Aufgabe wird ohne Unterbrechung auf GPU B verschoben.**

Für Unternehmen, die dauerhaft Modell-Inference-Services bereitstellen oder lang laufende Rechenaufgaben ausführen, kann dies zusätzliche Sicherheit bei Ressourcenanpassung, Clusterbetrieb und Geschäftskontinuität bieten. Es ist zugleich eine Richtung, in der sich Dynamias kommerzielle Produkte künftig weiterentwickeln können.

Auf einer tieferen Ebene des Ressourcenmanagements stellten wir im Maintainer Track weitere laufende Vorhaben vor: SuperPod und rackbezogene Topologie, damit Inference-Ressourcen über mehrere Nodes hinweg als Einheit platziert und geschedult werden können; kernelbasierte Isolation mit cgroup und MPS zur weiteren Verbesserung der Ressourcenisolierung; sowie Remote GPU im großen Maßstab für flexibleren nodeübergreifenden Ressourcenzugriff.

Auch die Zusammenarbeit für Inference-Szenarien wird parallel vorangetrieben. HAMi übernimmt das Rechenressourcenmanagement auf der Control Plane, während die Data Plane mit Projekten wie llm-d zusammenarbeiten muss. Ich beteilige mich weiterhin an der llm-d-Community und möchte die abgestimmte Optimierung von Compute-Scheduling, Inference-Request-Routing und Modelllaufzeit weiter untersuchen.

Natürlich bleiben Anpassung und Best Practices für heterogene Rechenhardware chinesischer Anbieter ein zentrales Investitionsfeld.

## 6. Abschließende Gedanken

Rückblickend lautet meine Schlussfolgerung aus dieser Nordamerikareise: Das Ökosystem der KI-Infrastruktur wird sich nicht auf eine einzige Option reduzieren. Neue Cluster können ein vollständiges Herstellersystem wählen. Gleichzeitig müssen viele reale Umgebungen auf vorhandenen Treibern, Clustern und Chips behutsam weiterentwickelt werden. Diese beiden Wege widersprechen sich nicht und müssen einander nicht ersetzen.

Da Agenten derzeit so viel Aufmerksamkeit erhalten, werden nahezu alle großen Themen aus ihrer Perspektive diskutiert: Wie lassen sich Agenten effizienter betreiben, und welche Sicherheits- und Berechtigungsfragen entstehen?

Trotzdem glaube ich nicht, dass HAMi seine technische Ausrichtung neu definieren muss, nur weil Agenten zu einem Trend geworden sind.

**Anwendungsformen verändern sich ständig. Doch die sinnvolle Zuteilung, Verwaltung und Nutzung der zugrunde liegenden Rechenressourcen bleibt eine langfristige Aufgabe. Wir müssen darüber nachdenken, wie die bestehenden Funktionen des Rechenressourcenmanagements diese neuen KI-Workloads besser unterstützen können.**

Kueue, Volcano, llm-d und HAMi haben jeweils ihren eigenen Platz und treiben KI-Infrastruktur auf ihrer jeweiligen technischen Ebene voran.

HAMi konzentriert sich weiter auf Rechenvirtualisierung und Ressourcenmanagement, bindet nach unten Rechengeräte unterschiedlicher Hersteller an und arbeitet nach oben mit Schedulern, Queues und Inference-Frameworks zusammen.

Auf dieser Grundlage überführt Dynamia Open-Source-Technologie in Produkte und Lösungen für Produktionsumgebungen von Unternehmen und verbessert fortlaufend das Management heterogener Rechenleistung, Ressourcen-Scheduling, Isolation und dynamisches Ressourcenmanagement.

Beim Aufbau eines Clusters müssen Ressourcen zunächst zugeteilt und im laufenden Betrieb dynamisch angepasst werden. In einer Zeit immer vielfältigerer KI-Workloads wollen wir Unternehmen dabei helfen, ein Rechenressourcenmanagement aufzubauen, das sich an Hardwareerneuerung, technischen Fortschritt und geschäftliche Veränderungen anpassen kann.

In diese Richtung wollen Dynamia und HAMi weiter investieren.
