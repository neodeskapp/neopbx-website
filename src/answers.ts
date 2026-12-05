// Short, direct answers to the questions people ask most, in each language. The home
// page shows them under "Questions" with FAQPage structured data, and llms.txt has the
// English ones. Every answer is true of the project as it is today; each ends with the
// page that has the details. Links name docs pages by their logical address (/docs/...).
//
// An answer is plain text with [links](/docs/...) and `code`.

export interface Answer {
	q: string;
	a: string;
}

export const ANSWERS: Record<string, Answer[]> = {
	en: [
		{
			q: 'What is NeoPBX?',
			a: 'A phone system you run yourself: a Go server with a web console, a web caller and apps, on top of Asterisk. It is planned so that everything can be done through the API, the command line and the web console. See [Follow the work](/docs/project/follow-the-work).'
		},
		{
			q: 'Can I use NeoPBX yet?',
			a: 'No. NeoPBX is being built and has no release. There is nothing to install yet, and the code in the repository is not meant for real calls. See [Follow the work](/docs/project/follow-the-work).'
		},
		{
			q: 'How does NeoPBX relate to NeoDesk and Asterisk?',
			a: 'NeoPBX is a product of its own from the people behind NeoDesk, with the same look and the same rules. Asterisk carries the calls: NeoPBX ships its own build of it and decides what happens to every call. See [NeoDesk and Asterisk](/docs/project/neodesk-and-asterisk).'
		},
		{
			q: 'Which licence does NeoPBX have?',
			a: 'The GNU Affero General Public License, version 3 (AGPL-3.0), like NeoDesk. See [Licence](/docs/project/license).'
		}
	],
	de: [
		{
			q: 'Was ist NeoPBX?',
			a: 'Eine Telefonanlage, die du selbst betreibst: ein Go-Server mit Web-Konsole, Web-Telefon und Apps, auf Basis von Asterisk. Geplant ist, dass sich alles über die API, die Kommandozeile und die Web-Konsole erledigen lässt. Mehr unter [Die Arbeit verfolgen](/docs/project/follow-the-work).'
		},
		{
			q: 'Kann ich NeoPBX schon nutzen?',
			a: 'Nein. NeoPBX entsteht gerade und hat noch kein Release. Es gibt noch nichts zu installieren, und der Code im Repository ist nicht für echte Anrufe gedacht. Mehr unter [Die Arbeit verfolgen](/docs/project/follow-the-work).'
		},
		{
			q: 'Wie hängt NeoPBX mit NeoDesk und Asterisk zusammen?',
			a: 'NeoPBX ist ein eigenes Produkt der Leute hinter NeoDesk, mit demselben Aussehen und denselben Regeln. Asterisk trägt die Anrufe: NeoPBX bringt einen eigenen Build davon mit und entscheidet, was mit jedem Anruf passiert. Mehr unter [NeoDesk und Asterisk](/docs/project/neodesk-and-asterisk).'
		},
		{
			q: 'Unter welcher Lizenz steht NeoPBX?',
			a: 'Unter der GNU Affero General Public License, Version 3 (AGPL-3.0), wie NeoDesk. Mehr unter [Lizenz](/docs/project/license).'
		}
	]
};

/** The answers of a language. */
export function answersOf(code: string): Answer[] {
	return ANSWERS[code] ?? ANSWERS.en;
}

const escHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** An answer as HTML; `href` turns a link's address into the one a visitor uses. */
export function answerHtml(a: string, href: (p: string) => string) {
	return escHtml(a)
		.replace(/`([^`]+)`/g, '<code>$1</code>')
		.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text: string, p: string) => `<a class="teal" href="${escHtml(href(p.replace(/&amp;/g, '&')))}"${/^https?:/.test(p) ? ' rel="noopener"' : ''}>${text}</a>`);
}

/** An answer as plain text, for structured data. */
export const answerText = (a: string) => a.replace(/`([^`]+)`/g, '$1').replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1');

/** An answer as Markdown with absolute links, for llms.txt; `href` gives a link's address. */
export const answerMarkdown = (a: string, href: (p: string) => string) => a.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text: string, p: string) => `[${text}](${href(p)})`);
