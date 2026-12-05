---
title: neopbx numbers
description: 3 commands. The number space: which internal numbers are taken and which are free.
order: 18
quoted: true
icon: pin
---

The number space: which internal numbers are taken and which are free.

`neopbx numbers --help` lists the same commands in the terminal. The flags every command takes are in the [command reference](/docs/command-line/reference#flags-for-every-command).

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
