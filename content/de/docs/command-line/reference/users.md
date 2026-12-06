---
title: neopbx users
description: 11 Befehle. Konten anlegen, bearbeiten, deaktivieren und löschen sowie Systemrollen ändern.
order: 15
quoted: true
---

Konten anlegen, bearbeiten, deaktivieren und löschen sowie Systemrollen ändern.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx users --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx users avatar

Download an account's profile picture (use --output).

```text quoted
neopbx users avatar <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id, from neopbx users list |

Needs a signed-in account; only reads. Calls `GET /api/users/{id}/avatar`.

```bash quoted
neopbx users avatar 15 --output anna.webp
```

## neopbx users avatars

List which accounts have a profile picture.

```text quoted
neopbx users avatars [flags]
```

Needs a signed-in account; only reads. Calls `GET /api/users/avatars`.

```bash quoted
neopbx users avatars
```

## neopbx users create

Add an account to a department with a role.

Without --password the answer holds a one-time link (72 hours) with which the person sets a password. When the server can send mail and the account has an address, the link also goes there by mail (mail_queued); --send-mail=false only answers it. The password takes 8 to 128 characters. You may give only roles below your own rank.

```text quoted
neopbx users create --username USERNAME [flags]
```

| Flag | What it is |
|---|---|
| `--username USERNAME` | the sign-in name (required) |
| `--department-id DEPARTMENT_ID` | the department (default: the default department) |
| `--role ROLE` | the role in the department: manager, group_admin, receptionist, user or a custom role's key |
| `--password-stdin` | read the password from standard input (its first line), so it stays out of the command line |
| `--password-fd N` | read the password from the open file descriptor N, 3 or higher (its first line) |
| `--password PASSWORD` | the first password; prefer --password-stdin |
| `--email EMAIL` | the mail address |
| `--first-name FIRST_NAME` | the first name |
| `--last-name LAST_NAME` | the last name |
| `--language LANGUAGE` | the language code (de, en) |
| `--time-zone TIME_ZONE` | the time zone (Europe/Berlin) |
| `--send-mail` | mail the password link to the account's address (default true) |

Needs the permission account.create; changes something, so the token needs read and write access; changes who may do what; the answer holds secrets. Calls `POST /api/users`.

```bash quoted
neopbx users create --username anna --department-id 2 --role user --email anna@example.com
printf '%s\n' "$PASSWORD" | neopbx users create --username ben --role manager --password-stdin
```

## neopbx users delete

Delete an account for good.

Its sessions and tokens end with it. The last active owner cannot be deleted.

```text quoted
neopbx users delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id, from neopbx users list |

Needs the permission account.delete; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given; changes who may do what. Calls `DELETE /api/users/{id}`.

```bash quoted
neopbx users delete 15 --yes
```

## neopbx users disable

Disable an account: it cannot sign in, its sessions end and its tokens are refused.

```text quoted
neopbx users disable <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id, from neopbx users list |

Needs the permission account.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given; changes who may do what. Calls `POST /api/users/{id}/disable`.

```bash quoted
neopbx users disable 15 --yes
```

## neopbx users enable

Enable a disabled account again.

```text quoted
neopbx users enable <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id, from neopbx users list |

Needs the permission account.edit; changes something, so the token needs read and write access; changes who may do what. Calls `POST /api/users/{id}/enable`.

```bash quoted
neopbx users enable 15
```

## neopbx users list

List the accounts you may see, with their status and system role.

```text quoted
neopbx users list [flags]
```

| Flag | What it is |
|---|---|
| `--search SEARCH` | only accounts whose username, name or mail address holds this |
| `--status active\|disabled` | only active or disabled accounts |
| `--department-id DEPARTMENT_ID` | only members of this department |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission account.view; only reads. Calls `GET /api/users`.

```bash quoted
neopbx users list --search anna
neopbx users list --department-id 2 --all --value username
```

## neopbx users password-link

Make a one-time link with which the account sets a new password.

The link works once, for 72 hours; older links of the account end. With --send-mail it also goes to the account's address by mail; else pass it on.

```text quoted
neopbx users password-link <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id, from neopbx users list |

| Flag | What it is |
|---|---|
| `--send-mail` | mail the link to the account's address |

Needs the permission account.edit; changes something, so the token needs read and write access; changes who may do what; the answer holds secrets. Calls `POST /api/users/{id}/password-link`.

```bash quoted
neopbx users password-link 15 --value url
neopbx users password-link 15 --send-mail
```

## neopbx users show

Show one account with its departments and roles.

```text quoted
neopbx users show <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id, from neopbx users list |

Needs the permission account.view; only reads. Calls `GET /api/users/{id}`.

```bash quoted
neopbx users show 15
```

## neopbx users system-role

Give an account a system role, valid in every department, or take it away.

Only the owner may. An empty role takes it away; the last owner keeps the owner role.

```text quoted
neopbx users system-role <id> --role ROLE [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id, from neopbx users list |

| Flag | What it is |
|---|---|
| `--role ROLE` | owner, system_admin, a custom role on system_admin, or "" to take it away (required) |

Needs the permission role.assign; changes something, so the token needs read and write access; changes who may do what. Calls `PUT /api/users/{id}/system-role`.

```bash quoted
neopbx users system-role 15 --role system_admin
neopbx users system-role 15 --role ""
```

## neopbx users update

Change an account's profile. Give only what changes.

Roles change with neopbx departments member-set and neopbx users system-role.

```text quoted
neopbx users update <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the account's id, from neopbx users list |

| Flag | What it is |
|---|---|
| `--email EMAIL` | the mail address |
| `--first-name FIRST_NAME` | the first name |
| `--last-name LAST_NAME` | the last name |
| `--language LANGUAGE` | the language code (de, en) |
| `--time-zone TIME_ZONE` | the time zone (Europe/Berlin) |
| `--formats FORMATS` | the locale for dates and numbers (de-DE) |
| `--clock 12\|24` | 12 or 24 hours |

Needs the permission account.edit; changes something, so the token needs read and write access. Calls `PATCH /api/users/{id}`.

```bash quoted
neopbx users update 15 --last-name Meyer
neopbx users update 15 --language de --time-zone Europe/Berlin
```
