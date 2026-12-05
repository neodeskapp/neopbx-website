---
title: Writing for the interface
description: How labels, buttons and messages in the console, the web caller and the apps are written, and the words to use and the ones not to.
order: 5
icon: edit_note
---

The console, the web caller and the apps talk to people who want to get
something done. Their texts follow the same rules as the docs, plus a few for
the interface. The texts themselves live in the language files, and every
text is in all of the console's languages.

## Rules

- Plain words, short sentences, active voice. No marketing tone and no
  exclamation marks.
- Sentence case for every label, button, heading and menu item: "Add an
  extension", not "Add An Extension".
- One primary button per view.
- A button that asks for confirmation before it acts ends its label in "…".
- A field's hint says what goes in, and its effect line says when a change
  applies: "Applies right away", "After a restart".
- An empty value is one muted dash, or a word such as "Never".
- Use the same word for the same thing everywhere, from the glossary below.
- German says "du" to the reader, in the console, the mails and the docs.

## Glossary

These are the words NeoDesk's interface settled on for the parts NeoPBX
shares with it. The words for telephony join the list as the console gets
those pages.

| Use | Not |
|---|---|
| sign in, sign-in, sign out | log in, login, log out, authentication, auth |
| two-factor sign-in | 2FA, MFA, TOTP in labels (fine as search words) |
| single sign-on | OIDC / OAuth2 (SSO) as a title; the technical names stay in hints |
| directory (LDAP) | LDAP / Active Directory as a title |
| console | panel, web panel, dashboard (for the whole app) |
| Overview | dashboard, for the first page |
| theme | colour scheme, mode |
| backup | archive, snapshot |

German follows the same split: anmelden (not einloggen),
Zwei-Faktor-Anmeldung, Sicherung.
