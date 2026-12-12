---
title: So funktioniert die Faxerkennung
description: Was mit einem Anruf auf einer Nummer passiert, die auch Faxe annimmt, was er den Anrufer kostet und was eine falsche Erkennung hinterlässt.
order: 1
---

Eine Nummer, die Faxe annimmt, horcht auf ein Faxgerät, während ihre Anrufe wie gewohnt klingeln. Hier steht, was der Anrufer und die Leute merken, die abheben.

## Der Anruf klingelt sofort {#the-call-rings-at-once}

Ein Anruf auf eine Nummer, die horcht, wird angenommen, sobald er ankommt, und geht ohne Verzögerung an sein gewohntes Ziel: Telefone klingeln, eine Warteschlange nimmt den Anrufer auf, ein Sprachmenü spielt seine Begrüßung. Im Test klingelte ein Telefon 24 ms, nachdem der Anrufer eine horchende Nummer gewählt hatte, und 18 ms nach einer Nummer, die nicht horcht.

Solange niemand abgehoben hat, horcht NeoPBX auf den Rufton, den ein Faxgerät alle 3,5 Sekunden sendet. Hört es ihn, hören die Telefone auf zu klingeln, eine Warteschlange gibt den Platz des Anrufers frei, ein Menü bricht ab, und das Fax geht in das Faxpostfach der Nummer. Die Telefone zeigen den Anruf als woanders angenommen, nicht als verpassten Anruf.

Das Horchen endet, wenn jemand abhebt, wenn die Horchzeit um ist (die Einstellung `detect_seconds`, 5 Sekunden ab Werk) oder wenn der Anrufer auflegt. Sprache und Tastendrücke in einem Gespräch machen nie ein Fax daraus.

## Was es den Anrufer kostet {#what-it-costs-the-caller}

Das Netz des Anrufers schickt erst Ton, wenn ein Anruf angenommen ist. Deshalb nimmt NeoPBX jeden Anruf auf einer horchenden Nummer sofort an. Der Anrufer zahlt ab der ersten Sekunde, auch wenn niemand abhebt, und die Anrufliste seines Anbieters zeigt den Anruf als angenommen. Bei einer kostenlosen Rufnummer zahlt die Firma jeden Anruf.

Weil der Anruf angenommen ist, spielt das Netz des Anrufers keinen eigenen Ton, wenn der Anruf scheitert. NeoPBX spielt ihn stattdessen:

| Der Anruf endet mit | Der Anrufer hört |
|---|---|
| Besetzt | Vier Sekunden das Besetztzeichen |
| Niemand hat abgehoben und nichts hat den Anruf übernommen, oder kein Gerät war online | Die Ansage, dass die Person oder niemand gerade erreichbar ist und er es später noch einmal versuchen soll, in seiner Sprache |
| Kein Weg, eine unbekannte Nummer oder ein Fehler | Vier Sekunden das Gassenbesetztzeichen |

Eine Weiterleitung bei Nichtmelden oder eine Mailbox, die deine Firma bei ihrem Anbieter für die Nummer eingerichtet hat, greift nie, weil NeoPBX den Anruf sofort annimmt.

## Ein Faxgerät ohne Rufton {#a-fax-machine-without-a-calling-tone}

Manche älteren Faxgeräte senden keinen Rufton. Ihr Anruf erreicht das Sprachziel wie jeder Anruf. Wer abhebt und ein Faxgerät hört, wählt im Web-Telefon oder in der App **Als Fax annehmen**: Das Fax geht in sein eigenes Faxpostfach. Tu das innerhalb von etwa 30 Sekunden nach dem Abheben, denn die meisten Faxgeräte geben nach 35 Sekunden auf.

## Wenn die Erkennung falsch lag {#when-the-detection-was-wrong}

Ein Anruf, den die Erkennung klingelnden Telefonen genommen hat und der dann keine Seite bringt (er klang nur wie ein Fax, oder das Faxgerät gab sofort auf), zählt für die Leute, deren Telefone klingelten, als verpasster Anruf. Er steht in ihren verpassten Anrufen, der Push eines verpassten Anrufs erreicht ihre Browser und Apps, und die Anrufliste kennzeichnet ihn mit `missed_as_fax`. Tischtelefone führen ihn nicht in ihrer eigenen Liste, weil die Telefonanlage ihr Klingeln als woanders angenommen beendet hat.

In den Berichten zählt ein Anruf, der nur wie ein Fax klang, als verpasster Sprachanruf. Ein Fax, dessen erste Seite begonnen hat, ist ein Fax, auch wenn es später scheitert: Es steht im Postfach als fehlgeschlagen oder unvollständig.

## Aufnahmen und Mailbox {#recordings-and-voicemail}

- Von einem Fax wird nichts aufgenommen oder transkribiert, weder empfangen noch gesendet.
- Ein aufgenommenes Gespräch, das jemand als Fax annimmt, behält seine Aufnahme bis zu diesem Moment. Die Aufnahme endet, wenn der Anruf zum Fax wird.
- Wird ein Anruf zum Fax, während der Anrufer eine Mailbox-Ansage hört oder eine Nachricht spricht, bleibt keine Nachricht: keine Mail, kein Push, kein Transkript.
- Einen Faxanruf kannst du nur beenden. Halten, Weiterverbinden, Aufnehmen und Mithören werden abgelehnt.

## Anrufe, die eine Leitung nie zugeordnet hat {#calls-a-line-never-matched}

Eine Leitung kann für Anrufe horchen, deren gewählte Nummer zu keiner eingetragenen Nummer passt: für einen Nummernblock, dessen Nummern nicht alle eingetragen sind, oder einen Anbieter, dessen gewählte Nummer nie passt. Unter jeder Nummer und Leitung sagt die Konsole, wenn die letzten 20 Anrufe der Leitung sie nie erreicht haben. Dann kommt die gewählte Nummer an einer Stelle an, die die Leitung nicht liest; siehe [Trunks](/docs/phone-system/trunks).
