---
title: NeoDesk und Asterisk
description: Wie NeoPBX mit NeoDesk zusammenhängt, dem Remote-Desktop-Server derselben Leute, und mit Asterisk, das die Anrufe trägt.
order: 2
---

NeoPBX steht neben zwei anderen Projekten: NeoDesk, mit dem es Aussehen und
Code teilt, und Asterisk, das seine Anrufe trägt. Diese Seite beschreibt den
Entwurf, wie er geplant ist; nichts davon ist schon veröffentlicht.

## NeoDesk {#neodesk}

[NeoDesk](https://neode.sk) ist ein Remote-Desktop-Server, den du selbst
betreibst, von denselben Leuten wie NeoPBX. NeoPBX ist ein eigenes Produkt,
mit eigenem Repository, Server und eigener Konsole, und keins braucht das
andere.

- **Dasselbe Aussehen, dieselben Regeln:** Die Web-Konsole von NeoPBX ist aus
  den Komponenten von NeoDesk gebaut und folgt den Designregeln von NeoDesk,
  sodass sich beide gleich bedienen lassen. Die
  [Design-Seiten](/docs/development/design) beschreiben diese Regeln.
- **Kopiert, nicht geteilt:** NeoPBX übernimmt die Oberflächen-Komponenten
  und den allgemeinen Server-Code von NeoDesk einmal als Kopie, und jeder
  kopierte Ordner nennt den Commit von NeoDesk, aus dem er stammt. Die beiden
  Produkte hängen nicht vom Code des anderen ab.
- **Zusammenarbeit:** Der Plan verbindet beide über allgemeine Teile, die
  auch jedes andere System nutzen kann: eine Abfrage, die ein anderes System
  fragt, wem eine Telefonnummer gehört, eine API zum Anrufen, Webhooks für
  Anrufereignisse und die Anmeldung über denselben OIDC-Anbieter. Damit lässt
  sich ein Anrufer einer Person in NeoDesk zuordnen, und Telefonnummern in
  NeoDesk können einen Anruf starten.

## Asterisk {#asterisk}

[Asterisk](https://www.asterisk.org) ist eine Open-Source-Telefonie-Engine.
NeoPBX nutzt sie für SIP und den Ton der Anrufe und trifft die Entscheidungen
selbst:

- **Ein eigener Build:** NeoPBX bringt einen eigenen Asterisk-Build mit, fest
  auf ein Release mit Langzeitunterstützung eingestellt, und nutzt nicht das
  der Linux-Distribution. Das Docker-Image und die Installation ohne Docker
  nutzen denselben Build.
- **Jeder Anruf geht durch NeoPBX:** Asterisk gibt jeden Anruf über das
  Asterisk REST Interface (ARI) an den Go-Server von NeoPBX, und der Server
  entscheidet, was damit passiert: Routing, Weiterleitung, Warteschlangen,
  Voicemail und der Rest. Deshalb ist jede Funktion über die API erreichbar.
- **Konfiguration aus NeoPBX:** NeoPBX schreibt die Konfiguration von Asterisk
  aus seinen eigenen Einstellungen. Niemand bearbeitet sie von Hand.
- **Eine Rückfallebene:** Ist der Go-Server nicht erreichbar, leitet Asterisk
  Notrufe trotzdem an den Notruf-Trunk weiter und lässt bei eingehenden
  Anrufen ein Ausweichziel klingeln.

Die Ports, die beide nutzen, stehen unter [Ports](/docs/development/ports).
