---
title: Tischtelefone provisionieren
description: Lege ein Telefonprofil an, trage die HTTPS-Adresse am Gerät ein und prüfe Modell und Firmware.
order: 7
---

Beim Provisionieren erhält das Telefon sein SIP-Konto und unterstützte Einstellungen über HTTPS. Die Profile verwaltest du mit den [Telefonbefehlen](/docs/command-line/reference/phones) oder der [API](/docs/development/api-reference). Lege zuerst ein eingeschaltetes Tischtelefon-Gerät an einer Nebenstelle an.

## Telefon zuweisen und URL abrufen {#assign-a-phone-and-get-its-url}

1. Öffne **Telefone** und wähle **Telefon hinzufügen**. Wähle Hersteller und Modell. Gib die MAC-Adresse ein und weise das Telefon einer Nebenstelle und einem vorhandenen Tischtelefon-Gerät zu oder lege dafür eines an.
2. Öffne das gespeicherte Telefon. Wähle **URL und QR-Code zeigen** und bestätige deine Identität. Trage die Provisionierungs-URL am Telefon ein. Sie gibt Zugriff auf die SIP-Konfiguration. Halte sie vertraulich und hinterlege am Telefon die neue URL, falls du sie änderst.
3. Prüfe im **Abrufprotokoll** die Anfragen des Telefons und auf der Nebenstellenseite seine Registrierung. Unter **Unterstützte Telefone** siehst du die Funktionen je Modell. Unter **Provisioning-Einstellungen** stellst du Serveradresse, Regeln für den ersten Abruf, Zertifikate und unterstützte Suchverfahren ein.

![Die Telefonliste der Beispielfirma mit Geräten der vier Hersteller](shot:docs-phones)

Zum Ansehen brauchst du `device.view`, zum Anlegen und Ändern `device.edit`. Für Servervorgaben brauchst du `server.config`. Unterstützte Telefone finden die URL über DHCP-Option 66, SIP Plug and Play oder Yealink RPS. Ein Scanner, der die MAC-Adresse wie eine Tastatur eingibt, füllt das Feld aus. Einen Kamerascanner gibt es in der Konsole noch nicht.

Finde das genaue Modell und die Hardware-Revision in den [Telefonbefehlen](/docs/command-line/reference/phones).


```bash
neopbx phones models
```

In der Konfigurationsvorschau siehst du ausgelassene Einstellungen. Wenn das Telefon es unterstützt, kannst du einen neuen Abruf oder Neustart anstoßen.

## Anbieter und Firmware prüfen {#check-the-vendor-and-firmware}

| Anbieter | Was du am Telefon prüfen solltest |
|---|---|
| Yealink | Prüfe, wie das Gerät die MAC-Adresse sendet und ob es die neue URL nach dem ersten Neustart abruft. Die RPS-Signatur wurde gegen die Beispiele des Anbieters geprüft. Antworten eines echten RPS-Kontos sind noch offen. NeoPBX hat kein Yealink-CA-Zertifikat zur Prüfung der Gerätezertifikate. |
| Snom | Prüfe User-Agent, MAC-Ersetzung, optionales SRTP und die verwendeten Tastentypen. Der Treiber lässt die Einstellungen für entferntes Telefonbuch und Multicast-Durchsagen aus. NeoPBX prüft unterstützte Snom-Gerätezertifikate. Ältere SHA-1-Ketten bestehen die Prüfung nicht. |
| Fanvil | Die Kontodatei pro MAC-Adresse ist umgesetzt. Prüfe den genauen User-Agent und die Dateiabrufe für die Hardware-Revision. Die Zuordnung der XML-Felder, der automatische Wechsel auf die Geräte-URL sowie Signale für Abruf und Neustart brauchen noch Bestätigung. |
| Grandstream | Prüfe User-Agent, Wechsel auf die Geräte-URL beim ersten Kontakt, Codec-Einstellungen, NOTIFY-Authentifizierung, Durchsagen und Erweiterungstasten mit der vorgesehenen Firmware. Die Dateiabrufe hängen von der Firmware ab. Der Katalog umfasst nur die aufgeführten Modelle und Revisionen. |

Richte in der Vorschau ausgelassene Funktionen am Telefon selbst ein. Andere Umleitungsdienste der Hersteller sind derzeit nicht umgesetzt.
