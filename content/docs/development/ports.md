---
title: Ports
description: The ports NeoPBX is planned to use by default: the console and API, SIP, the audio of calls, and Asterisk's own interface on the server itself.
order: 2
icon: lan
---

These are the default ports in NeoPBX's plan. Each one is a setting, so a
server can use other ports. This table is the one place in the docs that
lists them.

| Port | Protocol | What it carries |
|---|---|---|
| 3376 | TCP | The web console, the API, the web caller and phone provisioning, over plain HTTP |
| 443 | TCP | The same over HTTPS, when NeoPBX holds the certificate itself. The web caller's SIP over WebSocket goes through this port too |
| 5060 | UDP and TCP | SIP: phones and trunks |
| 5061 | TCP | SIP over TLS |
| 10000 to 10999 | UDP | RTP: the audio of calls |
| 8088 | TCP | Asterisk's HTTP server and the Asterisk REST Interface (ARI), only on 127.0.0.1 |

## What stays inside

Asterisk's HTTP server and ARI never listen on an outside address. NeoPBX
writes Asterisk's configuration itself and binds them to 127.0.0.1, so only
the NeoPBX server on the same machine reaches them.
