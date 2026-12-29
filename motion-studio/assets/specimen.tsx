import React from 'react';
import {AbsoluteFill, Composition, registerRoot} from 'remotion';
import {family, Icon, loadFaces, type Face, type Mark} from './library';
import fonts from './fonts.json';
import icons from './icons.json';

const faces = Object.keys(fonts) as Face[];
const marks = Object.keys(icons) as Mark[];
const Sheet = () => {
	return (
		<AbsoluteFill
			style={{
				background: '#111829',
				color: '#f8f5ea',
				padding: 48,
				fontFamily: 'sans-serif',
			}}
		>
			<div style={{fontSize: 25, letterSpacing: 4, color: '#7ce1cb'}}>
				MOTION STUDIO　/　24 FAMILIES
			</div>
			<div
				style={{
					display: 'grid',
					gridTemplateColumns: 'repeat(3, 1fr)',
					marginTop: 25,
				}}
			>
				{faces.map((key) => {
					const f = fonts[key];
					const w = Math.max(f.weights[0], Math.min(f.weights[1], 600));
					return (
						<div key={key} style={{height: 110}}>
							<div style={{fontSize: 19, color: '#a4b5d2'}}>
								{f.name} · {w}
							</div>
							<div
								style={{
									fontFamily: family(key),
									fontWeight: w,
									fontSize: 42,
									lineHeight: 1.6,
								}}
							>
								{f.bengali ? 'বাংলা অক্ষর' : 'Daily motion'}
							</div>
						</div>
					);
				})}
			</div>
			{['lucide', 'phosphor', 'heroicons'].map((group) => (
				<div key={group}>
					<div
						style={{
							fontSize: 21,
							margin: '16px 0 8px',
							letterSpacing: 3,
							color: '#7ce1cb',
						}}
					>
						{group.toUpperCase()}
					</div>
					<div
						style={{
							display: 'grid',
							gridTemplateColumns: 'repeat(12, 1fr)',
							rowGap: 12,
						}}
					>
						{marks
							.filter((k) => icons[k].family === group)
							.map((k) => (
								<Icon name={k} key={k} size={46} />
							))}
					</div>
				</div>
			))}
		</AbsoluteFill>
	);
};
const Specimen = () => {
	React.useLayoutEffect(() => {
		void loadFaces(faces);
	}, []);
	return <Sheet />;
};
registerRoot(() => (
	<Composition
		id="AssetQC"
		component={Specimen}
		width={1280}
		height={1840}
		fps={30}
		durationInFrames={1}
	/>
));
