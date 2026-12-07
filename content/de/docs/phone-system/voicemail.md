---
title: Voicemail
description: Leite unbeantwortete Anrufe an persönliche oder geteilte Mailboxen weiter, nimm Ansagen auf und hör Nachrichten ab.
order: 15
---

Jede Nebenstelle hat eine Mailbox. Eine geteilte Mailbox eignet sich, wenn mehrere Personen Nachrichten für dieselbe Nummer abhören sollen.

![Die geteilte Support-Mailbox von Fernhill IT](shot:docs-mailboxes)

## Eine Mailbox einrichten {#set-up-a-mailbox}

1. Öffne **Voicemail** und wähle deine **Mailbox**. Aktiviere unter **Einstellungen** die Option **Anrufer können Nachrichten hinterlassen**. Mit **Unbeantwortete Anrufe annehmen** springt die Mailbox ein, wenn niemand abhebt.
2. Öffne **Ansagen**. Wähle bei **Nicht erreichbar** oder **Im Gespräch** die Aktion **Hochladen…** oder **Am Telefon aufnehmen**. Soll im Urlaub eine andere Ansage laufen, nimm **Vorübergehend** auf und aktiviere unter **Einstellungen** die Option **Vorübergehende Ansage abspielen**.
3. Für eine geteilte Mailbox öffnest du **Mailboxen** und wählst **Geteilte Mailbox anlegen**. Vergib eine freie **Nummer**, wähle die **Abteilung** und füge unter **Wer sie abhört** Nebenstellen hinzu. Wähle die Mailbox als Ziel **Voicemail** bei einer Rufnummer, einer eingehenden Regel, einem Menü oder einer Weiterleitung.

## Nachrichten abhören {#listen-to-messages}

Öffne unter **Voicemail** den Reiter **Nachrichten** und wähle eine Zeile. Beim Abspielen wird die Nachricht als abgehört markiert. **Weiterleiten…** schickt eine Kopie an eine andere Mailbox. Wähle `*97`, um das Abhörmenü zu öffnen. An einem anderen Telefon oder über eine Rufnummer für das Abhörmenü gibst du Mailboxnummer und PIN ein, jeweils gefolgt von der Rautetaste. Die PIN legst du unter **Einstellungen** fest. Ein Tischtelefon mit Nachrichtenlampe kann neue Nachrichten anzeigen.

Anrufer hören die Ansage und sprechen nach dem Signalton. Mit der Rautetaste überspringen sie die Ansage. Mit der Sterntaste erreichen sie die eingestellte Vermittlung. Eine volle Mailbox nimmt keine weiteren Nachrichten an. Ist der [Mailversand](/docs/server/mail) eingerichtet, verschickt **Mail bei neuen Nachrichten** einen Link oder die Aufnahme. Für zu große Anhänge kommt ein Link.

## Berechtigungen und Kommandozeile {#permissions-and-command-line}

Der Besitzer und zugewiesene Nebenstellen können ihre Nachrichten abhören. Mit `voicemail.view` öffnest du **Mailboxen** für die jeweiligen Abteilungen. Mit `voicemail.edit` verwaltest du geteilte Mailboxen. Für Aufbewahrung, Kontingente und PIN-Vorgaben brauchst du `server.config`.

Rufe mit den [Voicemail-Befehlen](/docs/command-line/reference/voicemail) die Mailboxen ab, auf die dein Token zugreifen kann.


```bash
neopbx voicemail mine
```
