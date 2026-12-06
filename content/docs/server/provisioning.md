---
title: Desk phone provisioning
description: Create a phone profile, give the phone its HTTPS URL and check model and firmware support.
order: 7
icon: devices
---

Provisioning gives a phone its SIP account and supported settings over HTTPS. Manage its profiles with the [phones commands](/docs/command-line/reference/phones) or the [API](/docs/development/api-reference). Start with an enabled desk phone device on an extension.

## Assign a phone and get its URL

List supported models with the command below. Choose the exact model and hardware revision.

```bash
neopbx phones models
```

Create a phone with its model, MAC address and extension device ID. Then read its provisioning URL and enter it in the phone's provisioning settings. The URL contains a token that gives access to the phone's configuration. Keep it private. If you rotate the URL, enter the new one on the phone.

Check the configuration preview for settings the model cannot use. After a fetch, use the phone's fetch log and the extension's registration state to check the result. NeoPBX can request a resync or reboot through Asterisk for supported devices. Depending on the vendor and setup, a phone can find its URL through DHCP option 66, SIP Plug and Play or Yealink RPS.

## Check the vendor and firmware

| Vendor | What to check on your phone |
|---|---|
| Yealink | Confirm how the phone sends its MAC address and whether it fetches the new URL after the bootstrap reboot. Signing for RPS was checked against the vendor examples. Responses from a real RPS account still need confirmation. NeoPBX has no Yealink factory CA to verify device certificates. |
| Snom | Confirm the User-Agent, MAC substitution, optional SRTP and the programmable key types you use. The driver omits remote phonebook and multicast paging settings. NeoPBX checks supported Snom device certificates, but older SHA-1 chains fail validation. |
| Fanvil | The per-MAC account file is implemented. Confirm exact User-Agent and file requests for the hardware revision. Parameter mappings for XML, automatic relocation and resync or reboot events still need confirmation. |
| Grandstream | Confirm User-Agent, first-contact switching, codec settings, NOTIFY authentication, paging and expansion keys on the intended firmware. File probes vary by firmware and the catalog covers only listed models and revisions. |

Use the phone's own settings for features the preview lists as omitted. Other vendor redirect services are outside the current implementation.
