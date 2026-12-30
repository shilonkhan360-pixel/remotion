const {bundle} = require('@remotion/bundler');
const {
	getCompositions,
	renderStill,
	renderMedia,
} = require('@remotion/renderer');
const path = require('node:path'),
	fs = require('node:fs'),
	assert = require('node:assert/strict');
(async () => {
	const {catalog, duration} = await import('./schema.mjs');
	const serveUrl = await bundle({
		entryPoint: path.resolve('documentary/index.tsx'),
		publicDir: path.resolve('assets/public'),
	});
	const options = {
		serveUrl,
		browserExecutable: process.env.CHROME_PATH || null,
	};
	const list = await getCompositions(options);
	assert.deepEqual(
		list.map((c) => c.id).sort(),
		[...catalog.map((r) => r.id), 'DocPreview'].sort(),
	);
	fs.mkdirSync('out/documentary', {recursive: true});
	for (const row of catalog) {
		const composition = list.find((c) => c.id === row.id);
		assert.deepEqual(
			[
				composition.width,
				composition.height,
				composition.fps,
				composition.durationInFrames,
			],
			[1080, 1920, 30, duration(row.props)],
		);
		console.log(row.id, composition.durationInFrames);
		if (
			process.env.VIDEO_ONLY ||
			(process.env.ONLY && row.id !== process.env.ONLY)
		)
			continue;
		for (const frame of [24, 150, 299])
			await renderStill({
				...options,
				composition,
				frame,
				output: 'out/documentary/' + row.id + '-' + frame + '.png',
			});
	}
	if (!process.env.STILLS_ONLY)
		await renderMedia({
			...options,
			composition: list.find((c) => c.id === 'DocPreview'),
			codec: 'h264',
			scale: 0.6666666666666666,
			concurrency: 2,
			crf: 21,
			outputLocation: 'out/documentary/preview.mp4',
		});
})().catch((e) => {
	console.error(e);
	process.exitCode = 1;
});
