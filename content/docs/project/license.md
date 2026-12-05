---
title: Licence
description: NeoPBX is free software under the AGPL-3.0. What the licence allows, the code NeoPBX takes from NeoDesk, and where Asterisk stands.
order: 1
related: /docs/project/neodesk-and-asterisk
icon: gavel
---

NeoPBX is free software under the GNU Affero General Public License, version 3
or any later version (AGPL-3.0). The
[LICENSE file](https://github.com/neodeskapp/neopbx/blob/main/LICENSE) in the
repository holds the full text, and
[NOTICE.md](https://github.com/neodeskapp/neopbx/blob/main/NOTICE.md) holds the
notices this page sums up. Where they differ from this page, the files count.
None of this is legal advice.

## AGPL-3.0

- You may use, change and run NeoPBX, for personal or commercial purposes.
- If you change NeoPBX and run it as a network service, the AGPL requires you
  to make your changes available to the people who use that service.
- The licence covers the code in the
  [neodeskapp/neopbx](https://github.com/neodeskapp/neopbx) repository.

## Code taken from NeoDesk

Parts of NeoPBX are copies of code from
[NeoDesk](https://github.com/neodeskapp/neodesk), which is under the AGPL-3.0
too. Every folder that holds copied code has an `UPSTREAM.md` that names the
NeoDesk commit it was copied from and what was changed. NOTICE.md names where
NeoDesk's own code comes from and who holds its copyright.

## Asterisk

NeoPBX runs [Asterisk](https://www.asterisk.org), which is under the GPL-2.0,
as a separate program and talks to it over its network interfaces. Asterisk is
not part of the NeoPBX server binary.
