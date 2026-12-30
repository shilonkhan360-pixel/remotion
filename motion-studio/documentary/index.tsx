import React from 'react';
import {
	AbsoluteFill,
	Composition,
	registerRoot,
	Sequence,
	useCurrentFrame,
} from 'remotion';
import {loadFaces} from '../assets/library';
import {place, chunks} from './timing.mjs';
import {catalog, duration, schema} from './schema.mjs';
import * as stories from './stories';
function Beat({row, props, scene, scenes, k}) {
	const f = useCurrentFrame(),
		t = f / scene.frames;
	const groups = chunks(scene.words),
		phrase =
			groups.filter((group) => group[0].start <= f / 30).at(-1) ?? groups[0];
	const View = stories[row.id];
	return (
		<svg width="1080" height="1920" viewBox="0 0 540 960">
			<View
				{...props}
				f={f}
				g={scene.from + f}
				scene={scene}
				scenes={scenes}
				phrase={phrase}
				a={props.accent}
				title={props.titles[k]}
				k={k}
				t={t}
			/>
		</svg>
	);
}
function Story({row, props}) {
	React.useLayoutEffect(() => {
		void loadFaces(row.fonts);
	}, [row]);
	const scenes = place(props.lines);
	return (
		<AbsoluteFill>
			{scenes.map((scene, k) => (
				<Sequence
					key={k}
					name={props.titles[k]}
					from={scene.from}
					durationInFrames={scene.frames}
				>
					<Beat {...{row, props, scene, scenes, k}} />
				</Sequence>
			))}
		</AbsoluteFill>
	);
}
const examples = catalog.map((row) => ({
	row,
	Component: (p) => <Story props={p} row={row} />,
}));
const Reel = () => (
	<>
		{catalog.map((row, i) => {
			const lines = row.props.lines.map((line) => ({
				seconds: 40 / 30,
				words: line.words.map((w) => ({
					...w,
					start: ((w.start / line.seconds) * 40) / 30,
					end: ((w.end / line.seconds) * 40) / 30,
				})),
			}));
			return (
				<Sequence
					key={row.id}
					name={row.id}
					from={120 * i}
					durationInFrames={120}
				>
					<Story row={row} props={{...row.props, lines}} />
				</Sequence>
			);
		})}
	</>
);
const format = {width: 1080, height: 1920, fps: 30};
registerRoot(() => (
	<>
		{examples.map(({row, Component}) => (
			<Composition
				key={row.id}
				id={row.id}
				component={Component}
				schema={schema}
				defaultProps={row.props}
				calculateMetadata={({props}) => ({durationInFrames: duration(props)})}
				durationInFrames={duration(row.props)}
				{...format}
			/>
		))}
		<Composition
			id="DocPreview"
			component={Reel}
			durationInFrames={720}
			{...format}
		/>
	</>
));
