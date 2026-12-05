---
title: neopbx account
description: 1 command. You: the account the token acts as.
order: 1
quoted: true
icon: person
---

You: the account the token acts as.

`neopbx account --help` lists the same commands in the terminal. The flags every command takes are in the [command reference](/docs/command-line/reference#flags-for-every-command).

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
