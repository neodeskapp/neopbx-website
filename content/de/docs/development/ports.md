---
title: Ports
description: Die Ports, die NeoPBX nach Plan standardmäßig nutzt: Konsole und API, SIP, der Ton der Anrufe und die eigene Schnittstelle von Asterisk auf dem Server.
order: 2
---

Das sind die Standardports im Plan von NeoPBX. Jeder ist eine Einstellung,
ein Server kann also andere Ports nutzen. Diese Tabelle ist die einzige Stelle
in der Doku, die sie auflistet.

| Port | Protokoll | Was darüber läuft |
|---|---|---|
| 3376 | TCP | Web-Konsole, API, Web-Telefon und die Provisionierung der Telefone, über einfaches HTTP |
| 443 | TCP | Dasselbe über HTTPS, wenn NeoPBX das Zertifikat selbst hält. Auch das SIP über WebSocket des Web-Telefons läuft über diesen Port |
| 5060 | UDP und TCP | SIP: Telefone und Trunks |
| 5061 | TCP | SIP über TLS |
| 10000 bis 10999 | UDP | RTP: der Ton der Anrufe |
| 8088 | TCP | Der HTTP-Server von Asterisk und das Asterisk REST Interface (ARI), nur auf 127.0.0.1 |

## Was drinnen bleibt {#what-stays-inside}

Der HTTP-Server von Asterisk und ARI lauschen nie auf einer Adresse von außen.
NeoPBX schreibt die Konfiguration von Asterisk selbst und bindet beide an
127.0.0.1, sodass nur der NeoPBX-Server auf derselben Maschine sie erreicht.
