---
title: Check your sign-in provider
description: Make sure your OpenID Connect provider signs people in again when NeoPBX asks it to confirm a protected change.
order: 9
icon: fact_check
related: /docs/administration/identity, /docs/administration/passkeys, /docs/administration/audit-log
---

When someone who signs in through a provider [confirms a protected change](/docs/administration/identity#confirm-protected-changes), NeoPBX sends them to the provider and accepts the answer only if the provider signed them in again within the last five minutes. This page says what the provider has to do, how to test it, and where authentik, Keycloak and Microsoft Entra ID show it.

## What NeoPBX asks for

NeoPBX sends two parameters of [OpenID Connect Core 1.0, section 3.1.2.1](https://openid.net/specs/openid-connect-core-1_0.html#AuthRequest) with the confirmation:

- `prompt=login`: "The Authorization Server SHOULD prompt the End-User for reauthentication."
- `max_age=300`: the person's sign-in at the provider may be at most 300 seconds old. When a request carries `max_age`, the ID token must include `auth_time`, the time of that sign-in.

A provider whose discovery document says it takes the `claims` parameter (`claims_parameter_supported`) is also asked for `auth_time` as an essential claim on every sign-in ([section 5.5](https://openid.net/specs/openid-connect-core-1_0.html#ClaimsParameter)). The specification says `auth_time` is then required, as it is with `max_age`.

NeoPBX then checks the ID token's `auth_time`. It must be there and at most five minutes old, with one more minute allowed for clocks that differ. With an older one, NeoPBX refuses the confirmation: the person reads that the provider did not ask them to sign in again, and the [audit log](/docs/administration/audit-log) records `auth.step_up_failed` with the reason `not_signed_in_again`. Without `auth_time`, NeoPBX refuses it as well: the person reads that the provider confirmed but did not say when, and the reason is `no_sign_in_time`.

You see the second case before anyone is refused. Once a sign-in through a provider carried no `auth_time`, **Settings** says so under that provider in the **Single sign-on** list and in the provider's form, with what to change.

## Test it

1. Sign in to NeoPBX through the provider.
2. Wait six minutes.
3. Change something protected, such as the server name under **Settings > Server**, and save. Select **Continue** in the dialog.
4. The provider asks you to sign in. After that the change is saved.
5. Wait six minutes again and change something protected a second time. The provider has to ask again.

The second round finds a provider that asks only once per session. When a round fails, the dialog says why, and the audit log has an `auth.step_up_failed` entry with the reason.

## authentik

authentik needs no setting for this. Sent alone, `prompt=login` makes authentik ask once per authentik session: a second request in the same session goes through on the earlier sign-in ([authentik issue 27825](https://github.com/goauthentik/authentik/issues/27825)). With `max_age` above 0, which NeoPBX sends, authentik asks again whenever its own sign-in is older than that. Within five minutes of a sign-in at authentik a confirmation goes through without a new password, which NeoPBX accepts.

To see what happened, open the Admin interface at **Events > Logs** ([authentik: Events](https://docs.goauthentik.io/sys-mgmt/events/)). A sign-in is a `login` event ("A user logs in"), and the handover to NeoPBX is an `authorize_application` event ("A user authorizes an application") ([authentik: Event actions](https://docs.goauthentik.io/sys-mgmt/events/event-actions/)). An `authorize_application` at the time of the confirmation without a `login` of the person shortly before means authentik used an earlier sign-in.

## Keycloak

Keycloak needs no setting for this either. Its Server Administration Guide says that a client can pass `max_age` with a shorter value "or eventually prompt=login, which will always require user to actively re-authenticate as described in the OIDC specification" ([Keycloak: Re-authentication during AIA](https://www.keycloak.org/docs/latest/server_admin/index.html#con-aia-reauth_server_administration_guide)).

By default Keycloak does not store user events. To keep them, open **Realm settings**, the **Events** tab and **User events settings**, and turn on **Save events**. Saved events are under **Events** in the menu; a sign-in is a **Login** event and the handover to NeoPBX a **Code to Token** event ([Keycloak: Auditing user events](https://www.keycloak.org/docs/latest/server_admin/index.html#auditing-user-events)).

## Microsoft Entra ID

Microsoft Entra ID honours `prompt=login`: it "forces the user to enter their credentials on that request, which negates single sign-on" ([Microsoft identity platform: OpenID Connect](https://learn.microsoft.com/en-us/entra/identity-platform/v2-protocols-oidc#send-the-sign-in-request)).

Microsoft lists `auth_time` as an optional claim of its tokens ([Optional claims reference](https://learn.microsoft.com/en-us/entra/identity-platform/optional-claims-reference)). Its discovery document does not say it takes the `claims` parameter, and Microsoft describes that parameter only for claims of access tokens ([Claims challenges, claims requests and client capabilities](https://learn.microsoft.com/en-us/entra/identity-platform/claims-challenge)), so NeoPBX cannot ask for `auth_time` in the request. Add it to the ID token, or NeoPBX refuses every confirmation. When the issuer is Microsoft's, the provider form in NeoPBX reminds you of this step:

1. In the Microsoft Entra admin center, open **Entra ID > App registrations** and the registration of NeoPBX.
2. Under **Manage**, select **Token configuration**, then **Add optional claim**.
3. Select the token type **ID**, select **auth_time**, then **Add**.

These are Microsoft's steps in [Configure optional claims](https://learn.microsoft.com/en-us/entra/identity-platform/optional-claims#configure-optional-claims-in-your-application).

To see what happened, open **Entra ID > Monitoring & health > Sign-in logs** ([Sign-in logs in Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-sign-ins)). A confirmation where the person typed their password or answered a second factor is an interactive user sign-in ([Interactive user sign-in logs](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-interactive-sign-ins)).

## When the provider cannot confirm

A provider that ignores both parameters lets people through on their earlier sign-in. They can still confirm for five minutes after signing out at the provider and signing in there again. In that time they can add a [passkey](/docs/administration/passkeys), which confirms without the provider from then on.
