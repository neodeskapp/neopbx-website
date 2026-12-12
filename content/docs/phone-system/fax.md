---
title: Fax
description: Receive faxes as PDFs on any number with one switch, and send documents from the web caller or the console.
order: 20
icon: receipt_long
fold: true
---

Fax works without setup. Every person with an extension and every department has a fax box of their own, and a number takes faxes with one switch.

![Fax in the console](shot:docs-fax)

## Receive faxes

1. Open the number under **Admin**, **Incoming calls** and turn on **This number also takes faxes**. The number keeps ringing for voice calls; a fax machine's calling tone sends the call into a fax box. The line under the switch names the box: the person's own box for a number that leads straight to a person, else the department's. Choose **Change** to pick another box.
2. For a person, the same switch is on their page under **Admin**, **People**: **Takes faxes on their number** covers every number that leads straight to them.
3. For calls of a line that match no entered number, turn on **Calls for numbers not entered here also take faxes** on the line's page.
4. Read faxes in the web caller's **Fax** tab, or under **Supervisor**, **Calls**, **Faxes** for the boxes of the departments you look after. If you have configured [mail](/docs/server/mail), a box also mails received faxes as PDF.

In the number list a fax mark shows which numbers take faxes, and each number's menu turns it on or off. Under **Settings**, **Mail and fax**, **New numbers take faxes** decides whether numbers you enter later listen from the start.

A number that takes faxes answers every call at once, so the caller pays from the first second, also when nobody picks up. A fax machine that sends no calling tone reaches the usual voice destination, where the person who answers can take the call as a fax.

## Send a fax

Choose **Send a fax** in the **Fax** tab or under **Supervisor**, **Calls**, **Faxes**. Enter a number or a contact's name, add a PDF or pictures, and add a cover page if you like. The pages show as the recipient gets them before you send. The fax shows its progress page by page and is tried again when the line is busy. The outbound rules of your extension apply. NeoPBX sends via T.38 where supported or as G.711 audio. Sending to the internal number of another fax box delivers the document directly.

From the desktop app you can also print to fax from any program: see [Desktop app](/docs/web-caller/desktop-app#print-to-fax).

PDF uploads need Poppler on the server. By default an upload can contain up to 50 pages. Received documents are kept for 365 days by default.

## Boxes

Under **Supervisor**, **Calls**, **Faxes**, **Boxes** you see each box with who reads it and the numbers whose faxes arrive in it. A new box needs a name and who reads it: a department, a person, or chosen people. The fax number, the mail addresses, the internal number, the station ID and the page header are under **More**, each showing what it uses when you leave it empty. A person's or a department's own box goes with them and cannot be deleted.

## Permissions and command line

A person reads and sends from their own box. Use `fax.view` to read the department and shared boxes of the departments it covers and `fax.edit` to manage boxes, including a person's own box (to help when a fax fails, not to send from it). To send from a department or shared box you need `fax.send` for its department. Sending also needs your own extension. Server defaults need `server.config`.

Use the [fax commands](/docs/command-line/reference/fax) to list received faxes or to let a person's numbers take faxes. Replace the example IDs with yours.

```bash
neopbx fax list --box 3 --direction in
neopbx users fax-on 6
```
