---
title: neopbx account
description: 1 Befehl. Das Konto, mit dem dein Token arbeitet.
order: 1
quoted: true
---

Das Konto, mit dem dein Token arbeitet.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx account --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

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
