---
title: Team-Chat und SMS
description: Schreib Kollegen im Team-Chat und beantworte SMS an Rufnummern deiner Abteilung.
order: 5
---

Im Chat unterhältst du dich direkt mit Kollegen, in Gruppen oder in deiner Abteilung. Mit einem SMS-Anbieter kann dein Team auch Nachrichten von außerhalb beantworten.

![Eine Unterhaltung im Team-Chat von Fernhill IT](shot:docs-chat)

## Kollegen schreiben {#message-colleagues}

1. Öffne **Chat** in der Konsole oder im Web-Telefon. Wähle **Neue Unterhaltung**, dann **Einer Person** oder **Einer Gruppe**. Wähle die Personen aus und starte die Unterhaltung. Der Chat deiner Abteilung erscheint, wenn du die Liste öffnest.
2. Schreib eine Nachricht und wähle **Senden**. Mit **Dateien anhängen** fügst du Dokumente oder Bilder hinzu. Schreibe ein At-Zeichen vor den Benutzernamen, um jemanden in der Unterhaltung zu benachrichtigen. Das klappt auch bei stummgeschalteten Unterhaltungen.
3. Für Standardantworten an externe Kontakte öffne **Chat-Einstellungen** und dann **Schnellantworten**.

Nur die Teilnehmer können Team-Unterhaltungen lesen. Eine Nachricht kann bis zu 4.000 Zeichen und zehn Anhänge enthalten. Die maximale Dateigröße steht unter **Allgemein** in den **Chat-Einstellungen**. Der Server kann inaktive externe Unterhaltungen schließen und alte Nachrichten samt Dateien nach Frist löschen.

## SMS anbinden {#connect-sms}

1. Richte eine öffentlich erreichbare [Konsolenadresse](/docs/server/settings#listener-storage-and-console) ein. Öffne **Chat-Einstellungen** und dann **SMS**. Wähle bei **SMS-Anbieter** den Eintrag **seven.io**. Trage **API-Schlüssel** und **Signaturschlüssel** vom Anbieter ein und wähle **Anbieter speichern**.
2. Hinterlege die **Webhook-Adresse** bei seven.io für eingehende SMS und Zustellberichte. Wähle dafür die Ereignisse `sms_mo` und `dlr`.
3. Wähle **Nummer hinzufügen**. Wähle die Nummer und unter **Geht an** eine Nebenstelle, Ringgruppe oder Warteschlange. Ohne Ziel sehen nur Aufsichten die Nachrichten. Bei einer Warteschlange erreichen sie angemeldete Agenten, die gerade keine Pause machen.
4. Öffne im **Chat** eine wartende Unterhaltung. Wähle **Übernehmen** oder antworte direkt. Du kannst sie an einen anderen Agenten abgeben oder als erledigt markieren. Schreibt der Absender danach erneut, entsteht eine neue Unterhaltung.

SMS können nur Text mit bis zu 1.530 Zeichen enthalten. Die Verteilung der Unterhaltungen ändert weder die Anrufreihenfolge noch die Zähler der Warteschlange. SMS folgen keinen Bürozeiten. Der Testanbieter arbeitet nur auf dem Server und verschickt keine SMS an echte Telefone.

## Berechtigungen und Kommandozeile {#permissions-and-command-line}

Auf Team-Unterhaltungen greifst du über deine Mitgliedschaft zu. Für externe Unterhaltungen brauchen Agenten `chat.view` in der jeweiligen Abteilung. Die Aufsicht verwaltet Unterhaltungen, Schnellantworten und Rufnummern mit `chat.edit` in dieser Abteilung. Für den SMS-Anbieter brauchst du `chat.edit` aus einer Systemrolle. In der Konsole bestätigst du dafür erneut deine Identität.

Rufe wartende Unterhaltungen mit den [Chat-Befehlen](/docs/command-line/reference/chat) ab.


```bash
neopbx chat list --show waiting
```
