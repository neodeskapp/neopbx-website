---
title: Anrufbenachrichtigungen und Web-Push
description: Lass dich bei Anrufen in einem Hintergrund-Tab oder bei geschlossenem Web-Telefon benachrichtigen.
order: 3
---

Öffne die **Einstellungen** des Web-Telefons und erlaube **Benachrichtigungen**. Der Browser fragt nach deiner Zustimmung. Ein offener Telefon-Tab kann im Hintergrund klingeln und eine Benachrichtigung anzeigen, wenn du die Einstellung für Hintergrund-Tabs einschaltest.

## Anrufe ohne offenen Tab bekommen {#get-calls-with-no-tab-open}

Schalte unter **Anrufe ohne offenen Tab** die Option **Anrufe in diesem Browser bekommen, wenn kein Tab offen ist** ein. Mit **Testbenachrichtigung senden** prüfst du die Zustellung. Wenn du eine Anrufbenachrichtigung öffnest, startet das Web-Telefon und holt den Anruf heran, falls er noch klingelt. Ist der Anruf beendet oder hat jemand abgehoben, zeigt das Telefon das an.

Unter **Browser, die deine Anrufe bekommen** kannst du Browser entfernen, die du nicht mehr nutzt. Wenn du den Server verwaltest, legst du unter **Push auf diesem Server** fest, ob er Push sendet und ob Name und Nummer des Anrufers enthalten sind. Standardmäßig fehlen diese Angaben in der Benachrichtigung. Der Server braucht Internetzugang zum Push-Dienst des Browsers.

## Prüfen, was dein Browser unterstützt {#check-what-your-browser-supports}

| Browser | Ohne offenen Telefon-Tab |
|---|---|
| Chrome, Edge und andere Chromium-Browser auf dem Desktop | Push funktioniert, solange der Browser läuft, auch im Hintergrund. |
| Chrome auf Android | Push kann ankommen, wenn Chrome geschlossen ist. |
| Firefox auf dem Desktop oder auf Android | Push ist verfügbar. Auf dem Desktop muss Firefox laufen. |
| Safari ab macOS Ventura | Push kann ankommen, während Safari geschlossen ist. Safari fragt nach einem Klick nach der Erlaubnis. |
| Browser ab iOS und iPadOS 16.4 | Öffne die installierte Web-App vom Home-Bildschirm und schalte Push dort ein. Ein normaler Browser-Tab kann Push nicht abonnieren. |

Push verwendet den Benachrichtigungston des Systems. Öffne die Benachrichtigung, um zum Telefon zu gelangen.
