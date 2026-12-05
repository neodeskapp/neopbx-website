---
title: Benutzer
description: Lege Konten an, vergib Rollen, verwalte die Anmeldung und deaktiviere oder lösche Konten.
order: 2
---

Öffne **Personen** und dann **Benutzer**. Suche nach Name, Benutzername oder E-Mail oder filtere nach Status oder Abteilung. Öffne eine Zeile, um das Konto, seine Abteilungen und Rollen sowie die verfügbaren Aktionen zu sehen.

![Die Benutzerliste der Beispielfirma Fernhill IT](shot:users)

## Ein Konto anlegen {#add-an-account}

Wähle **Konto hinzufügen**. Gib einen Benutzernamen ein und wähle Abteilung und Rolle. Wähle unter **Erste Anmeldung** entweder **Passwortlink erstellen** oder **Passwort jetzt setzen**.

Ein Passwortlink funktioniert einmal und läuft nach 72 Stunden ab. Wenn der [Mailversand eingerichtet ist](/docs/server/mail) und das Konto eine E-Mail-Adresse hat, kann NeoPBX den Link verschicken. Du kannst ihn auch kopieren, wenn die Konsole ihn anzeigt, und ihn selbst weitergeben. Sie öffnet ihn und vergibt ein Passwort. Ist der Link abgelaufen, öffne das Menü des Kontos und wähle **Passwortlink…**, um einen neuen zu erstellen.

Bei Konten, die sich über einen [Identitätsanbieter oder Verzeichnisdienst](/docs/administration/identity) anmelden, siehst du die Methode in den Kontodetails unter **Meldet sich an mit**. Ändere das Passwort beim Anbieter oder im Verzeichnisdienst.

## Zugriff ändern {#change-access}

Wähle in den Kontodetails **Zu Abteilung hinzufügen** oder in der Zeile einer Abteilung **Rolle ändern…**. Nur ein Inhaber darf eine **Systemrolle** vergeben oder entziehen. Der [Panelzugriff](/docs/administration/roles#panel-access) des Kontos kann die Rechte seiner Rollen einschränken.

Mit **Deaktivieren…** sperrst du die Anmeldung und beendest sofort alle Sitzungen des Kontos. Seine API-Token funktionieren während der Sperre nicht. Mit **Löschen…** entfernst du das Konto samt Sitzungen und Token endgültig. Der Server schützt den letzten aktiven Inhaber.
