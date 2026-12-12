---
title: Fax
description: Empfange Faxe als PDF auf jeder Nummer mit einem Schalter und sende Dokumente aus dem Webtelefon oder der Konsole.
order: 20
---

Fax funktioniert ohne Einrichtung. Jede Person mit Nebenstelle und jede Abteilung hat ein eigenes Faxpostfach, und eine Nummer nimmt mit einem Schalter auch Faxe an.

![Fax in der Konsole](shot:docs-fax)

## Faxe empfangen {#receive-faxes}

1. Öffne die Nummer unter **Admin**, **Eingehende Anrufe** und schalte **Diese Nummer nimmt auch Faxe an** ein. Die Nummer klingelt weiter für Anrufe; der Faxton eines Faxgeräts schickt den Anruf in ein Faxpostfach. Die Zeile unter dem Schalter nennt das Postfach: das eigene Postfach der Person bei einer Nummer, die direkt zu ihr führt, sonst das der Abteilung. Mit **Ändern** wählst du ein anderes.
2. Für eine Person steht derselbe Schalter auf ihrer Seite unter **Admin**, **Personen**: **Nimmt Faxe auf der eigenen Nummer an** gilt für jede Nummer, die direkt zu ihr führt.
3. Für Anrufe einer Leitung, die zu keiner eingetragenen Nummer passen, schaltest du auf der Seite der Leitung **Anrufe für hier nicht eingetragene Nummern nehmen auch Faxe an** ein.
4. Lies Faxe im Reiter **Fax** des Webtelefons oder unter **Supervisor**, **Anrufe**, **Faxe** für die Postfächer der Abteilungen, um die du dich kümmerst. Wenn du den [Mailversand](/docs/server/mail) eingerichtet hast, schickt ein Postfach empfangene Faxe auch als PDF per Mail.

In der Nummernliste zeigt ein Faxzeichen, welche Nummern Faxe annehmen, und das Menü jeder Nummer schaltet es ein oder aus. Unter **Einstellungen**, **Mail und Fax** legt **Neue Nummern nehmen Faxe an** fest, ob später eingetragene Nummern von Anfang an horchen.

Eine Nummer, die Faxe annimmt, nimmt jeden Anruf sofort an. Der Anrufer zahlt also ab der ersten Sekunde, auch wenn niemand abhebt. Ein Faxgerät ohne Faxton erreicht das gewohnte Sprachziel; wer abhebt, kann den Anruf als Fax übernehmen.

## Fax senden {#send-a-fax}

Wähle im Reiter **Fax** oder unter **Supervisor**, **Anrufe**, **Faxe** die Aktion **Fax senden**. Gib eine Nummer oder den Namen eines Kontakts ein, füge ein PDF oder Bilder hinzu und bei Bedarf ein Deckblatt. Vor dem Senden siehst du die Seiten so, wie der Empfänger sie bekommt. Das Fax zeigt seinen Fortschritt Seite für Seite und wird erneut versucht, wenn die Leitung besetzt ist. Es gelten die ausgehenden Regeln deiner Nebenstelle. NeoPBX sendet über T.38, wenn der Trunk das unterstützt, sonst über G.711 als Ton. An die interne Nummer eines anderen Faxpostfachs wird das Dokument direkt zugestellt.

Mit der Desktop-App druckst du auch aus jedem Programm als Fax: siehe [Desktop-App](/docs/web-caller/desktop-app#print-to-fax).

Für PDF-Uploads braucht der Server Poppler. Standardmäßig sind bis zu 50 Seiten pro Upload möglich. Empfangene Faxe bleiben standardmäßig 365 Tage gespeichert.

## Postfächer {#boxes}

Unter **Supervisor**, **Anrufe**, **Faxe**, **Postfächer** siehst du jedes Postfach mit den Lesenden und den Nummern, deren Faxe dort ankommen. Ein neues Postfach braucht nur einen Namen und wer es liest: eine Abteilung, eine Person oder ausgewählte Personen. Faxnummer, Mailadressen, interne Nummer, Kennung und Kopfzeile stehen unter **Mehr**, jeweils mit dem Wert, der gilt, wenn du das Feld leer lässt. Das eigene Postfach einer Person oder Abteilung gehört zu ihr und lässt sich nicht löschen.

## Berechtigungen und Kommandozeile {#permissions-and-command-line}

Eine Person liest ihr eigenes Postfach und sendet daraus. Mit `fax.view` liest du die Abteilungs- und geteilten Postfächer der jeweiligen Abteilungen, mit `fax.edit` verwaltest du Postfächer, auch das eigene Postfach einer Person (um bei einem fehlgeschlagenen Fax zu helfen, nicht um daraus zu senden). Zum Senden aus einem Abteilungs- oder geteilten Postfach brauchst du `fax.send` für dessen Abteilung. Zum Senden brauchst du außerdem eine eigene Nebenstelle. Die Servervorgaben änderst du mit `server.config`.

Rufe empfangene Faxe mit den [Faxbefehlen](/docs/command-line/reference/fax) ab oder lass die Nummern einer Person Faxe annehmen. Ersetze die IDs im Beispiel durch deine eigenen.

```bash
neopbx fax list --box 3 --direction in
neopbx users fax-on 6
```
