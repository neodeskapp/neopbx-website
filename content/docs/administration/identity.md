---
title: Single sign-on and directory sign-in
description: Connect an OpenID Connect provider or LDAP directory, set up accounts and assign roles from groups.
order: 8
icon: hub
related: /docs/administration/sign-in, /docs/administration/roles, /docs/development/api-reference/identity
---

Open **Settings** to connect an OpenID Connect provider under **Single sign-on**, or an LDAP directory or Active Directory under **Directory**. You need permission to change integrations. Local accounts still use their NeoPBX passwords.

## Connect an OpenID Connect provider

1. Under **Single sign-on**, select **Add provider**. Copy the **Redirect URI** shown in the form. Register it with your identity provider, using the console address people actually open.
2. Enter the name to show on the sign-in button, the **Issuer URL** and **Client ID**, and the **Client secret** if your provider gives you one. NeoPBX uses the issuer's discovery document by default. If you enter an endpoint under **Advanced**, it takes precedence over that endpoint from discovery.
3. Select **Test discovery** to check that the server can reach the issuer and read its signing keys. If your provider is on a private network, add its address or CIDR range under **Allowed private networks**.
4. Choose how NeoPBX should handle [accounts and roles](#accounts-and-roles). Turn on **Show on the sign-in page** and save. Use the provider's button on the sign-in page to check the whole flow.

![The single sign-on settings with the Fernhill Login example provider](shot:single-sign-on)

You can connect more than one provider. Each enabled provider has its own button. To have sign-out continue at the provider, enable **Sign out at the provider too** when the provider supports it. A provider with accounts still linked to it cannot be removed.

## Add an icon to a sign-in button

Open a saved provider under **Single sign-on**. Choose a PNG, WebP or SVG file next to the button name. The limit is 131,072 bytes. The preview and sign-in button update immediately. To clear it, select **Remove icon…** and confirm.

Use [identity commands](/docs/command-line/reference/oidc) to upload an icon. Replace the example provider ID and filename with your own.


```bash
neopbx oidc set-icon 1 --file icon.svg
```

## Connect an LDAP directory

1. Under **Directory**, enter the **Host**, **Port** and **Security** setting. Use **StartTLS** or **LDAPS** to encrypt the connection. For a certificate signed by a private authority, enter its PEM certificate under **CA certificate**. For a server on a private network, add its address or range under **Allowed private networks**.
2. Under **Search**, set the **Base DN** and **User filter** so a username finds one entry. Use `{username}` for the entered name. Set the **Service account DN** and **Service account password** if the directory requires authentication for the search. If the username alone determines the user's DN, you can configure a **Direct bind DN** instead.
3. Select **Test connection**. Fill in **Username to look up** to check that the search also finds the person and their groups. Set the default account role and department, then turn on **Sign in with the directory** and save.

![The connection settings for the Fernhill IT example directory](shot:directory)

People enter their directory username and password in the regular sign-in form. The same lockout rules and NeoPBX authenticator codes apply as with local sign-in. People who use a provider button follow the provider's second-factor rules instead. When a change needs fresh proof of identity, a provider account can reauthenticate with that provider.

## Accounts and roles

Turn on **Create accounts at sign-in** if you want to add new accounts from the provider or directory. An existing account with the same username keeps its own sign-in method. To move local accounts to an OpenID Connect provider, **Link accounts by e-mail address** can link a verified address to a single matching local account. This ends its local password. Accounts with system roles are exempt.

Set a default department and role for people whose groups don't match a rule. In the **Group map**, pick the group and the role it gives. Department roles also need a department. Provider rules use group names from the configured **Groups claim**. LDAP rules can match by group name, CN or full DN.

With group rules in place, each sign-in recalculates those roles and removes memberships that no longer match. NeoPBX uses the highest matching role in each department. In [multi-company mode](/docs/administration/departments#multi-company-mode) it keeps only one department. The owner can configure system role rules. The owner role itself is never assigned by a group.
