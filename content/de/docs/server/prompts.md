---
title: Ansagen und Wartemusik
description: Erfahre, woher NeoPBX Ansagen bezieht, wie du sie ersetzt und welche Wartemusik voreingestellt ist.
order: 6
---

Soundpakete liefern die Ansagen für Warteschlangen und Sprachmenüs. In einem Ansagensatz kannst du einzelne Töne oder Ansagen durch eigene Aufnahmen ersetzen.

## Soundpakete verwenden {#use-sound-packs}

NeoPBX installiert die Pakete beim Start aus dem Verzeichnis in `NEOPBX_SOUND_PACKS_DIR`. Das Docker-Image bringt seine Pakete mit. Das native Installationsskript kann die Pakete für den festgelegten Build herunterladen oder aus dem mitgegebenen Ordner für Soundpakete lesen.

Für eine gesprochene Nachricht sucht NeoPBX eine Sprache, in der alle benötigten Töne vorhanden sind. Je nach Anruf prüft es die Sprache des Anrufs, der Nebenstelle, der Abteilung und des Servers und zuletzt Englisch. Wer in einem Sprachmenü eine Sprache wählt, kann spätere Ansagen in dieser Sprache hören.

## Eine Ansage ersetzen {#replace-an-announcement}

Mit den [Ansagebefehlen](/docs/command-line/reference/prompts) kannst du Ansagen auflisten, anhören, hochladen und wiederherstellen. Mit den [Befehlen für Ansagensätze](/docs/command-line/reference/prompt-sets) verwaltest du die Sätze. Die API bietet dieselben Funktionen. Eine Aufnahme in einem Satz ersetzt einen Ton in einer Sprache. NeoPBX akzeptiert WAV oder MP3 und wandelt die Datei für Asterisk um. Beim Zurücksetzen spielt wieder die Datei aus dem Paket.

Für die [digitale Rezeption](/docs/phone-system/receptionists) kannst du auf der Seite des Menüs auch eine WAV-Begrüßung hochladen.

## Wartemusik {#music-on-hold}

Die Standardklasse für Wartemusik verwendet das installierte Musikpaket. Fehlt es, legt NeoPBX einen leisen Klang an. Für Warteschlangen kannst du eine Musikklasse wählen. Damit Asterisk die Dateien abspielen kann, muss der Medienordner von NeoPBX unter demselben Pfad erreichbar sein.
