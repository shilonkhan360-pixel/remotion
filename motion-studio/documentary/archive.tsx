// Adapted from vox-documentary-studio under MIT. No source imagery or branding.
import React from 'react';
import {random, Easing} from 'remotion';
import {list, out, clamp, paper, ink} from './base';
export function BoardCamera({t, keys, children}) {
	const idx = Math.min(keys.length - 2, Math.floor(t * (keys.length - 1)));
	const p = Easing.inOut(Easing.cubic)(t * (keys.length - 1) - idx);
	const [x, y, s, r] = keys[idx].map((v, k) => v + (keys[idx + 1][k] - v) * p);
	return (
		<g
			transform={`translate(270 444) rotate(${r}) scale(${s}) translate(${-x} ${-y})`}
		>
			{children}
		</g>
	);
}
export function PaperFilm({f}) {
	const seed = (Math.floor(f / 3) % 24) + 1;
	return (
		<>
			<defs>
				<pattern id="print" width="5" height="5" patternUnits="userSpaceOnUse">
					<circle r=".9" fill={ink} />
				</pattern>
				<radialGradient id="edge">
					<stop offset=".62" stopColor={ink} stopOpacity="0" />
					<stop offset="1" stopColor={ink} stopOpacity=".21" />
				</radialGradient>
			</defs>
			<rect width="540" height="960" fill="url(#print)" opacity=".18" />
			<rect width="540" height="960" fill="url(#edge)" />
			{list(32).map((i) => (
				<circle
					key={i}
					cx={random(i + seed) * 540}
					cy={random(i + seed * 50) * 960}
					r="1.5"
					opacity=".27"
					fill={paper}
				/>
			))}
		</>
	);
}
export function PencilArrow({d, end, p, color}) {
	return (
		<g
			stroke={color}
			strokeWidth="6"
			fill="none"
			strokeLinecap="round"
			strokeLinejoin="round"
			strokeDasharray="1"
		>
			<path d={d} pathLength="1" strokeDashoffset={1 - clamp(p / 0.78)} />
			<path
				d={end}
				pathLength="1"
				strokeDashoffset={1 - clamp((p - 0.7) / 0.3)}
			/>
		</g>
	);
}
export function Route({d, p, color}) {
	const progress = Easing.inOut(Easing.cubic)(clamp(p));
	return (
		<>
			<path
				d={d}
				fill="none"
				stroke={paper}
				strokeDasharray="6 8"
				strokeWidth="3"
			/>
			<path
				d={d}
				pathLength="1"
				fill="none"
				stroke={color}
				strokeWidth="8"
				strokeDasharray="1"
				strokeDashoffset={1 - progress}
				strokeLinecap="round"
			/>
		</>
	);
}
