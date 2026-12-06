---
title: First sign-in
description: Sign in as the installer’s owner or create the first owner in the console.
order: 2
icon: login
related: /docs/administration/console, /docs/administration/users
---

Open the console address the installer printed. Your first sign-in gives you an owner account, which has every permission on the server.

![The NeoPBX sign-in page with username and password fields](shot:sign-in)

## Use the account made by the installer

The default username is `owner`. On a Docker installation, read the initial password on the host.

```bash
sudo bash /opt/neopbx/neopbx-docker.sh owner-password
```

On a [native install](/docs/server/native-install), read the password from `/var/lib/neopbx/first-owner-password`.

Enter the username and password and select **Sign in**. Open your account menu and select **Your account**. Under **Password**, enter the current password and the new one twice, then select **Change password**.

After the change, delete the file the installer created. On Docker, use the path below for the default installation folder. On a native install, delete the file from the native path above.

```bash
sudo rm /opt/neopbx/data/neopbx/first-owner-password
```

## Set up the first owner in the browser

If you installed with `--no-setup`, restrict access to the host until you finish this step. The first person to complete the form becomes the owner.

Open the console to reach **Set up your phone system**. Enter the company name, username and password. First name, last name and email are optional. Select **Create the owner and sign in**. The company name becomes the name of the default department.

## Set the defaults

Open **Settings**, then **General**, to choose the server name, default language, time zone and formats. Open **Users** to [add the next account](/docs/administration/users#add-an-account). Set up your [second factor](/docs/administration/sign-in#second-factor) before requiring it for everyone.
