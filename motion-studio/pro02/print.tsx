import React from 'react';
import {
	type Beat,
	Text,
	seq,
	sin,
	cos,
	PI,
	ease,
	bg,
	white,
	black,
	fit,
	DotScreen,
} from './design';
export function HardCut({i, t, accent: a, lines: l, detail: d, brand}: Beat) {
	const paper = [black, a, white][i],
		ink = [white, black, black][i],
		s = l[i];
	const reveal = ease(t * 4);
	const y = [466, 640, 515][i];
	return (
		<>
			{bg(paper)}
			<g
				transform={`translate(${[470, 55, 416][i]} ${[672, 116, 242][i]}) rotate(${t * 83 + i * 31})`}
			>
				{seq(9).map((k) => (
					<rect
						key={k}
						x="-24"
						y="-259"
						width="48"
						height="518"
						transform={`rotate(${20 * k})`}
						fill={i === 1 ? black : a}
					/>
				))}
			</g>
			{i === 1 && (
				<g transform={`translate(${190 + 80 * t} 236)`}>
					<circle r="84" fill={white} />
					<path
						d="M-51 0H49M-2 -49L49 0L-2 49"
						stroke={black}
						strokeWidth="16"
						fill="none"
					/>
				</g>
			)}
			<defs>
				<clipPath id="slot">
					<rect y={y - 320} width="540" height="329" />
				</clipPath>
			</defs>
			<g clipPath="url(#slot)">
				<Text
					font="anton"
					y={y + (1 - reveal) * 196}
					size={Math.min(300, 884 / s.length)}
					w={400}
					fill={ink}
					space={-5}
					textLength={412 + 18 * t}
					lengthAdjust="spacingAndGlyphs"
				>
					{s}
				</Text>
			</g>
			<g
				transform={`translate(${i === 1 ? 120 : 44} ${y + 36}) rotate(${i === 0 ? -5 : 0})`}
			>
				<rect width="352" height="62" fill={i === 0 ? a : black} />
				<Text
					x={176}
					y={42}
					fill={i === 0 ? black : white}
					size={fit(d[i], 30, 309)}
					w={800}
				>
					{d[i]}
				</Text>
			</g>
			{i === 2 && (
				<Text y={749} size={40} space={4}>
					{brand}
				</Text>
			)}
			{seq(12).map((n) => (
				<rect
					key={n}
					x={-40 + ((n * 82 + t * 160) % 990)}
					y={852}
					width={46}
					height={144}
					transform="skewX(-19)"
					fill={ink}
				/>
			))}
			<rect
				y={960 - 1000 * ease((t - 0.78) / 0.22)}
				width="540"
				height="1000"
				fill={i === 0 ? a : black}
				opacity={i === 2 ? 0 : 1}
			/>
		</>
	);
}
function Coast({i, t, a}: {i: number; t: number; a: string}) {
	return (
		<g clipPath="url(#coast)">
			<rect width="494" height="575" fill={i === 2 ? '#f7b073' : '#8ec2c0'} />
			<circle
				cx={350 - 110 * i + 20 * t}
				cy={140 + 65 * i + 26 * t}
				r="102"
				fill={i === 2 ? white : a}
			/>
			<path d="M0 286Q122 255 180 272T494 262V580H0" fill="#145267" />
			{seq(25).map((k) => (
				<path
					key={k}
					d={`M${210 + 80 * cos(k * 8 + t * 3)} ${288 + 11 * k}h${40 + 32 * sin(k)}`}
					stroke="#a6ddd4"
					strokeWidth="3"
					opacity=".72"
				/>
			))}
			<g transform={`translate(${-60 * t} 0)`}>
				<path d="M-50 173L113 188L206 286L261 447L313 581H-50" fill="#b44732" />
				{seq(14).map((k) => (
					<g
						key={k}
						transform={`translate(${(k % 3) * 52 + Math.floor(k / 3) * 26 - 50} ${113 + 66 * Math.floor(k / 3) + 28 * sin(k)})`}
					>
						<rect width="57" height="94" fill={k % 2 ? '#f7cd88' : white} />
						<path d="M-6 0L28 -21L63 0" fill="#c53f23" />
						{[8, 32].map((x) => (
							<rect
								key={x}
								x={x}
								y="14"
								width="13"
								height="23"
								fill="#153e41"
							/>
						))}
					</g>
				))}
			</g>
			<g transform={`translate(${402 - 54 * t} ${412 + 6 * sin(t * 9)})`}>
				<path
					d="M-44 0H42L25 15H-21ZM-3 -8V-115L-50 -8M5 -8V-91L42 -8"
					fill={white}
				/>
			</g>
			<DotScreen opacity={0.12} />
		</g>
	);
}
export function Postcard({i, t, accent: a, lines: l, detail: d, brand}: Beat) {
	const green = '#123c3b';
	return (
		<>
			{bg('#f5ecd8')}
			<DotScreen color="#6c5528" opacity={0.055} />
			<defs>
				<clipPath id="coast">
					<rect width="494" height="575" rx={i === 1 ? 244 : 1} />
				</clipPath>
			</defs>
			<g
				transform={`translate(${[42, 120, -40][i]} ${[247, 58, 58][i]}) rotate(${[-6, 8, -3][i] + t * 3}) scale(${[1, 1.06, 1.22][i] + 0.04 * t})`}
			>
				<rect
					x="-11"
					y="-11"
					width="516"
					height="607"
					rx={i === 1 ? 250 : 0}
					fill="#fffdf5"
				/>
				<Coast i={i} t={t} a={a} />
			</g>
			{i === 1 && (
				<g transform="translate(35 430) rotate(-12)">
					<rect width="188" height="248" fill="#fffef8" />
					<rect x="11" y="12" width="166" height="195" fill={a} />
					{seq(16).map((k) => (
						<path
							key={k}
							d="M94 114L94 39A75 75 0 0 1 123 45Z"
							fill={k % 2 ? green : white}
							transform={`rotate(${k * 22.5 + t * 60} 94 114)`}
						/>
					))}
				</g>
			)}
			<g
				transform={`translate(${[22, 14, 0][i]} ${[83, 654, 602][i] + (1 - ease(t * 3)) * 32})`}
			>
				<rect width="514" height="184" fill="#f5ecd8" />
				<Text
					font="bodonimoda"
					x={29}
					start
					y={104}
					fill={green}
					w={600}
					size={fit(l[i], 109, 443)}
					space={-3}
				>
					{l[i]}
				</Text>
				<path d="M32 128H463" stroke={green} />
				<Text x={34} start y={162} size={fit(d[i], 22, 415)} fill={green}>
					{d[i]}
				</Text>
			</g>
			<g
				transform={`translate(${i === 1 ? 108 : 418} ${i === 0 ? 702 : 201}) rotate(${-22 + 8 * t})`}
			>
				<circle r="62" fill={a} />
				<circle
					r="55"
					fill="none"
					stroke={white}
					strokeDasharray="2 4"
					strokeWidth="3"
				/>
				<Text x={0} y={7} size={fit(brand, 19, 93)} fill={white} space={1}>
					{brand}
				</Text>
			</g>
		</>
	);
}
export function Divide({i, t, accent: a, lines: l, detail: d, brand}: Beat) {
	const phase = i === 0 ? 0 : i === 1 ? ease(Math.max(0, (t - 0.26) * 1.5)) : 1;
	const seam = 590 - 385 * phase;
	return (
		<>
			{bg(a)}
			<path d={`M0 0H540V${seam - 41}L0 ${seam + 41}Z`} fill="#f55031" />
			<Text
				font="leaguespartan"
				y={i === 2 ? 164 : 198}
				size={fit(l[i], 101, 445)}
				space={-3}
			>
				{l[i]}
			</Text>
			{seq(6).map((k) => {
				const p = i === 1 ? ease((t - k * 0.11) * 2.18) : phase;
				const x =
					(1 - p) * (264 + 137 * sin(k * 4 + t)) + p * (154 + 230 * (k % 2));
				const y =
					(1 - p) * (430 + 93 * cos(k * 6.8 + t * 2)) +
					p * (312 + 137 * Math.floor(k / 2));
				return (
					<g
						key={k}
						transform={`translate(${x} ${y}) rotate(${(1 - p) * 38 * sin(k * 51 + t)})`}
					>
						<rect
							x="-91"
							y="-49"
							width="191"
							height="107"
							rx="10"
							fill={black}
						/>
						<rect
							x="-96"
							y="-55"
							width="191"
							height="107"
							rx="10"
							fill={k % 2 ? white : '#fff27e'}
							stroke={black}
							strokeWidth="3"
						/>
						<circle
							cx="-64"
							cy="-21"
							r="12"
							fill={p > 0.78 ? black : 'none'}
							stroke={black}
							strokeWidth="3"
						/>
						<path
							d="M-72 -22l6 6 12 -13"
							stroke={white}
							strokeWidth="4"
							fill="none"
							opacity={p}
						/>
						<Text x={-36} start y={-13} size={21}>
							{['Draft', 'Review', 'Record', 'Edit', 'Export', 'Send'][k]}
						</Text>
						<path d="M-75 17H55" stroke={black} opacity=".29" strokeWidth="5" />
					</g>
				);
			})}
			<g
				transform={`translate(${400 - 220 * phase} ${seam - 20})`}
				opacity={i === 2 ? 0 : 1 - phase}
			>
				<circle r="52" fill={black} />
				<path
					d="M0 26V-25M-23 -4L0 -27L23 -4"
					stroke={white}
					strokeWidth="8"
					fill="none"
				/>
			</g>
			<Text x={56} start y={745} size={fit(d[i], 40, 419)} w={800}>
				{d[i]}
			</Text>
			{i === 2 && (
				<Text x={57} start y={793} size={22} space={4}>
					{brand}
				</Text>
			)}
		</>
	);
}
