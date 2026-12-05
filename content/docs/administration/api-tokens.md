---
title: API tokens
seoTitle: Create and revoke API tokens - NeoPBX docs
description: Create a token for a script or the command line, choose its permissions and revoke it when you are done.
order: 6
icon: key
related: /docs/command-line/use-the-cli, /docs/development/api-reference
---

An API token lets a script or the command line use NeoPBX with your account's permissions. Open **System**, then **API tokens**, to see your tokens. Creating one requires a signed-in browser and permission to create tokens.

## Create a token

Select **New token** and enter a name that tells you where you use it.

![The new token form before a token has been created](shot:api-token)

Choose **All my permissions** to follow your account's current permissions, or **Chosen permissions** to limit the token to selected permissions you hold. A token stops being able to use any permission your account loses. Its access still follows your department scope and panel access.

Set when it ends. Turn on **Read only** for tasks that only need to fetch data. Select **Create token** and copy the token when it appears. The console shows the whole token once. Keep it where only the script or person using it can read it.

## Use or revoke a token

Send the token in the HTTP Authorization header as a Bearer token. Include the whole value with its `npt_` prefix. See [the API reference](/docs/development/api-reference#use-an-api-token-in-a-script) for authentication and [the command line guide](/docs/command-line/use-the-cli#sign-in) for saving a token locally.

To end a token early, open its row menu and choose **Revoke…**. You can list and revoke your own tokens even after losing permission to create them. A system role with token management can also list and revoke other accounts' tokens. A read-only token can revoke itself.
