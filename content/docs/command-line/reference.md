---
title: Command reference
description: Every command of the neopbx command line by group, the flags every command takes, its environment variables and its exit codes.
order: 9
fold: true
quoted: true
icon: menu_book
---

Look up 137 commands in 23 groups. Each group lists the arguments, flags, required permissions and API routes. See [Install and sign in](/docs/command-line/use-the-cli) to get started.

## Groups

| Group | What it is for | Commands |
|---|---|---|
| [account](/docs/command-line/reference/account) | You: the account the token acts as. | 1 |
| [api-tokens](/docs/command-line/reference/api-tokens) | API tokens for scripts, this command line and AI agents. | 3 |
| [audit](/docs/command-line/reference/audit) | The audit log: who changed what, when and from where. | 1 |
| [certificates](/docs/command-line/reference/certificates) | The server's certificate for HTTPS and SIP over TLS: its source, uploads and Let's Encrypt. | 6 |
| [departments](/docs/command-line/reference/departments) | Departments and their members, with each member's role. | 8 |
| [ldap](/docs/command-line/reference/ldap) | Sign-in with the password of an LDAP directory or Active Directory: its settings and a connection test. | 3 |
| [notifications](/docs/command-line/reference/notifications) | The notifications of the account the token acts as. | 3 |
| [oidc](/docs/command-line/reference/oidc) | Sign-in through OpenID Connect identity providers: the providers and their settings. | 7 |
| [panel-access](/docs/command-line/reference/panel-access) | Which console sections a role or an account may read or change. | 4 |
| [pbx](/docs/command-line/reference/pbx) | Asterisk under the server: the link's state, writing its configuration and restarting it. | 3 |
| [roles](/docs/command-line/reference/roles) | Built-in and custom roles with their permissions. | 7 |
| [server](/docs/command-line/reference/server) | The server itself: whether it runs, its version, its API description, its languages and its metrics. | 4 |
| [sessions](/docs/command-line/reference/sessions) | Console sign-ins: the browsers an account is signed in on. | 3 |
| [settings](/docs/command-line/reference/settings) | Server settings: general, network for calls, appearance, sign-in. | 15 |
| [users](/docs/command-line/reference/users) | Accounts: create, change, disable, delete, and their system role. | 11 |
| [extensions](/docs/command-line/reference/extensions) | Extensions: the internal numbers of people, with their departments and accounts. | 6 |
| [devices](/docs/command-line/reference/devices) | Devices of extensions: phones, web callers and apps, each with its own SIP login. | 7 |
| [numbers](/docs/command-line/reference/numbers) | The number space: which internal numbers are taken and which are free. | 3 |
| [trunks](/docs/command-line/reference/trunks) | Trunks to providers, the provider templates they are made from, and the departments that may use them. | 9 |
| [dids](/docs/command-line/reference/dids) | DIDs: the providers' numbers that reach the server, and where their calls go. | 5 |
| [call-rules](/docs/command-line/reference/call-rules) | Inbound and outbound rules, blocked numbers and refused ranges, with the dry run of a number. | 17 |
| [emergency](/docs/command-line/reference/emergency) | The emergency route and the calling settings: country, area code, journal retention. | 6 |
| [calls](/docs/command-line/reference/calls) | The call journal, the calls up now, and making and ending calls. | 5 |

## Commands of the command line itself

| Command | What it does |
|---|---|
| `neopbx api` | Send any request to the server's API: neopbx api GET /api/health |
| `neopbx completion` | Print a shell completion script: bash, zsh or fish |
| `neopbx config` | Show where the settings come from (never the token) |
| `neopbx describe` | Print every command with its arguments and permissions, as JSON or Markdown |
| `neopbx help` | Show help for a group or command: neopbx help server health |
| `neopbx local` | Run a command of the server binary on this machine (migrate, config check, ...) |
| `neopbx login` | Save the server's address and an API token for the next commands |
| `neopbx logout` | Forget the saved token (--revoke also revokes it on the server) |
| `neopbx mcp` | Serve the commands as tools to an AI agent over MCP (stdio); read only unless --allow-writes |
| `neopbx version` | Print this command line's version (the server's: neopbx server health) |
| `neopbx whoami` | Show the account and the token the commands use |

## Flags for every command

| Flag | What it does |
|---|---|
| `--url URL` | the server's address (or NEOPBX_URL) |
| `--token-file FILE` | read the API token from a file (or NEOPBX_TOKEN) |
| `--token TOKEN` | the API token; it shows in the process list, so prefer NEOPBX_TOKEN or the config file |
| `--config FILE` | the config file (or NEOPBX_CONFIG); default neopbx/config.json in the user's config folder |
| `--json` | print the server's answer as JSON |
| `--value FIELD` | print only this field of the answer, one line per row, for scripts; repeat for more fields, separated by a tab |
| `-o, --output FILE` | save the answer to a file (downloads) |
| `--limit N` | for a list: how many rows one page holds |
| `--offset N` | for a list: how many rows to skip |
| `--all` | for a list: read every page from --offset on |
| `-q key=value` | add a query parameter; repeat for more |
| `-f key=value` | add a text field to the request body |
| `-F key=json` | add a JSON value to the request body: a number, true or false, a list |
| `--data JSON` | the whole request body, or @file.json |
| `--file PATH` | the file to upload, for commands that take one |
| `-y, --yes` | do not ask before deleting or ending something |
| `--insecure` | do not check the server's certificate |
| `--ca-cert FILE` | trust this CA certificate for the server (or NEOPBX_CA_CERT) |
| `--allow-http` | allow plain HTTP to another machine (or NEOPBX_ALLOW_HTTP=1); the token is not encrypted then |
| `--timeout 60s` | how long to wait for an answer |
| `-v, --verbose` | print each request's method, address and status to standard error |
| `-h, --help` | help for the command |

## Environment

| Variable | What it is |
|---|---|
| `NEOPBX_URL` | the server's address |
| `NEOPBX_TOKEN` | the API token |
| `NEOPBX_CONFIG` | the config file |
| `NEOPBX_CA_CERT` | a CA certificate to trust for the server |
| `NEOPBX_ALLOW_HTTP` | 1 allows plain HTTP to another machine |

## Exit codes

| Code | Meaning |
|---|---|
| 0 | done |
| 1 | the server said no for another reason, or something unexpected went wrong |
| 2 | wrong command, argument or flag |
| 3 | no token, or the token was refused (HTTP 401) |
| 4 | the account or the token may not do this (HTTP 403) |
| 5 | nothing has that id or address (HTTP 404) |
| 6 | the server refused the input or it clashes with what is there (HTTP 400, 409, 413, 422) |
| 7 | too many requests, try again later (HTTP 429) |
| 8 | the server failed (HTTP 5xx) |
| 9 | the server could not be reached, or its certificate was refused |
| 10 | the config file cannot be used |

## AI agents

`neopbx mcp` serves the commands as MCP tools over standard input and output. It offers only the commands that read, without those that show secrets or run something, unless you allow more. Commands that delete, run something or change who may do what wait for your yes. Give the agent a token of its own with only the permissions it needs.

The routes the command line leaves out are in [Routes without a command](/docs/command-line/reference/routes-left-out).
