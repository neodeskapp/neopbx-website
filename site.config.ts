// What the build needs to know about the site. Content is in content/docs.
import type { SiteConfig } from './src/types.ts';

const config: SiteConfig = {
	name: 'NeoPBX',
	// Where the site is served. SITE_URL overrides it for another host, such as the beta.
	url: 'https://neopbx.org',
	// Where the docs are on production. A build for another host keeps them under /docs
	// there (beta.neopbx.org/docs/...); DOCS_URL overrides it.
	docsUrl: 'https://docs.neopbx.org',
	repo: 'https://github.com/neodeskapp/neopbx',
	// For the home page's structured data: the license text
	license: 'https://www.gnu.org/licenses/agpl-3.0.html',
	// The current NeoPBX version is the newest published release, read at build time
	// (NP_VERSION overrides it, "none" for no release). This one is used, with a warning,
	// when GitHub cannot be reached; null means there is no release yet.
	versionUrl: 'https://api.github.com/repos/neodeskapp/neopbx/releases?per_page=30',
	version: null,
	// "Edit on GitHub" appears on docs pages once this points at the folder that holds
	// content/docs in a repository
	editBase: 'https://github.com/neodeskapp/neopbx-website/edit/main/content/docs',
	// AI crawlers that robots.txt on neopbx.org names as allowed, next to the allow-all,
	// as each vendor's own crawler page spells them. Other hosts, such as the beta,
	// get the allow-all only, and every page there says noindex.
	aiCrawlers: [
		'GPTBot', // OpenAI: developers.openai.com/api/docs/bots
		'OAI-SearchBot',
		'ChatGPT-User',
		'ClaudeBot', // Anthropic: support.claude.com, "Does Anthropic crawl data from the web"
		'Claude-User',
		'Claude-SearchBot',
		'PerplexityBot', // Perplexity: docs.perplexity.ai/guides/bots
		'Perplexity-User',
		'Google-Extended', // Google: developers.google.com, Google's common crawlers
		'Applebot-Extended', // Apple: support.apple.com/en-us/119829
		'CCBot', // Common Crawl: commoncrawl.org/ccbot
		'Bytespider', // ByteDance: no crawler page of its own found; the name crawler lists use
		'meta-externalagent' // Meta: developers.facebook.com, web crawlers
	],
	summary:
		'NeoPBX is a phone system you run yourself: a Go server with a web console, a web caller and apps, on top of Asterisk, planned so that everything can be done through the API, the command line and the web console. It is open source under AGPL-3.0. It is being built now and has no release yet.',
	// Docs pages that got another address, old slug to new slug. The old address of each, in
	// every language, gets a page that sends the visitor on to the new one, and
	// dist/redirects.txt lists them for the web server's 301s (README.md, Renamed pages).
	redirects: {},
	// The docs sections in sidebar order. `intro` is the paragraph on the section's own page.
	// A section shows once it has pages.
	sections: [
		{
			slug: 'getting-started',
			label: 'Getting started',
			intro: 'NeoPBX has no release yet. Run a development build to try the console, account administration and the Asterisk link. Keep it off real calls.'
		},
		{
			slug: 'administration',
			label: 'Administration',
			intro: 'Find your way around the console, manage who has access and look up what changed.'
		},
		{
			slug: 'server',
			label: 'Server operations',
			intro: 'Configure the server and Asterisk, find where their data lives and update a Docker install.'
		},
		{
			slug: 'project',
			label: 'The project',
			intro: 'What NeoPBX is and where it stands: the licence, how it relates to NeoDesk and to Asterisk, and how to follow the work.'
		},
		{
			slug: 'command-line',
			label: 'Command line',
			intro: 'Set up the neopbx command line and look up commands, flags and API routes.'
		},
		{
			slug: 'development',
			label: 'Development',
			intro: 'Read the design rules for the web console, find the server ports or look up a route in the API reference.'
		}
	]
};

export default config;
