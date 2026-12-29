import React, {createElement} from 'react';
import {cancelRender, continueRender, delayRender, staticFile} from 'remotion';
import fonts from './fonts.json';
import icons from './icons.json';

export type Face = keyof typeof fonts;
export type Mark = keyof typeof icons;
const pending = new Map<string, Promise<FontFace>>();
export const family = (key: Face) =>
	'"Studio-' + key + '", ' + fonts[key].fallback;

export function loadFaces(keys: Face[]) {
	const handle = delayRender('Load selected local fonts');
	const jobs = [...new Set(keys)].map(async (key) => {
		if (!fonts[key]) throw Error('Unknown local face: ' + key);
		if (!pending.has(key)) {
			const {
				weights: [min, max],
				file,
			} = fonts[key];
			const face = new FontFace(
				'Studio-' + key,
				'url("' + staticFile(file) + '")',
				{weight: min === max ? String(min) : min + ' ' + max},
			);
			pending.set(
				key,
				face.load().then((loaded) => {
					document.fonts.add(loaded);
					return loaded;
				}),
			);
		}
		return pending.get(key);
	});
	return Promise.all(jobs)
		.then(() => continueRender(handle))
		.catch(cancelRender);
}

export function Icon({
	name,
	size = 48,
	stroke = 2,
	tone = 0.24,
	label,
}: {
	name: Mark;
	size?: number;
	stroke?: number;
	tone?: number;
	label?: string;
}) {
	const {viewBox, nodes, style} = icons[name];
	const outline = style === 'outline';
	return (
		<svg
			width={size}
			height={size}
			viewBox={viewBox}
			role={label ? 'img' : undefined}
			aria-label={label}
			aria-hidden={!label}
			fill={outline ? 'none' : 'currentColor'}
			stroke={outline ? 'currentColor' : 'none'}
			strokeWidth={outline ? stroke : undefined}
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			{nodes.map(([tag, attributes], i) => {
				if (typeof tag !== 'string' || typeof attributes === 'string')
					throw Error('Invalid SVG geometry');
				const props: Record<string, string | number> = {...attributes};
				if (style === 'duotone' && props.opacity !== undefined)
					props.opacity = tone;
				return createElement(tag, {...props, key: i});
			})}
		</svg>
	);
}
