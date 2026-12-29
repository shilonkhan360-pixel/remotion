import React from 'react';
import {Easing} from 'remotion';
import {family, type Face} from '../assets/library';
import type {z} from 'zod';
import {schema} from './schema.mjs';
export type Beat = z.infer<typeof schema> & {i: number; t: number; f: number};
export const {sin, cos, PI} = Math;
export const seq = (n: number) => Array.from({length: n}, (_, i) => i);
export const ease = (t: number) =>
	Easing.bezier(0.16, 0.85, 0.24, 1)(Math.max(0, Math.min(1, t)));
export const white = '#fff9e8',
	black = '#111110';
export function Text({
	font = 'manrope',
	x = 270,
	y,
	size,
	fill = black,
	w = 700,
	start = false,
	space = 0,
	children,
	...p
}: {
	font?: Face;
	x?: number;
	y: number;
	size: number;
	fill?: string;
	w?: number;
	start?: boolean;
	space?: number;
	children: React.ReactNode;
} & React.SVGProps<SVGTextElement>) {
	return (
		<text
			x={x}
			y={y}
			fill={fill}
			fontWeight={w}
			fontFamily={family(font)}
			fontSize={size}
			letterSpacing={space}
			textAnchor={start ? 'start' : 'middle'}
			{...p}
		>
			{children}
		</text>
	);
}
export const bg = (color: string) => (
	<rect width="540" height="960" fill={color} />
);
export const fit = (s: string, max: number, width = 420) =>
	Math.min(max, width / (0.62 * s.length));
export const DotScreen = ({
	color = black,
	opacity = 0.18,
}: {
	color?: string;
	opacity?: number;
}) => (
	<>
		<defs>
			<pattern
				id="dots"
				patternUnits="userSpaceOnUse"
				width="6"
				height="6"
				patternTransform="rotate(20)"
			>
				<circle cx="2" cy="2" r="1.35" fill={color} />
			</pattern>
		</defs>
		<rect width="540" height="960" fill="url(#dots)" opacity={opacity} />
	</>
);
