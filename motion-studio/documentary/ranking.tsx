// RankReel clip clock and slide entrance adapted to SVG. MIT. No video or backend.
import React from 'react';
import {T, ink, paper, clamp, fit} from './base';
export function rankSchedule(seconds, f, fps = 30) {
	const starts = [];
	let cursor = 0,
		current = -1;
	for (const duration of seconds) {
		starts.push(cursor);
		if (f >= cursor) current++;
		cursor += Math.max(1, Math.ceil(duration * fps));
	}
	return {starts, current, total: cursor};
}
export function rankEntry(age, duration = 12) {
	const opacity = clamp(age / duration);
	return {opacity, transform: `translate(0 ${40 * (1 - opacity)})`};
}
export function Countdown({seconds, labels, f, color}) {
	const {starts, current} = rankSchedule(seconds, f);
	return (
		<>
			{labels.map((s, k) => (
				<g key={s + k} transform={`translate(50 ${565 - k * 100})`}>
					<rect width="430" height="88" rx="7" fill="#ffffff18" />
					<T x={45} y={59} size={42} fill={paper} face="anton" weight={400}>
						{labels.length - k}
					</T>
					<g {...rankEntry(f - starts[k])}>
						<rect
							width="430"
							height="88"
							rx="7"
							fill={current === k ? color : paper}
						/>
						<T x={45} y={59} size={42} face="anton" weight={400}>
							{labels.length - k}
						</T>
						<T x={99} start y={56} size={fit(s, 30, 293)} fill={ink}>
							{s}
						</T>
					</g>
				</g>
			))}
		</>
	);
}
