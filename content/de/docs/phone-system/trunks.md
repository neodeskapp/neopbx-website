---
title: SIP-Trunks
description: Verbinde einen SIP-Anbieter anhand einer Vorlage oder von Hand und prüfe die Registrierung.
order: 2
---

Ein SIP-Trunk verbindet NeoPBX für Anrufe aus dem öffentlichen Telefonnetz und dorthin mit einem Anbieter. Auf der Seite des Trunks kannst du Abteilungen zuweisen und Anrufgrenzen festlegen.

![Die Trunk-Liste zeigt Anbieter und den Zustand der Trunks](shot:calling-trunks)

## Eine Anbietervorlage verwenden {#use-a-provider-template}

Öffne **SIP-Trunks** und wähle **Trunk hinzufügen**. Wähle Land und Produkt des Anbieters. Wähle die Variante aus deinem Vertrag, etwa mit Registrierung oder Verbindung per IP-Adresse. Fülle die Felder aus, die für diese Variante angezeigt werden. Trage eine Rufnummer pro Zeile ein. Die erste wird die Hauptnummer des Trunks.

Im deutschen Katalog gibt es Vorlagen für diese Produkte:

| Anbieter | Produkte |
|---|---|
| Plusnet | IPfonie Basic, IPfonie Extended, IPfonie Extended Connect |
| Deutsche Telekom | CompanyFlex SIP-Trunk, DeutschlandLAN SIP-Trunk, IP-basierter Festnetzanschluss mit Anmeldung per E-Mail-Adresse |
| Vodafone | Anlagen-Anschluss Plus, IP Anlagen-Anschluss |
| 1&1 Versatel | 1&1 Voice SIP |
| sipgate | sipgate trunking, einzelne SIP-Gerätekonten der Cloud-Telefonanlage |
| easybell | SIP-Trunk |
| Placetel | SIP-Trunking |
| fonial | SIP-Trunking |
| M-net | SIP-Trunk Basic und Premium |

## Einen allgemeinen Trunk einrichten {#set-up-a-generic-trunk}

Wähle **Allgemeiner SIP-Trunk**, wenn es für dein Produkt oder deine Variante keine Vorlage gibt. Frage den Anbieter nach Registrar oder Gegenstelle, Transport, Anmeldedaten und einem eventuellen ausgehenden Proxy. Verwende getrennte Felder für Benutzername und Authentifizierung, wenn der Anbieter beide Werte vorgibt. Übernimm die Vorgaben für Rufnummernanzeige, Nummernformate, DTMF und Codecs. Kläre, wo der Anbieter die gewählte Nummer übermittelt, damit NeoPBX sie einer eingehenden Rufnummer zuordnen kann.

Falls der Trunk sich registriert, prüfe zuerst die Registrierung. Rufe dann eine eigene Rufnummer an, um den eingehenden Anrufweg zu prüfen. Kontrolliere die angezeigte Rufnummer mit einem Anruf zwischen Nummern, die du selbst verwaltest. Die Befehle dafür stehen unter [Test im echten Netz](/docs/server/real-network-test).

## Die Registrierung prüfen {#check-registration}

Öffne den Trunk und sieh unter **Zustand** nach. Bei einem Trunk mit Registrierung fordert **Registrierung testen** Asterisk auf, die Anmeldung erneut zu senden. Die Seite aktualisiert sich, sobald der Anbieter antwortet. Ein Trunk mit Verbindung per IP-Adresse registriert sich nicht. Bei ausgeschaltetem Asterisk kann die Konsole keine Registrierung testen.
