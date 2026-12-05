---
title: neopbx server
description: 4 Befehle. Der Server selbst: ob er läuft, seine Version, die Beschreibung seiner API, seine Sprachen und seine Metriken.
order: 11
quoted: true
---

Der Server selbst: ob er läuft, seine Version, die Beschreibung seiner API, seine Sprachen und seine Metriken.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx server --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx server health

Check that the server and its database answer.

Shows the status, the server's version and whether the database answers. It needs no token, so a monitoring script can call it. The exit status is 8 when the database does not answer.

```text quoted
neopbx server health [flags]
```

Needs no token; only reads. Calls `GET /api/health`.

```bash quoted
neopbx server health --url https://pbx.example.com
neopbx server health --value version
```

## neopbx server languages

List the languages the console can be in.

Lists the languages whose files the server has, with the server's default language.

```text quoted
neopbx server languages [flags]
```

Needs no token; only reads. Calls `GET /api/i18n/languages`.

```bash quoted
neopbx server languages
neopbx server languages --value code
```

## neopbx server metrics

Print the server's Prometheus metrics.

Prints the metrics in Prometheus' text format. The route exists only while the metrics are on (NEOPBX_METRICS).

```text quoted
neopbx server metrics [flags]
```

Needs the permission metrics.view; only reads. Calls `GET /metrics`.

```bash quoted
neopbx server metrics
neopbx server metrics --output metrics.txt
```

## neopbx server openapi

Save or print the description of the server's API.

The OpenAPI 3.1 description of every route, with the version of the running server. Save it with --output to feed it to a client generator.

```text quoted
neopbx server openapi [flags]
```

Needs no token; only reads. Calls `GET /api/openapi.json`.

```bash quoted
neopbx server openapi --output openapi.json
neopbx server openapi --value info.version
```
