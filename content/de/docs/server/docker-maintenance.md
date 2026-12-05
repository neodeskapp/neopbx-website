---
title: Eine Docker-Installation verwalten
description: Finde die Serverdaten, prüfe die Container, übernimm Einstellungen, aktualisiere aus einem Checkout und sichere die Daten.
order: 4
---

Das Docker-Installationsskript legt das Verwaltungsskript, `compose.yml` und `.env` standardmäßig in `/opt/neopbx` ab. Führe das Verwaltungsskript auf dem Docker-Host aus. Wenn du einen anderen Installationsordner gewählt hast, verwende ihn in den folgenden Befehlen.

## Container prüfen {#check-the-containers}

Der Statusbefehl zeigt die Container, ihren Zustand, die Verbindung zu Asterisk und die Adresse der Konsole.

```bash
sudo bash /opt/neopbx/neopbx-docker.sh status
```

Lies das Serverprotokoll und verfolge neue Zeilen. Setze `asterisk` anstelle von `server` ein, um das Protokoll des anderen Containers zu verfolgen.

```bash
sudo bash /opt/neopbx/neopbx-docker.sh logs server --follow
```

## Einstellungen und Updates übernehmen {#apply-settings-and-updates}

Ändere Compose-Einstellungen oder [Umgebungsvariablen des Servers](/docs/server/settings) in `/opt/neopbx/.env`. Erstelle aus dem neueren Checkout die Image-Archive wie bei der [Installation des Entwicklungsstands](/docs/getting-started/install#build-and-save-the-images). Ersetze `<images-directory>` samt spitzen Klammern durch den absoluten Pfad zum Ordner mit den Archiven.

```bash
sudo bash install/neopbx-docker.sh update --images-from '<images-directory>'
```

Das Skript übernimmt die Compose-Datei und das Verwaltungsskript aus dem Checkout. Es behält die alte Compose-Datei als `compose.yml.prev` und ergänzt fehlende Einträge in `.env`. Es lädt die Images und übernimmt die neue Serverkonfiguration oder das neue Server-Image. Bei einem neuen Asterisk-Image erstellt es den Container normalerweise erst neu, wenn es sicher weiß, dass kein Anruf läuft. Ein Update mit `--force` kann Anrufe unterbrechen.

## Wo die Daten liegen {#where-the-data-lives}

Diese Pfade sind relativ zum Installationsordner. Mit `DATA_ROOT` verschiebst du die Datenordner gemeinsam.

| Pfad | Inhalt |
|---|---|
| `.env` | Einstellungen für Images und Daten, die Docker Compose weitergibt. |
| `data/neopbx/` | SQLite-Datenbank, Servergeheimnis und ARI-Passwort. Das Installationsskript legt auch die Datei mit dem ersten Inhaberpasswort hier ab. |
| `data/asterisk/etc/` | Konfiguration, die der Server für Asterisk schreibt. Lege eigene Ergänzungen im Unterordner `custom/` ab. |
| `data/asterisk/spool/` | Arbeitsordner von Asterisk. |
| `data/asterisk/lib/` | Eigene Datenbank und weitere dauerhafte Dateien von Asterisk. |

Docker legt den Asterisk-Steuersocket in einem flüchtigen Volume ab. Der Server braucht sein Geheimnis, um die gespeicherten Schlüssel der Authenticator-Apps zu lesen. Bewahre es zusammen mit der Datenbank auf, wenn du eine Installation umziehst.

## Daten sichern {#back-up-the-data}

Stoppe bei der Standardinstallation mit SQLite beide Container, archiviere Einstellungen, Compose-Datei und Daten und starte die Container wieder. Halte das Archiv unter Verschluss. Es enthält Passwort-Hashes und Servergeheimnisse. Nutzt du PostgreSQL oder ein anderes `DATA_ROOT`, sichere auch diese Datenbank oder dieses Datenverzeichnis mit einem konsistenten Stand.

```bash
cd /opt/neopbx
```

```bash
sudo bash neopbx-docker.sh stop
```

```bash
sudo tar -czf "/root/neopbx-$(date +%F).tar.gz" .env compose.yml data
```

```bash
sudo bash neopbx-docker.sh start
```

Für die Wiederherstellung entpackst du das Archiv im Installationsordner auf einem Host mit den passenden Images. Lege das Verwaltungsskript aus dem passenden Checkout neben die Compose-Datei und nutze denselben Startbefehl.
