---
title: Rufnummern und eingehende Regeln
description: Weise Anbieternummern Ziele zu und leite Anrufe anhand der Nummer des Anrufers weiter.
order: 3
---

Jede externe Rufnummer, auch DID genannt, gehört zu einem Trunk und einer Abteilung. Ihr Ziel bestimmt, wohin eingehende Anrufe normalerweise gehen.

![Rufnummern der Anbieter mit ihren Trunks und Zielen](shot:calling-numbers)

## Rufnummern hinzufügen und ein Ziel setzen {#add-numbers-and-set-a-destination}

Öffne **Rufnummern** und wähle **Nummern hinzufügen**. Wähle Trunk und Abteilung. Du kannst eine Nummer oder einen zusammenhängenden Bereich mit bis zu 1.000 Nummern hinzufügen. Lege ein Ziel fest, etwa eine Nebenstelle, Ringgruppe, Warteschlange oder die digitale Rezeption.

Wenn für die Rufnummer [Geschäftszeiten](/docs/phone-system/office-hours) gelten, kann der Zeitplan Anrufe außerhalb der Öffnungszeiten, während einer Pause oder an einem Feiertag umleiten.

## Anrufe nach Anrufer weiterleiten {#route-by-caller}

Öffne **Anrufregeln**, wähle **Eingehend** und dann **Eingehende Regel hinzufügen**. Wähle die angerufene Rufnummer, ein Anrufermuster und ein Ziel. Verwende `anonymous` für Anrufer ohne sichtbare Nummer, `*` für alle oder setze `*` vor oder hinter eine Ziffernfolge, um ein Nummernende oder einen Nummernanfang abzugleichen.

NeoPBX prüft die Regeln für die angerufene Nummer der Reihe nach. Eine Regel kann Geschäftszeiten folgen und das Ziel für den aktuellen Zustand verwenden. Greift keine Regel, verwendet NeoPBX das Ziel der Rufnummer. Gibt es dort ebenfalls kein passendes Ziel, kann der Anruf an das Standardziel des Trunks gehen. Ein Trunk kann keinen Anruf an eine DID weitergeben, die einem anderen Trunk zugeordnet ist.
