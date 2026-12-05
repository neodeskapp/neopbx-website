---
title: Erste Anmeldung
description: Melde dich mit dem Inhaberkonto aus der Docker-Installation an oder lege den ersten Inhaber in der Konsole an.
order: 2
---

Öffne die Adresse der Konsole, die das Installationsskript ausgegeben hat. Du meldest dich zuerst als Inhaber an. Dieses Konto hat alle Berechtigungen auf dem Server.

![Die NeoPBX-Anmeldung mit Feldern für Benutzername und Passwort](shot:sign-in)

## Das Konto aus der Installation verwenden {#use-the-account-made-by-the-installer}

Der Standardbenutzername lautet `owner`. Lies das erste Passwort auf dem Host aus.

```bash
sudo bash /opt/neopbx/neopbx-docker.sh owner-password
```

Gib Benutzername und Passwort ein und wähle **Anmelden**. Öffne dein Kontomenü und wähle **Dein Konto**. Gib unter **Passwort** das aktuelle Passwort und zweimal das neue ein. Wähle **Passwort ändern**.

Lösche danach die Datei, die das Installationsskript angelegt hat. Dieser Pfad gilt für den Standardordner der Installation und den Standarddatenordner.

```bash
sudo rm /opt/neopbx/data/neopbx/first-owner-password
```

## Den ersten Inhaber im Browser anlegen {#set-up-the-first-owner-in-the-browser}

Wenn du mit `--no-setup` installiert hast, beschränke bis zum Ende dieses Schritts den Zugriff auf den Host. Wer das Formular zuerst abschickt, wird Inhaber.

Öffne die Konsole. Dort siehst du **Richte deine Telefonanlage ein**. Gib Firmenname, Benutzername und Passwort ein. Vorname, Nachname und E-Mail sind freiwillig. Wähle **Eigentümer anlegen und anmelden**. Der Firmenname wird zum Namen der Standardabteilung.

## Standardwerte festlegen {#set-the-defaults}

Öffne **Einstellungen** und dann **Allgemein**. Dort stellst du den Servernamen, die Standardsprache, die Zeitzone und die Formate ein. Unter **Benutzer** kannst du [das nächste Konto anlegen](/docs/administration/users#add-an-account). Richte deinen [zweiten Faktor](/docs/administration/sign-in#second-factor) ein, bevor du ihn für alle verlangst.
