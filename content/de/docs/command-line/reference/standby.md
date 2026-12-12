---
title: neopbx standby
description: 4 Befehle. Der Standby-Server: die Rolle, die Einstellungen, ein Abgleich und eine Übernahme.
order: 74
quoted: true
---

Der Standby-Server: die Rolle, die Einstellungen, ein Abgleich und eine Übernahme.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx standby --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx standby show

Show the role, the standby's settings and what it knows.

```text quoted
neopbx standby show [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/system/standby`.

```bash quoted
neopbx standby show
```

## neopbx standby sync

Take and check the newest backup of the active server now.

```text quoted
neopbx standby sync [flags]
```

Needs the permission server.config; changes something, so the token needs read and write access. Calls `POST /api/system/standby/sync`.

```bash quoted
neopbx standby sync
```

## neopbx standby take-over

Take over from the active server: restore its newest backup and restart.

```text quoted
neopbx standby take-over [flags]
```

Needs the permission backup.restore; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given; runs something on the server or a phone. Calls `POST /api/system/standby/take-over`.

```bash quoted
neopbx standby take-over --yes
```

## neopbx standby update

Change the role and the standby's settings. Give only what changes.

```text quoted
neopbx standby update [flags]
```

| Flag | What it is |
|---|---|
| `--role active\|standby` | active or standby |
| `--active-url ACTIVE_URL` | the active server's console address |
| `--target TARGET` | the backup target the active server copies to, from neopbx backups targets |
| `--sync-minutes N` | how often to look for a backup, 5 to 1440 |
| `--probe-seconds N` | how often to ask the active server, 10 to 600 |
| `--failures N` | failed checks in a row that count as down, 2 to 100 |
| `--auto` | take over by itself once the active server is down |
| `--hook HOOK` | absolute path of a script run before a takeover |
| `--passphrase-stdin` | read the passphrase from standard input (its first line), so it stays out of the command line |
| `--passphrase-fd N` | read the passphrase from the open file descriptor N, 3 or higher (its first line) |
| `--passphrase PASSPHRASE` | the passphrase of the active server's backups; prefer --passphrase-stdin |

Needs the permission backup.restore; changes something, so the token needs read and write access; changes who may do what. Calls `PUT /api/system/standby`.

```text quoted
neopbx standby update --role standby --active-url https://pbx.example.com --target 2 --passphrase-stdin < pass.txt
```
