---
title: Berichte und geplante Exporte
description: Erstelle Anruf- und Warteschlangenberichte, lade CSV oder PDF herunter und verschicke Berichte nach Zeitplan.
order: 11
---

Berichte werten die Anrufliste für Nebenstellen, Trunks, Warteschlangen, Agenten und Ringgruppen aus. Du siehst beispielsweise Anrufzahlen, Wartezeiten, angenommene und abgebrochene Anrufe sowie Rückrufe.

![Ein Bericht mit Zeitraum, Ergebnissen und Exportaktionen](shot:docs-reports)

## Bericht erstellen und exportieren {#run-and-export-a-report}

1. Öffne **Berichte** und wähle Bericht und Zeitraum. Nutze die Filter des Berichts, etwa für eine Abteilung, Warteschlange oder Nebenstelle.
2. Unter den Zeilen steht die Gesamtsumme. Wähle **CSV exportieren** für die Tabellenkalkulation oder **PDF exportieren** zum Drucken.
3. Für regelmäßige Mails wählst du **Planen** oder unter **Geplante Berichte** die Aktion **Bericht planen**. Wähle Empfänger und Dateiformat und leg einen täglichen, wöchentlichen oder monatlichen Versand fest. Öffne den Zeitplan, um bisherige Läufe zu sehen.

Geplante Berichte brauchen [Mailversand](/docs/server/mail). Ein Lauf deckt den vorherigen Tag, die vorige Woche oder den vorigen Monat in der Zeitzone des jeweiligen Empfängers ab. Verliert der Besitzer den Zugriff, fällt der Versand aus. CSV-Exporte zeigen bis zu 100.000 Zeilen und PDFs bis zu 5.000. Die Summen enthalten alle Zeilen. Die Berichte zählen Gesprächsminuten ohne Preise. Der Bericht zum Agentenstatus zählt keine Besetztzeit aus Gesprächen außerhalb der Warteschlange.

## Berechtigungen und Kommandozeile {#permissions-and-command-line}

Für Abteilungsberichte brauchst du `report.view` und für den Audit-Bericht zusätzlich `audit.view`. Zeitpläne verwaltest du mit `report.schedule`. Beim Versand gelten die Rechte des Kontos, das den Zeitplan zuletzt bearbeitet hat.

Erstelle mit den [Berichtsbefehlen](/docs/command-line/reference/reports) einen Bericht zu Nebenstellen. Befehle für den regelmäßigen Versand findest du unter [Berichtszeitpläne](/docs/command-line/reference/report-schedules).


```bash
neopbx reports run calls_by_extension --from 2026-12-01 --to 2026-12-07
```
