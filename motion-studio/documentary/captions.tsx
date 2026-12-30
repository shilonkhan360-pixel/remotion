// Adapted from neutral-Stage/remotion-captioneer, MIT. Stable groups, no word motion.
import React from 'react';
import {T, fit, clamp, paper, ink} from './base';
function range(words, f) {
	const now = f / 30;
	const index = words.findIndex((w) => w.start <= now && now < w.end);
	return index === -1
		? words.filter((w) => w.end <= now).length / words.length
		: (index +
				clamp(
					(now - words[index].start) / (words[index].end - words[index].start),
				)) /
				words.length;
}
export function MarkerPhrase({words, f, y = 761, color = '#f7cc51'}) {
	const s = words.map((v) => v.w).join(' '),
		p = range(words, f);
	return (
		<g>
			<rect
				x="44"
				y={y - 32}
				width={452 * p}
				height="43"
				fill={color}
				opacity=".81"
			/>
			<T y={y} size={fit(s, 27, 399)} face="lora" fill={ink}>
				{s}
			</T>
		</g>
	);
}
export function InkPhrase({words, f, y = 755, color = '#ffdc82'}) {
	const s = words.map((v) => v.w).join(' '),
		p = range(words, f);
	const text = (fill) => (
		<T y={y} size={fit(s, 28, 428)} face="lora" weight={500} fill={fill}>
			{s}
		</T>
	);
	return (
		<g>
			{text(paper)}
			<svg width={540 * p} height="960" overflow="hidden">
				{text(color)}
			</svg>
		</g>
	);
}
