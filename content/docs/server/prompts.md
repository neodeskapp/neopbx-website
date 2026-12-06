---
title: Prompts and music on hold
description: See where NeoPBX gets its announcements, replace a prompt and understand the default hold music.
order: 6
icon: video_library
---

Sound packs supply the announcements NeoPBX plays in queues and receptionist menus. A prompt set can replace individual sounds with your own recordings.

## Use sound packs

NeoPBX installs packs at startup from the directory set by `NEOPBX_SOUND_PACKS_DIR`. The Docker image carries its packs. The native installer can download the packs for its pinned build or read them from the supplied sounds folder.

For a spoken message, NeoPBX looks for a language that has all the sounds it needs. It considers the call, extension, department and server languages as applicable, then English. A caller who selects a language in a menu can hear later prompts in that language.

## Replace an announcement

Use the [prompts commands](/docs/command-line/reference/prompts) to list and listen to sounds and to upload or revert a recording. Use [prompt set commands](/docs/command-line/reference/prompt-sets) to manage sets. The prompt API offers the same operations. A recording in a set replaces one sound for one language. NeoPBX accepts WAV or MP3 and converts the upload for Asterisk. Reverting the sound uses the pack again.

For a [digital receptionist](/docs/phone-system/receptionists), you can also upload a WAV greeting on the menu's own page.

## Music on hold

The default hold class uses the installed music pack. Without it, NeoPBX writes a soft chime. Queues can choose a music class. Keep NeoPBX's media folder available to Asterisk at the same path so it can play the files.
