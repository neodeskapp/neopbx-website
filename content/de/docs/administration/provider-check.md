---
title: Deinen Anmeldeanbieter prüfen
description: Stelle sicher, dass dein OpenID-Connect-Anbieter Personen erneut anmeldet, wenn NeoPBX ihn eine geschützte Änderung bestätigen lässt.
order: 9
---

Wenn jemand, der sich über einen Anbieter anmeldet, eine [geschützte Änderung bestätigt](/docs/administration/identity#confirm-protected-changes), schickt NeoPBX die Person zum Anbieter. NeoPBX nimmt die Antwort nur an, wenn der Anbieter die Person in den letzten fünf Minuten erneut angemeldet hat. Diese Seite sagt, was der Anbieter dafür tun muss, wie du es testest und wo authentik, Keycloak und Microsoft Entra ID es zeigen.

## Was NeoPBX verlangt {#what-neopbx-asks-for}

NeoPBX schickt bei der Bestätigung zwei Parameter aus [OpenID Connect Core 1.0, Abschnitt 3.1.2.1](https://openid.net/specs/openid-connect-core-1_0.html#AuthRequest) mit:

- `prompt=login`: „The Authorization Server SHOULD prompt the End-User for reauthentication.“
- `max_age=300`: Die Anmeldung der Person beim Anbieter darf höchstens 300 Sekunden alt sein. Trägt eine Anfrage `max_age`, muss das ID-Token `auth_time` enthalten, den Zeitpunkt dieser Anmeldung.

Ein Anbieter, dessen Discovery-Dokument sagt, dass er den Parameter `claims` annimmt (`claims_parameter_supported`), wird bei jeder Anmeldung außerdem nach `auth_time` als unverzichtbarem Claim gefragt ([Abschnitt 5.5](https://openid.net/specs/openid-connect-core-1_0.html#ClaimsParameter)). Laut Spezifikation ist `auth_time` dann Pflicht, genau wie bei `max_age`.

NeoPBX prüft dann `auth_time` im ID-Token. Der Wert muss vorhanden und höchstens fünf Minuten alt sein; für abweichende Uhren gilt eine Minute mehr. Mit einem älteren Wert lehnt NeoPBX die Bestätigung ab: Die Person liest, dass der Anbieter sie nicht erneut nach der Anmeldung gefragt hat, und das [Audit-Log](/docs/administration/audit-log) verzeichnet `auth.step_up_failed` mit dem Grund `not_signed_in_again`. Ohne `auth_time` lehnt NeoPBX sie ebenfalls ab: Die Person liest, dass der Anbieter bestätigt, aber nicht gesagt hat, wann, und der Grund ist `no_sign_in_time`.

Den zweiten Fall siehst du, bevor jemand abgewiesen wird. Sobald eine Anmeldung über einen Anbieter kein `auth_time` enthielt, sagt **Einstellungen** das unter diesem Anbieter in der Liste **Single Sign-on** und im Formular des Anbieters, mit dem, was zu ändern ist.

## Testen {#test-it}

1. Melde dich über den Anbieter bei NeoPBX an.
2. Warte sechs Minuten.
3. Ändere etwas Geschütztes, etwa den Servernamen unter **Einstellungen > Server**, und speichere. Wähle im Dialog **Weiter**.
4. Der Anbieter fragt nach deiner Anmeldung. Danach ist die Änderung gespeichert.
5. Warte wieder sechs Minuten und ändere ein zweites Mal etwas Geschütztes. Der Anbieter muss erneut fragen.

Die zweite Runde findet einen Anbieter, der nur einmal pro Sitzung fragt. Scheitert eine Runde, sagt der Dialog warum, und das Audit-Log hat einen Eintrag `auth.step_up_failed` mit dem Grund.

## authentik {#authentik}

authentik braucht dafür keine Einstellung. Allein geschickt, lässt `prompt=login` authentik einmal pro authentik-Sitzung fragen: Eine zweite Anfrage in derselben Sitzung geht mit der früheren Anmeldung durch ([authentik-Issue 27825](https://github.com/goauthentik/authentik/issues/27825)). Mit `max_age` über 0, wie NeoPBX es schickt, fragt authentik erneut, sobald die eigene Anmeldung älter ist. Innerhalb von fünf Minuten nach einer Anmeldung bei authentik geht eine Bestätigung ohne neues Passwort durch, und NeoPBX nimmt sie an.

Was passiert ist, siehst du in der Admin-Oberfläche unter **Events > Logs** ([authentik: Events](https://docs.goauthentik.io/sys-mgmt/events/)). Eine Anmeldung ist ein Event `login` („A user logs in“), die Übergabe an NeoPBX ein Event `authorize_application` („A user authorizes an application“) ([authentik: Event actions](https://docs.goauthentik.io/sys-mgmt/events/event-actions/)). Steht zum Zeitpunkt der Bestätigung ein `authorize_application` ohne ein `login` der Person kurz davor, hat authentik eine frühere Anmeldung verwendet.

## Keycloak {#keycloak}

Auch Keycloak braucht dafür keine Einstellung. Der Server Administration Guide sagt, dass ein Client `max_age` mit einem kürzeren Wert übergeben kann „or eventually prompt=login, which will always require user to actively re-authenticate as described in the OIDC specification“ ([Keycloak: Re-authentication during AIA](https://www.keycloak.org/docs/latest/server_admin/index.html#con-aia-reauth_server_administration_guide)).

Standardmäßig speichert Keycloak keine Benutzer-Events. Um sie zu behalten, öffne **Realm settings**, den Reiter **Events** und **User events settings**, und schalte **Save events** ein. Gespeicherte Events stehen im Menü unter **Events**; eine Anmeldung ist ein Event **Login**, die Übergabe an NeoPBX ein Event **Code to Token** ([Keycloak: Auditing user events](https://www.keycloak.org/docs/latest/server_admin/index.html#auditing-user-events)).

## Microsoft Entra ID {#microsoft-entra-id}

Microsoft Entra ID beachtet `prompt=login`: Es „forces the user to enter their credentials on that request, which negates single sign-on“ ([Microsoft identity platform: OpenID Connect](https://learn.microsoft.com/de-de/entra/identity-platform/v2-protocols-oidc#send-the-sign-in-request)).

Microsoft führt `auth_time` als optionalen Claim seiner Tokens ([Optional claims reference](https://learn.microsoft.com/de-de/entra/identity-platform/optional-claims-reference)). Das Discovery-Dokument sagt nicht, dass der Parameter `claims` angenommen wird, und Microsoft beschreibt ihn nur für Claims von Access-Tokens ([Claims challenges, claims requests and client capabilities](https://learn.microsoft.com/de-de/entra/identity-platform/claims-challenge)). NeoPBX kann `auth_time` also nicht in der Anfrage verlangen. Füge den Claim dem ID-Token hinzu, sonst lehnt NeoPBX jede Bestätigung ab. Ist der Issuer der von Microsoft, erinnert dich das Anbieterformular in NeoPBX an diesen Schritt:

1. Öffne im Microsoft Entra Admin Center **Entra ID > App registrations** und die Registrierung von NeoPBX.
2. Wähle unter **Manage** den Punkt **Token configuration** und dann **Add optional claim**.
3. Wähle den Tokentyp **ID**, wähle **auth_time** und dann **Add**.

Das sind Microsofts Schritte aus [Configure optional claims](https://learn.microsoft.com/de-de/entra/identity-platform/optional-claims#configure-optional-claims-in-your-application).

Was passiert ist, siehst du unter **Entra ID > Monitoring & health > Sign-in logs** ([Sign-in logs in Microsoft Entra ID](https://learn.microsoft.com/de-de/entra/identity/monitoring-health/concept-sign-ins)). Eine Bestätigung, bei der die Person ihr Passwort eingegeben oder einen zweiten Faktor beantwortet hat, ist eine interaktive Benutzeranmeldung ([Interactive user sign-in logs](https://learn.microsoft.com/de-de/entra/identity/monitoring-health/concept-interactive-sign-ins)).

## Wenn der Anbieter nicht bestätigen kann {#when-the-provider-cannot-confirm}

Ein Anbieter, der beide Parameter übergeht, lässt Personen mit ihrer früheren Anmeldung durch. Sie können trotzdem bestätigen, und zwar fünf Minuten lang, nachdem sie sich beim Anbieter ab- und dort wieder angemeldet haben. In dieser Zeit können sie einen [Passkey](/docs/administration/passkeys) hinzufügen, der von da an ohne den Anbieter bestätigt.
