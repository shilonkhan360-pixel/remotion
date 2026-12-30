import React from 'react';
import {Easing} from 'remotion';
import {family, type Face} from '../assets/library';
export const ink = '#171b24',
	paper = '#faf2db',
	red = '#e24226';
export const list = (n: number) => Array.from({length: n}, (_, i) => i);
export const clamp = (x: number) => Math.min(1, Math.max(0, x));
export const out = (t: number) => Easing.bezier(0.22, 1, 0.36, 1)(clamp(t));
export const bg = (fill: string) => (
	<rect width="540" height="960" fill={fill} />
);
export const fit = (s: string, size: number, w = 412) =>
	Math.min(size, w / (s.length * 0.6));
export function T({
	x = 270,
	y,
	size,
	face = 'manrope',
	fill = ink,
	weight = 700,
	start = false,
	children,
	...attrs
}: {
	x?: number;
	y: number;
	size: number;
	face?: Face;
	fill?: string;
	weight?: number;
	start?: boolean;
	children: React.ReactNode;
} & React.SVGProps<SVGTextElement>) {
	return (
		<text
			x={x}
			y={y}
			fontFamily={family(face)}
			fontSize={size}
			fill={fill}
			fontWeight={weight}
			textAnchor={start ? 'start' : 'middle'}
			{...attrs}
		>
			{children}
		</text>
	);
}
