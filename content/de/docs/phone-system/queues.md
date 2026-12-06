---
title: Warteschlangen
description: Richte Strategien für Agenten, Ansagen, Rückrufe und die Messung der Servicezeit ein.
order: 9
---

Eine Warteschlange nimmt Anrufe an und spielt Musik, während sie die Anrufe Agenten anbietet. Wähle ihre interne Nummer direkt oder setze sie als Ziel für eingehende Anrufe.

![Warteschlangen mit ihren Strategien und Agenten](shot:calling-queues)

## Festlegen, wer klingelt {#choose-who-rings}

Öffne **Warteschlangen** und wähle **Warteschlange hinzufügen**. Weise eine Abteilung, eine interne Nummer und die Nebenstellen zu, die Anrufe annehmen. Lege die Klingeldauer pro Angebot und die Nachbearbeitungszeit nach dem Gespräch fest.

| Strategie | Wie die Warteschlange Anrufe anbietet |
|---|---|
| Alle klingeln | Bietet den Anruf allen freien Agenten gleichzeitig an. |
| Der Reihe nach | Versucht Agenten in Listenreihenfolge, bei Bedarf ab einer zufälligen Position. |
| Rundlauf | Beginnt nach dem Agenten, der das letzte Angebot bekam. |
| Am längsten frei, wenigste Gesprächszeit oder wenigste Annahmen | Wählt nach der freien Zeit oder den Zählern dieser Warteschlange. |
| Drei auf einmal | Bietet den Anruf drei Agenten nach Listenreihenfolge oder zufällig an. |
| Nach Kompetenz | Verwendet innerhalb einer Stufe gleichzeitiges Klingeln, zufälligen Start, Rundlauf oder die wenigsten Annahmen. Weitere Stufen können abhängig von Verfügbarkeit oder Zeit hinzukommen. |

Unter **Meine Warteschlangen** melden sich Agenten je Warteschlange an. Eine Pause gilt in allen ihren Warteschlangen. Wer telefoniert, Pause macht oder einen Anruf nachbearbeitet, wird übersprungen. Du kannst eine automatische Abmeldung nach mehreren verpassten Angeboten in Folge einstellen.

## Wartezeit und Rückrufe einstellen {#set-waiting-and-callbacks}

Lege Wartemusik, Ansagen, die maximale Zahl der Wartenden und die maximale Wartezeit fest. Wähle Ziele für volle Warteschlangen, Zeitüberschreitungen und Zeiten ohne angemeldete Agenten.

Wenn Rückrufe angeboten werden, können Anrufer mit einer Rufnummer die eingestellte Taste drücken und auflegen. Sie behalten ihren Platz. Du kannst auch bei Ablauf der Wartezeit einen Rückruf eintragen lassen. Ist der Anrufer an der Reihe, ruft NeoPBX zuerst einen Agenten an. Sobald er abhebt, wählt NeoPBX die Rufnummer nach den ausgehenden Regeln des Agenten.

## Die Servicezeit prüfen {#check-the-service-level}

Lege die Servicezeit der Warteschlange fest. Die Live-Ansicht markiert Anrufer, die länger warten, und zählt Anrufe innerhalb der Zielzeit, Überschreitungen, abgebrochene Anrufe und Rückrufe. Beim Serverneustart beginnen die Live-Zähler von vorn. Du kannst sie auch nach Zeitplan oder von Hand zurücksetzen.
