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

## Start from a terminal

Pass `--hidden` to an installed executable to start in the tray. For example, from a directory containing the Linux AppImage, replace the example filename with the name you downloaded.


```bash
./NeoPBX.AppImage --hidden
```

The development installers are unsigned. The app has no automatic updates or MSI installer. Some Wayland desktops do not support the global shortcut. The incoming call web page can open when ringing starts.
