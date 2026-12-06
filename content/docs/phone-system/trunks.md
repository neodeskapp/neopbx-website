---
title: SIP trunks
description: Connect a SIP provider from a template or enter its settings yourself, then check registration.
order: 2
icon: router
---

A SIP trunk connects NeoPBX to a provider for calls to and from the public phone network. You can assign departments and call limits on the trunk's page.

![The trunk list shows each provider and trunk state](shot:calling-trunks)

## Use a provider template

Open **Trunks** and select **Add trunk**. Choose the provider's country and product. Choose the variant that matches your contract, such as registration or connection by IP address. Enter the fields requested for that variant. Add your phone numbers one per line. The first is the trunk's main number.

The German catalog has templates for these products:

| Provider | Products |
|---|---|
| Plusnet | IPfonie Basic, IPfonie Extended, IPfonie Extended Connect |
| Deutsche Telekom | CompanyFlex SIP-Trunk, DeutschlandLAN SIP-Trunk, IP-based fixed line with email-based authentication |
| Vodafone | Anlagen-Anschluss Plus, IP Anlagen-Anschluss |
| 1&1 Versatel | 1&1 Voice SIP |
| sipgate | sipgate trunking, individual SIP device accounts for the cloud phone system |
| easybell | SIP-Trunk |
| Placetel | SIP-Trunking |
| fonial | SIP-Trunking |
| M-net | SIP-Trunk Basic and Premium |

## Set up a generic trunk

Choose **Generic SIP trunk** if your product or variant has no template. Ask the provider for the registrar or peer address, transport, login and any outbound proxy. Use separate username and authentication fields if the provider supplies both. Enter the provider's requirements for caller ID, number formats, DTMF and codecs. Check where the provider sends the called number so NeoPBX can match it to an inbound number.

Check registration first if the trunk uses it. Then call one of your own numbers to check inbound routing. Use a call between numbers you control to check the outbound caller ID. The [real-network test](/docs/server/real-network-test) documents the test and probe commands.

## Check registration

Open the trunk and look under **State**. For a registration trunk, **Test registration** asks Asterisk to send the registration again. The page updates when the provider answers. A trunk reached by IP address does not register. If Asterisk is off, the console cannot send a registration test.
