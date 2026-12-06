---
title: Paging and intercom
description: Send a one-way announcement to a group or start a two-way intercom call.
order: 8
icon: cell_tower
---

Dial a paging group's internal number to speak through the phones that answer. The called phones listen only. Intercom lets the caller and one answering device speak to each other.

![Paging groups and the intercom settings](shot:calling-paging)

## Set up a paging group

Open **Paging groups** and select **Add paging group**. Choose the members and who can make a page. You can allow the group's department, a list of extensions or everyone. If you also route an external number there, choosing everyone allows outside callers to page the group.

Set a maximum duration and decide whether to include devices already on a call. NeoPBX always skips extensions in emergency calls. Phones need to support and allow auto-answer for the announcement to start on them.

## Use intercom

Under **Intercom** on the paging groups page, set the dial code and who can use it. It defaults to `*9` and callers in the same department. Dial the code followed by the extension number. The first free device that answers connects the two sides. An outside caller cannot use this feature. The code followed by a paging group number starts a one-way page.
