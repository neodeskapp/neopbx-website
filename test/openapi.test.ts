// Tests of the API reference made from an OpenAPI description (src/openapi.ts), on a small
// description in the shape the product's neopbx-server/openapi/openapi.json will have.   npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { apiReference, counts, headingId, REFERENCE, type OpenAPI } from '../src/openapi.ts';

const spec: OpenAPI = {
	openapi: '3.1.0',
	info: { title: 'NeoPBX API', version: '0.0.1' },
	tags: [
		{ name: 'extensions', description: 'Extensions and their devices.' },
		{ name: 'call queues', description: 'Queues and their agents.' },
		{ name: 'unused', description: 'A tag without operations.' }
	],
	paths: {
		'/api/extensions': {
			get: { operationId: 'listExtensions', summary: 'Lists the extensions', tags: ['extensions'], responses: { '200': { description: 'The list' } } },
			post: { operationId: 'createExtension', summary: 'Adds an extension.', tags: ['extensions'], 'x-permission': 'extensions.write', responses: { '201': { description: 'Added' } } }
		},
		'/queues/{id}': {
			servers: [{ url: '{origin}/api' }],
			delete: { operationId: 'deleteQueue', summary: 'Deletes a queue', tags: ['call queues'], 'x-destructive': true, responses: { '204': { description: 'Gone' } } }
		}
	},
	components: { schemas: { Extension: { type: 'object', properties: { number: { type: 'string', description: 'The extension number' } } } } }
};

test('each tag with operations gets a page under the reference, in the description\'s order', () => {
	const { pages } = apiReference(spec, 'en', () => undefined);
	assert.deepEqual(
		pages.map((p) => [p.slug, p.title]),
		[
			[`${REFERENCE}/extensions`, 'API: extensions'],
			[`${REFERENCE}/call-queues`, 'API: call queues'],
			[`${REFERENCE}/schemas`, 'Shared schemas']
		]
	);
	assert.ok(pages.every((p) => p.parent === REFERENCE));
});

test('an operation has its whole path, a heading id and its facts', () => {
	const { pages } = apiReference(spec, 'en', () => undefined);
	const queues = pages.find((p) => p.slug.endsWith('/call-queues'))!.body;
	assert.match(queues, /^## DELETE \/api\/queues\/\{id\} \{#delete-api-queues-id\}$/m);
	assert.match(queues, /It cannot be undone\./);
	const extensions = pages.find((p) => p.slug.endsWith('/extensions'))!.body;
	assert.match(extensions, /Needs `extensions\.write`\./);
	assert.match(extensions, /Authorization: Bearer npt_/);
	assert.equal(headingId({ method: 'GET', path: '/api/extensions' }), 'get-api-extensions');
});

test('the list of areas links every page, and the counts add up', () => {
	const { areas } = apiReference(spec, 'de', () => undefined);
	assert.match(areas, /## Bereiche \{#areas\}/);
	assert.match(areas, /\[extensions\]\(\/docs\/development\/api-reference\/extensions\)/);
	assert.match(areas, /\[call queues\]\(\/docs\/development\/api-reference\/call-queues\)/);
	assert.doesNotMatch(areas, /unused/);
	assert.deepEqual(counts(spec), { operations: 3 });
});
