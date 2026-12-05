// The API reference: docs pages made at build time from content/openapi.json, the OpenAPI
// description of NeoPBX's HTTP API that the server keeps in neopbx-server/openapi.
// openapi-sync.ts copies it here from a checkout of the product. Until the product has the
// file, there is no content/openapi.json and no reference.
//
// development/api-reference.md is written by hand; the build puts the list of areas where
// it says <!-- api-areas -->. Each tag of the description gets a page under it with its
// operations, and one more page lists the shared schemas. The pages are quoted: their text
// is the description's own, in English on the German pages too.

/** The parts of an OpenAPI 3.1 document the pages read. */
interface Schema {
	$ref?: string;
	type?: string | string[];
	const?: unknown;
	enum?: unknown[];
	format?: string;
	description?: string;
	default?: unknown;
	minimum?: number;
	maximum?: number;
	maxLength?: number;
	minLength?: number;
	maxItems?: number;
	properties?: Record<string, Schema>;
	required?: string[];
	items?: Schema;
	additionalProperties?: boolean | Schema;
	oneOf?: Schema[];
	anyOf?: Schema[];
	allOf?: Schema[];
	writeOnly?: boolean;
	readOnly?: boolean;
}

interface Parameter {
	$ref?: string;
	name: string;
	in: string;
	required?: boolean;
	description?: string;
	schema?: Schema;
}

interface Content {
	schema?: Schema;
}

interface Response {
	$ref?: string;
	description?: string;
	content?: Record<string, Content>;
}

interface Operation {
	operationId: string;
	summary: string;
	description?: string;
	tags: string[];
	parameters?: Parameter[];
	requestBody?: { $ref?: string; description?: string; required?: boolean; content?: Record<string, Content> };
	responses: Record<string, Response>;
	security?: Record<string, string[]>[];
	'x-permission'?: string;
	'x-role'?: string;
	'x-command'?: string;
	'x-destructive'?: boolean;
	'x-person-only'?: boolean;
	deprecated?: boolean;
}

interface Server {
	url: string;
}

export interface OpenAPI {
	openapi: string;
	info: { title: string; version: string; description?: string };
	tags?: { name: string; description?: string }[];
	servers?: Server[];
	paths: Record<string, Record<string, Operation | Server[]>>;
	components?: { schemas?: Record<string, Schema>; responses?: Record<string, Response>; securitySchemes?: Record<string, { description?: string }> };
	'x-left-out'?: { route: string; reason: string }[];
}

/** A page the build adds, before the build reads it like a Markdown file. */
export interface ApiPage {
	slug: string;
	parent: string;
	title: string;
	description: string;
	order: number;
	icon?: string;
	body: string;
}

export const REFERENCE = 'development/api-reference';
const METHODS = ['get', 'post', 'put', 'patch', 'delete', 'head', 'options'];

/** One operation with where it is. */
interface Op {
	method: string;
	/** The whole path on the server: /api/extensions/{id} */
	path: string;
	op: Operation;
}

/**
 * The operations, each with its whole path, in the description's order. A path item with
 * its own server (servers: [{ url: "{origin}/api" }]) has that server's path in front.
 */
export function operations(spec: OpenAPI): Op[] {
	const out: Op[] = [];
	for (const [key, item] of Object.entries(spec.paths)) {
		const servers = item.servers as Server[] | undefined;
		const url = servers?.[0]?.url;
		const prefix = url && url !== '{origin}' ? new URL(url.replace('{origin}', 'http://localhost').replace('{scheme}', 'http').replace('{host}', 'localhost')).pathname.replace(/\/$/, '') : '';
		for (const m of METHODS) {
			const op = item[m] as Operation | undefined;
			if (op) out.push({ method: m.toUpperCase(), path: prefix + key, op });
		}
	}
	return out;
}

/** The page slug of a tag: "call queues" is call-queues. */
export function tagSlug(tag: string): string {
	return tag.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

const refName = (ref: string) => ref.split('/').pop() ?? ref;

/** Text for a table cell: no line breaks, | escaped, < as an entity. */
function cell(text: string | undefined): string {
	if (!text) return '';
	return inline(text.replace(/\s*\n+\s*/g, ' ')).replace(/\|/g, '\\|');
}

/** Prose from the description: < outside code becomes &lt;, since the docs allow HTML. */
function inline(text: string): string {
	return text
		.split('`')
		.map((part, i) => (i % 2 ? part : part.replace(/</g, '&lt;')))
		.join('`');
}

const code = (s: string) => '`' + s.replace(/`/g, "'") + '`';

/** A schema's type in words: "string", "array of Device", "integer or null", "one of `a`, `b`". */
function typeOf(s: Schema | undefined, linkTo: (name: string) => string): string {
	if (!s) return '';
	if (s.$ref) return `[${refName(s.$ref)}](${linkTo(refName(s.$ref))})`;
	if (s.const !== undefined) return code(JSON.stringify(s.const));
	const alternatives = s.oneOf ?? s.anyOf;
	if (alternatives) return alternatives.map((a) => typeOf(a, linkTo)).filter(Boolean).join(' or ');
	if (s.allOf) return s.allOf.map((a) => typeOf(a, linkTo)).filter(Boolean).join(' and ');
	const types = Array.isArray(s.type) ? s.type : s.type ? [s.type] : [];
	const words = types.map((t) => {
		if (t === 'array') {
			const item = typeOf(s.items, linkTo);
			return item ? `array of ${item}` : 'array';
		}
		return t;
	});
	let out = words.join(' or ');
	if (s.format) out += ` (${s.format})`;
	if (s.enum) out += `${out ? ', ' : ''}one of ${s.enum.map((e) => code(JSON.stringify(e).replace(/^"|"$/g, ''))).join(', ')}`;
	return out;
}

/** What else a schema says: default, limits. */
function limits(s: Schema): string {
	const parts: string[] = [];
	if (s.default !== undefined) parts.push(`default ${code(JSON.stringify(s.default))}`);
	if (s.minimum !== undefined) parts.push(`at least ${s.minimum}`);
	if (s.maximum !== undefined) parts.push(`at most ${s.maximum}`);
	if (s.minLength !== undefined && s.minLength > 1) parts.push(`at least ${s.minLength} characters`);
	if (s.maxLength !== undefined) parts.push(`at most ${s.maxLength} characters`);
	if (s.maxItems !== undefined) parts.push(`at most ${s.maxItems} items`);
	if (s.writeOnly) parts.push('write only');
	return parts.join(', ');
}

const MAX_DEPTH = 4;

/**
 * The fields of an object schema as rows: name (nested ones as parent.child, items of a
 * list as list[].child), type, required, and what the description and limits say. A field
 * that refers to a shared schema links to it and stops there.
 */
function fieldRows(s: Schema | undefined, linkTo: (name: string) => string, prefix = '', depth = 0): string[][] {
	if (!s || s.$ref) return [];
	const rows: string[][] = [];
	if (!s.properties && s.items && !s.items.$ref && depth < MAX_DEPTH) return fieldRows(s.items, linkTo, prefix ? `${prefix}[]` : '[]', depth + 1);
	if (!s.properties) return rows;
	const required = new Set(s.required ?? []);
	for (const [name, f] of Object.entries(s.properties)) {
		const full = prefix ? `${prefix}.${name}` : name;
		const what = [f.description ?? '', limits(f)].filter(Boolean).join('; ');
		rows.push([code(full), cell(typeOf(f, linkTo)), required.has(name) ? 'yes' : '', cell(what)]);
		if (depth >= MAX_DEPTH || f.$ref) continue;
		if (f.properties) rows.push(...fieldRows(f, linkTo, full, depth + 1));
		else if (f.items && !f.items.$ref && f.items.properties) rows.push(...fieldRows(f.items, linkTo, `${full}[]`, depth + 1));
	}
	return rows;
}

function table(head: string[], rows: string[][]): string {
	if (!rows.length) return '';
	// A column every row leaves empty goes
	const keep = head.map((_, i) => i === 0 || rows.some((r) => r[i]));
	const pick = (r: string[]) => r.filter((_, i) => keep[i]);
	return [`| ${pick(head).join(' | ')} |`, `|${pick(head).map(() => '---').join('|')}|`, ...rows.map((r) => `| ${pick(r).join(' | ')} |`)].join('\n');
}

/** A schema as Markdown: its fields as a table, or its type in one line. */
function schemaBlock(s: Schema | undefined, linkTo: (name: string) => string): string {
	if (!s) return '';
	const rows = fieldRows(s, linkTo);
	const lines: string[] = [];
	const type = typeOf(s, linkTo);
	if (s.description && !s.$ref) lines.push(inline(s.description));
	if (rows.length) {
		if (Array.isArray(s.type) ? s.type.includes('array') : s.type === 'array') lines.push(`An ${type.startsWith('array') ? type : 'array'}; each item:`);
		lines.push(table(['Field', 'Type', 'Required', 'What it is'], rows));
	} else if (type) lines.push(`${type[0].toUpperCase()}${type.slice(1)}.`);
	return lines.join('\n\n');
}

function resolveResponse(spec: OpenAPI, r: Response): Response {
	return r.$ref ? (spec.components?.responses?.[refName(r.$ref)] ?? r) : r;
}

/** The id of an operation's heading: get-api-devices-id for GET /api/devices/{id}. */
export function headingId(o: { method: string; path: string }): string {
	return `${o.method} ${o.path}`.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

/** The Markdown of one operation, under a heading of method and path. */
function operationMarkdown(spec: OpenAPI, o: Op, linkTo: (name: string) => string): string {
	const { op } = o;
	const out: string[] = [`## ${o.method} ${o.path} {#${headingId(o)}}`, '', `${inline(op.summary.replace(/\.$/, ''))}.`];
	if (op.description) out.push('', inline(op.description));
	const facts: string[] = [];
	const security = op.security;
	if (security && security.length === 1 && Object.keys(security[0]).length === 0) facts.push('Answers without a sign-in.');
	else if (security?.length === 1 && security[0].serverSignIn) facts.push('Needs the sign-in token of a person; API keys are refused.');
	if (op['x-permission']) facts.push(`Needs ${code(op['x-permission'])}.`);
	if (op['x-role']) facts.push(`Only for the role ${code(op['x-role'])}.`);
	if (op['x-command']) facts.push(`${code(op['x-command'])} calls it.`);
	if (op['x-destructive']) facts.push('It cannot be undone.');
	if (op.deprecated) facts.push('Deprecated: the route is kept only to answer an error.');
	if (facts.length) out.push('', facts.join(' '));

	const params = (op.parameters ?? []).filter((p) => !p.$ref);
	if (params.length) {
		out.push(
			'',
			table(
				['Parameter', 'In', 'Type', 'Required', 'What it is'],
				params.map((p) => [code(p.name), p.in, cell(typeOf(p.schema, linkTo)), p.required ? 'yes' : '', cell([p.description ?? '', p.schema ? limits(p.schema) : ''].filter(Boolean).join('; '))])
			)
		);
	}
	const body = op.requestBody;
	if (body?.content) {
		for (const [type, c] of Object.entries(body.content)) {
			out.push('', `Request body, ${code(type)}${body.description ? `: ${inline(body.description)}` : ':'}`);
			const block = schemaBlock(c.schema, linkTo);
			if (block) out.push('', block);
		}
	}
	const statuses = Object.keys(op.responses);
	const ok = statuses.filter((s) => /^[123]/.test(s));
	const errors = statuses.filter((s) => !/^[123]/.test(s));
	for (const status of ok) {
		const r = resolveResponse(spec, op.responses[status]);
		const types = Object.entries(r.content ?? {});
		out.push('', `**${status}**${r.description ? `: ${inline(r.description)}` : ''}${types.length ? ` (${types.map(([t]) => code(t)).join(', ')})` : ''}`);
		for (const [, c] of types) {
			const block = schemaBlock(c.schema, linkTo);
			if (block) out.push('', block);
		}
	}
	if (errors.length) {
		out.push(
			'',
			table(
				['Error', 'When'],
				errors.map((s) => [s, cell(resolveResponse(spec, op.responses[s]).description)])
			)
		);
	}
	return out.join('\n');
}

export interface Frame {
	tagTitle: (name: string) => string;
	tagDescription: (n: number, text: string) => string;
	/** The paragraph at the top of every area's page */
	tagIntro: string;
	schemasTitle: string;
	schemasDescription: string;
	schemasIntro: string;
	leftOutTitle: string;
	leftOutDescription: string;
	leftOutIntro: string;
	areas: string;
	more: string;
}

export const FRAMES: Record<string, Frame> = {
	en: {
		tagTitle: (name) => `API: ${name}`,
		tagDescription: (n, text) => `${n} operation${n === 1 ? '' : 's'}. ${text}`,
		tagIntro: 'These routes are on the NeoPBX server, on its HTTP port (3376 unless it was changed). They take an API token as `Authorization: Bearer npt_...`.',
		schemasTitle: 'Shared schemas',
		schemasDescription: 'The objects several routes of the API reference answer or take.',
		schemasIntro: 'The objects several routes take or answer. The routes link here.',
		leftOutTitle: 'Routes left out',
		leftOutDescription: 'The routes of the API that the reference leaves out, and why.',
		leftOutIntro: 'The API also has these routes. The reference leaves them out, for the reason next to each.',
		areas: 'Areas',
		more: 'More'
	},
	de: {
		tagTitle: (name) => `API: ${name}`,
		tagDescription: (n, text) => `${n} ${n === 1 ? 'Operation' : 'Operationen'}. ${text}`,
		tagIntro: 'Diese Routen liegen auf dem NeoPBX-Server, auf seinem HTTP-Port (3376, solange er nicht geändert wurde). Sie nehmen ein API-Token als `Authorization: Bearer npt_...`. Die Beschreibungen stehen auf Englisch, wie in der OpenAPI-Beschreibung.',
		schemasTitle: 'Gemeinsame Schemas',
		schemasDescription: 'Die Objekte, die mehrere Routen der API-Referenz annehmen oder liefern.',
		schemasIntro: 'Die Objekte, die mehrere Routen annehmen oder liefern. Die Routen verweisen hierher. Die Beschreibungen stehen auf Englisch.',
		leftOutTitle: 'Ausgelassene Routen',
		leftOutDescription: 'Die Routen der API, die die Referenz auslässt, und warum.',
		leftOutIntro: 'Die API hat auch diese Routen. Die Referenz lässt sie aus, aus dem Grund neben jeder. Die Gründe stehen auf Englisch.',
		areas: 'Bereiche',
		more: 'Weiteres'
	}
};

/** A page description that fits a search result: the first sentence of the tag's text, or none. */
function shortDescription(full: string, bare: string): string {
	if (full.length <= 155) return full;
	const first = full.match(/^(.*?\.\s+.*?\.)(\s|$)/)?.[1];
	return first && first.length <= 155 ? first : bare.trim();
}

/** Which icon a tag's page shows: the command reference's for the console's groups. */
export type IconOf = (tag: string) => string | undefined;

/**
 * The pages of the reference in one language: one per tag, the shared schemas and the
 * routes left out, and the list of them for the reference's own page.
 */
export function apiReference(spec: OpenAPI, lang: string, iconOf: IconOf): { pages: ApiPage[]; areas: string } {
	const frame = FRAMES[lang] ?? FRAMES.en;
	const ops = operations(spec);
	const tags = (spec.tags ?? []).filter((t) => ops.some((o) => o.op.tags[0] === t.name));
	const schemasSlug = `${REFERENCE}/schemas`;
	const linkTo = (name: string) => `/docs/${schemasSlug}#${name.toLowerCase()}`;
	const pages: ApiPage[] = [];
	const ordered = tags;
	ordered.forEach((t, i) => {
		const mine = ops.filter((o) => o.op.tags[0] === t.name);
		const description = (t.description ?? '').replace(/\.$/, '');
		const body = [frame.tagIntro, description ? `${inline(description)}.` : '', ...mine.map((o) => operationMarkdown(spec, o, linkTo))].filter(Boolean).join('\n\n');
		pages.push({
			slug: `${REFERENCE}/${tagSlug(t.name)}`,
			parent: REFERENCE,
			title: frame.tagTitle(t.name),
			description: shortDescription(frame.tagDescription(mine.length, description ? `${description}.` : ''), frame.tagDescription(mine.length, '')),
			order: i + 1,
			icon: iconOf(t.name) ?? 'api',
			body
		});
	});
	const schemas = Object.entries(spec.components?.schemas ?? {});
	pages.push({
		slug: schemasSlug,
		parent: REFERENCE,
		title: frame.schemasTitle,
		description: frame.schemasDescription,
		order: ordered.length + 1,
		icon: 'database',
		body: [frame.schemasIntro, ...schemas.map(([n, s]) => `## ${n}\n\n${schemaBlock(s, linkTo)}`)].join('\n\n')
	});
	const left = spec['x-left-out'] ?? [];
	if (left.length) {
		const byReason = new Map<string, string[]>();
		for (const l of left) byReason.set(l.reason, [...(byReason.get(l.reason) ?? []), l.route]);
		pages.push({
			slug: `${REFERENCE}/left-out`,
			parent: REFERENCE,
			title: frame.leftOutTitle,
			description: frame.leftOutDescription,
			order: ordered.length + 2,
			icon: 'alt_route',
			body: [frame.leftOutIntro, table(['Route', 'Why'], left.map((l) => [code(l.route), cell(l.reason)]))].join('\n\n')
		});
	}
	const list = table(
		[lang === 'de' ? 'Bereich' : 'Area', lang === 'de' ? 'Routen' : 'Routes', lang === 'de' ? 'Was es ist' : 'What it is'],
		ordered.map((t) => [`[${t.name}](/docs/${REFERENCE}/${tagSlug(t.name)})`, String(ops.filter((o) => o.op.tags[0] === t.name).length), cell(t.description)])
	);
	const areas = [
		`## ${frame.areas} {#areas}`,
		list,
		`## ${frame.more} {#more}`,
		`- [${frame.schemasTitle}](/docs/${schemasSlug})`,
		...(left.length ? [`- [${frame.leftOutTitle}](/docs/${REFERENCE}/left-out)`] : [])
	].join('\n\n');
	return { pages, areas };
}

/** Counts for the reference's own page. */
export function counts(spec: OpenAPI): { operations: number } {
	return { operations: operations(spec).length };
}
