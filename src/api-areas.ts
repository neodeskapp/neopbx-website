interface AreaText {
	title: string;
	description: string;
}

// The keys are tags in content/openapi.json. Keep both languages for every tag in use.
export const AREA_TEXT: Record<string, Record<'en' | 'de', AreaText>> = {
	system: {
		en: { title: 'Server', description: 'Check the server or read its metrics and OpenAPI description.' },
		de: { title: 'Server', description: 'Prüfe den Server oder lies seine Metriken und die OpenAPI-Beschreibung.' }
	},
	i18n: {
		en: { title: 'Languages', description: 'List the console languages and read their texts.' },
		de: { title: 'Sprachen', description: 'Rufe die Sprachen der Konsole und ihre Texte ab.' }
	},
	auth: {
		en: { title: 'Sign-in and sessions', description: 'Set up the first account, sign in with a password or passkey, request a reset or check a session.' },
		de: { title: 'Anmeldung und Sitzungen', description: 'Richte das erste Konto ein, melde dich mit Passwort oder Passkey an, setze ein Passwort zurück oder prüfe eine Sitzung.' }
	},
	console: {
		en: { title: 'Web console', description: 'Load console data, search for people or change display settings.' },
		de: { title: 'Web-Konsole', description: 'Lade Daten für die Konsole, suche nach Personen oder ändere Anzeigeeinstellungen.' }
	},
	users: {
		en: { title: 'Accounts', description: 'Manage accounts, their sessions and their console access.' },
		de: { title: 'Konten', description: 'Verwalte Konten, ihre Sitzungen und ihren Zugriff auf die Konsole.' }
	},
	departments: {
		en: { title: 'Departments', description: 'Manage departments and their members.' },
		de: { title: 'Abteilungen', description: 'Verwalte Abteilungen und ihre Mitglieder.' }
	},
	roles: {
		en: { title: 'Roles and permissions', description: 'Read or change roles, permissions and console access.' },
		de: { title: 'Rollen und Berechtigungen', description: 'Lies oder ändere Rollen, Berechtigungen und den Zugriff auf die Konsole.' }
	},
	tokens: {
		en: { title: 'API tokens', description: 'List, create or revoke API tokens.' },
		de: { title: 'API-Token', description: 'Rufe API-Token ab, erstelle neue oder widerrufe sie.' }
	},
	audit: {
		en: { title: 'Audit log', description: 'Read and filter the audit log.' },
		de: { title: 'Audit-Log', description: 'Lies und filtere das Prüfprotokoll.' }
	},
	me: {
		en: { title: 'Your account', description: 'Manage your profile, password, second factor and sessions, or read sign-in settings.' },
		de: { title: 'Dein Konto', description: 'Verwalte dein Profil, dein Passwort, deinen zweiten Faktor und deine Sitzungen oder lies die Anmeldeeinstellungen.' }
	},
	pbx: {
		en: { title: 'Asterisk link', description: 'Read the link status, apply the Asterisk configuration or request a restart.' },
		de: { title: 'Verbindung zu Asterisk', description: 'Prüfe die Verbindung, wende die Asterisk-Konfiguration an oder löse einen Neustart aus.' }
	},
	settings: {
		en: { title: 'Server settings', description: 'Read or change general settings, the network for calls and the console appearance.' },
		de: { title: 'Servereinstellungen', description: 'Lies oder ändere allgemeine Einstellungen, das Netzwerk für Anrufe und die Darstellung der Konsole.' }
	},
	identity: {
		en: { title: 'Identity providers and directory', description: 'List sign-in methods or configure and test OpenID Connect providers and the LDAP directory.' },
		de: { title: 'Identitätsanbieter und Verzeichnisdienst', description: 'Rufe Anmeldemethoden ab oder richte OpenID-Connect-Anbieter und den LDAP-Verzeichnisdienst ein und teste sie.' }
	},
	mail: {
		en: { title: 'Mail API', description: 'Read or change SMTP settings, send a test message and check the outbox.' },
		de: { title: 'Mail-API', description: 'Lies oder ändere SMTP-Einstellungen, sende eine Testmail und prüfe den Postausgang.' }
	},
	certificates: {
		en: { title: 'Certificates', description: 'Choose a certificate source, upload a certificate and key, or issue a certificate with ACME.' },
		de: { title: 'Zertifikate', description: 'Wähle die Quelle des Zertifikats, lade ein Zertifikat mit Schlüssel hoch oder bestelle es über ACME.' }
	},
	extensions: {
		en: { title: 'Extensions, devices and internal numbers', description: 'Manage extensions and their SIP devices, and look up free and assigned internal numbers.' },
		de: { title: 'Nebenstellen, Geräte und interne Nummern', description: 'Verwalte Nebenstellen und ihre SIP-Geräte und prüfe, welche internen Nummern frei oder belegt sind.' }
	},
	trunks: {
		en: { title: 'SIP trunks and phone numbers', description: 'Look up provider templates, manage SIP trunks and their DIDs, and set which departments can use each trunk.' },
		de: { title: 'SIP-Trunks und Rufnummern', description: 'Rufe Anbietervorlagen ab, verwalte SIP-Trunks und ihre Rufnummern (DIDs) und lege je Trunk fest, welche Abteilungen ihn nutzen dürfen.' }
	},
	call_rules: {
		en: { title: 'Call rules and emergency calls', description: 'Manage and test call rules and emergency routes, block numbers and change calling settings.' },
		de: { title: 'Anrufregeln und Notrufe', description: 'Verwalte und teste Anrufregeln und Notrufwege, sperre Nummern und ändere die Telefonie-Einstellungen.' }
	},
	calls: {
		en: { title: 'Call journal and live calls', description: 'Read the call journal, see live calls, or start and end calls.' },
		de: { title: 'Anrufliste und laufende Anrufe', description: 'Lies die Anrufliste, sieh dir laufende Anrufe an oder starte und beende Anrufe.' }
	}
};
