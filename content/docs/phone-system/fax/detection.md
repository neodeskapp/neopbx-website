---
title: How fax detection works
description: What happens to a call on a number that also takes faxes, what it costs the caller, and what a wrong detection leaves behind.
order: 1
icon: troubleshoot
---

A number that takes faxes listens for a fax machine while its calls ring as usual. This page explains what the caller and the people who answer notice.

## The call rings at once

A call for a number that listens is answered as soon as it arrives and goes to its usual destination without delay: phones ring, a queue takes the caller, a voice menu plays its greeting. In tests, a phone rang 24 ms after the caller dialled a listening number and 18 ms after a number that does not listen.

While nobody has answered, NeoPBX listens for the calling tone that a fax machine sends every 3.5 seconds. When it hears one, the phones stop ringing, a queue gives up the caller's place, a menu stops, and the fax goes into the number's fax box. The phones show the call as answered elsewhere, not as a missed call.

Listening ends when a person answers, when the listening time is over (the setting `detect_seconds`, 5 seconds by default), or when the caller hangs up. Speech and key presses in a conversation never turn it into a fax.

## What it costs the caller

The caller's network only sends sound once a call is answered, so NeoPBX answers every call on a listening number at once. The caller pays from the first second, also when nobody picks up, and the provider's call log shows the call as answered. For a freephone number, the company pays for every call.

Because the call is answered, the caller's network plays no tone of its own when the call fails. NeoPBX plays it instead:

| The call ends with | The caller hears |
|---|---|
| Busy | The busy tone for four seconds |
| Nobody answered and nothing took the call, or no device was online | "The person you are calling is not available. Please try again later." for a person, "Nobody is available to take your call at the moment. Please try again later." for a group, queue or other destination |
| No route, an unknown number or a failure | The congestion tone for four seconds |

A forward on no answer, or a mailbox, that your company set at its provider for the number never starts, because NeoPBX answers the call at once.

## A fax machine without a calling tone

Some older fax machines send no calling tone. Their call reaches the voice destination like any call. The person who answers and hears a fax machine selects **Take as fax** in the web caller or the app: the fax goes into their own fax box. Take it within about 30 seconds of the answer, since most fax machines give up after 35 seconds.

## When the detection was wrong

A call taken from ringing phones that then brings no page (it only sounded like a fax, or the fax machine gave up at once) counts as a missed call for the people whose phones rang. It shows in their missed calls, the push of a missed call reaches their browsers and apps, and the call log marks it with `missed_as_fax`. Desk phones keep it out of their own lists, because the phone system cancelled their ringing as answered elsewhere.

A call that only sounded like a fax counts as a missed voice call in the reports. A fax whose first page began is a fax, also when it fails later: it shows in the box as failed or incomplete.

## Recordings and voicemail

- Nothing of a fax is recorded or transcribed, received or sent.
- A recorded conversation that a person takes as a fax keeps its recording up to that moment. The recording stops when the call turns into a fax.
- A call that turns into a fax while the caller hears a voicemail greeting or leaves a message leaves no message: no mail, no push, no transcript.
- A fax call can only be ended. Holding, transferring, recording and listening in are refused.

## Calls a line never matched

A line can listen for calls whose called number matches no entered number, for a block of numbers that are not all entered, or a provider whose called number never matches. Under each number and line the console says when the line's last 20 calls never reached it. Then the called number arrives somewhere the line does not read; see [Trunks](/docs/phone-system/trunks).
