---
title: Fax
description: Receive faxes as PDFs, route fax tones to a box and send documents from the console.
order: 20
icon: receipt_long
fold: true
---

A fax box keeps received and sent documents. Use a dedicated number for fax or let one number handle both voice and fax calls. People read and send their faxes in the web caller; see [Send and read faxes](/docs/web-caller/fax).

![Fax boxes in the console](shot:docs-fax)

## Receive faxes

1. Open **Fax**, select **Boxes**, then **Add a box**. Choose a personal, department or shared box. Set its name, its numbers and who can open it.
2. Route a number or inbound rule to the fax box. To keep the voice destination on the same number, go to **Fax detection on voice numbers** in the **Boxes** tab, select **Add a number**, then choose the number and **Faxes go to**.
3. Open **Received** to read or download the PDF. If you have configured [mail](/docs/server/mail), the box can also mail the PDF or a link.

Fax detection listens for the calling fax tone. A machine that sends no calling tone reaches the usual voice destination. [How fax detection works](/docs/phone-system/fax/detection) says what listening costs the caller.

## Send a fax

In **Fax**, select **Send a fax**. Choose the box, enter one recipient number and attach a PDF or image. You can add a cover page. Check **Sent** for progress and retries. The sender's extension supplies the outbound rules. NeoPBX sends via T.38 where supported or as G.711 audio. Sending to the internal number of another fax box delivers the document directly.

From the desktop app you can also print to fax from any program: see [Desktop app](/docs/web-caller/desktop-app#print-to-fax).

PDF uploads need Poppler on the server. By default an upload can contain up to 50 pages. Received documents are kept for 365 days by default.

## Permissions and command line

People with access to a box can read its faxes. Use `fax.view` to read boxes across the departments it covers and `fax.edit` to manage boxes. To send from a box you cannot read, you need `fax.send` for its department. Sending also needs your own extension. Server defaults need `server.config`.

Use the [fax commands](/docs/command-line/reference/fax) to list received faxes. Replace the example box ID with yours.


```bash
neopbx fax list --box 3 --direction in
```
