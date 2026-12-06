---
title: Nebenstellen und Geräte
description: Lege eine Nebenstelle an, melde ein SIP-Gerät an und finde freie interne Nummern.
order: 1
---

Eine Nebenstelle ist eine interne Nummer in einer Abteilung. Sie kann zu einer Person, einem Raum oder einem gemeinsam genutzten Telefon gehören. Jede Person kann eine Nebenstelle haben. Mehrere Geräte derselben Nebenstelle können zugleich klingeln.

![Die Liste der Nebenstellen zeigt Personen, Abteilungen und Geräte](shot:calling-extensions)

## Eine Nebenstelle hinzufügen {#add-an-extension}

Öffne **Nebenstellen** und wähle **Nebenstelle hinzufügen**. Wähle eine Abteilung und eine freie Nummer. Das Formular schlägt die nächste freie Nummer vor. Verwende zwei bis acht Ziffern ohne führende Null. NeoPBX hält Notrufnummern frei.

Gib einen Namen ein und wähle bei einer persönlichen Nebenstelle eine **Person**. Lege unter **Externe Anrufe** fest, ob die Nebenstelle alle Nummern, nur Nummern im eigenen Land oder nur interne Nummern anrufen darf. Du kannst auch die ausgehende Rufnummer und die Klingeldauer einstellen.

## Ein Gerät hinzufügen {#add-a-device}

Öffne die Nebenstelle und wähle **Gerät hinzufügen**. Zur Wahl stehen Tischtelefon, Web-Caller, Telefon-App, Analog-Adapter und anderes SIP-Gerät. Wähle für ein SIP-Softphone, das du von Hand einrichtest, **Anderes SIP-Gerät**. Wähle den Transport, den das Telefon unterstützt. Tischtelefone können UDP, TCP oder TLS verwenden. Das Web-Telefon nutzt WebSocket und meldet sich über deine Browsersitzung an.

Übertrage Server, Port, Transport, Benutzernamen und Passwort aus dem Dialog zur SIP-Anmeldung ins Telefon. Fragt das Telefon nach einem zusätzlichen Authentifizierungsnamen, verwende denselben Benutzernamen. Manche Softphones können den QR-Code im Dialog scannen. Er enthält das SIP-Passwort.

Der Dialog zeigt das Passwort beim Anlegen des Geräts einmal an. Schließe ihn nach der Einrichtung. Mit **Passwort zeigen…** kannst du es nach Bestätigung deines Konsolenpassworts erneut ansehen. NeoPBX hält das im Prüfprotokoll fest. **Neues Passwort…** ersetzt das bisherige Passwort. Trage das neue Passwort auch im Gerät ein.

Prüfe nach der Anmeldung am Telefon den Registrierungsstatus auf der Seite der Nebenstelle. Kann NeoPBX den Status von Asterisk nicht abfragen, zeigt es ihn als unbekannt an. Die automatische Einrichtung findest du unter [Tischtelefone provisionieren](/docs/server/provisioning).

## Eine freie Nummer finden {#find-a-free-number}

Öffne unter **Nebenstellen** das Menü **Mehr** und wähle **Nummernplan**. Dort siehst du freie Bereiche, vergebene Nummern und Nummern, die für Notrufe freigehalten werden. Der angezeigte Standardbereich reicht von 100 bis 999. Hat die Abteilung einen eigenen Bereich, siehst du diesen. Nebenstellen, Gruppen, Warteschlangen und andere Ziele mit Nummer teilen sich denselben internen Nummernraum.
