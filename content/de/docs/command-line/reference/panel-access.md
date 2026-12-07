---
title: neopbx panel-access
description: 4 Befehle. Lesen und Ändern in einzelnen Bereichen der Konsole.
order: 10
quoted: true
---

Lesen und Ändern in einzelnen Bereichen der Konsole.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx panel-access --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx panel-access role

Show which console sections a role is capped to.

```text quoted
neopbx panel-access role <key> [flags]
```

| Argument | What it is |
|---|---|
| `<key>` | the role's key, from neopbx roles list |

Needs the permission role.view; only reads. Calls `GET /api/roles/{key}/panel-access`.

```bash quoted
neopbx panel-access role receptionist
```

## neopbx panel-access role-set

Replace a role's panel access.

Panel access only lowers what the permissions allow. A section is capped only when every role of an account has a row for it.

```text quoted
neopbx panel-access role-set <key> --sections JSON [flags]
```

| Argument | What it is |
|---|---|
| `<key>` | the role's key, from neopbx roles list |

| Flag | What it is |
|---|---|
| `--sections JSON` | the whole set as JSON, section to none, read or write; sections left out are not capped (see neopbx roles catalog) (required) |

Needs the permission role.edit; changes something, so the token needs read and write access; changes who may do what. Calls `PUT /api/roles/{key}/panel-access`.

```bash quoted
neopbx panel-access role-set receptionist --sections '{"users":"none","reports":"read"}'
```

## neopbx panel-access user

Show which console sections one account is capped to.

```text quoted
neopbx panel-access user <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id, from neopbx users list |

Needs the permission role.view; only reads. Calls `GET /api/users/{id}/panel-access`.

```bash quoted
neopbx panel-access user 15
```

## neopbx panel-access user-set

Replace one account's panel access. It wins over its roles' rows.

```text quoted
neopbx panel-access user-set <id> --sections JSON [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id, from neopbx users list |

| Flag | What it is |
|---|---|
| `--sections JSON` | the whole set as JSON, section to none, read or write; sections left out are not capped (see neopbx roles catalog) (required) |

Needs the permission role.edit; changes something, so the token needs read and write access; changes who may do what. Calls `PUT /api/users/{id}/panel-access`.

```bash quoted
neopbx panel-access user-set 15 --sections '{"recordings":"none"}'
neopbx panel-access user-set 15 --sections '{}'
```
