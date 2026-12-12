---
title: Fax
description: Empfange Faxe als PDF, leite Faxsignale an ein Postfach und sende Dokumente aus der Konsole.
order: 20
---

Ein Faxpostfach sammelt empfangene und gesendete Dokumente. Du kannst eine eigene Faxnummer einrichten oder eine Nummer für Sprache und Fax nutzen. Ihre Faxe lesen und senden die Leute im Web-Telefon; siehe [Faxe senden und lesen](/docs/web-caller/fax).

![Faxpostfächer in der Konsole](shot:docs-fax)

## Faxe empfangen {#receive-faxes}

1. Öffne **Fax** und wähle **Postfächer**, dann **Postfach hinzufügen**. Wähle ein persönliches Postfach, ein Abteilungspostfach oder ein geteiltes Postfach. Lege Name, Nummern und Zugriff fest.
2. Leite eine Rufnummer oder eingehende Regel an das Faxpostfach weiter. Soll dieselbe Nummer weiterhin Sprachanrufe annehmen, wähle im Reiter **Postfächer** unter **Faxerkennung auf Sprachnummern** die Aktion **Nummer hinzufügen**. Wähle die Nummer und unter **Faxe gehen an** das Ziel.
3. Öffne unter **Empfangen** das PDF oder lade es herunter. Wenn du den [Mailversand](/docs/server/mail) eingerichtet hast, kann das Postfach auch das PDF oder einen Link verschicken.

Die Faxerkennung achtet auf den Faxton des Anrufers. Sendet ein Gerät keinen Faxton, geht der Anruf ans gewohnte Sprachziel. [So funktioniert die Faxerkennung](/docs/phone-system/fax/detection) sagt, was es den Anrufer kostet, wenn eine Nummer auf Faxgeräte horcht.

## Fax senden {#send-a-fax}

Wähle unter **Fax** die Aktion **Fax senden**. Wähle das Postfach, gib eine Empfängernummer ein und hänge ein PDF oder Bild an. Bei Bedarf kannst du ein Deckblatt ergänzen. Unter **Gesendet** siehst du den Fortschritt und erneute Versuche. Es gelten die ausgehenden Regeln der sendenden Nebenstelle. NeoPBX sendet über T.38, wenn der Trunk das unterstützt, sonst über G.711 als Ton. An die interne Nummer eines anderen Faxpostfachs wird das Dokument direkt zugestellt.

Mit der Desktop-App druckst du auch aus jedem Programm als Fax: siehe [Desktop-App](/docs/web-caller/desktop-app#print-to-fax).

Für PDF-Uploads braucht der Server Poppler. Standardmäßig sind bis zu 50 Seiten pro Upload möglich. Empfangene Faxe bleiben standardmäßig 365 Tage gespeichert.

## Berechtigungen und Kommandozeile {#permissions-and-command-line}

Wer Zugriff auf ein Postfach hat, kann dessen Faxe lesen. Mit `fax.view` liest du die Postfächer der jeweiligen Abteilungen. Mit `fax.edit` verwaltest du sie. Willst du aus einem Postfach senden, das du nicht lesen kannst, brauchst du `fax.send` für dessen Abteilung. Zum Senden brauchst du außerdem eine eigene Nebenstelle. Die Servervorgaben änderst du mit `server.config`.

Rufe empfangene Faxe mit den [Faxbefehlen](/docs/command-line/reference/fax) ab. Ersetze die Postfach-ID im Beispiel durch deine eigene.


```bash
neopbx fax list --box 3 --direction in
```
