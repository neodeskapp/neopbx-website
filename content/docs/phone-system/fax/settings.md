---
title: Fax settings and limits
description: The server's fax settings with their defaults, the limits on files and sending, and who may read, send and manage faxes.
order: 3
icon: tune
---

The fax settings are under **Settings**, **Mail and fax** in the console, or `neopbx fax settings` and `neopbx fax settings-set`. Changing them needs `server.config`.

## Settings

| Setting | Default | What it does |
|---|---|---|
| `detect_new_numbers` | `all` on a new install, `off` on an updated one | Which numbers listen for fax machines from the moment they are entered: `all`, `direct` (only numbers that lead straight to a person) or `off`. Numbers entered before keep what they have. |
| `detect_seconds` | 5 | How long a number or line listens after the answer, 2 to 15 seconds. A person's answer ends it earlier. |
| `retention_days` | 365 | Faxes older than this are deleted with their files once an hour; 0 keeps them. |
| `cover_template` | empty | The cover page text. Empty uses the built-in text in the sender's language. |
| `ecm` | on | Error correction. |
| `t38` | on | Send and receive over T.38 where the trunk offers it; off sends every fax as audio. |
| `adapter_t38` | on | T.38 on analogue adapters, so fax machines behind them use it. |
| `min_rate_bps`, `max_rate_bps` | 2400, 14400 | The speeds the fax machines may agree on. |
| `resolution` | `fine` | `fine` (204 × 196 dpi) or `normal` (204 × 98 dpi) for faxes sent. |
| `attempts`, `retry_minutes` | 3, 5 | Tries of a fax whose reason may pass, and the minutes between them. |
| `max_upload_bytes`, `max_pages` | 20 MB, 50 | The largest file and the most pages a fax to send may have, 1 to 50 MB and 1 to 200 pages. |
| `max_faxes_per_10_minutes` | 30 | Faxes a person may send from the console or the API in 10 minutes. |

The cover page template takes `{to_name}`, `{to_number}`, `{from_name}`, `{from_extension}`, `{company}`, `{from_fax}`, `{date}`, `{pages}`, `{subject}` and `{note}`. A line whose placeholders are all empty is left out.

Turn on listening for new numbers only for direct numbers, for example:

```bash
neopbx fax settings-set --detect-new-numbers direct
```

## Forwarding by mail

People forward a fax as PDF from the opened fax. Where it may go is a server setting. The console has no control for it yet; change it with the command line below or the API (`PATCH /api/fax/settings`):

| Setting | Default | What it does |
|---|---|---|
| `forward` | `any` | `any` address, only addresses of the `domains` listed, or `off` |
| `forward_domains` | empty | The domains for `domains`, at most 50 |
| `forward_addresses` | 5 | Addresses per forward, 1 to 20 |
| `forwards_per_hour` | 20 | Forwards per person and hour, 1 to 1000 |

For example, only to your own domain:

```bash
neopbx fax settings-set --forward domains --forward-domains fernhill.example
```

A fax larger than about 10 MB does not go by mail. An admin signed in as another person cannot forward in their name.

## Limits

- Files to send: PDF, PNG, JPEG, GIF, WebP, BMP and TIFF. Several files become one fax, at most 20, in the order you add them. The size and page limits count them together.
- PDFs need Poppler (`pdfinfo` and `pdftoppm`) on the server. The Docker image and the native installer bring it. Without it the console offers only pictures.
- One recipient per fax.
- The server turns two uploads into pages at a time. A third waits up to 30 seconds and is then refused; try again a moment later.
- Received faxes: at most 200 pages and about 67 MB. A received fax is mailed with the PDF attached up to about 10 MB; a larger one says to open it in the console.
- A fax may run one hour.

## Who may do what

Every person with an extension has a fax box of their own, and every department has one. NeoPBX makes them by itself.

| Box | Read by | Sent from by |
|---|---|---|
| A person's own box | The person, and `fax.edit` in its department | The person only |
| A department's box or a shared box | Its members, and `fax.view` or `fax.edit` in its department | Its members, and `fax.send` together with `fax.view` or `fax.edit` in its department |

- `fax.edit` manages boxes and helps with a person's box when a fax fails: it sends a failed fax again or stops one in the queue. `fax.view` and `fax.send` never reach a person's own box.
- An assistant who reads someone's faxes uses a shared box, or the box's mail addresses.
- A person's box belongs to the person, not the extension. When an extension changes hands, the next person starts with an empty box and the previous person keeps theirs while their account exists. They can read it without an extension, but not send from it.
- Sending needs an extension of your own, whose outbound rules decide which numbers you may fax.
- Letting a number take faxes needs `number.edit` in the number's department. For a line, it needs `number.edit` in every department that may use the line.
- An API token also needs `fax.send` to send, forward or delete faxes, even from a box its account reads.
