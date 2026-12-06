---
title: Tischtelefone provisionieren
description: Lege ein Telefonprofil an, trage die HTTPS-Adresse am Gerät ein und prüfe Modell und Firmware.
order: 7
---

Beim Provisionieren erhält das Telefon sein SIP-Konto und unterstützte Einstellungen über HTTPS. Die Profile verwaltest du mit den [Telefonbefehlen](/docs/command-line/reference/phones) oder der [API](/docs/development/api-reference). Lege zuerst ein eingeschaltetes Tischtelefon-Gerät an einer Nebenstelle an.

## Ein Telefon zuweisen und seine URL abrufen {#assign-a-phone-and-get-its-url}

Liste die unterstützten Modelle mit diesem Befehl auf. Wähle genau das Modell und die Hardware-Revision deines Geräts.

```bash
neopbx phones models
```

Lege ein Telefon mit Modell, MAC-Adresse und der Geräte-ID der Nebenstelle an. Rufe dann seine Provisionierungs-URL ab und trage sie in den Provisionierungseinstellungen am Telefon ein. Das Token in der URL erlaubt den Zugriff auf die Konfiguration. Halte die URL geheim. Wenn du sie erneuerst, trage die neue URL am Telefon ein.

Prüfe in der Konfigurationsvorschau, welche Einstellungen das Modell nicht verwenden kann. Kontrolliere nach dem Abruf das Abrufprotokoll des Telefons und den Registrierungsstatus der Nebenstelle. Bei unterstützten Geräten kann NeoPBX über Asterisk einen erneuten Abruf oder Neustart anfordern. Je nach Anbieter und Einrichtung findet ein Telefon seine URL über DHCP-Option 66, SIP Plug and Play oder Yealink RPS.

## Anbieter und Firmware prüfen {#check-the-vendor-and-firmware}

| Anbieter | Was du am Telefon prüfen solltest |
|---|---|
| Yealink | Prüfe, wie das Gerät die MAC-Adresse sendet und ob es die neue URL nach dem ersten Neustart abruft. Die RPS-Signatur wurde gegen die Beispiele des Anbieters geprüft. Antworten eines echten RPS-Kontos sind noch offen. NeoPBX hat kein Yealink-CA-Zertifikat zur Prüfung der Gerätezertifikate. |
| Snom | Prüfe User-Agent, MAC-Ersetzung, optionales SRTP und die verwendeten Tastentypen. Der Treiber lässt die Einstellungen für entferntes Telefonbuch und Multicast-Durchsagen aus. NeoPBX prüft unterstützte Snom-Gerätezertifikate. Ältere SHA-1-Ketten bestehen die Prüfung nicht. |
| Fanvil | Die Kontodatei pro MAC-Adresse ist umgesetzt. Prüfe den genauen User-Agent und die Dateiabrufe für die Hardware-Revision. Die Zuordnung der XML-Felder, der automatische Wechsel auf die Geräte-URL sowie Signale für Abruf und Neustart brauchen noch Bestätigung. |
| Grandstream | Prüfe User-Agent, Wechsel auf die Geräte-URL beim ersten Kontakt, Codec-Einstellungen, NOTIFY-Authentifizierung, Durchsagen und Erweiterungstasten mit der vorgesehenen Firmware. Die Dateiabrufe hängen von der Firmware ab. Der Katalog umfasst nur die aufgeführten Modelle und Revisionen. |

Richte in der Vorschau ausgelassene Funktionen am Telefon selbst ein. Andere Umleitungsdienste der Hersteller sind derzeit nicht umgesetzt.
