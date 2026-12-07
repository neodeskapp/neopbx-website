---
title: Ports
description: Die Standardports für Konsole, Reverse Proxy und Asterisk in einer Docker-Installation.
order: 2
---

Die Docker-Container nutzen das Netz des Hosts. Konsole, API und Web-Telefon verwenden dieselben HTTP- und HTTPS-Listener. Asterisk hat eigene Ports für SIP, Medien und die lokale Verbindung zum Server.

| Port | Protokoll | Was darüber läuft | Einstellung |
|---|---|---|---|
| 3376 | TCP | Konsole und HTTP-API. Das Docker-Image lauscht standardmäßig auf allen Adressen. | `NEOPBX_PORT` und `NEOPBX_HOST` |
| 3377 | TCP | HTTPS für Tischtelefone mit Gerätezertifikat. Die Installationsskripte setzen diesen Port. | `NEOPBX_PROVISIONING_PORT` |
| 443 | TCP | HTTPS für Konsole, API, Web-Telefon und Provisionierung. | `NEOPBX_HTTPS_PORT`, wenn NeoPBX HTTPS bereitstellt. |
| 80 | TCP | HTTP-01-Anfragen und Weiterleitung auf HTTPS, wenn NeoPBX HTTPS bereitstellt. | `NEOPBX_HTTP_PORT` |
| 5060 | UDP und TCP | SIP-Port von Asterisk. | `NEOPBX_SIP_PORT` |
| 5061 | TCP | SIP über TLS, wenn eingeschaltet. | `NEOPBX_SIP_TLS_PORT` |
| 10000 bis 10999 | UDP | RTP-Bereich von Asterisk für Audio und Video. | `NEOPBX_RTP_PORT_START` und `NEOPBX_RTP_PORT_END` |
| 4000 bis 4999 | UDP | Eingestellter Bereich für T.38-Fax in Asterisk. | Fest. |
| 8088 | TCP | HTTP und Asterisk REST Interface (ARI) auf der Loopback-Adresse. | `NEOPBX_ASTERISK_ARI_URL` |

## Was drinnen bleibt {#what-stays-inside}

Der Server schreibt die Loopback-Adresse in die Asterisk-Konfiguration, damit er ARI auf demselben Host erreicht. Belasse ARI auf Loopback. Wenn du [HTTPS für die Konsole einrichtest](/docs/getting-started/install#put-https-in-front-of-the-console), beschränke auch den direkten Zugriff auf den Konsolenport.
