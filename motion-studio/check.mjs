// Static checks for the portrait preset and a timeline manifest. No bundling or rendering.
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';

const read = (name) => readFileSync(new URL(name, import.meta.url), 'utf8');
const index = JSON.parse(read('index.json'));
assert.equal(index.version, 1);
assert.equal(index.template, 'lesson-template.md');
assert.equal(index.preset, 'portrait.json');
assert.match(
	read('../.agents/skills/motion-studio/SKILL.md'),
	/^---\nname: motion-studio\n/,
);
assert.ok(index.lessons.length > 0 && index.lessons.length <= 12);
const fields = [...read(index.template).matchAll(/^([A-Za-z ]+): /gm)].map(
	(m) => m[1],
);
assert.ok(fields.length >= 7);
const files = index.lessons.map(({file, topic, feedback}) => {
	assert.match(file, /^lessons\/\d{4}-\d\d-\d\d-[a-z0-9-]+\.md$/);
	assert.ok(topic.trim());
	assert.ok(['pending', 'accepted', 'revision-requested'].includes(feedback));
	const note = read(file);
	assert.ok(note.startsWith('# ' + file.slice(8, 18) + ' · '));
	assert.ok(note.trim().split('\n').length <= 30);
	for (const field of fields)
		assert.match(
			note,
			new RegExp('^' + field + ': .+', 'm'),
			file + ' missing ' + field,
		);
	assert.ok(note.includes('Feedback: ' + feedback));
	return file.slice(8);
});
assert.deepEqual(
	files.sort(),
	readdirSync(new URL('lessons/', import.meta.url)).sort(),
);
const {approvedPreferences: a, proposedDefaults: p} = JSON.parse(
	read(index.preset),
);
assert.ok(
	p.mainFamily.startsWith(a.main) && p.captionFamily.startsWith(a.caption),
);
for (const key of ['ink', 'text', 'accent'])
	assert.match(p[key], /^#[0-9a-f]{6}$/i);
assert.deepEqual([p.width, p.height, p.fps], [1080, 1920, 30]);
const {left, right, bottom} = p.captionInsets;
assert.ok(
	[left, right, bottom, p.captionSize].every(
		(n) => Number.isInteger(n) && n > 0,
	),
);
assert.ok(left + right < p.width);
const [top, last] = p.baselines;
assert.ok(
	top > p.height / 2 &&
		last - top >= p.captionSize &&
		last + p.captionSize <= p.height - bottom,
);

const fixture = {
	width: 1080,
	height: 1920,
	fps: 30,
	frames: 900,
	seconds: 30,
	shots: [
		{from: 0, durationInFrames: 300},
		{from: 300, durationInFrames: 600},
	],
};
function checkTimeline(timeline) {
	for (const key of ['width', 'height', 'fps'])
		assert.equal(timeline[key], p[key], key);
	assert.ok(Number.isSafeInteger(timeline.frames) && timeline.frames > 0);
	assert.equal(timeline.seconds, timeline.frames / p.fps);
	assert.ok(Array.isArray(timeline.shots) && timeline.shots.length > 0);
	let cursor = 0;
	for (const {from, durationInFrames} of timeline.shots) {
		assert.equal(from, cursor, 'Gap or overlap');
		assert.ok(Number.isSafeInteger(durationInFrames) && durationInFrames > 0);
		cursor += durationInFrames;
	}
	assert.equal(cursor, timeline.frames);
}
checkTimeline(fixture);
assert.throws(
	() => checkTimeline({...fixture, shots: [{from: 1, durationInFrames: 900}]}),
	/Gap or overlap/,
);
const input = process.argv[2];
if (input) checkTimeline(JSON.parse(readFileSync(input, 'utf8')));
console.log(
	'Motion Studio OK:',
	files.length,
	'lesson(s), synthetic timeline tests',
	input ? 'and supplied manifest' : '',
);
