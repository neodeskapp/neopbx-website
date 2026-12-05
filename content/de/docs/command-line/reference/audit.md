---
title: neopbx audit
description: 1 Befehl. Wer wann, wo und wie etwas geändert hat.
order: 3
quoted: true
---

Wer wann, wo und wie etwas geändert hat.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx audit --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx audit list

Show the audit log, newest first: who did what, when and from where.

A system role with audit.view sees every entry, others the entries of the departments audit.view reaches. The table cuts long details; --json shows them in full.

```text quoted
neopbx audit list [flags]
```

| Flag | What it is |
|---|---|
| `--action ACTION` | only this action (account.created), or every action under a prefix ending in a dot (account.) |
| `--actor-id ACTOR_ID` | only what this account did (its id) |
| `--target-type TARGET_TYPE` | only changes of this kind of record (account, department, role, token, session) |
| `--target-id TARGET_ID` | only changes of the record with this id |
| `--from FROM` | from this time on, RFC 3339 (2026-12-01T00:00:00Z) |
| `--to TO` | before this time, RFC 3339 |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission audit.view; only reads. Calls `GET /api/audit-log`.

```bash quoted
neopbx audit list --limit 20
neopbx audit list --action token. --from 2026-12-01T00:00:00Z
neopbx audit list --all --json --output audit.json
```
