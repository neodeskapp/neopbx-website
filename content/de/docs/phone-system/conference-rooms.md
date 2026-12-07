---
title: Telefonkonferenzräume
description: Gib Teilnehmern eine Nummer für Gruppengespräche und lass Moderatoren den Raum steuern.
order: 18
---

Ein Konferenzraum gibt einem Gruppengespräch eine interne Nummer. Du kannst auch eine eingehende Rufnummer, eine eingehende Regel oder eine Menütaste auf den Raum legen.

## Raum einrichten {#set-up-a-room}

1. Öffne **Konferenzräume** und wähle **Raum hinzufügen**. Wähle eine Abteilung und eine freie interne Nummer.
2. Lege eine PIN für Teilnehmer, für Moderatoren oder für beide fest. Füge Nebenstellen als Moderatoren hinzu, wenn sie den Raum ohne PIN moderieren sollen.
3. Lege fest, wann der Raum geöffnet ist, ob Teilnehmer auf die Moderation warten und was sie beim Kommen und Gehen anderer hören. Speichere den Raum.

Gib die Nummer und die Teilnehmer-PIN weiter. Wartet der Raum auf die Moderation, hören Anrufer bis dahin Musik. Außerhalb der Öffnungszeiten hören sie, dass der Raum geschlossen ist. Ein Raum fasst bis zu 200 Teilnehmer.

## Konferenz moderieren {#run-the-conference}

Öffne den Raum. Du siehst, wer gerade spricht. Als Moderator kannst du Teilnehmer stummschalten oder entfernen, den Raum sperren, eine interne Nebenstelle dazuholen oder das Gespräch für alle beenden. Im Telefonkonferenzraum kannst du das Gespräch weder aufzeichnen noch externe Nummern dazuholen. Für Gespräche mit Video im Browser gibt es [Videokonferenzen](/docs/web-caller/meetings).

## Berechtigungen und Kommandozeile {#permissions-and-command-line}

Mit `conference.view` siehst du die Räume. Mit `conference.edit` richtest du sie ein. Zugewiesene Moderator-Nebenstellen und Personen mit `conference.moderate` in der jeweiligen Abteilung können den Raum in der Konsole steuern.

Rufe die Räume mit den [Konferenzbefehlen](/docs/command-line/reference/conferences) ab.


```bash
neopbx conferences list
```
