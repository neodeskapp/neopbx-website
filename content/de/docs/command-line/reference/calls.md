---
title: neopbx calls
description: 5 Befehle. Die Anrufliste, laufende Anrufe und Befehle zum Starten und Beenden von Anrufen.
order: 23
quoted: true
---

Die Anrufliste, laufende Anrufe und Befehle zum Starten und Beenden von Anrufen.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx calls --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx calls hangup

End a live call.

```text quoted
neopbx calls hangup <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the call's id, from neopbx calls live |

Needs a signed-in account; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given; runs something on the server or a phone. Calls `POST /api/calls/{id}/hangup`.

```bash quoted
neopbx calls hangup 3f2a9c1e0b7d4a55 --yes
```

## neopbx calls list

List the call journal, newest first.

```text quoted
neopbx calls list [flags]
```

| Flag | What it is |
|---|---|
| `--extension EXTENSION` | calls of this extension |
| `--direction DIRECTION` | internal, inbound, outbound or emergency |
| `--outcome OUTCOME` | answered, no_answer, busy |
| `--trunk TRUNK` | calls on this trunk |
| `--number NUMBER` | part of a number |
| `--from FROM` | started at or after, RFC 3339 |
| `--to TO` | started before, RFC 3339 |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs a signed-in account; only reads. Calls `GET /api/calls`.

```bash quoted
neopbx calls list --direction inbound --limit 20
```

## neopbx calls live

List the calls up now.

```text quoted
neopbx calls live [flags]
```

Needs a signed-in account; only reads. Calls `GET /api/calls/live`.

```bash quoted
neopbx calls live
```

## neopbx calls make

Make a call for an extension: its device rings, then the number is dialled.

```text quoted
neopbx calls make --number NUMBER [flags]
```

| Flag | What it is |
|---|---|
| `--number NUMBER` | the number to call (required) |
| `--extension EXTENSION` | the extension; your own when left out |
| `--device DEVICE` | only this device rings |
| `--anonymous` | hide the caller's number |

Needs a signed-in account; changes something, so the token needs read and write access; runs something on the server or a phone. Calls `POST /api/calls`.

```bash quoted
neopbx calls make --number 03023125999
```

## neopbx calls show

Show a call of the journal with its legs.

```text quoted
neopbx calls show <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the call's id |

Needs a signed-in account; only reads. Calls `GET /api/calls/{id}`.

```bash quoted
neopbx calls show 3f2a9c1e0b7d4a55
```
