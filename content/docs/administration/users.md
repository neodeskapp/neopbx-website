---
title: Users
description: Add accounts, give them a role, manage their sign-in and disable or delete accounts.
order: 2
icon: badge
related: /docs/administration/departments, /docs/administration/roles
---

Open **People**, then **Users**. Search by name, username or email, or filter by status or department. Open a row to see the account, its departments, its roles and the actions you can take.

![The users list for the Fernhill IT sample company](shot:users)

## Add an account

Select **Add account**. Enter a username and choose the department and role. Under **First sign-in**, choose **Make a password link** or **Set a password now**.

A password link works once and expires after 72 hours. If [mail is set up](/docs/server/mail) and the account has an email address, NeoPBX can send the link. You can also copy it when the console shows it and pass it to the person yourself. They open it and choose a password. If the link expires, open the account's menu and choose **Password link…** to make a new one.

For accounts that sign in through an [identity provider or directory](/docs/administration/identity), see **Signs in with** in the account details. Change their passwords at the provider or in the directory.

## Change access

In an account's details, use **Add to department** or the department row's **Change role…** action. Only an owner can grant or remove a **System role**. The account's [panel access](/docs/administration/roles#panel-access) can narrow what its roles allow.

Use **Disable…** to stop sign-ins and dismiss the account's existing sessions immediately. Its API tokens stop working while the account is disabled. Use **Delete…** to remove the account and its sessions and tokens permanently. The server protects the last active owner.
