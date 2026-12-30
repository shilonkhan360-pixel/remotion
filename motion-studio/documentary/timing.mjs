// Modified from GoodHand-Off/narrated-video-kit (Apache-2.0).
// Changed to explicit phrase starts, configurable rate and gaps, no audio files.
// See licenses/narrated-video-kit.txt and licenses/NOTICE.
export function place(lines, fps = 30, gap = 0) {
	const scenes = [];
	for (const line of lines) {
		const prev = scenes.at(-1);
		const from = prev ? prev.from + prev.frames : 0;
		scenes.push({...line, from, frames: Math.ceil((line.seconds + gap) * fps)});
	}
	return scenes;
}
const norm = (w) => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
export function cue(scene, word, nth = 0, fps = 30) {
	const hit = scene.words.filter((w) => norm(w.w) === norm(word))[nth];
	if (!hit) throw Error('Cue missing: ' + word);
	return Math.round(hit.start * fps);
}
const ends = (w) => !!w && /[.,:;?!…—–]["'”’)]*$/.test(w.w);
export function chunks(words) {
	const out = [];
	let cur = [];
	words.forEach((w, i) => {
		cur.push(w);
		const nearEnd = ends(words[i + 1]) || ends(words[i + 2]);
		if (ends(w) || (cur.length >= 7 && !nearEnd) || cur.length >= 10) {
			out.push(cur);
			cur = [];
		}
	});
	if (cur.length) out.push(cur);
	return out;
}
