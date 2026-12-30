import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {catalog, duration, validate} from './schema.mjs';
import {place, cue, chunks} from './timing.mjs';
const read = (path) => readFileSync(new URL(path, import.meta.url));
const {sources, components} = JSON.parse(read('provenance.json'));
assert.equal(new Set(sources.map((s) => s.repo)).size, 9);
assert.equal(new Set(components.map((s) => s.name)).size, 27);
for (const s of sources) {
	assert.match(s.sha, /^[a-f0-9]{40}$/);
	assert.match(
		read(s.notice).toString(),
		s.license === 'MIT' ? /Permission is hereby granted/i : /Apache License/,
	);
	if (s.additionalNotice)
		assert.match(read(s.additionalNotice).toString(), /GoodHandoff/);
	const entries = components.filter((c) => c.source === s.repo);
	assert.ok(entries.length);
	for (const c of entries) {
		assert.equal(c.sha, s.sha);
		assert.equal(
			c.link,
			'https://github.com/' + s.repo + '/blob/' + s.sha + '/' + c.path,
		);
		assert.ok(
			read(c.local)
				.toString()
				.includes('export function ' + c.name + '('),
			c.name,
		);
	}
	console.log(s.repo, entries.length);
}
assert.equal(new Set(catalog.map((x) => x.id)).size, 6);
const fonts = JSON.parse(read('../assets/fonts.json'));
for (const {id, props, fonts: faces} of catalog) {
	assert.ok(
		read('stories.tsx')
			.toString()
			.includes('export function ' + id + '('),
	);
	for (const name of faces) {
		const font = fonts[name];
		assert.equal(
			createHash('sha256')
				.update(read('../assets/public/' + font.file))
				.digest('hex'),
			font.sha256,
		);
		assert.match(
			read('../assets/' + font.notice).toString(),
			/SIL OPEN FONT LICENSE/i,
		);
	}
	assert.equal(duration(props), 300);
	const custom = structuredClone(props);
	custom.lines[0].seconds = 4;
	assert.equal(duration(custom), 330);
	custom.lines[0].words[1].start = 0;
	assert.throws(() => validate(custom));
	assert.throws(() => validate({...props, accent: 'no'}));
	const scenes = place(props.lines);
	assert.deepEqual(
		scenes.map((s) => s.from),
		[0, 90, 195],
	);
	for (const scene of scenes)
		assert.deepEqual(chunks(scene.words).flat(), scene.words);
}
const repeated = {
	words: [
		{w: 'Go!', start: 0},
		{w: 'go', start: 0.5},
	],
};
assert.equal(cue(repeated, 'GO', 1), 15);
assert.throws(() => cue(repeated, 'missing'));
assert.equal(chunks(repeated.words).length, 2);
console.log(
	'6 schemas, 27 export references, timing, font hashes and notices OK',
);
