---
title: Texte in der Oberfläche
description: Wie Beschriftungen, Schaltflächen und Meldungen in Konsole, Web-Telefon und Apps geschrieben werden, und welche Wörter gelten und welche nicht.
order: 5
---

Konsole, Web-Telefon und Apps sprechen mit Menschen, die etwas erledigen
wollen. Ihre Texte folgen denselben Regeln wie die Doku, dazu ein paar für die
Oberfläche. Die Texte selbst stehen in den Sprachdateien, und jeden Text gibt
es in allen Sprachen der Konsole.

## Regeln {#rules}

- Einfache Wörter, kurze Sätze, aktiv. Kein Werbeton und keine Ausrufezeichen.
- Satzanfang groß, sonst wie im Satz, bei jeder Beschriftung, Schaltfläche,
  Überschrift und jedem Menüeintrag: „Nebenstelle hinzufügen“, nicht
  „Nebenstelle Hinzufügen“.
- Eine Hauptschaltfläche pro Ansicht.
- Eine Schaltfläche, die vor der Aktion nachfragt, endet in ihrer
  Beschriftung auf „…“.
- Der Hinweis eines Felds sagt, was hineingehört, und seine Zeile zur Wirkung
  sagt, wann eine Änderung gilt: „Gilt sofort“, „Nach einem Neustart“.
- Ein leerer Wert ist ein gedämpfter Strich, oder ein Wort wie „Nie“.
- Dasselbe Ding hat überall dasselbe Wort, aus dem Glossar unten.
- Auf Deutsch sprechen Konsole, Mails und Doku die Leser mit „du“ an.

## Glossar {#glossary}

Das sind die Wörter, auf die sich die Oberfläche von NeoDesk für die Teile
festgelegt hat, die NeoPBX mit ihr teilt. Die Wörter für die Telefonie kommen
dazu, sobald die Konsole diese Seiten bekommt. Die Wörter der englischen
Oberfläche, wie sie gelten:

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

Deutsch folgt derselben Teilung: anmelden (nicht einloggen),
Zwei-Faktor-Anmeldung, Sicherung.
