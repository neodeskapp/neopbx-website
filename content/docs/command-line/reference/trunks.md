---
title: neopbx trunks
description: 9 commands. Trunks to providers, the provider templates they are made from, and the departments that may use them.
order: 19
quoted: true
icon: router
---

Trunks to providers, the provider templates they are made from, and the departments that may use them.

`neopbx trunks --help` lists the same commands in the terminal. The flags every command takes are in the [command reference](/docs/command-line/reference#flags-for-every-command).

## neopbx trunks create

Add a trunk from a provider template or by hand.

```text quoted
neopbx trunks create --name NAME [flags]
```

| Flag | What it is |
|---|---|
| `--name NAME` | the trunk's name (required) |
| `--template TEMPLATE` | a provider template's id, or generic |
| `--numbers A,B` | its numbers in E.164, which become DIDs |
| `--department DEPARTMENT` | the department of those DIDs |
| `--variant VARIANT` | the template's variant; the first when left out |
| `--transport TRANSPORT` | udp, tcp or tls; the template's recommendation when left out |
| `--inputs JSON` | the template's fields as JSON: login, auth_login, domain, host, proxy |
| `--password-stdin` | read the password from standard input (its first line), so it stays out of the command line |
| `--password PASSWORD` | the SIP password |
| `--settings JSON` | a generic trunk's fields as JSON: mode, host, port, username, caller_id_mode and more |
| `--main-number MAIN_NUMBER` | the number (E.164) presented when an extension's own may not be |
| `--call-limit N` | calls at once; 0 for no limit |
| `--inbound` | false refuses calls from the provider |
| `--outbound` | false sends no calls to the provider |
| `--enabled` | false takes the trunk out of Asterisk |
| `--default-destination JSON` | where calls to an unknown number go, as JSON: {"kind":"extension","id":"5"} |

Needs the permission trunk.edit; changes something, so the token needs read and write access. Calls `POST /api/trunks`.

```bash quoted
neopbx trunks create --name Plusnet --template plusnet-ipfonie-extended --inputs '{"login":"3023125"}' --password-stdin --numbers +493023125000
```

## neopbx trunks delete

Delete a trunk without DIDs.

```text quoted
neopbx trunks delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the trunk's id, from neopbx trunks list |

Needs the permission trunk.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/trunks/{id}`.

```bash quoted
neopbx trunks delete 2 --yes
```

## neopbx trunks departments

Set which departments may use a trunk.

```text quoted
neopbx trunks departments <id> --departments JSON [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the trunk's id, from neopbx trunks list |

| Flag | What it is |
|---|---|
| `--departments JSON` | a JSON list: [{"department_id":"3","call_limit":4}] (required) |

Needs the permission trunk.edit; changes something, so the token needs read and write access. Calls `PUT /api/trunks/{id}/departments`.

```bash quoted
neopbx trunks departments 2 --departments '[{"department_id":"1"}]'
```

## neopbx trunks list

List the trunks.

```text quoted
neopbx trunks list [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission trunk.view; only reads. Calls `GET /api/trunks`.

```bash quoted
neopbx trunks list
```

## neopbx trunks provider

Show a provider template with its variants and fields.

```text quoted
neopbx trunks provider <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the template's id, from neopbx trunks providers |

Needs the permission trunk.view; only reads. Calls `GET /api/providers/{id}`.

```bash quoted
neopbx trunks provider plusnet-ipfonie-extended
```

## neopbx trunks providers

List the provider templates.

```text quoted
neopbx trunks providers [flags]
```

| Flag | What it is |
|---|---|
| `--country COUNTRY` | only this country's, DE |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission trunk.view; only reads. Calls `GET /api/providers`.

```bash quoted
neopbx trunks providers --country DE
```

## neopbx trunks show

Show one trunk, without its password.

```text quoted
neopbx trunks show <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the trunk's id, from neopbx trunks list |

Needs the permission trunk.view; only reads. Calls `GET /api/trunks/{id}`.

```bash quoted
neopbx trunks show 2
```

## neopbx trunks status

Show whether a trunk is registered, reachable and how many calls it carries.

```text quoted
neopbx trunks status <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the trunk's id, from neopbx trunks list |

Needs the permission trunk.view; only reads. Calls `GET /api/trunks/{id}/status`.

```bash quoted
neopbx trunks status 2
```

## neopbx trunks update

Change a trunk. Give only what changes.

```text quoted
neopbx trunks update <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the trunk's id, from neopbx trunks list |

| Flag | What it is |
|---|---|
| `--name NAME` | the trunk's name |
| `--variant VARIANT` | the template's variant; the first when left out |
| `--transport TRANSPORT` | udp, tcp or tls; the template's recommendation when left out |
| `--inputs JSON` | the template's fields as JSON: login, auth_login, domain, host, proxy |
| `--password-stdin` | read the password from standard input (its first line), so it stays out of the command line |
| `--password PASSWORD` | the SIP password |
| `--settings JSON` | a generic trunk's fields as JSON: mode, host, port, username, caller_id_mode and more |
| `--main-number MAIN_NUMBER` | the number (E.164) presented when an extension's own may not be |
| `--call-limit N` | calls at once; 0 for no limit |
| `--inbound` | false refuses calls from the provider |
| `--outbound` | false sends no calls to the provider |
| `--enabled` | false takes the trunk out of Asterisk |
| `--default-destination JSON` | where calls to an unknown number go, as JSON: {"kind":"extension","id":"5"} |

Needs the permission trunk.edit; changes something, so the token needs read and write access. Calls `PATCH /api/trunks/{id}`.

```bash quoted
neopbx trunks update 2 --call-limit 8
```
