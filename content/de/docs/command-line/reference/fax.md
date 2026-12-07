---
title: neopbx fax
description: 20 Befehle. Faxboxen verwalten, Faxe senden und empfangen und die Faxerkennung einstellen.
order: 60
quoted: true
---

Faxboxen verwalten, Faxe senden und empfangen und die Faxerkennung einstellen.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx fax --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx fax box-create

Add a fax box.

A user's box needs the extension of its owner. The internal number is reserved in the number space; point a DID at the box with neopbx dids update --destination '{"kind":"fax","id":"&lt;box>"}'.

```text quoted
neopbx fax box-create --name NAME [flags]
```

| Flag | What it is |
|---|---|
| `--name NAME` | the box's name (required) |
| `--kind user\|department\|shared` | who reads it |
| `--department DEPARTMENT` | the department it belongs to |
| `--extension EXTENSION` | the owner's extension, for a user's box |
| `--number NUMBER` | its internal number, empty for none |
| `--fax-number FAX_NUMBER` | its outside number in E.164, the caller ID of faxes sent from it |
| `--station-id STATION_ID` | the number sent as its own, up to 20 of digits, + and spaces |
| `--header HEADER` | the line at the top of each page sent |
| `--mail-to A,B` | addresses that get every received fax as a PDF, comma separated |
| `--mail-members` | mail received faxes to the people who read the box too |
| `--members A,B` | the accounts that read a shared box, comma separated ids |

Needs the permission fax.edit; changes something, so the token needs read and write access. Calls `POST /api/fax/boxes`.

```bash quoted
neopbx fax box-create --name Office --kind department --number 888 --fax-number +493023125088 --mail-to office@example.com
```

## neopbx fax box-delete

Delete a fax box with its faxes.

```text quoted
neopbx fax box-delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the box's id, from neopbx fax box-list |

Needs the permission fax.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/fax/boxes/{id}`.

```bash quoted
neopbx fax box-delete 3 --yes
```

## neopbx fax box-list

List the fax boxes you see.

```text quoted
neopbx fax box-list [flags]
```

| Flag | What it is |
|---|---|
| `--kind user\|department\|shared` | only boxes of this kind |
| `--department DEPARTMENT` | only this department's boxes |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs a signed-in account; only reads. Calls `GET /api/fax/boxes`.

```bash quoted
neopbx fax box-list
neopbx fax box-list --kind shared
```

## neopbx fax box-show

Show one fax box.

```text quoted
neopbx fax box-show <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the box's id, from neopbx fax box-list |

Needs a signed-in account; only reads. Calls `GET /api/fax/boxes/{id}`.

```bash quoted
neopbx fax box-show 3
```

## neopbx fax box-update

Change a fax box. Give only what changes.

```text quoted
neopbx fax box-update <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the box's id, from neopbx fax box-list |

| Flag | What it is |
|---|---|
| `--name NAME` | the box's name |
| `--kind user\|department\|shared` | who reads it |
| `--department DEPARTMENT` | the department it belongs to |
| `--extension EXTENSION` | the owner's extension, for a user's box |
| `--number NUMBER` | its internal number, empty for none |
| `--fax-number FAX_NUMBER` | its outside number in E.164, the caller ID of faxes sent from it |
| `--station-id STATION_ID` | the number sent as its own, up to 20 of digits, + and spaces |
| `--header HEADER` | the line at the top of each page sent |
| `--mail-to A,B` | addresses that get every received fax as a PDF, comma separated |
| `--mail-members` | mail received faxes to the people who read the box too |
| `--members A,B` | the accounts that read a shared box, comma separated ids |

Needs the permission fax.edit; changes something, so the token needs read and write access. Calls `PATCH /api/fax/boxes/{id}`.

```bash quoted
neopbx fax box-update 3 --header "Fernhill IT"
```

## neopbx fax cancel

Cancel a fax that waits to be sent.

```text quoted
neopbx fax cancel <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the fax's id, from neopbx fax list |

Needs a signed-in account; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `POST /api/faxes/{id}/cancel`.

```bash quoted
neopbx fax cancel 18 --yes
```

## neopbx fax delete

Delete a fax with its PDF.

```text quoted
neopbx fax delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the fax's id, from neopbx fax list |

Needs a signed-in account; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/faxes/{id}`.

```bash quoted
neopbx fax delete 17 --yes
```

## neopbx fax delete-many

Delete several faxes at once, all or none.

```text quoted
neopbx fax delete-many --ids A,B [flags]
```

| Flag | What it is |
|---|---|
| `--ids A,B` | the faxes' ids, comma separated (required) |

Needs a signed-in account; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `POST /api/faxes/delete`.

```bash quoted
neopbx fax delete-many --ids 17,18,19 --yes
```

## neopbx fax detection-list

List the DIDs that listen for fax machines.

```text quoted
neopbx fax detection-list [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission number.view; only reads. Calls `GET /api/fax/detection`.

```bash quoted
neopbx fax detection-list
```

## neopbx fax detection-remove

Stop a DID listening for fax machines.

```text quoted
neopbx fax detection-remove <did> [flags]
```

| Argument | What it is |
|---|---|
| `<did>` | the DID's id, from neopbx dids list |

Needs the permission number.edit; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/fax/detection/{did}`.

```bash quoted
neopbx fax detection-remove 4 --yes
```

## neopbx fax detection-set

Let a DID listen for fax machines and send them to a box.

Calls to the DID are answered and checked for a fax machine's calling tone first; everything else goes to the DID's own destination.

```text quoted
neopbx fax detection-set <did> --box BOX [flags]
```

| Argument | What it is |
|---|---|
| `<did>` | the DID's id, from neopbx dids list |

| Flag | What it is |
|---|---|
| `--box BOX` | the box faxes go to (required) |

Needs the permission number.edit; changes something, so the token needs read and write access. Calls `PUT /api/fax/detection/{did}`.

```bash quoted
neopbx fax detection-set 4 --box 3
```

## neopbx fax download

Save a fax as PDF.

Opening a received fax marks it read for the people who read its box. Write it to a file with -o.

```text quoted
neopbx fax download <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the fax's id, from neopbx fax list |

| Flag | What it is |
|---|---|
| `--download DOWNLOAD` | 1 asks for the file as an attachment |

Needs a signed-in account; only reads. Calls `GET /api/faxes/{id}/document`.

```bash quoted
neopbx fax download 17 -o fax-17.pdf
```

## neopbx fax limits

Show what a file to send may be.

```text quoted
neopbx fax limits [flags]
```

Needs a signed-in account; only reads. Calls `GET /api/fax/limits`.

```bash quoted
neopbx fax limits
```

## neopbx fax list

List the faxes of the boxes you see, newest first.

```text quoted
neopbx fax list [flags]
```

| Flag | What it is |
|---|---|
| `--box BOX` | only this box's faxes |
| `--direction in\|out` | received or sent faxes |
| `--status receiving\|received\|queued\|sending\|sent\|failed\|cancelled` | only faxes in this state |
| `--unread` | only received faxes nobody opened |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs a signed-in account; only reads. Calls `GET /api/faxes`.

```bash quoted
neopbx fax list --box 3 --direction in
neopbx fax list --status failed --all
```

## neopbx fax mark-read

Mark a received fax read.

```text quoted
neopbx fax mark-read <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the fax's id, from neopbx fax list |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/faxes/{id}/read`.

```bash quoted
neopbx fax mark-read 17
```

## neopbx fax retry

Send a fax that failed or was cancelled again.

```text quoted
neopbx fax retry <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the fax's id, from neopbx fax list |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/faxes/{id}/retry`.

```bash quoted
neopbx fax retry 18
```

## neopbx fax send

Send a PDF or an image as a fax.

The file becomes fax pages on the server before anything is stored. The fax goes out through the outbound rules with your extension's rights and the box's number, and is tried again as the fax settings say; to a fax box of this server it arrives at once.

```text quoted
neopbx fax send --box BOX --number NUMBER --file PATH [flags]
```

| Flag | What it is |
|---|---|
| `--box BOX` | the box it goes out from (required) |
| `--number NUMBER` | the recipient's number, or the internal number of a fax box (required) |
| `--recipient-name RECIPIENT_NAME` | the recipient's name, for the cover page |
| `--subject SUBJECT` | the subject |
| `--note NOTE` | a note on the cover page |
| `--cover` | put a cover page first |
| `--file PATH` | the file to upload |

Needs a signed-in account; changes something, so the token needs read and write access. Calls `POST /api/faxes`.

```bash quoted
neopbx fax send --box 3 --number 030 23125950 --file invoice.pdf
neopbx fax send --box 3 --number +493023125950 --cover --subject Offer --file offer.png
```

## neopbx fax settings

Show the fax settings.

```text quoted
neopbx fax settings [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/fax/settings`.

```bash quoted
neopbx fax settings
```

## neopbx fax settings-set

Change the fax settings. Give only what changes.

```text quoted
neopbx fax settings-set [flags]
```

| Flag | What it is |
|---|---|
| `--ecm` | error correction |
| `--min-rate 2400\|4800\|7200\|9600\|12000\|14400` | the lowest speed in bit/s |
| `--max-rate 2400\|4800\|7200\|9600\|12000\|14400` | the highest speed in bit/s |
| `--t38` | use T.38 where the trunk and the other end offer it |
| `--adapter-t38` | T.38 on analogue adapters |
| `--resolution fine\|normal` | the resolution of pages sent |
| `--retention-days N` | delete faxes older than this, 0 keeps them |
| `--max-upload-bytes N` | the largest file to send |
| `--max-pages N` | the most pages of a file to send |
| `--attempts N` | how often a fax is tried |
| `--retry-minutes N` | the pause between tries |
| `--detect-seconds N` | how long fax detection listens |
| `--cover-template COVER_TEMPLATE` | the cover page's text with placeholders; empty for the built-in one |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `PATCH /api/fax/settings`.

```bash quoted
neopbx fax settings-set --attempts 5 --retry-minutes 10
neopbx fax settings-set --t38=false
```

## neopbx fax show

Show one fax.

```text quoted
neopbx fax show <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the fax's id, from neopbx fax list |

Needs a signed-in account; only reads. Calls `GET /api/faxes/{id}`.

```bash quoted
neopbx fax show 17
```
