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
		en: { title: 'Sign-in and sessions', description: 'Set up the first account, sign in or out, or check a session.' },
		de: { title: 'Anmeldung und Sitzungen', description: 'Richte das erste Konto ein, melde dich an oder ab oder prüfe eine Sitzung.' }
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
		de: { title: 'Audit-Log', description: 'Lies und filtere das Audit-Log.' }
	},
	me: {
		en: { title: 'Your account', description: 'Manage your own profile, sign-in details and sessions, or read the server’s account settings.' },
		de: { title: 'Dein Konto', description: 'Verwalte dein Profil, deine Anmeldedaten und Sitzungen oder lies die Kontoeinstellungen des Servers.' }
	}
};
