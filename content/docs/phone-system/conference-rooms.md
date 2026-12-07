---
title: Audio conference rooms
description: Give people a dial-in number for group calls and let moderators manage participants.
order: 18
icon: groups
---

A conference room gives a group call an internal number. You can also route an incoming number, an inbound rule or a menu key to the room.

## Set up a room

1. Open **Conference rooms** and select **Add room**. Pick a department and a free internal number.
2. Set a participant PIN, a moderator PIN or both. Add moderator extensions if they should join as moderators without a PIN.
3. Choose when the room opens and closes, whether participants wait for a moderator and what they hear when someone joins or leaves. Save the room.

Share the number and participant PIN. If the room waits for a moderator, callers hear music until one joins. Outside the open times they hear that the room is closed. A room can hold up to 200 participants.

## Run the conference

Open the room to see who is speaking. A moderator can mute people, remove them, lock the room, call an internal extension into it or end it for everyone. Audio rooms cannot record the conference or dial an outside number into it. For browser video see [Video meetings](/docs/web-caller/meetings).

## Permissions and command line

Use `conference.view` to see rooms and `conference.edit` to set them up. The room's moderator extensions and people with `conference.moderate` in the room's department can run it from the console.

List rooms with the [conference commands](/docs/command-line/reference/conferences).


```bash
neopbx conferences list
```
