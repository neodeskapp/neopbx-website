---
title: Anrufaufsicht und Wallboards
description: Weise Warteschlangen eine Aufsicht zu, höre laufende Anrufe mit und zeige den Betrieb auf einem Wallboard.
order: 22
---

Die Warteschlangenaufsicht kann Agenten anmelden und sie in laufenden Gesprächen unterstützen. Ein Wallboard zeigt wartende Anrufe, verfügbare Agenten und wie viele Anrufe innerhalb der Servicezeit angenommen wurden.

## Warteschlangenaufsicht zuweisen {#assign-a-queue-supervisor}

1. Öffne **Warteschlangen** und wähle eine Warteschlange. Füge die Nebenstelle zur Aufsicht der Warteschlange hinzu und speichere.
2. Öffne den **Warteschlangen-Monitor** und wähle die Warteschlange. Mit den Aktionen am Agenten kannst du ihn an- und abmelden oder seine Pause ändern. Eine Pause gilt in allen Warteschlangen des Agenten.
3. Wähle bei einem angenommenen Gespräch **Mithören**, **Dem Agenten zuflüstern** oder **Aufschalten**. Zuerst klingelt deine Nebenstelle. Nach dem Abheben hörst du beim Mithören beide Seiten. Beim Flüstern hört dich nur der Agent. Beim Aufschalten hören dich beide Seiten.

Du kannst auch unter **Laufende Anrufe** beginnen. Die Aufsicht endet, wenn du auflegst, das Gespräch endet oder der Agent es verlässt. Bei Notrufen und Gesprächen, an denen du bereits teilnimmst, kannst du dich nicht zuschalten.

## Wallboard auf einem Bildschirm öffnen {#put-a-wallboard-on-a-display}

Öffne **Wallboard** und wähle **Wallboard hinzufügen**. Wähle eine Abteilung und bis zu 20 ihrer Warteschlangen. Wähle **Speichern**, öffne das Wallboard und wechsle auf **Vollbild**. Für einen Bildschirm ohne angemeldetes Konto wählst du **Kiosk-Link…**, dann **Kiosk-Link erstellen** und kopierst die Adresse. Wer den Link hat, kann das Wallboard sehen. Im selben Menü kannst du den Link beenden oder ersetzen.

![Das Wallboard des Fernhill-IT-Supports mit Warteschlange und Agentenstatus](shot:docs-wallboard)

## Berechtigungen und Kommandozeile {#permissions-and-command-line}

Mit `queue.edit` weist du die Aufsicht zu und verwaltest Wallboards. Mit `queue.view` öffnest du sie. Als Aufsicht kannst du die Agenten deiner Warteschlange verwalten und ihre Gespräche mithören. Die Wallboards deiner Warteschlangen kannst du öffnen, der Eintrag in der Seitenleiste braucht allerdings `queue.view`. Ohne Zuweisung brauchst du für das Mithören `call.listen` in der Abteilung des Agenten. Für Änderungen am Agentenstatus brauchst du `queue.agents`.

Rufe deine Warteschlangen mit den [Aufsichtsbefehlen](/docs/command-line/reference/supervisor) ab. Weitere Aktionen findest du in den Referenzen zum [Mithören](/docs/command-line/reference/monitor) und zu [Wallboards](/docs/command-line/reference/wallboards).


```bash
neopbx supervisor queues
```
