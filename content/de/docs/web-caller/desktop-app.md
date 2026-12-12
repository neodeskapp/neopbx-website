---
title: Desktop-App
description: Nutze das Web-Telefon im Infobereich und wähle über Telefonlinks oder ein Tastenkürzel.
order: 7
---

Die Desktop-App öffnet das Web-Telefon in einem eigenen Fenster unter Linux, macOS oder Windows. Sie öffnet auch Telefonlinks und zeigt eingehende Anrufe in einem kleinen Fenster an, wenn du gerade mit einer anderen App arbeitest.

## App verbinden {#connect-the-app}

1. Installiere die App für dein Betriebssystem. Entwicklungsstände findest du als Artefakte des [Desktop-Builds](https://github.com/neodeskapp/neopbx/actions). Die App nutzt denselben Server und dasselbe Konto wie das Web-Telefon.
2. Gib beim ersten Start die Adresse der Konsole ein, etwa https://pbx.example.com. Die App öffnet das Web-Telefon. Melde dich an und erlaube den Mikrofonzugriff.
3. Öffne im Menü im Infobereich **Einstellungen…**. Lege fest, ob die App mit der Anmeldung startet, Telefonlinks öffnet oder beim Klingeln eine Webseite aufruft.

Zum Telefonieren brauchst du eine Nebenstelle und ein eingerichtetes Web-Telefon. Wenn du das Fenster schließt, bleibt die App im Infobereich. Im Menü beendest du sie mit **Beenden**. Ein Telefonlink übernimmt die Nummer ins Wählfeld. Mit Enter rufst du an. Strg+Umschalt+D bzw. auf macOS Befehl+Umschalt+D wählt unter Linux die markierte Nummer und unter Windows oder macOS die zuvor kopierte Nummer.

## Als Fax drucken {#print-to-fax}

Die App bringt einen Drucker namens **NeoPBX Fax** mit. Drucke aus einem beliebigen Programm darauf, und ein Fenster zeigt die Seiten. Klick auf eine Seite, um sie in Fensterbreite zu lesen. Gib die Faxnummer ein oder füge sie ein, oder wähle eine zuletzt genutzte Faxnummer oder einen Kontakt. Ergänze auf Wunsch eine Notiz für ein Deckblatt und wähle **Fax senden**. Eine Benachrichtigung sagt dir, wann das Fax rausging oder warum es scheiterte, und öffnet deine gesendeten Faxe.

Du brauchst ein Faxpostfach, aus dem du senden darfst, und eine Nebenstelle. Der Drucker erscheint, sobald du bei so einer Telefonanlage angemeldet bist, und verschwindet, wenn du dich überall abmeldest oder unter **Einstellungen…** den **Faxdrucker** ausschaltest. Es wird kein Treiber installiert. Unter Linux und macOS richtet ein Konto, das Drucker hinzufügen darf, ihn selbst ein; andere Konten und Windows fragen einmal nach einer Administratorin oder einem Administrator, über **Drucker einrichten** in den Einstellungen. Lässt sich der Drucker nicht wieder entfernen, sagen die Einstellungen das, und **Drucker entfernen** fragt einmal nach einer Administratorin oder einem Administrator. Jedes Konto eines Computers bekommt seinen eigenen Drucker, und kein anderes Konto kann darüber drucken. Was du druckst, während die App geschlossen ist, wartet in der Druckwarteschlange, bis sie läuft.

## Im Terminal starten {#start-from-a-terminal}

Mit `--hidden` startet die App im Infobereich. Öffne unter Linux zum Beispiel das Verzeichnis mit dem AppImage und ersetze den Dateinamen durch den Namen deiner heruntergeladenen Datei.


```bash
./NeoPBX.AppImage --hidden
```

Die Installationsdateien der Entwicklungsstände sind unsigniert. Die App hat noch keine automatischen Updates und kein MSI-Paket. Manche Wayland-Desktops unterstützen das globale Tastenkürzel nicht. Die Webseite für eingehende Anrufe kann schon beim Klingeln aufgehen.
