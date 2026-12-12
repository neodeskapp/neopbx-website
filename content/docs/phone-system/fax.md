---
title: Fax
description: Let a number take faxes with one switch, and manage the fax boxes that every person and department has without setup.
order: 20
icon: receipt_long
fold: true
---

Fax works without setup. Every person with an extension has a fax box of their own, and every department has one. Sending needs a file and a number; people do it in the web caller, see [Send and read faxes](/docs/web-caller/fax). This page is for admins: which numbers take faxes, and the boxes.

![Fax in the console under Supervisor, Calls, Faxes](shot:docs-fax)

## Let a number take faxes {alias=receive-faxes}

A number that takes faxes keeps ringing for voice calls. While nobody has answered, it listens for a fax machine; a fax goes into a fax box.

1. Open the number under **Admin**, **Incoming calls** and turn on **This number also takes faxes**. The line under the switch names the box: the person's own box for a number that leads straight to a person, else the department's. **Change** picks another box.
2. For a person, turn on **Takes faxes on their number** on their page under **Admin**, **People**. It covers every number that leads straight to them.
3. For calls of a line that match no entered number, turn on **Calls for numbers not entered here also take faxes** on the line's page under **Admin**, **Lines**.

![The switch on a number, with the box its faxes go to](shot:docs-fax-number)

In the number list, a fax mark shows which numbers take faxes, and each number's menu has **Take faxes too** and **Stop taking faxes**.

![The switch on a person's page](shot:docs-fax-person)

![The switch on a line's page](shot:docs-fax-line)

**What it costs:** a number that takes faxes answers every call at once, so the caller pays from the first second, also when nobody picks up. [How fax detection works](/docs/phone-system/fax/detection) explains why and what the caller hears.

**New numbers:** under **Settings**, **Mail and fax**, **New numbers take faxes** decides whether numbers you enter later listen from the start: **Every new number** (the default on a new install), **Only a person's direct number**, or **None** (the default after an update).

A fax machine that sends no calling tone reaches the voice destination. The person who answers selects **Take as fax**.

## Where faxes go {alias=send-a-fax}

- A person reads their own box in the web caller's **Fax** tab. Nobody else reads it.
- Department and shared boxes show in the **Fax** tab of their members, and under **Supervisor**, **Calls**, **Faxes** for whoever has `fax.view` or `fax.edit` in the department.
- If [mail](/docs/server/mail) is set up, a box also mails received faxes as PDF to its mail addresses.

## Boxes {#boxes}

Under **Supervisor**, **Calls**, **Faxes**, **Boxes** you see each box with who reads it and the numbers and lines whose faxes arrive in it. NeoPBX makes the boxes of people and departments by itself; they go with their person or department and cannot be deleted.

To add a box for a team, such as invoices, choose **Add a box**. A box needs a name and who reads it: a department, a person, or a team of people you choose. The fax number, the mail addresses, the internal number, the station ID and the page header are under **More**, each showing what it uses when you leave it empty.

![The form for a new fax box](shot:docs-fax-box)

A person's box belongs to the person, not the extension. When an extension changes hands, the next person starts with an empty box.

## More about fax {alias=permissions-and-command-line}

- [How fax detection works](/docs/phone-system/fax/detection): what listening costs, wrong detections, recordings.
- [Fax problems](/docs/phone-system/fax/problems): each failure reason and what to do.
- [Fax settings and limits](/docs/phone-system/fax/settings): the settings, the limits and who may do what.
- [Mail to fax](/docs/phone-system/fax/mail-to-fax): send a fax by writing a mail.
- [Fax in the API and command line](/docs/phone-system/fax/api): scripts, events, webhooks, MCP.
- [Fax after an update](/docs/phone-system/fax/after-an-update): what changes for an existing install.
