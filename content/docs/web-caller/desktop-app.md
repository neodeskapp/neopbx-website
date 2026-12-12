---
title: Desktop app
description: Keep the web caller in your desktop tray and dial from phone links or a shortcut.
order: 7
icon: desktop_windows
---

The desktop app runs the web caller in its own window on Linux, macOS or Windows. It also opens phone links and can show a small incoming call window while you work in another app.

## Connect the app

1. Use the installer for your platform. Development builds are available as artifacts from the [desktop build workflow](https://github.com/neodeskapp/neopbx/actions). The app uses the same server and account as the web caller.
2. On first start, enter the console address, for example https://pbx.example.com. The app opens the web caller. Sign in and allow microphone access.
3. Open **Settings…** in the tray menu to choose whether the app starts at sign-in, opens phone links or launches a web page when a call rings.

You need an extension and a working web caller to place or receive calls. Closing the window keeps the app in the tray. Choose **Quit** to stop it. A phone link fills the dial field. Press Enter to dial. The shortcut Ctrl+Shift+D, or Command+Shift+D on macOS, dials the selected number on Linux or the copied number on Windows and macOS.

## Print to fax

The app brings a printer named **NeoPBX Fax**, so you can fax from any program that prints.

1. Print and pick the printer **NeoPBX Fax**. Choose the paper as for a letter.
2. The app comes to the front with the web caller's fax sender and the printed pages in it, whatever tab it showed. A call goes on.
3. Check the pages. Select one to read it large.
4. Type the fax number or a contact's name, and add a cover page if you want one.
5. Select **Send 2 pages**; the button counts the pages.

A notification says when the fax went out, or why it failed and what to do. Select it to open the fax in the **Fax** tab. The sender works as in [Send a fax](/docs/web-caller/fax#send-a-fax).

### When the sender did not open

Nothing you print is sent by itself, and nothing is lost when the sender closes:

- A second printout while the sender is open waits. The sender says "1 more printout waiting" and offers **Add its pages to this fax**, for a document printed in parts.
- Closing the sender puts its printouts back among the waiting ones.
- Printouts made while the app was closed, or while you were signed out, wait too. A notification says how many wait, such as "2 printouts waiting", and why when the app knows: "Sign in to Fernhill IT to send this fax. The pages stay here." or "Fernhill IT cannot be reached right now." The tray's menu lists them as well.
- The **Fax** tab shows a row such as "2 printouts waiting since 08:15" with **Open** and **Discard**. **Discard** asks first.
- Quitting NeoPBX while printouts wait asks first: **Go back** keeps them, **Quit and discard** deletes them.
- Printouts kept when you signed out are offered at the next sign-in to this computer account, also when someone else signs in to NeoPBX there.

Waiting printouts are kept only while the app runs. A crash, or shutting down or signing out of the computer on Windows or Linux, loses them without a message.

### Set up the printer

You need a fax box you may send from and an extension. The printer appears once you are signed in to such a phone system. Turn it off with **Fax printer** in **Settings…**. No driver is installed. On Linux and macOS an account that may add printers sets it up by itself; other accounts and Windows ask an administrator once, through **Set up the printer** in the settings. If the printer cannot be taken away again, the settings say so, and **Remove the printer** asks an administrator once. Each account of a computer gets its own printer, and no other account can print through it.

## Start from a terminal

Pass `--hidden` to an installed executable to start in the tray. For example, from a directory containing the Linux AppImage, replace the example filename with the name you downloaded.


```bash
./NeoPBX.AppImage --hidden
```

The development installers are unsigned. The app has no automatic updates or MSI installer. Some Wayland desktops do not support the global shortcut. The incoming call web page can open when ringing starts.
