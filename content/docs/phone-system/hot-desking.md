---
title: Shared desk phones
description: Share a desk phone so colleagues can sign in with their own extensions.
order: 19
icon: devices
---

Hot desking lets several people use the same physical phone. While someone is signed in, the phone makes and receives calls as their extension.

![Shared desk phones and who is signed in to them](shot:docs-hot-desking)

## Share a phone

1. Open **Hot desking** and select **Share a phone**. Choose a desk phone, analogue adapter or SIP device. Set a daily logout time if needed.
2. Select **Who may log in…**. Turn on **May log in at shared phones** for the extensions that should use shared phones. Ask each person to set a **PIN for shared phones** on **My status**.
3. At the phone, dial the hot desking code and the extension, for example `*77*201`. Enter the PIN followed by the pound key. To log out, dial `*77*` by itself while signed in.

When no one is signed in, the phone uses its home extension. A new login at a second phone ends the first. Emergency calls keep the phone's own emergency caller ID. The phone's provisioned keys stay with its original profile. Web and app devices cannot be shared.

## Permissions and command line

Sharing devices needs `device.edit`. Allowing an extension to sign in needs `extension.edit`. People can set their own PIN once allowed. In multi-company mode they can sign in only on phones in their company.

List shared phones with the [hot desking commands](/docs/command-line/reference/hot-desking).


```bash
neopbx hot-desking list
```
