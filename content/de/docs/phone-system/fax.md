---
title: Fax
description: Lass eine Nummer mit einem Schalter Faxe annehmen und verwalte die Faxpostfächer, die jede Person und Abteilung ohne Einrichtung hat.
order: 20
---

Fax geht ohne Einrichtung. Jede Person mit Nebenstelle hat ein eigenes Faxpostfach, und jede Abteilung hat eins. Zum Senden braucht es eine Datei und eine Nummer; das tun die Leute im Web-Telefon, siehe [Faxe senden und lesen](/docs/web-caller/fax). Diese Seite ist für Admins: welche Nummern Faxe annehmen, und die Postfächer.

![Fax in der Konsole unter Supervisor, Anrufe, Faxe](shot:docs-fax-de)

## Eine Nummer Faxe annehmen lassen {#let-a-number-take-faxes}

Eine Nummer, die Faxe annimmt, klingelt weiter für Sprachanrufe. Solange niemand abgehoben hat, horcht sie auf ein Faxgerät; ein Fax geht in ein Faxpostfach.

1. Öffne die Nummer unter **Admin**, **Eingehende Anrufe** und schalte **Diese Nummer nimmt auch Faxe an** ein. Die Zeile unter dem Schalter nennt das Postfach: das eigene Postfach der Person bei einer Nummer, die direkt zu einer Person führt, sonst das der Abteilung. **Ändern** wählt ein anderes.
2. Für eine Person schaltest du auf ihrer Seite unter **Admin**, **Personen** **Nimmt Faxe auf der eigenen Nummer an** ein. Das gilt für jede Nummer, die direkt zu ihr führt.
3. Für Anrufe einer Leitung, die zu keiner eingetragenen Nummer passen, schaltest du auf der Seite der Leitung unter **Admin**, **Leitungen** **Anrufe für hier nicht eingetragene Nummern nehmen auch Faxe an** ein.

![Der Schalter an einer Nummer mit dem Postfach, in das ihre Faxe gehen](shot:docs-fax-number-de)

In der Nummernliste zeigt ein Faxzeichen, welche Nummern Faxe annehmen, und das Menü jeder Nummer hat **Auch Faxe annehmen** und **Keine Faxe mehr annehmen**.

![Der Schalter auf der Seite einer Person](shot:docs-fax-person-de)

![Der Schalter auf der Seite einer Leitung](shot:docs-fax-line-de)

**Was es kostet:** Eine Nummer, die Faxe annimmt, nimmt jeden Anruf sofort an. Der Anrufer zahlt also ab der ersten Sekunde, auch wenn niemand abhebt. [So funktioniert die Faxerkennung](/docs/phone-system/fax/detection) erklärt, warum, und was der Anrufer hört.

**Neue Nummern:** Unter **Einstellungen**, **Mail und Fax** legt **Neue Nummern nehmen Faxe an** fest, ob Nummern, die du später einträgst, von Anfang an horchen: **Jede neue Nummer** (Standard bei einer neuen Installation), **Nur die Durchwahl einer Person** oder **Keine** (Standard nach einem Update).

Ein Faxgerät ohne Rufton erreicht das Sprachziel. Wer abhebt, wählt **Als Fax annehmen**.

## Wohin Faxe gehen {#where-faxes-go}

- Eine Person liest ihr eigenes Postfach im Reiter **Fax** des Web-Telefons. Niemand sonst liest es.
- Abteilungs- und geteilte Postfächer stehen im Reiter **Fax** ihrer Mitglieder und unter **Supervisor**, **Anrufe**, **Faxe** für alle mit `fax.view` oder `fax.edit` in der Abteilung.
- Ist der [Mailversand](/docs/server/mail) eingerichtet, mailt ein Postfach empfangene Faxe auch als PDF an seine Mailadressen.

## Postfächer {#boxes}

Unter **Supervisor**, **Anrufe**, **Faxe**, **Postfächer** siehst du jedes Postfach mit den Leuten, die es lesen, und den Nummern und Leitungen, deren Faxe dort ankommen. Die Postfächer von Personen und Abteilungen legt NeoPBX selbst an; sie gehören zu ihrer Person oder Abteilung und lassen sich nicht löschen.

Für ein Team, etwa für Rechnungen, wählst du **Postfach hinzufügen**. Ein Postfach braucht einen Namen und die Angabe, wer es liest: eine Abteilung, eine Person oder ein Team aus Leuten, die du wählst. Faxnummer, Mailadressen, interne Nummer, Stationskennung und Kopfzeile stehen unter **Mehr**, und jedes Feld zeigt, was es nimmt, wenn du es leer lässt.

![Das Formular für ein neues Faxpostfach](shot:docs-fax-box-de)

Das Postfach einer Person gehört der Person, nicht der Nebenstelle. Wechselt eine Nebenstelle die Hand, beginnt die nächste Person mit einem leeren Postfach.

## Mehr zu Fax {#more-about-fax}

- [So funktioniert die Faxerkennung](/docs/phone-system/fax/detection): was das Horchen kostet, falsche Erkennungen, Aufnahmen.
- [Probleme mit Faxen](/docs/phone-system/fax/problems): jeder Grund für ein gescheitertes Fax und was du tun kannst.
- [Faxeinstellungen und Grenzen](/docs/phone-system/fax/settings): die Einstellungen, die Grenzen und wer was darf.
- [Fax per Mail](/docs/phone-system/fax/mail-to-fax): ein Fax senden, indem man eine Mail schreibt.
- [Fax über API und Kommandozeile](/docs/phone-system/fax/api): Skripte, Ereignisse, Webhooks, MCP.
- [Fax nach einem Update](/docs/phone-system/fax/after-an-update): was sich für eine bestehende Installation ändert.
