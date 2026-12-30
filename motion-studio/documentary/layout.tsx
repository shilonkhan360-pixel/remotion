// MIT adaptations from degueba/onda and Zekennn/tween. Paths in provenance.json.
import React from 'react';
import {spring, Easing} from 'remotion';
import {T, list, out, clamp, paper, ink, fit} from './base';
export function MaskTitle({
	text,
	p,
	y,
	color = ink,
	size = 95,
	face = 'anton',
	reverse = false,
}) {
	const cover = 100 * (1 - clamp(p));
	return (
		<g
			style={{
				clipPath: reverse ? `inset(0 0 0 ${cover}%)` : `inset(0 ${cover}% 0 0)`,
			}}
		>
			<T
				y={y}
				size={fit(text, size, 440)}
				fill={color}
				face={face}
				weight={face === 'anton' ? 400 : 700}
			>
				{text}
			</T>
		</g>
	);
}
export function Bento({cells, f, color}) {
	return (
		<g>
			{cells.map((c, k) => {
				const p = out((f - k * 4) / 16);
				const span = Math.min(c.span, 2);
				return (
					<g
						key={k}
						opacity={p}
						transform={`translate(${51 + c.col * 222} ${c.y + 35 * (1 - p)})`}
					>
						<rect
							width={span * 222 - 12}
							height={c.h}
							rx="22"
							fill={k === 0 ? color : k === 2 ? ink : 'white'}
						/>
						<T x={20} start y={38} size={18} fill={k === 2 ? paper : ink}>
							{c.title}
						</T>
						{c.body}
					</g>
				);
			})}
		</g>
	);
}
export function ShareRing({x, y, r, value, p, color}) {
	const arc = clamp(p) * value,
		C = 2 * Math.PI * r;
	return (
		<g transform={`translate(${x} ${y})`}>
			<circle r={r} stroke={ink} opacity=".14" fill="none" strokeWidth="13" />
			<circle
				r={r}
				stroke={color}
				strokeWidth="13"
				strokeDasharray={C}
				strokeDashoffset={C * (1 - arc / 100)}
				transform="rotate(-90)"
				fill="none"
			/>
			<T x={0} y={9} size={26}>
				{Math.round(arc)}%
			</T>
		</g>
	);
}
// Tween's animated chart and stats, scaled to a 540-unit stage.
export function DrawAxis({f, x, y, w, color}) {
	const p = Easing.inOut(Easing.cubic)(clamp((f - 5) / 20));
	return <path d={`M${x} ${y}h${p * w}`} stroke={color} strokeWidth="3" />;
}
export function ValueBars({values, labels, f, color, focus}) {
	const max = Math.max(...values, 1);
	return (
		<g>
			{values.map((v, i) => {
				const start = 3 + i * 4,
					grow = spring({
						frame: f - start,
						fps: 30,
						config: {damping: 18, stiffness: 90},
					});
				const h = ((325 * v) / max) * grow;
				return (
					<g key={i} transform={`translate(${96 + i * 112} 653)`}>
						<rect
							y={-h}
							x="-41"
							width="82"
							height={h}
							rx="5"
							fill={i === focus ? color : ink}
						/>
						<T x={0} y={-h - 18} size={24}>
							{Math.round(v * out((f - start) / 23))}
						</T>
						<T x={0} y={33} size={19}>
							{labels[i]}
						</T>
					</g>
				);
			})}
		</g>
	);
}
export function RollNumber({n, p, y, size = 181, color = ink}) {
	const digits = String(n).split('');
	const step = size * 0.57;
	return (
		<svg
			x={270 - (digits.length * step) / 2}
			y={y}
			width={digits.length * step}
			height={size}
			overflow="hidden"
		>
			{digits.map((digit, i) => {
				const steps = 11 + Number(digit);
				return (
					<g
						key={i}
						transform={`translate(${step * (i + 0.5)} ${-out(p) * steps * size})`}
					>
						{list(steps).map((k) => (
							<T
								key={k}
								x={0}
								y={(k + 1.92) * size}
								fill={color}
								size={size * 0.94}
								face="anton"
								weight={400}
							>
								{k % 10}
							</T>
						))}
					</g>
				);
			})}
		</svg>
	);
}
