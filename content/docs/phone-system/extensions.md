---
title: Extensions and devices
description: Add an extension, connect a SIP device and find free internal numbers.
order: 1
icon: devices
---

An extension is an internal number in a department. It can belong to a person, a room or a shared phone. Each person can have one extension. Several devices on the same extension can ring together.

![The extension list shows people, departments and devices](shot:calling-extensions)

## Add an extension

Open **Extensions** and select **Add extension**. Pick a department and a free number. The form suggests the next free number. Use two to eight digits with no leading zero. NeoPBX keeps emergency numbers free.

Enter a name and, for a personal extension, select a **Person**. Under **Outside calls**, choose whether the extension can call all numbers, numbers in its own country or only internal numbers. You can also set the outbound caller ID and how long the devices ring before NeoPBX treats a call as unanswered.

## Add a device

Open the extension and select **Add device**. Choose a desk phone, web caller, phone app, analogue adapter or other SIP device. For a manually configured SIP softphone, use **Other SIP device**. Select the transport the phone supports. Desk phones can use UDP, TCP or TLS. The web caller uses WebSocket and signs in through your browser session.

For a SIP phone, copy the server, port, transport, username and password from the SIP login dialog into the phone. Use the same username as the authentication name if the phone asks for both. Some softphones can scan the QR code in the dialog. It contains the SIP password.

The dialog shows the password once when you create the device. Close it when you've finished. **Show password…** opens it again after confirmation of your console password and records the reveal in the audit log. **New password…** replaces the old password. Update the device when you do this.

Look at the registration state on the extension's page after signing in on the phone. NeoPBX shows an unknown state when it cannot read the state from Asterisk. For automatic desk phone setup, see [Desk phone provisioning](/docs/server/provisioning).

## Find a free number

In **Extensions**, open **More** and choose **Number plan**. The page shows free ranges, assigned numbers and numbers kept for emergency calls. The default range shown is 100 to 999. A department with its own range shows that range. Extensions, groups, queues and other numbered destinations share the same internal number space.
