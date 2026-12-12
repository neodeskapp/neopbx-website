---
title: neopbx account
description: 5 Befehle. Das Konto, mit dem dein Token arbeitet.
order: 1
quoted: true
---

Das Konto, mit dem dein Token arbeitet.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx account --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx account app-sessions

List your own app sessions.

```text quoted
neopbx account app-sessions [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs a signed-in account; only reads. Calls `GET /api/me/app-sessions`.

## neopbx account cancel-app-enrolment

Cancel your pending app enrolment.

```text quoted
neopbx account cancel-app-enrolment [flags]
```

Needs a signed-in account; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given; changes who may do what. Calls `DELETE /api/me/app-enrolments`.

## neopbx account enrol-app

Create an app enrolment for yourself.

```text quoted
neopbx account enrol-app (--password-stdin | --password-fd N | --password PASSWORD) [flags]
```

| Flag | What it is |
|---|---|
| `--name NAME` | the name to show for the app install |
| `--password-stdin` | read the password from standard input (its first line), so it stays out of the command line |
| `--password-fd N` | read the password from the open file descriptor N, 3 or higher (its first line) |
| `--password PASSWORD` | your sign-in password (this, --password-stdin or --password-fd is required) |
| `--code-stdin` | read the code from standard input (its first line), so it stays out of the command line |
| `--code-fd N` | read the code from the open file descriptor N, 3 or higher (its first line) |
| `--code CODE` | your second-factor or recovery code, when needed |

Needs a signed-in account; changes something, so the token needs read and write access; changes who may do what; the answer holds secrets. Calls `POST /api/me/app-enrolments`.

## neopbx account remove-app-session

Remove one of your own app sessions.

```text quoted
neopbx account remove-app-session <session_id> [flags]
```

| Argument | What it is |
|---|---|
| `<session_id>` | the session id |

Needs a signed-in account; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given; changes who may do what. Calls `DELETE /api/me/app-sessions/{session_id}`.

## neopbx account show

Show the account the token acts as, with its departments and roles.

The profile, the system role, the memberships and whether a second factor is on. neopbx whoami shows the token itself and what it may do.

```text quoted
neopbx account show [flags]
```

Needs a signed-in account; only reads. Calls `GET /api/me`.

```bash quoted
neopbx account show
neopbx account show --value username
```
