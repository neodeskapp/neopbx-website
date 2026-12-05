---
title: neopbx numbers
description: 3 Befehle. Freie und belegte interne Nummern.
order: 18
quoted: true
---

Freie und belegte interne Nummern.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx numbers --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx numbers free

Suggest free internal numbers.

```text quoted
neopbx numbers free [flags]
```

| Flag | What it is |
|---|---|
| `--department DEPARTMENT` | the department; the default one when left out |
| `--count N` | how many, 1 to 100 |

Needs the permission extension.view; only reads. Calls `GET /api/numbers/free`.

```bash quoted
neopbx numbers free --count 3
```

## neopbx numbers list

List the taken internal numbers and what owns them.

```text quoted
neopbx numbers list [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission extension.view; only reads. Calls `GET /api/numbers`.

```bash quoted
neopbx numbers list --all
```

## neopbx numbers show

Say whether an internal number is free and what owns it.

```text quoted
neopbx numbers show <number> [flags]
```

| Argument | What it is |
|---|---|
| `<number>` | the internal number |

Needs the permission extension.view; only reads. Calls `GET /api/numbers/{number}`.

```bash quoted
neopbx numbers show 210
```
