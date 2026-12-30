import React from 'react';
import {T, bg, fit, list, paper, ink, red, out, clamp} from './base';
import {
	MaskTitle,
	Bento,
	ShareRing,
	RollNumber,
	DrawAxis,
	ValueBars,
} from './layout';
import {PaperFilm, BoardCamera, Route, PencilArrow} from './archive';
import {
	Embers,
	DriftField,
	FocusCamera,
	CanvasDust,
	QuotePush,
	SketchHalo,
} from './cinema';
import {MarkerPhrase, InkPhrase} from './captions';
import {SeedSpiral, countKeys, envelope} from './scale';
import {rankSchedule, Countdown} from './ranking';
import {chunks, cue} from './timing.mjs';
import {Icon} from '../assets/library';
const {sin, cos, PI} = Math;

function File({x, y, angle, date, stamp}) {
	return (
		<g transform={`translate(${x} ${y}) rotate(${angle})`}>
			<rect width="217" height="282" fill="#0004" x="7" y="8" />
			<rect width="217" height="282" fill={paper} />
			<T x={18} start y={38} size={24} face="lora">
				{date}
			</T>
			<path d="M18 51H197" stroke={ink} strokeWidth="3" />
			{list(7).map((i) => (
				<rect
					key={i}
					x="19"
					y={73 + i * 15}
					width={132 + 40 * cos(i)}
					height="6"
					fill="#777462"
				/>
			))}
			<path
				d="M18 206h181M18 220h105M18 234h136"
				stroke={ink}
				strokeWidth="8"
			/>
			<g transform="translate(104 181) rotate(-15)">
				<rect
					x="-82"
					y="-24"
					width="164"
					height="48"
					stroke={red}
					strokeWidth="4"
					fill={paper}
				/>
				<T x={0} y={12} size={32} face="barlowcondensed" fill={red}>
					{stamp}
				</T>
			</g>
			<circle cx="112" r="10" fill={red} stroke="#8e301d" strokeWidth="3" />
		</g>
	);
}
export function HarborFile({k, f, t, a, title, phrase}) {
	const map = k === 1;
	return (
		<>
			{bg(map ? '#104449' : '#805034')}
			<BoardCamera
				t={t}
				keys={
					k === 0
						? [
								[152, 383, 1.25, -3],
								[242, 438, 1, 2],
							]
						: map
							? [
									[227, 492, 1.15, 0],
									[279, 439, 1, 0],
								]
							: [
									[320, 450, 1.15, 2],
									[296, 432, 0.91, -3],
								]
				}
			>
				{map ? (
					<>
						<path
							d="M-120 181L169 197L155 304L79 335L90 392L-60 506ZM651 192L407 234L349 315L434 346L336 407L327 519L473 622L631 694ZM-96 484L106 491L156 545L261 589L233 861L-146 902"
							fill="#d6d2a6"
						/>
						{list(17).map((i) => (
							<path
								key={i}
								d={`M-90 ${i * 60}h820 M${i * 60} 0v960`}
								stroke={ink}
								opacity=".31"
								fill="none"
							/>
						))}
						<Route
							d="M106 507Q214 493 235 421T408 303"
							p={t * 1.42}
							color={a}
						/>
						{[
							[106, 507, 'Dock'],
							[408, 303, 'Beacon'],
						].map(([x, y, s]) => (
							<g key={s} transform={`translate(${x} ${y})`}>
								<circle r="14" fill={red} stroke={paper} strokeWidth="4" />
								<rect x="-55" y="20" width="110" height="35" fill={ink} />
								<T x={0} y={45} size={20} fill={paper}>
									{s}
								</T>
							</g>
						))}
					</>
				) : (
					<>
						<File x={30} y={302} angle={-9} date="Pier log" stamp="04 : 10" />
						<File x={310} y={306} angle={9} date="Lamp check" stamp="04 : 12" />
						<path
							d="M141 285L421 322L200 562"
							stroke="#c9261b"
							strokeWidth="5"
							fill="none"
						/>
						{k === 2 && (
							<g
								transform={`translate(273 ${636 + 130 * (1 - out(t * 4))}) rotate(-6)`}
							>
								<rect x="-190" y="-50" width="386" height="120" fill={a} />
								<T x={0} y={30} face="anton" weight={400} size={62}>
									2 MINUTES
								</T>
							</g>
						)}
					</>
				)}
			</BoardCamera>
			<rect y="98" width="540" height="124" fill={ink} />
			<MaskTitle text={title} p={out(t * 5)} y={191} color={paper} size={81} />
			<rect x="33" y="705" width="474" height="97" fill={paper} />
			<MarkerPhrase words={phrase} f={f} color={a} />
			<PaperFilm f={f} />
			<rect x="96" y="811" width="348" height="46" fill={ink} />
			<T y={841} fill={paper} size={16} letterSpacing={2}>
				{map ? 'SCHEMATIC · FICTIONAL MAP' : 'FICTIONAL CASE STUDY'}
			</T>
		</>
	);
}

function PointCloud({frame, k, a}) {
	const ref = React.useRef<HTMLCanvasElement>(null);
	React.useLayoutEffect(() => {
		const ctx = ref.current.getContext('2d');
		ctx.setTransform(2, 0, 0, 2, 0, 0);
		ctx.clearRect(0, 0, 540, 960);
		const angle = frame * 0.024;
		const dots = list(920)
			.map((i) => {
				const u = (i * PI * 2) / 920,
					v = i * 2.39996;
				const r = 137 + 57 * cos(v);
				const x = r * cos(u),
					y = r * sin(u),
					z = 57 * sin(v);
				const X = x * cos(angle) + z * sin(angle),
					Z = z * cos(angle) - x * sin(angle);
				const tilt = [0.69, 1.3, 0.31][k] + 0.22 * sin(angle);
				const depth = Z * cos(tilt) - y * sin(tilt),
					scale = 640 / (640 - depth);
				return [
					X * scale + 270,
					438 + (y * cos(tilt) + Z * sin(tilt)) * scale,
					scale,
				];
			})
			.sort((a, b) => a[2] - b[2]);
		dots.forEach(([x, y, s], i) => {
			ctx.fillStyle = i % 12 ? a : '#fff7da';
			ctx.globalAlpha = Math.min(1, s * s * 0.64);
			ctx.beginPath();
			ctx.arc(x, y, 1.95 * s, 0, 2 * PI);
			ctx.fill();
		});
	}, [frame, k, a]);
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
export function DepthStudy({k, f, t, g, a, title, phrase}) {
	return (
		<>
			{bg('#14122c')}
			<DriftField f={g} color="#34237b" />
			<CanvasDust f={g} color={a} />
			<FocusCamera t={t}>
				<PointCloud frame={g} k={k} a={a} />
			</FocusCamera>
			<MaskTitle
				text={title}
				y={186}
				size={73}
				color={paper}
				p={out(t * 5)}
				face="spacegrotesk"
			/>
			<InkPhrase words={phrase} f={f} color={a} />
			<path d="M226 798H314" stroke={a} strokeWidth="3" />
		</>
	);
}

export function SeedLedger({k, f, t, a, title, phrase, values}) {
	const n = countKeys(t, [
		[0, 4],
		[0.52, values[3]],
		[1, values[3]],
	]);
	const opacity = envelope(0, [
		[0, 0.74],
		[0.22, 1],
		[1, 1],
	])(t);
	return (
		<>
			{bg('#f1e9d3')}
			<g opacity={opacity}>
				<T x={52} y={164} start size={fit(title, 43)} face="lora">
					{title}
				</T>
				<DrawAxis f={f} x={52} y={194} w={432} color={ink} />
				{k === 0 ? (
					<>
						<RollNumber n={values[0]} p={t * 4.3} y={229} color={ink} />
						{list(4).map((i) => (
							<g
								key={i}
								transform={`translate(${110 + i * 106} ${546 + 9 * sin(t * 6 + i)})`}
							>
								<ellipse rx="42" ry="77" transform="rotate(25)" fill={a} />
								<path d="M-24 45L24 -45" stroke={ink} strokeWidth="3" />
							</g>
						))}
					</>
				) : k === 1 ? (
					<SeedSpiral count={n} turn={t * 124} color={a} />
				) : (
					<>
						<DrawAxis f={f} x={48} y={654} w={445} color={ink} />
						<ValueBars
							values={values}
							labels={['A', 'B', 'C', 'D']}
							f={f}
							color={a}
							focus={values.indexOf(Math.max(...values))}
						/>
					</>
				)}
			</g>
			<MarkerPhrase words={phrase} f={f} color="#ffc769" />
			<T y={823} size={16} letterSpacing={2}>
				ILLUSTRATIVE COUNTS
			</T>
		</>
	);
}

export function EditOrder({k, t, g, a, title, phrase, f, scenes, items}) {
	const seconds = scenes.map((s) => s.frames / 30);
	const {current} = rankSchedule(seconds, g);
	return (
		<>
			{bg('#191b24')}
			{list(8).map((i) => (
				<path
					key={i}
					d={`M${-350 + i * 137 + t * 80} 960l360 -960`}
					stroke={a}
					opacity=".09"
					strokeWidth="60"
				/>
			))}
			<g transform={`translate(395 334) rotate(${8 - 9 * t})`}>
				<T x={0} y={0} size={337} face="anton" weight={400} fill="#ffffff21">
					{3 - current}
				</T>
			</g>
			<T start x={45} y={145} size={19} letterSpacing={4} fill={a}>
				THE EDIT LIST
			</T>
			<T
				start
				x={43}
				y={272}
				size={fit(title, 101, 431)}
				face="anton"
				fill={paper}
				weight={400}
			>
				{title}
			</T>
			<Countdown seconds={seconds} labels={items} f={g} color={a} />
			<InkPhrase words={phrase} f={f} color={a} />
		</>
	);
}

export function NightPress({k, f, t, g, a, title, phrase, scene, credit}) {
	return (
		<>
			{bg(ink)}
			<DriftField f={g} color={['#803952', '#5f3155', '#ae492c'][k]} />
			<circle
				cx={165 + 115 * k + 30 * t}
				cy={568 - 67 * k + 34 * t}
				r={150 + 40 * t}
				fill={a}
				opacity=".82"
			/>
			{list(5).map((j) => (
				<path
					key={j}
					d={
						`M-140 970V${565 + j * 62} ` +
						list(15)
							.map(
								(i) =>
									`L${-110 + i * 61 - 18 * t * j} ${570 + j * 64 + 44 * sin(j * 9 + i * 0.78)}`,
							)
							.join(' ') +
						'V970Z'
					}
					fill={['#934355', '#642e52', '#352348', '#241735', '#12152c'][j]}
				/>
			))}
			<Embers f={g} color={paper} />
			<rect width="540" height="550" fill="url(#shade)" />
			<defs>
				<linearGradient id="shade" x2="0" y2="1">
					<stop stopColor="#12152c" stopOpacity=".18" />
					<stop offset=".7" stopColor="#12152c" stopOpacity=".68" />
					<stop offset=".88" stopColor="#12152c" stopOpacity=".69" />
					<stop offset="1" stopColor="#12152c" stopOpacity="0" />
				</linearGradient>
			</defs>
			<QuotePush
				text={title}
				by={k === 2 ? credit : ''}
				f={f}
				duration={scene.frames}
			/>
			<InkPhrase words={phrase} f={f} color={a} />
		</>
	);
}

export function BriefDesk({k, t, f, a, title, phrase, scene}) {
	const clock = cue(scene, scene.words[1].w);
	const p = out((f - clock) / 16);
	const cells = [
		{
			col: 0,
			span: 2,
			y: 247,
			h: 166,
			title: 'RESEARCH NOTES',
			body: (
				<>
					<T x={20} start y={115} size={60} face="spacegrotesk">
						{[12, 6, 3][k]} ideas
					</T>
					<foreignObject x="328" y="44" width="90" height="92">
						<div style={{color: ink}}>
							<Icon name="lucide-outline-layers" size={80} />
						</div>
					</foreignObject>
				</>
			),
		},
		{
			col: 0,
			span: 1,
			y: 425,
			h: 209,
			title: 'Readiness',
			body: (
				<ShareRing
					x={104}
					y={124}
					r={53}
					value={[25, 50, 100][k]}
					color="#6a4aea"
					p={out(t * 2.6)}
				/>
			),
		},
		{
			col: 1,
			span: 1,
			y: 425,
			h: 209,
			title: 'Outline',
			body: (
				<>
					{list(3).map((i) => (
						<g key={i} transform={`translate(26 ${79 + i * 44})`}>
							<circle r="9" fill={a} />
							<path
								d={`M21 0h${[138, 94, 121][i] * out(t * 3 - i * 0.21)}`}
								stroke={paper}
								strokeWidth="10"
								strokeLinecap="round"
							/>
						</g>
					))}
				</>
			),
		},
	];
	return (
		<>
			{bg('#dad5ff')}
			<MaskTitle
				text={title}
				p={out(t * 4)}
				y={182}
				face="spacegrotesk"
				size={64}
			/>
			<Bento cells={cells} f={f} color={a} />
			{k === 1 ? (
				<SketchHalo cx={151} cy={547} rx={82} ry={77} p={p} color={red} />
			) : (
				<PencilArrow
					d="M449 691Q345 726 348 647"
					end="M328 666L348 647L369 668"
					p={p}
					color={red}
				/>
			)}
			<MarkerPhrase words={phrase} f={f} color={a} />
		</>
	);
}
