---
title: Desk phone provisioning
description: Create a phone profile, give the phone its HTTPS URL and check model and firmware support.
order: 7
icon: devices
---

Provisioning gives a phone its SIP account and supported settings over HTTPS. Manage its profiles with the [phones commands](/docs/command-line/reference/phones) or the [API](/docs/development/api-reference). Start with an enabled desk phone device on an extension.

## Assign a phone and get its URL

1. Open **Phones** and select **Add phone**. Choose the vendor and model. Enter the phone's MAC address, select an extension and select one of its desk phone devices or create one.
2. Open the saved phone. Select **Show URL and QR code** and confirm your identity. Enter the provisioning URL in the phone's settings. The URL gives access to the SIP configuration. Keep it private and update the phone if you create a new URL.
3. Under **Fetch log**, check the phone's requests and look on the extension's page for registration. Use **Supported phones** to check model features. Use **Provisioning settings** to set the server address for phones, first-contact rules, certificates and supported discovery options.

![The four supported vendors on the sample company's phones list](shot:docs-phones)

The console needs `device.view` to show phones and `device.edit` to add or change them. Server defaults need `server.config`. Supported phones can discover the URL using DHCP option 66, SIP Plug and Play or Yealink RPS. A scanner that types a MAC address can fill the field. The console has no camera scanner.

Use the [phones commands](/docs/command-line/reference/phones) to list supported models and find the exact model and hardware revision.


```bash
neopbx phones models
```

Check the configuration preview for settings a model omits. Use resync or reboot when the phone supports it.

## Check the vendor and firmware

| Vendor | What to check on your phone |
|---|---|
| Yealink | Confirm how the phone sends its MAC address and whether it fetches the new URL after the bootstrap reboot. Signing for RPS was checked against the vendor examples. Responses from a real RPS account still need confirmation. NeoPBX has no Yealink factory CA to verify device certificates. |
| Snom | Confirm the User-Agent, MAC substitution, optional SRTP and the programmable key types you use. The driver omits remote phonebook and multicast paging settings. NeoPBX checks supported Snom device certificates, but older SHA-1 chains fail validation. |
| Fanvil | The per-MAC account file is implemented. Confirm exact User-Agent and file requests for the hardware revision. Parameter mappings for XML, automatic relocation and resync or reboot events still need confirmation. |
| Grandstream | Confirm User-Agent, first-contact switching, codec settings, NOTIFY authentication, paging and expansion keys on the intended firmware. File probes vary by firmware and the catalog covers only listed models and revisions. |

Use the phone's own settings for features the preview lists as omitted. Other vendor redirect services are outside the current implementation.
