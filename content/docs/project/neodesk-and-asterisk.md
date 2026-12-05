---
title: NeoDesk and Asterisk
description: How NeoPBX relates to NeoDesk, the remote desktop server from the same people, and to Asterisk, the telephony engine that carries its calls.
order: 2
related: /docs/project/license, /docs/development/design
icon: hub
---

NeoPBX stands next to two other projects: NeoDesk, whose look and code it
shares, and Asterisk, which carries its calls. This page describes the design
as planned; none of it is released yet.

## NeoDesk

[NeoDesk](https://neode.sk) is a remote desktop server you run yourself, from
the same people as NeoPBX. NeoPBX is a product of its own, with its own
repository, server and console, and neither needs the other.

- **The same look and rules:** NeoPBX's web console is built from NeoDesk's
  components and follows NeoDesk's design rules, so both are operated the same
  way. The [design pages](/docs/development/design) describe those rules.
- **Copied, not shared:** NeoPBX copies NeoDesk's interface components and its
  general server code once, and each copied folder names the NeoDesk commit it
  came from. The two products don't depend on each other's code.
- **Working together:** The plan links them through general parts that any
  other system can use too: a lookup that asks another system who a phone
  number belongs to, an API to place calls, webhooks for call events, and
  sign-in through the same OIDC provider. With these, a caller can be matched
  to a person in NeoDesk, and phone numbers in NeoDesk can start a call.

## Asterisk

[Asterisk](https://www.asterisk.org) is an open-source telephony engine.
NeoPBX uses it for SIP and the audio of calls, and makes the decisions itself:

- **Its own build:** NeoPBX ships its own Asterisk build, pinned to one
  long-term support release, and doesn't use the one from the Linux
  distribution. The Docker image and the native install use the same build.
- **Every call goes through NeoPBX:** Asterisk hands each call to NeoPBX's Go
  server over the Asterisk REST Interface (ARI), and the server decides what
  happens to it: routing, forwarding, queues, voicemail and the rest. That is
  what makes every feature reachable through the API.
- **Configuration from NeoPBX:** NeoPBX writes Asterisk's configuration from
  its own settings. Nobody edits it by hand.
- **A failsafe:** If the Go server is down, Asterisk still passes emergency
  calls to the emergency trunk and rings a fallback destination for incoming
  calls.

The ports both use are on [Ports](/docs/development/ports).
