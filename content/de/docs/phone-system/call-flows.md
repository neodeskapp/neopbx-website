---
title: Designer für Anrufabläufe
description: Baue eine Sprachanwendung aus Bausteinen, teste einen Entwurf und veröffentliche ihn für Anrufer.
order: 24
---

Nutze einen Anrufablauf, wenn der Weg eines Anrufers von mehreren Entscheidungen abhängt, etwa von den Öffnungszeiten, einem Tastendruck und der Antwort einer API.

![Die Bestellhotline von Fernhill IT im Designer für Anrufabläufe](shot:docs-flows)

## Ablauf bauen {#build-a-flow}

1. Öffne **Anrufabläufe** und wähle **Call Flow hinzufügen**. Wähle eine Abteilung und vergib einen Namen und eine freie interne Nummer. Unter **Beginnen mit** wählst du eine Vorlage, eine Datei oder **Eine kurze Begrüßung**.
2. Öffne den Ablauf und wähle **Baustein hinzufügen**. Wähle den einzelnen Baustein aus, ändere seine Einstellungen und verbinde jeden Ausgang mit dem passenden nächsten Baustein. Das geht auf der Zeichenfläche oder über die Gliederung und Eigenschaften.
3. Wähle **Entwurf speichern**, dann **Testlauf**. Gib Beispieldaten zum Anrufer und seine Tasteneingaben ein. Prüfe im Verlauf den geplanten Weg und die Ausweichroute. Mit Beispielantworten für HTTP-Anfragen kannst du testen, ohne den anderen Dienst aufzurufen.

## Für Anrufer veröffentlichen {#publish-for-callers}

Wähle **Veröffentlichen…**, um den geprüften Entwurf freizugeben. Setze den Ablauf als Ziel einer eingehenden Nummer, Regel oder Menütaste ein oder wähle seine interne Nummer. Anrufer erreichen die veröffentlichte Version. Änderungen am Entwurf bleiben im Designer. Über die Versionsliste kannst du eine ältere Version veröffentlichen oder als Entwurf zurückholen.

Hinterlege Zugangsdaten bei den Geheimnissen des Ablaufs. Löschst du ein Ziel, das ein veröffentlichter Ablauf benutzt, geht eine spätere Weiterleitung schief und der Ablauf nimmt seine Ausweichroute. Gleichzeitige Zweige und automatisches Vorwählen im Predictive-Dialer-Verfahren sind noch nicht verfügbar.

## Berechtigungen und Kommandozeile {#permissions-and-command-line}

Mit `callflow.view` siehst du die Abläufe der jeweiligen Abteilungen. Mit `callflow.edit` legst du sie an, testest sie und gibst sie frei. Die serverweiten Regeln für HTTP-Anfragen brauchen `server.config`.

Rufe veröffentlichte Abläufe und Entwürfe mit den [Anrufablauf-Befehlen](/docs/command-line/reference/call-flows) ab.


```bash
neopbx call-flows list
```
