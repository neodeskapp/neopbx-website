---
title: Ports
description: The default ports for the console, reverse proxy and Asterisk in a Docker installation.
order: 2
icon: lan
related: /docs/server/asterisk, /docs/server/settings
---

The Docker containers use the host's network. The console, API and web caller use the same HTTP and HTTPS listeners. Asterisk uses its own ports for SIP, media and the local link to the server.

| Port | Protocol | What it carries | Setting |
|---|---|---|---|
| 3376 | TCP | Console and HTTP API. The Docker image listens on all addresses by default. | `NEOPBX_PORT` and `NEOPBX_HOST` |
| 3377 | TCP | HTTPS for desk phones with device certificates. The installers set this port. | `NEOPBX_PROVISIONING_PORT` |
| 443 | TCP | HTTPS for the console, API, web caller and provisioning. | `NEOPBX_HTTPS_PORT` when NeoPBX serves HTTPS. |
| 80 | TCP | HTTP-01 challenges and redirection to HTTPS when NeoPBX serves HTTPS. | `NEOPBX_HTTP_PORT` |
| 5060 | UDP and TCP | SIP listener for Asterisk. | `NEOPBX_SIP_PORT` |
| 5061 | TCP | SIP over TLS, when enabled. | `NEOPBX_SIP_TLS_PORT` |
| 10000 to 10999 | UDP | Asterisk RTP range for audio and video. | `NEOPBX_RTP_PORT_START` and `NEOPBX_RTP_PORT_END` |
| 4000 to 4999 | UDP | Asterisk's configured T.38 fax range. | Fixed. |
| 8088 | TCP | Asterisk HTTP and the Asterisk REST Interface (ARI) on loopback. | `NEOPBX_ASTERISK_ARI_URL` |

## What stays inside

The server writes the loopback address into Asterisk's configuration so it can reach ARI on the same host. Keep ARI on loopback. When you [put HTTPS in front of the console](/docs/getting-started/install#put-https-in-front-of-the-console), restrict direct access to the console port as well.
