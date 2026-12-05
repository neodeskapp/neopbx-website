---
title: neopbx dids
description: 5 Befehle. Rufnummern (DIDs) der Anbieter und die Ziele ihrer eingehenden Anrufe.
order: 20
quoted: true
---

Rufnummern (DIDs) der Anbieter und die Ziele ihrer eingehenden Anrufe.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx dids --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx dids create

Add a DID.

```text quoted
neopbx dids create --number NUMBER --trunk TRUNK [flags]
```

| Flag | What it is |
|---|---|
| `--number NUMBER` | the number in E.164 (required) |
| `--trunk TRUNK` | the trunk's id (required) |
| `--department DEPARTMENT` | the department that owns it |
| `--name NAME` | a name for the number |
| `--destination JSON` | where its calls go, as JSON: {"kind":"extension","id":"5"} |

Needs the permission number.edit; changes something, so the token needs read and write access. Calls `POST /api/dids`.

```bash quoted
neopbx dids create --number +493023125010 --trunk 2 --destination '{"kind":"extension","id":"5"}'
```

## neopbx dids delete

Delete a DID with its inbound rules.

```text quoted
neopbx dids delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the DID's id, from neopbx dids list |

Needs the permission number.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/dids/{id}`.

```bash quoted
neopbx dids delete 4 --yes
```

## neopbx dids list

List the DIDs.

```text quoted
neopbx dids list [flags]
```

| Flag | What it is |
|---|---|
| `--trunk TRUNK` | only this trunk's |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission number.view; only reads. Calls `GET /api/dids`.

```bash quoted
neopbx dids list --trunk 2
```

## neopbx dids show

Show one DID.

```text quoted
neopbx dids show <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the DID's id, from neopbx dids list |

Needs the permission number.view; only reads. Calls `GET /api/dids/{id}`.

```bash quoted
neopbx dids show 4
```

## neopbx dids update

Change a DID. Give only what changes.

```text quoted
neopbx dids update <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the DID's id, from neopbx dids list |

| Flag | What it is |
|---|---|
| `--number NUMBER` | the number in E.164 |
| `--trunk TRUNK` | the trunk's id |
| `--department DEPARTMENT` | the department that owns it |
| `--name NAME` | a name for the number |
| `--destination JSON` | where its calls go, as JSON: {"kind":"extension","id":"5"} |

Needs the permission number.edit; changes something, so the token needs read and write access. Calls `PATCH /api/dids/{id}`.

```bash quoted
neopbx dids update 4 --destination '{"kind":"extension","id":"6"}'
```
