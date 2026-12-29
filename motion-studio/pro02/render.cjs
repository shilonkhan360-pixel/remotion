const {bundle} = require('@remotion/bundler');
const {getCompositions, renderStill} = require('@remotion/renderer');
const path = require('node:path'),
	fs = require('node:fs'),
	assert = require('node:assert/strict');
const rows = require('./manifest.json');
(async () => {
	const serveUrl = await bundle({
		entryPoint: path.resolve('pro02/index.tsx'),
		publicDir: path.resolve('assets/public'),
	});
	const opts = {serveUrl, browserExecutable: process.env.CHROME_PATH || null};
	const list = await getCompositions(opts);
	assert.deepEqual(list.map((c) => c.id).sort(), rows.map((r) => r.id).sort());
	fs.mkdirSync('out02', {recursive: true});
	for (const row of rows) {
		const composition = list.find((c) => c.id === row.id);
		const [a, b, c] = row.frames;
		assert.deepEqual(
			[
				composition.width,
				composition.height,
				composition.fps,
				composition.durationInFrames,
			],
			[1080, 1920, 30, a + b + c],
		);
		console.log(row.id, a + b + c);
		for (const [index, frame] of [
			24,
			a + Math.floor(b / 2),
			a + b + Math.floor(c / 2),
		].entries()) {
			await renderStill({
				...opts,
				composition,
				frame,
				output: 'out02/' + row.id + '-' + index + '.png',
				scale: 1,
			});
		}
	}
})().catch((e) => {
	console.error(e);
	process.exitCode = 1;
});
