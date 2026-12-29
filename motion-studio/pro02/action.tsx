import React from 'react';
import {Icon, type Mark} from '../assets/library';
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
const dark = '#201930';
function Cookie({x, y, r}: {x: number; y: number; r: number}) {
	return (
		<g
			transform={`translate(${x} ${y}) rotate(${r})`}
			stroke={dark}
			strokeWidth="6"
		>
			<circle r="55" fill="#c87837" />
			<circle cy="-7" r="51" fill="#ffb34a" />
			{seq(7).map((k) => (
				<circle
					key={k}
					cx={32 * sin(k * 5)}
					cy={-7 + 34 * cos(k * 3)}
					r={k % 2 ? 5 : 8}
					fill={dark}
				/>
			))}
		</g>
	);
}
export function NineLives({i, t, accent: a, lines: l, detail: d}: Beat) {
	const jump = sin(PI * t),
		fur = '#ff733d',
		cx = i === 0 ? 183 : i === 1 ? 114 + t * 200 : 270,
		cy = i === 1 ? 646 - jump * 140 : 552 + sin(t * 9) * 7;
	return (
		<>
			{bg([a, '#64dace', '#fb5974'][i])}
			{seq(18).map((k) => (
				<path
					key={k}
					d="M0 0L-57 -780H57Z"
					fill={white}
					opacity=".36"
					transform={`translate(270 470) rotate(${k * 20 + t * 16})`}
				/>
			))}
			<DotScreen opacity={0.17} />
			<path d="M-23 0L560 129M-23 853L560 940" stroke={dark} strokeWidth="68" />
			<path
				d="M-23 0L560 129M-23 853L560 940"
				stroke={white}
				strokeWidth="49"
			/>
			{i === 1 &&
				seq(19).map((k) => (
					<path
						key={k}
						d={`M-20 ${k * 38 + 131}l${114 + 60 * sin(k + t * 14)} -62`}
						stroke={dark}
						strokeWidth={(k % 3) + 2}
					/>
				))}
			<g
				transform={`translate(${cx} ${cy}) rotate(${i === 1 ? 18 - 30 * t : -8 + sin(t * 7) * 4}) scale(${i === 2 ? 1.22 : 1})`}
				stroke={dark}
				strokeWidth="8"
				strokeLinejoin="round"
				strokeLinecap="round"
			>
				<path
					d={`M-60 95 Q-180 130 -159 ${-2 + 35 * sin(t * 10)}`}
					strokeWidth="36"
					fill="none"
				/>
				<path
					d={`M-60 95 Q-180 130 -159 ${-2 + 35 * sin(t * 10)}`}
					strokeWidth="20"
					stroke={fur}
					fill="none"
				/>
				<ellipse cy="85" rx="87" ry="111" fill={fur} />
				<ellipse cy="90" rx="55" ry="77" fill={white} stroke="none" />
				{[-1, 1].map((k) => (
					<g key={k} transform={`scale(${k} 1)`}>
						<path
							d={`M61 49Q119 87 ${i === 2 ? 55 : 135} ${i === 2 ? 60 : i === 1 ? -72 : 27 + 26 * sin(8 * t)}`}
							strokeWidth="46"
							fill="none"
						/>
						<path
							d={`M61 49Q119 87 ${i === 2 ? 55 : 135} ${i === 2 ? 60 : i === 1 ? -72 : 27 + 26 * sin(8 * t)}`}
							strokeWidth="30"
							stroke={fur}
							fill="none"
						/>
					</g>
				))}
				<path
					d="M-127 -89L-121 -232L-45 -182Q0 -194 39 -178L124 -227L128 -78Q119 14 0 14Q-137 8 -127 -89Z"
					fill={fur}
				/>
				<path
					d="M-100 -178L-76 -160L-101 -140ZM102 -180L80 -161L104 -142Z"
					fill="#ffb8cf"
					strokeWidth="4"
				/>
				<path d="M-6 -183V-153M15 -180V-160M-30 -177V-159" strokeWidth="12" />
				{[-1, 1].map((k) => (
					<g key={k} transform={`scale(${k} 1)`}>
						<ellipse
							cx="51"
							cy="-103"
							rx="40"
							ry="46"
							fill={white}
							strokeWidth="6"
						/>
						{i === 2 ? (
							<path d="M26 -99Q52 -141 74 -99" fill="none" />
						) : (
							<>
								<ellipse
									cx={52 + 13 * k}
									cy="-115"
									rx="17"
									ry="24"
									fill={dark}
								/>
								<circle
									cx={47 + 13 * k}
									cy="-125"
									r="6"
									fill={white}
									stroke="none"
								/>
							</>
						)}
						<path d="M95 -47l55 -7M96 -29l51 16" strokeWidth="5" />
					</g>
				))}
				<path d="M-12 -64H12L0 -53Z" fill={dark} />
				<path d="M-21 -39Q0 -4 22 -39" fill={i === 2 ? '#ff7990' : dark} />
				<path d="M-66 11Q0 39 68 11" stroke="#3849dc" strokeWidth="18" />
				{i === 2 && <Cookie x={0} y={65} r={t * 22} />}
			</g>
			{i < 2 && (
				<Cookie
					x={i === 0 ? 399 : 440 + 12 * t}
					y={i === 0 ? 322 + 46 * sin(t * 5) : 328 + 249 * t}
					r={t * 300}
				/>
			)}
			<g
				transform={`translate(270 235) rotate(${i === 1 ? 7 : -7}) scale(${0.74 + 0.26 * ease(t * 4)})`}
			>
				{[11, 0].map((offset) => (
					<Text
						key={offset}
						font="barlowcondensed"
						x={offset}
						y={offset}
						size={fit(l[i], 121, 447)}
						stroke={dark}
						strokeWidth="14"
						paintOrder="stroke"
						fill={offset ? dark : white}
					>
						{l[i]}
					</Text>
				))}
			</g>
			<g transform="translate(62 730) rotate(-2)">
				<rect
					width="412"
					height="63"
					fill={white}
					stroke={dark}
					strokeWidth="6"
				/>
				<Text x={206} y={43} size={fit(d[i], 30, 370)} w={800}>
					{d[i]}
				</Text>
			</g>
		</>
	);
}
function MarkAt({
	name,
	x,
	y,
	color,
}: {
	name: Mark;
	x: number;
	y: number;
	color: string;
}) {
	return (
		<foreignObject x={x} y={y} width="40" height="40">
			<div style={{color}}>
				<Icon name={name} size={34} />
			</div>
		</foreignObject>
	);
}
export function SnapEdit({i, t, accent: a, lines: l, detail: d, brand}: Beat) {
	const press = ease((t - 0.31) * 7),
		cut = i === 0 ? 0 : i === 1 ? ease((t - 0.45) * 3) : 1;
	const x =
		i === 0
			? 153 + 183 * ease(t * 1.6)
			: i === 1
				? 400 - 47 * press
				: 110 + 320 * t;
	const y = i === 0 ? 444 : i === 1 ? 604 : 502;
	return (
		<>
			{bg('#e7e5ff')}
			{seq(17).map((n) => (
				<circle
					key={n}
					cx="494"
					cy="178"
					r={26 * n + t * 23}
					stroke={a}
					fill="none"
					opacity=".14"
				/>
			))}
			<Text
				font="inter"
				x={45}
				start
				y={205}
				size={fit(l[i], 85, 451)}
				fill="#161438"
				space={-3}
				w={800}
			>
				{l[i]}
			</Text>
			<g
				transform={`translate(270 440) scale(${[1.01, 1.15, 0.92][i] + 0.045 * sin(t * 5)}) translate(-270 -440)`}
			>
				<rect x="6" y="280" width="528" height="374" rx="35" fill="#b7aef3" />
				<rect x="6" y="267" width="528" height="372" rx="35" fill="white" />
				<MarkAt x={76} y={293} name="lucide-outline-mic" color={a} />
				<Text x={116} start y={319} size={21} fill="#181635">
					Voice take
				</Text>
				<Text x={374} y={319} size={18} fill={a}>
					{cut > 0.8 ? '00:06' : '00:08'}
				</Text>
				{seq(38).map((k) => (
					<path
						key={k}
						d={`M${32 + k * 13} 350v${k % 4 ? 6 : 13}`}
						stroke="#9d96b8"
						strokeWidth="2"
					/>
				))}
				<rect x="29" y="375" width="482" height="138" rx="15" fill="#eeeaff" />
				{seq(72).map((k) => {
					const h = 12 + 89 * Math.abs(cos(k * 4.3) * sin(k * 0.29));
					return (
						<rect
							key={k}
							x={38 + k * 4.66 + (k >= 36 ? 128 * (1 - cut) : 0) + 64 * cut}
							y={444 - h / 2}
							rx="2"
							width="3.45"
							height={h}
							fill={a}
						/>
					);
				})}
				<rect
					x={206 + 64 * cut}
					y="369"
					width={128 * (1 - cut) * (i === 0 ? ease(t * 2) : 1)}
					height="151"
					rx="9"
					fill="#fc4b7440"
					stroke="#fa487a"
					strokeWidth="3"
					opacity={1 - cut}
				/>
				{i === 2 && (
					<path d={`M${x} 362v162`} stroke="#ff4364" strokeWidth="5" />
				)}
				<g
					transform={`translate(270 573) scale(${1 - (i === 1 ? 0.1 * sin(PI * press) : 0)})`}
				>
					<rect x="-106" y="-34" width="212" height="66" rx="17" fill={a} />
					<Text x={0} y={8} size={24} fill="white">
						{cut > 0.8 ? 'Playing…' : 'Trim silence'}
					</Text>
				</g>
			</g>
			{i < 2 && (
				<g transform={`translate(${x} ${y})`}>
					<circle
						r={i === 1 ? 54 * press : 0}
						stroke={a}
						strokeWidth="4"
						opacity={1 - press}
						fill="none"
					/>
					<path
						d="M0 0L13 72L30 52L48 84L62 75L43 43L68 39Z"
						fill="#1b163e"
						stroke="white"
						strokeWidth="4"
					/>
				</g>
			)}
			<Text y={765} size={fit(d[i], 34, 438)} fill="#161438">
				{d[i]}
			</Text>
			{i === 2 && (
				<Text y={812} size={19} fill={a} space={4}>
					{brand}
				</Text>
			)}
		</>
	);
}
