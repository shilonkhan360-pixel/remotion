import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const read = (file) => readFileSync(new URL(file, import.meta.url));
const json = (file) => JSON.parse(read(file).toString());
const fonts = json('fonts.json'),
	icons = json('icons.json'),
	{families, pairings} = json('catalog.json');
assert.equal(Object.keys(fonts).length, 24);
for (const [id, f] of Object.entries(fonts)) {
	assert.equal(f.status, 'installed');
	assert.ok(
		f.name && f.category && f.fallback && f.purpose && f.weights.length === 2,
	);
	assert.ok(
		f.weights[0] >= 1 && f.weights[0] <= f.weights[1] && f.weights[1] <= 1000,
	);
	assert.equal(f.bengali, id.endsWith('bengali'));
	assert.equal(f.file, 'motion-fonts/' + id + '.ttf');
	assert.match(
		f.source,
		/^https:\/\/raw\.githubusercontent\.com\/google\/fonts\/main\/ofl\//,
	);
	assert.match(read(f.notice).toString(), /SIL OPEN FONT LICENSE Version 1.1/i);
	const data = read('public/' + f.file);
	assert.equal(data.readUInt32BE(), 65536);
	assert.equal(createHash('sha256').update(data).digest('hex'), f.sha256);
}
for (const pair of Object.values(pairings))
	assert.ok(pair.length === 2 && pair.every((k) => fonts[k]));
for (const f of Object.values(families)) {
	assert.ok(f.package && f.license && new URL(f.source).protocol === 'https:');
	assert.match(read(f.notice).toString(), /MIT License|ISC License/i);
}
assert.equal(Object.keys(icons).length, 114);
for (const [id, i] of Object.entries(icons)) {
	assert.ok(
		families[i.family] && id.startsWith(i.family + '-' + i.style + '-'),
	);
	assert.match(i.viewBox, /^0 0 (24|256) (24|256)$/);
	assert.ok(i.tags.length && i.nodes.length);
	for (const [tag, props] of i.nodes) {
		assert.match(tag, /^(path|circle|line|polyline|polygon|ellipse|rect)$/);
		for (const [key, value] of Object.entries(props)) {
			assert.match(
				key,
				/^(d|cx|cy|r|rx|ry|x[12]?|y[12]?|width|height|points|fillRule|clipRule|fill|opacity)$/,
			);
			assert.ok(typeof value === 'string' && !/url|script/i.test(value));
		}
	}
}
console.log('Verified 24 font hashes, 5 pairs, notices, 114 SVG records');
