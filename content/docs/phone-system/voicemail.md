---
title: Voicemail
description: Send unanswered calls to personal or shared mailboxes, record greetings and listen to messages.
order: 15
icon: mail
---

Each extension has a mailbox. Use a shared mailbox when several people need to listen to messages for the same number.

![The shared Fernhill IT support mailbox in the console](shot:docs-mailboxes)

## Set up a mailbox

1. Open **Voicemail** and select your **Mailbox**. In **Settings**, turn on **Callers can leave messages**. Turn on **Take calls nobody answers** to use the mailbox as the fallback for unanswered calls.
2. Open **Greetings**. For **Not available** or **On a call**, choose **Upload…** or **Record by phone**. To replace both greetings for a holiday, record **For a while**, then turn on **Play the temporary greeting** in **Settings**.
3. For a shared mailbox, open **Mailboxes** and select **Add shared mailbox**. Set a free **Number**, choose the **Department** and add extensions under **Who listens to it**. Pick the mailbox as the **Voicemail** destination on a number, inbound rule, menu or forwarding rule.

## Listen to messages

In **Voicemail**, open **Messages** and select a row to play it. Playing marks it as heard. **Forward…** sends a copy to another mailbox. Dial `*97` to open the voicemail menu. From another phone or an incoming number configured for the menu, enter the mailbox number and PIN, each followed by the pound key. Set the PIN in **Settings**. A desk phone with a message lamp can signal new messages.

Callers hear the greeting and record after the tone. They can skip the greeting with the pound key or use the star key to reach the configured operator. A full mailbox stops accepting messages. If [mail](/docs/server/mail) is configured, **Mail about new messages** can send a link or the audio. Oversized attachments go as links.

## Permissions and command line

Owners and the extensions assigned to shared boxes can listen to their messages. The `voicemail.view` permission opens **Mailboxes** for the departments it covers. Use `voicemail.edit` to manage shared boxes and `server.config` to change retention, quotas and PIN requirements.

List the mailboxes your token can use with the [voicemail commands](/docs/command-line/reference/voicemail).


```bash
neopbx voicemail mine
```
