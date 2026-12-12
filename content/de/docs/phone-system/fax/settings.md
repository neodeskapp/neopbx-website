---
title: Faxeinstellungen und Grenzen
description: Die Faxeinstellungen des Servers mit ihren Standardwerten, die Grenzen für Dateien und das Senden, und wer Faxe lesen, senden und verwalten darf.
order: 3
---

Die Faxeinstellungen stehen in der Konsole unter **Einstellungen**, **Mail und Fax**, oder in `neopbx fax settings` und `neopbx fax settings-set`. Ändern braucht `server.config`.

## Einstellungen {#settings}

| Einstellung | Standard | Was sie tut |
|---|---|---|
| `detect_new_numbers` | `all` bei einer neuen Installation, `off` nach einem Update | Welche Nummern ab dem Eintragen auf Faxgeräte horchen: `all`, `direct` (nur Nummern, die direkt zu einer Person führen) oder `off`. Früher eingetragene Nummern behalten, was sie haben. |
| `detect_seconds` | 5 | Wie lange eine Nummer oder Leitung nach der Annahme horcht, 2 bis 15 Sekunden. Hebt jemand ab, endet es früher. |
| `retention_days` | 365 | Ältere Faxe werden einmal pro Stunde mit ihren Dateien gelöscht; 0 behält sie. |
| `cover_template` | leer | Der Text des Deckblatts. Leer nimmt den eingebauten Text in der Sprache des Absenders. |
| `ecm` | an | Fehlerkorrektur. |
| `t38` | an | Über T.38 senden und empfangen, wo der Trunk es anbietet; aus sendet jedes Fax als Audio. |
| `adapter_t38` | an | T.38 an Analogadaptern, damit Faxgeräte dahinter es nutzen. |
| `min_rate_bps`, `max_rate_bps` | 2400, 14400 | Die Geschwindigkeiten, auf die sich die Faxgeräte einigen dürfen. |
| `resolution` | `fine` | `fine` (204 × 196 dpi) oder `normal` (204 × 98 dpi) für gesendete Faxe. |
| `attempts`, `retry_minutes` | 3, 5 | Versuche eines Faxes, dessen Grund vorübergehen kann, und die Minuten dazwischen. |
| `max_upload_bytes`, `max_pages` | 20 MB, 50 | Die größte Datei und die meisten Seiten eines Faxes zum Senden, 1 bis 50 MB und 1 bis 200 Seiten. |
| `max_faxes_per_10_minutes` | 30 | Faxe, die eine Person in 10 Minuten aus der Konsole oder über die API senden darf. |

Die Vorlage des Deckblatts nimmt `{to_name}`, `{to_number}`, `{from_name}`, `{from_extension}`, `{company}`, `{from_fax}`, `{date}`, `{pages}`, `{subject}` und `{note}`. Eine Zeile, deren Platzhalter alle leer sind, fällt weg.

Lass zum Beispiel nur neue Durchwahlnummern horchen:

```bash
neopbx fax settings-set --detect-new-numbers direct
```

## Weiterleiten per Mail {#forwarding-by-mail}

Leute leiten ein Fax aus dem geöffneten Fax als PDF weiter. Wohin es darf, ist eine Einstellung des Servers. Die Konsole hat dafür noch keinen Schalter; ändere sie mit der Kommandozeile unten oder über die API (`PATCH /api/fax/settings`):

| Einstellung | Standard | Was sie tut |
|---|---|---|
| `forward` | `any` | An jede Adresse (`any`), nur an Adressen der genannten Domains (`domains`) oder `off` |
| `forward_domains` | leer | Die Domains für `domains`, höchstens 50 |
| `forward_addresses` | 5 | Adressen pro Weiterleitung, 1 bis 20 |
| `forwards_per_hour` | 20 | Weiterleitungen pro Person und Stunde, 1 bis 1000 |

Zum Beispiel nur an die eigene Domain:

```bash
neopbx fax settings-set --forward domains --forward-domains fernhill.example
```

Ein Fax über etwa 10 MB geht nicht per Mail. Ein Admin, der als eine andere Person angemeldet ist, kann nicht in ihrem Namen weiterleiten.

## Grenzen {#limits}

- Dateien zum Senden: PDF, PNG, JPEG, GIF, WebP, BMP und TIFF. Mehrere Dateien werden ein Fax, höchstens 20, in der Reihenfolge, in der du sie hinzufügst. Größe und Seitenzahl zählen zusammen.
- PDFs brauchen Poppler (`pdfinfo` und `pdftoppm`) auf dem Server. Das Docker-Image und die native Installation bringen es mit. Ohne Poppler bietet die Konsole nur Bilder an.
- Ein Empfänger pro Fax.
- Der Server macht aus zwei Uploads gleichzeitig Seiten. Ein dritter wartet bis zu 30 Sekunden und wird dann abgelehnt; versuch es einen Moment später noch einmal.
- Empfangene Faxe: höchstens 200 Seiten und etwa 67 MB. Ein empfangenes Fax geht bis etwa 10 MB mit dem PDF als Anhang per Mail; ein größeres sagt, dass man es in der Konsole öffnen soll.
- Ein Fax darf eine Stunde laufen.

## Wer was darf {#who-may-do-what}

Jede Person mit Nebenstelle hat ein eigenes Faxpostfach, und jede Abteilung hat eins. NeoPBX legt sie selbst an.

| Postfach | Gelesen von | Gesendet von |
|---|---|---|
| Das eigene Postfach einer Person | Der Person und `fax.edit` in seiner Abteilung | Nur der Person |
| Ein Abteilungspostfach oder ein geteiltes Postfach | Seinen Mitgliedern und `fax.view` oder `fax.edit` in seiner Abteilung | Seinen Mitgliedern und `fax.send` zusammen mit `fax.view` oder `fax.edit` in seiner Abteilung |

- `fax.edit` verwaltet Postfächer und hilft beim Postfach einer Person, wenn ein Fax scheitert: Es sendet ein gescheitertes Fax erneut oder hält eins in der Warteschlange an. `fax.view` und `fax.send` erreichen das eigene Postfach einer Person nie.
- Wer die Faxe einer anderen Person liest, nutzt ein geteiltes Postfach oder die Mailadressen des Postfachs.
- Das Postfach einer Person gehört der Person, nicht der Nebenstelle. Wechselt eine Nebenstelle die Hand, beginnt die nächste Person mit einem leeren Postfach, und die vorige behält ihres, solange ihr Konto besteht. Sie kann es ohne Nebenstelle lesen, aber nicht daraus senden.
- Zum Senden brauchst du eine eigene Nebenstelle. Ihre ausgehenden Regeln bestimmen, welche Nummern du faxen darfst.
- Damit eine Nummer Faxe annimmt, braucht es `number.edit` in der Abteilung der Nummer. Bei einer Leitung braucht es `number.edit` in jeder Abteilung, die die Leitung nutzen darf.
- Ein API-Token braucht zusätzlich `fax.send`, um Faxe zu senden, weiterzuleiten oder zu löschen, auch aus einem Postfach, das sein Konto liest.
