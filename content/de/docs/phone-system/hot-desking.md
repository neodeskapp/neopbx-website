---
title: Geteilte Tischtelefone
description: Teile ein Tischtelefon, damit sich Kollegen mit ihren eigenen Nebenstellen anmelden können.
order: 19
---

Beim Hot Desking nutzen mehrere Personen dasselbe Telefon. Solange jemand angemeldet ist, telefoniert das Gerät über dessen Nebenstelle.

![Geteilte Tischtelefone und ihre Anmeldungen](shot:docs-hot-desking)

## Telefon teilen {#share-a-phone}

1. Öffne **Hot Desking** und wähle **Telefon teilen**. Wähle ein Tischtelefon, einen analogen Adapter oder ein SIP-Gerät. Lege bei Bedarf eine tägliche Abmeldezeit fest.
2. Wähle **Wer sich anmelden darf…**. Aktiviere **Darf sich an geteilten Telefonen anmelden** für die gewünschten Nebenstellen. Bitte die Personen, unter **Mein Status** eine **PIN für geteilte Telefone** festzulegen.
3. Wähle am Telefon den Wählcode mit der eigenen Nebenstelle, etwa `*77*201`. Gib die PIN ein und drücke die Rautetaste. Zum Abmelden wählst du am angemeldeten Telefon nur `*77*`.

Ist niemand angemeldet, verwendet das Telefon seine eigene Nebenstelle. Eine Anmeldung am zweiten Telefon meldet das erste ab. Bei Notrufen gilt weiterhin die Notrufkennung des Telefons. Die Tasten des Telefons behalten die Belegung seines eigenen Profils. Web-Telefone und App-Geräte lassen sich nicht teilen.

## Berechtigungen und Kommandozeile {#permissions-and-command-line}

Zum Teilen von Geräten brauchst du `device.edit`. Nebenstellen gibst du mit `extension.edit` für die Anmeldung frei. Sobald eine Nebenstelle freigegeben ist, kann die Person ihre PIN selbst festlegen. Im Mehrfirmenbetrieb ist die Anmeldung nur an Telefonen der eigenen Firma möglich.

Rufe die geteilten Telefone mit den [Hot-Desking-Befehlen](/docs/command-line/reference/hot-desking) ab.


```bash
neopbx hot-desking list
```
