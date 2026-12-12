---
title: Fax after an update
description: What changes for an existing NeoPBX install when it gets automatic fax boxes, fax detection with one switch and fax progress.
order: 6
icon: update
---

An install that had NeoPBX before fax was simplified keeps working as it did. This is what changes after the update, and what you may want to do.

## New numbers do not listen

A new install lets every newly entered number take faxes. An updated install keeps `detect_new_numbers` at `off`, so numbers you enter after the update behave as before. Numbers entered before are never changed. To let new numbers listen, change the setting under **Settings**, **Mail and fax**, or:

```bash
neopbx fax settings-set --detect-new-numbers all
```

Read [what listening costs the caller](/docs/phone-system/fax/detection#what-it-costs-the-caller) first.

## Every person and department gets a box

The update makes a fax box for every person with an extension and every department that has none. A personal box made by hand before stays, and its person gets no second one. No number is moved to another box.

## Personal boxes are private

`fax.view` and `fax.send` no longer reach a colleague's personal box, including one made by hand before the update. An account with only `fax.view`, such as a receptionist, now reads the department and shared boxes only. Where someone reads another person's faxes, give them a shared box, or add their address to the box's mail addresses.

## Fax calls count as faxes

Calls that became faxes now count in the call reports' column **Faxes**, and no longer as answered or missed calls, ring or talk time or queue visits. This also changes reports of earlier periods. The line reports count fax calls as before.

## The manager user may read a running fax

NeoPBX's manager user in Asterisk's `manager.conf` now has `write = call`, which it needs to read the page of a running fax. The next configuration write after the update makes the change. With `NEOPBX_ASTERISK_AMI_PORT=0` faxes still run and show their stages, but no page while they run.

## Failure reasons are a fixed list

A fax's `error` is now one of the reasons on [Fax problems](/docs/phone-system/fax/problems). Faxes from before keep the codes they had. A fax to a number that is no fax machine, or that the outbound rules refuse, is no longer tried again.
