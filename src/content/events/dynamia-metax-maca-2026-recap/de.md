---
title: "Dynamia zeigt auf der MetaX MACA 2026, wie sich heterogene Rechenressourcen einplanen lassen"
date: "2026-12-26"
excerpt: "Mengxuan Li zeigt, wie HAMi GPU-Sharing und topologiebewusstes Scheduling auf MetaX-GPUs umsetzt."
author: "Dynamia"
---

Am 26. Dezember fand im Raycom InfoTech Park in Pekings Stadtteil Zhongguancun die MACA Open-Source-Jahreskonferenz 2026 statt. MetaX, die AI Infra Open Source Community und der Raycom InfoTech Park richteten sie gemeinsam unter dem Motto „Open Source mit MetaX“ aus.

**In der Session „Neue Stimmen in Open Source“ vertrat Mengxuan Li, Mitgründer und CTO von Dynamia sowie einer der Hauptautoren von HAMi, das Projekt. Er stellte vor, wie HAMi Ressourcen auf MetaX-GPUs teilt und einplant.**

HAMi wurde von den Dynamia-Gründern Xiao Zhang und Mengxuan Li gemeinsam gestartet. Das Projekt hat bei der Cloud Native Computing Foundation (CNCF) den Status Incubating und gehört zu **den ersten Schwerpunktprojekten im Seed-Programm des Youth Open Source Special Fund**.

Mit HAMi können Entwickler GPUs verschiedener Hersteller in einem Kubernetes-Cluster gemeinsam verwalten, einplanen und nutzen.

Dynamia und MetaX haben sich in den vergangenen Jahren mehrfach zur Verwaltung heterogener Rechenressourcen ausgetauscht und zusammengearbeitet.

Im Juli nahmen Dynamia und die HAMi-Community auf Einladung von MetaX an der World Artificial Intelligence Conference (WAIC 2026) teil. Sie teilten Erfahrungen mit der Unterstützung unterschiedlicher Chips und der Verwaltung heterogener Rechenressourcen.

Im Oktober vertiefte die HAMi-Community beim Open-Source-Workshop von MetaX auf der 26. China International Industry Fair den Austausch mit Entwicklern und Unternehmensteams zu GPU-Sharing, Isolation und heterogenem Scheduling.

Auf der Jahreskonferenz erläuterte Li anhand zweier MetaX-GPU-Server zwei Fragen, die in Unternehmen bei der Modellbereitstellung häufig aufkommen.

![Mengxuan Li, Mitgründer und CTO von Dynamia sowie einer der Hauptautoren von HAMi, bei seinem Vortrag auf der MACA-Konferenz](/images/events/dynamia-metax-maca-2026-recap/mengxuan-li-maca-talk.webp "unnumbered-caption")

## GPUs für Mehrkartenaufgaben auswählen und freie Kapazität nutzen

In ein und demselben Cluster passen manche Modelle nicht auf eine einzelne GPU, während andere Aufgaben nur einen Teil einer Karte benötigen. An zwei Beispielen zeigte Li, wie HAMi mit beiden Anforderungen umgeht.

Im ersten Beispiel reichen zwei Nutzer jeweils eine Aufgabe ein, die zwei GPUs zur gemeinsamen Verarbeitung benötigt. Bei exklusiver Zuteilung ganzer Karten sind alle vier GPUs belegt. Andere Aufgaben können die übrige Kapazität nicht nutzen, selbst wenn auf jeder Karte noch Speicher und Rechenleistung frei sind.

Mit HAMi können Entwickler bei der GPU-Anforderung angeben, wie viel Speicher und Rechenleistung sie pro Karte benötigen. Änderungen am Anwendungscode oder an den Container-Images sind dafür nicht nötig. Auf MetaX-GPUs sind die kleinsten Zuteilungsschritte **1 MB Speicher und 1 % Rechenleistung**.

Erhält die erste Aufgabe beispielsweise die Karten 0 und 1, kann HAMi bei ausreichendem freiem Speicher und verfügbarer Rechenleistung auch die zweite Aufgabe auf dieses Paar legen. Die Karten 2 und 3 stehen dann anderen Aufgaben zur Verfügung.

![Vergleich zwischen exklusiver und gemeinsamer GPU-Zuteilung für zwei Aufgaben](/images/events/dynamia-metax-maca-2026-recap/gpu-sharing-comparison.png "no-caption")

**Spielt es auf einem Server mit acht GPUs eine Rolle, welche vier Karten eine Aufgabe bekommt?**

In der von Li gezeigten Server-Topologie bildeten die acht MetaX-GPUs zwei Vierergruppen. Innerhalb jeder Gruppe waren die Karten über die schnelle MetaXLink-Verbindung gekoppelt.

Wählt man aus beiden Gruppen je zwei Karten, muss bei der Inferenz ein Teil der Daten über PCIe zwischen den Gruppen übertragen werden. Liegen alle vier Karten in derselben Gruppe, können sie über MetaXLink kommunizieren.

**HAMis topologiebewusstes Scheduling erkennt, wie die GPUs verbunden sind. Bei ausreichender Kapazität wählt es bevorzugt vier Karten aus derselben Gruppe, um gruppenübergreifende Kommunikation zu verringern.**

![Topologie von acht MetaX-GPUs in zwei Gruppen, in denen je vier Karten über MetaXLink verbunden sind](/images/events/dynamia-metax-maca-2026-recap/metaxlink-topology.png "no-caption")

## Von der gemeinsamen Integration zur gemeinsamen Pflege

In beiden Beispielen steht fest, wie viele GPUs die Aufgabe benötigt. In der Praxis müssen Unternehmen oft mehrere Inferenzkonfigurationen auf der Zielhardware testen, bevor sie sich für eine Bereitstellung entscheiden. Hier setzte die Zusammenarbeit zwischen Dynamia und MetaX bei der verteilten Inferenz an.

**Im September schlossen Dynamia und MetaX die Integration von MetaX-GPUs der C-Serie in das cloudnative Framework llm-d für verteilte Inferenz ab. Damit nahm llm-d erstmals eine in China entwickelte GPU in die offizielle Liste unterstützter Hardware auf.**

Dynamia übernahm die Entwicklung auf llm-d-Seite, die Ende-zu-Ende-Validierung und die Zusammenarbeit mit der Upstream-Community. MetaX stellte die Testumgebung, das vLLM-MetaX-Inferenz-Image und technische Unterstützung für den MXMACA-Software-Stack bereit.

Mit vLLM verifizierten die Teams die Inferenz mit Qwen3-14B auf einer GPU und mit DeepSeek-R1-Distill-Llama-70B auf einem Server mit acht GPUs. Die llm-d-Community hat die Messwerte beider Konfigurationen als Referenz für Unternehmensbereitstellungen veröffentlicht.

Für Qwen3-14B prüften die Teams außerdem eine Bereitstellung mit getrenntem Prefill und Decode (PD-Disaggregation). Eine Inferenzinstanz verarbeitet die Eingabe, während eine andere Schritt für Schritt die Antwort erzeugt.

Mit jeder neuen Version eines Inferenz-Frameworks müssen Unternehmen auch prüfen, ob ihre bestehenden Bereitstellungen stabil weiterlaufen. In der llm-d-Community pflegen inzwischen Ingenieure von Dynamia und MetaX die Integration gemeinsam und treiben ihre Weiterentwicklung voran.

## Wie die Zusammenarbeit weitergeht

Zum Abschluss erläuterte Li, wie die Zusammenarbeit weitergehen soll.

Für HAMi plant das Team, das topologiebewusste Scheduling für MetaX-SuperNodes sowie die GPU-Virtualisierung und -Partitionierung für die C600 weiter zu unterstützen. Auf llm-d-Seite wollen die Teams Bereitstellungen mit PD-Disaggregation auf Basis von SGLang weiter untersuchen.

Für Hardwaretests schlug Li vor, MetaX-GPUs in die Continuous-Integration-Pipelines von HAMi und llm-d einzubinden. So lassen sich mögliche Kompatibilitätsprobleme bei Codeänderungen erkennen und früher in der Community beheben.

Von GPU-Sharing und Scheduling mit HAMi bis zur verteilten Inferenz mit llm-d möchte Dynamia die Zusammenarbeit mit MetaX und weiteren Open-Source-Entwicklern fortsetzen. Dabei sollen Code, Bereitstellungskonfigurationen und Testergebnisse, die auf in China entwickelten GPUs geprüft wurden, weiter in Upstream-Projekte einfließen.

Wir hoffen, dass Unternehmen bei der ersten Bereitstellung eines Modells auf einer in China entwickelten GPU direkt auf von der Community geprüfte Konfigurationen zurückgreifen können. Auch beim Wechsel von einer auf mehrere GPUs oder beim Upgrade des Inferenz-Frameworks können aktualisierte Tests auf echter Hardware ihre Entscheidungen unterstützen.

**Aus den Erfahrungen eines Teams Ergebnisse zu machen, die andere Teams wiederverwenden können, ist der Grund, warum Dynamia und MetaX weiter zu Open Source beitragen.**
