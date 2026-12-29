import assert from 'node:assert/strict';
import {schema, catalog, lengthOf} from './schema.mjs';
import {readFileSync, existsSync} from 'node:fs';
const fonts = JSON.parse(
	readFileSync(new URL('../assets/fonts.json', import.meta.url)),
);
assert.equal(catalog.length, 8);
assert.equal(new Set(catalog.map((x) => x.id)).size, 8);
for (const {props, id, tags, fonts: faces, use} of catalog) {
	assert.ok(use && tags.length && faces.length);
	for (const face of faces)
		assert.ok(
			existsSync(
				new URL('../assets/public/' + fonts[face].file, import.meta.url),
			),
		);
	assert.equal(schema.safeParse({...props, frames: [3, 7]}).success, false);
	assert.equal(schema.safeParse({...props, accent: 'red'}).success, false);
	assert.equal(
		schema.safeParse({...props, values: [0, 1, 2, 3, 4, 5]}).success,
		false,
	);
	const test = schema.parse({
		...props,
		frames: [100, 99, 98],
		brand: 'EXAMPLE',
	});
	assert.equal(lengthOf(test), 297);
	console.log(id, lengthOf(props), 'frames', lengthOf(props) / 30, 's');
}
const index = JSON.parse(
	readFileSync(new URL('../index.json', import.meta.url)),
);
const entry = index.collections.find((c) => c.name === 'PRO Collection 02');
assert.ok(existsSync(new URL('../' + entry.entry, import.meta.url)));
const published = JSON.parse(
	readFileSync(new URL('../' + entry.manifest, import.meta.url)),
);
assert.deepEqual(
	published.map((row) => row.id),
	[
		'HardCut',
		'Postcard',
		'Prism',
		'Divide',
		'NineLives',
		'Meridian',
		'SnapEdit',
		'InFigures',
	],
);
