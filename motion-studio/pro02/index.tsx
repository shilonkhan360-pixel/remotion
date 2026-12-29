import React from 'react';
import {Composition, registerRoot, Sequence, useCurrentFrame} from 'remotion';
import {catalog, lengthOf, schema} from './schema.mjs';
import {loadFaces} from '../assets/library';

import {HardCut, Postcard, Divide} from './print';
import {Prism, Meridian, InFigures} from './depth';
import {NineLives, SnapEdit} from './action';
const views = {
	HardCut,
	Postcard,
	Prism,
	Divide,
	NineLives,
	Meridian,
	SnapEdit,
	InFigures,
};
function Shot({row, props, i, len}) {
	const f = useCurrentFrame();
	const View = views[row.id];
	return (
		<svg width={1080} height={1920} viewBox="0 0 540 960">
			<View {...props} i={i} f={f} t={f / len} />
		</svg>
	);
}
function Film({row, props}) {
	React.useLayoutEffect(() => {
		void loadFaces(row.fonts);
	}, [row]);
	let offset = 0;
	return (
		<>
			{props.frames.map((len, i) => {
				const start = offset;
				offset += len;
				return (
					<Sequence
						key={i}
						name={props.lines[i]}
						from={start}
						durationInFrames={len}
					>
						<Shot row={row} props={props} i={i} len={len} />
					</Sequence>
				);
			})}
		</>
	);
}
const examples = catalog.map((row) => ({
	row,
	Component: (p) => <Film props={p} row={row} />,
}));
const format = {width: 1080, height: 1920, fps: 30};
registerRoot(() => (
	<>
		{examples.map(({row, Component}) => (
			<Composition
				key={row.id}
				id={row.id}
				component={Component}
				defaultProps={row.props}
				schema={schema}
				calculateMetadata={({props}) => ({
					durationInFrames: lengthOf(schema.parse(props)),
				})}
				durationInFrames={lengthOf(row.props)}
				{...format}
			/>
		))}
	</>
));
