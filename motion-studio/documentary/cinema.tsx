import React, {useLayoutEffect, useRef} from 'react';
import {random} from 'remotion';
import {T, fit, out, list, clamp, paper} from './base';
// MIT adaptations from remotion-quote-shorts, with procedural art only.
export function Embers({f, color}) {
	return (
		<>
			{list(56).map((i) => {
				const rng = (k) => random('field-' + k + '-' + i);
				const x = rng('x') * 540,
					phase = rng('p') * 960,
					speed = 0.3 + rng('v') * 1.1;
				const y = 1000 - ((phase + f * speed * 2) % 1040);
				const flicker =
					0.75 +
					0.25 * Math.sin((f / 90) * Math.PI * 4 + rng('f') * Math.PI * 2);
				return (
					<circle
						key={i}
						cx={x + (rng('d') - 0.5) * 60 * Math.sin(f / 90 + i)}
						cy={y}
						r={1 + 3 * rng('s')}
						fill={color}
						opacity={(0.12 + rng('o') * 0.45) * flicker}
					/>
				);
			})}
		</>
	);
}
export function DriftField({f, color}) {
	const t = f / 30;
	return (
		<>
			<defs>
				<radialGradient
					id="drift"
					cx={0.5 + 0.18 * Math.sin(t * 0.35)}
					cy={0.42 + 0.14 * Math.cos(t * 0.22)}
					r=".65"
				>
					<stop stopColor={color} />
					<stop offset="1" stopColor="#12152c" />
				</radialGradient>
			</defs>
			<rect width="540" height="960" fill="url(#drift)" />
		</>
	);
}
export function QuotePush({text, by, f, duration}) {
	const p = 1 + 0.06 * clamp(f / duration);
	return (
		<g transform={`translate(270 350) scale(${p})`}>
			<T x={-177} y={-48} size={160} fill="#ffd088" face="lora" weight={500}>
				“
			</T>
			{text.split('|').map((s, k) => (
				<T
					key={k}
					x={0}
					y={k * 68}
					size={fit(s, 59, 402)}
					fill={paper}
					weight={500}
					face="playfairdisplay"
					opacity={out((f - 4 * k) / 12)}
				>
					{s}
				</T>
			))}
			<T
				x={0}
				y={113}
				size={18}
				fill={paper}
				letterSpacing={2}
				opacity={out((f - 16) / 14)}
			>
				{by}
			</T>
		</g>
	);
}
// MIT adaptations from doorlessai/explainer-video cinema-fx and sketch-fx.
export function FocusCamera({t, children}) {
	const punch = Math.max(0, 1 - t / 0.28) ** 2;
	return (
		<g
			transform={`translate(270 447) scale(${1 + 0.055 * t + 0.1 * punch}) translate(${-270 + 4 * Math.sin(t * 3)} -447)`}
		>
			{children}
		</g>
	);
}
export function CanvasDust({f, color}) {
	const ref = useRef<HTMLCanvasElement>(null);
	useLayoutEffect(() => {
		const c = ref.current.getContext('2d'),
			t = f / 30;
		c.setTransform(2, 0, 0, 2, 0, 0);
		c.clearRect(0, 0, 540, 960);
		for (let i = 0; i < 75; i++) {
			const rng = (k) => random('grain' + k + '-' + i);
			const depth = 0.35 + rng('d') * 0.95,
				r = rng('b') > 0.84 ? 5.5 + rng('r') * 9 : 1.6 + rng('r') * 2.8,
				ph = rng('a') * Math.PI * 2;
			const x =
				(540 + rng('u') * 540 + Math.sin(t * 0.55 * depth + ph) * 28 * depth) %
				540;
			const y = (960 + rng('v') * 960 - t * 23 * depth) % 960;
			c.globalAlpha = 0.22 * depth;
			c.fillStyle = i % 5 ? color : '#ffdd95';
			c.beginPath();
			c.arc(x, y, r, 0, Math.PI * 2);
			c.fill();
		}
	}, [f, color]);
	return (
		<foreignObject width="540" height="960">
			<canvas
				ref={ref}
				width="1080"
				height="1920"
				style={{width: 540, height: 960}}
			/>
		</foreignObject>
	);
}
export function SketchHalo({cx, cy, rx, ry, p, color}) {
	const pts = list(105).map((i) => {
		const a = (i / 104) * Math.PI * 2 * 1.06;
		return [
			cx + Math.cos(a) * rx + Math.sin(7 * a) * 2,
			cy + Math.sin(a) * ry + Math.cos(5 * a) * 2,
		];
	});
	return (
		<polyline
			points={pts.map((pt) => pt.join(',')).join(' ')}
			pathLength="1"
			strokeDasharray="1"
			strokeDashoffset={1 - out(p)}
			stroke={color}
			strokeWidth="5"
			fill="none"
		/>
	);
}
