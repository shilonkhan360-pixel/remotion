// MIT adaptation from motion-explainer. Keyed chapters and golden-angle size law.
// Envelope repurposed for visual opacity only.
import React from 'react';
import {interpolate, Easing} from 'remotion';
import {list, ink} from './base';
const limits = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export function countKeys(frame, keys) {
	const sorted = [...new Map(keys)].sort(([a], [b]) => a - b);
	const v = interpolate(
		frame,
		sorted.map((k) => k[0]),
		sorted.map((k) => k[1]),
		{...limits, easing: Easing.inOut(Easing.cubic)},
	);
	return Math.max(1, Math.floor(v + 1e-6));
}
export function envelope(atSec, points, fps = 30) {
	const initial = Math.round(atSec * fps),
		frames = points.map(([t]) => t * fps - initial),
		levels = points.map(([, v]) => v);
	return (f) =>
		levels.length === 1 ? levels[0] : interpolate(f, frames, levels, limits);
}
export function SeedSpiral({count, turn, color}) {
	const law = (a, b) => Math.log(a / b) / Math.log(64 / 4);
	const r = 51 * (4 / Math.max(4, count)) ** law(51, 12);
	const spacing = 91 * (4 / Math.max(4, count)) ** law(91, 25);
	return (
		<g transform="translate(270 441)">
			{list(count).map((i) => {
				const a = ((i * 137.507764 + turn) * Math.PI) / 180,
					d = spacing * Math.sqrt(i + 0.5);
				return (
					<g
						key={i}
						transform={`translate(${d * Math.cos(a)} ${d * Math.sin(a)}) rotate(${(a * 180) / Math.PI})`}
					>
						<circle
							r={r}
							fill={i % 5 ? color : ink}
							stroke={ink}
							strokeWidth="1.8"
						/>
						<path
							d={`M0 ${-r * 0.7}Q${r * 0.8} 0 0 ${r * 0.7}Q${-r * 0.8} 0 0 ${-r * 0.7}`}
							fill={i % 5 ? ink : color}
						/>
					</g>
				);
			})}
		</g>
	);
}
