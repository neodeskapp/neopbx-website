---
title: neopbx notifications
description: 3 Befehle. Benachrichtigungen für das Konto deines Tokens.
order: 6
quoted: true
---

Benachrichtigungen für das Konto deines Tokens.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx notifications --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx notifications list

List your newest notifications.

```text quoted
neopbx notifications list [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs a signed-in account; only reads. Calls `GET /api/notifications`.

```bash quoted
neopbx notifications list
neopbx notifications list --value unread
```

## neopbx notifications read

Mark one notification read.

```text quoted
neopbx notifications read <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the notification's id, from neopbx notifications list |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/notifications/{id}/read`.

```bash quoted
neopbx notifications read 12
```

## neopbx notifications read-all

Mark every notification read.

```text quoted
neopbx notifications read-all [flags]
```

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/notifications/read-all`.

```bash quoted
neopbx notifications read-all
```
