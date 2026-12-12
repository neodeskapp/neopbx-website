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

Die App bringt einen Drucker namens **NeoPBX Fax** mit. So faxt du aus jedem Programm, das drucken kann.

1. Druck und wähl den Drucker **NeoPBX Fax**. Wähl das Papier wie für einen Brief.
2. Die App kommt nach vorn, mit dem Fax-Sendeformular des Web-Telefons und den gedruckten Seiten darin, egal welchen Reiter sie gerade zeigt. Ein Anruf läuft weiter.
3. Prüf die Seiten. Wähl eine, um sie groß zu lesen.
4. Gib die Faxnummer oder den Namen eines Kontakts ein und füg ein Deckblatt hinzu, wenn du eins willst.
5. Wähl **2 Seiten senden**; die Schaltfläche zählt die Seiten.

Eine Benachrichtigung sagt, wann das Fax raus ist, oder warum es scheiterte und was du tun kannst. Wähl sie, um das Fax im Reiter **Fax** zu öffnen. Das Formular funktioniert wie unter [Ein Fax senden](/docs/web-caller/fax#send-a-fax).

### Wenn sich das Formular nicht geöffnet hat {#when-the-sender-did-not-open}

Nichts, was du druckst, wird von selbst gesendet, und nichts geht verloren, wenn das Formular zugeht:

- Ein zweiter Ausdruck wartet, solange das Formular offen ist. Das Formular sagt „1 weiterer Ausdruck wartet“ und bietet **Seiten zu diesem Fax hinzufügen** für ein Dokument, das in Teilen gedruckt wurde.
- Schließt du das Formular, warten seine Ausdrucke wieder.
- Ausdrucke, die du gemacht hast, während die App geschlossen oder du abgemeldet warst, warten auch. Eine Benachrichtigung sagt, wie viele warten, etwa „2 Ausdrucke warten“, und warum, wenn die App es weiß: „Melde dich bei Fernhill IT an, um dieses Fax zu senden. Die Seiten bleiben hier.“ oder „Fernhill IT ist gerade nicht erreichbar.“ Das Menü im Infobereich nennt sie auch.
- Der Reiter **Fax** zeigt eine Zeile wie „2 Ausdrucke warten seit 08:15“ mit **Öffnen** und **Verwerfen**. **Verwerfen** fragt vorher.
- Beendest du NeoPBX, während Ausdrucke warten, fragt die App vorher: **Zurück** behält sie, **Beenden und verwerfen** löscht sie.
- Ausdrucke, die beim Abmelden noch warteten, bietet die App bei der nächsten Anmeldung in diesem Computerkonto an, auch wenn sich dort jemand anderes bei NeoPBX anmeldet.

Wartende Ausdrucke bleiben nur, solange die App läuft. Ein Absturz, oder unter Windows und Linux das Herunterfahren oder Abmelden vom Computer, verliert sie ohne Meldung.

### Den Drucker einrichten {#set-up-the-printer}

Du brauchst ein Faxpostfach, aus dem du senden darfst, und eine Nebenstelle. Der Drucker erscheint, sobald du bei so einer Telefonanlage angemeldet bist. Unter **Einstellungen…** schaltest du den **Faxdrucker** aus. Es wird kein Treiber installiert. Unter Linux und macOS richtet ein Konto, das Drucker hinzufügen darf, ihn selbst ein; andere Konten und Windows fragen einmal nach einer Administratorin oder einem Administrator, über **Drucker einrichten** in den Einstellungen. Lässt sich der Drucker nicht wieder entfernen, sagen die Einstellungen das, und **Drucker entfernen** fragt einmal nach einer Administratorin oder einem Administrator. Jedes Konto eines Computers bekommt seinen eigenen Drucker, und kein anderes Konto kann darüber drucken.

## Im Terminal starten {#start-from-a-terminal}

Mit `--hidden` startet die App im Infobereich. Öffne unter Linux zum Beispiel das Verzeichnis mit dem AppImage und ersetze den Dateinamen durch den Namen deiner heruntergeladenen Datei.


```bash
./NeoPBX.AppImage --hidden
```

Die Installationsdateien der Entwicklungsstände sind unsigniert. Die App hat noch keine automatischen Updates und kein MSI-Paket. Manche Wayland-Desktops unterstützen das globale Tastenkürzel nicht. Die Webseite für eingehende Anrufe kann schon beim Klingeln aufgehen.
