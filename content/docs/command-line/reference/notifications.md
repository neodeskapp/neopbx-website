---
title: neopbx notifications
description: 3 commands. The notifications of the account the token acts as.
order: 7
quoted: true
icon: notifications_active
---

The notifications of the account the token acts as.

`neopbx notifications --help` lists the same commands in the terminal. The flags every command takes are in the [command reference](/docs/command-line/reference#flags-for-every-command).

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
