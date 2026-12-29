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
export function Prism({i, t, accent: a, lines: l, detail: d, brand}: Beat) {
	const cy = [535, 381, 423][i],
		cx = [347, 171, 270][i];
	return (
		<>
			{bg('#040818')}
			<defs>
				<radialGradient id="aura">
					<stop stopColor={i === 1 ? a : '#8251ff'} stopOpacity=".88" />
					<stop offset="1" stopColor="#05102c" stopOpacity="0" />
				</radialGradient>
				<linearGradient id="beam" x2="1" y2="1">
					<stop stopColor={a} />
					<stop offset=".5" stopColor="#6d4cff" />
					<stop offset="1" stopColor="#ff6ecc" />
				</linearGradient>
				<linearGradient id="glass" x2=".8" y2="1">
					<stop stopColor="#efffff" stopOpacity=".42" />
					<stop offset=".4" stopColor="#183562" stopOpacity=".14" />
					<stop offset="1" stopColor={a} stopOpacity=".25" />
				</linearGradient>
			</defs>
			<circle cx={cx} cy={cy} r="520" fill="url(#aura)" />
			{seq(94).map((k) => (
				<circle
					key={k}
					cx={270 + 265 * cos(k * 19 + t * ((k % 4) + 1) * 0.2)}
					cy={(k * 101 + t * 84) % 960}
					r={1 + (k % 3)}
					fill={k % 2 ? a : white}
					opacity={0.37 + 0.3 * sin(k + t * 6)}
				/>
			))}
			<g
				transform={`translate(${cx} ${cy}) rotate(${-26 + 42 * t}) scale(${[1.21, 1, 0.82][i] + t * 0.17})`}
			>
				{seq(34).map((k) => (
					<ellipse
						key={k}
						rx={218 - 42 * sin(k * 0.11 + t * 4)}
						ry={50 + 35 * cos(k * 0.18 + t * 4)}
						stroke="url(#beam)"
						fill="none"
						strokeWidth={k % 5 ? 1.3 : 3}
						transform={`rotate(${k * (i === 1 ? 3 : 5.3) + t * 76}) translate(${i === 0 ? 85 * sin(k + 4 * t) : 12} 0)`}
					/>
				))}
				{seq(3).map((k) => (
					<rect
						key={k}
						width="176"
						height="176"
						x={-88 + (k - 1) * (i === 2 ? 8 : 35)}
						y="-88"
						rx="39"
						fill="url(#glass)"
						stroke={a}
						strokeWidth="1.4"
						transform={`rotate(${45 + k * (i === 2 ? 0 : 19) + t * 16})`}
					/>
				))}
				<path d="M0 -64Q5 -5 64 0Q5 6 0 64Q-5 5 -64 0Q-5 -5 0 -64" fill={a} />
			</g>
			<defs>
				<linearGradient id="fade" x2="0" y2="1">
					<stop stopColor="#040818" stopOpacity="0" />
					<stop offset=".56" stopColor="#040818" />
				</linearGradient>
			</defs>
			<rect
				width="540"
				height="570"
				fill="url(#fade)"
				transform={
					i === 0 ? 'translate(0 395) scale(1 -1)' : 'translate(0 407)'
				}
			/>
			<g transform={`translate(47 ${i === 0 ? 222 : 688})`}>
				<Text
					font="spacegrotesk"
					x={0}
					start
					y={0}
					size={fit(l[i], 116, 425)}
					fill={white}
					space={-4}
				>
					{l[i]}
				</Text>
				<Text
					font="lora"
					w={500}
					x={3}
					start
					y={53}
					size={fit(d[i], 25, 436)}
					fill={white}
				>
					{d[i]}
				</Text>
			</g>
			{i === 2 && (
				<Text y={151} size={24} space={7} fill={a}>
					{brand}
				</Text>
			)}
			<rect
				width="540"
				height="3"
				y={90 + t * 775}
				fill={a}
				opacity={0.18 * sin(t * PI)}
			/>
		</>
	);
}
function Dial({accent: a, brand, t, i}: Beat) {
	return (
		<g>
			<defs>
				<linearGradient id="metal" x2=".8" y2=".58">
					<stop stopColor="#2b1b12" />
					<stop offset=".2" stopColor={a} />
					<stop offset=".32" stopColor="#fff6da" />
					<stop offset=".54" stopColor="#7b5732" />
					<stop offset=".69" stopColor="#322117" />
					<stop offset=".88" stopColor={a} />
					<stop offset="1" stopColor="#fff2c6" />
				</linearGradient>
				<radialGradient id="dial" cx=".32" cy=".23" r=".79">
					<stop stopColor="#467078" />
					<stop offset=".5" stopColor="#12323a" />
					<stop offset="1" stopColor="#020e12" />
				</radialGradient>
				<linearGradient
					id="shine"
					gradientTransform={`translate(${-1 + t * 1.9},0)`}
				>
					<stop stopColor="white" stopOpacity="0" />
					<stop offset=".45" stopColor="#fff9da" stopOpacity=".05" />
					<stop offset=".54" stopColor="white" stopOpacity=".27" />
					<stop offset=".75" stopColor="white" stopOpacity="0" />
				</linearGradient>
			</defs>
			{[-1, 1].map((n) => (
				<g key={n} transform={`scale(1 ${n})`}>
					<rect
						x="-100"
						y="122"
						width="200"
						height="580"
						fill="#211c19"
						stroke="#66482f"
						strokeWidth="3"
						rx="35"
					/>
					{seq(36).map((k) => (
						<path
							key={k}
							d={`M-95 ${191 + 13 * k}q88 10 190 0`}
							stroke="#463225"
							opacity=".7"
							fill="none"
							strokeWidth="3"
						/>
					))}
					<path
						d="M-87 197V690M87 197V690"
						stroke={a}
						strokeWidth="2"
						opacity=".52"
						strokeDasharray="6 7"
					/>
					<path
						d="M-119 221V110H119V221L97 203V147H-97V203Z"
						fill="url(#metal)"
					/>
				</g>
			))}
			<rect x="182" y="-24" width="37" height="48" rx="8" fill="url(#metal)" />
			{seq(7).map((k) => (
				<path
					key={k}
					d={`M192 ${k * 6 - 18}h26`}
					stroke="#4b351e"
					strokeWidth="2"
				/>
			))}
			<circle r="199" fill="url(#metal)" stroke={a} strokeWidth="2" />
			<circle r="183" fill="url(#dial)" stroke="#3a281d" strokeWidth="5" />
			{seq(120).map((k) => (
				<path
					key={k}
					d="M0 -172V-32"
					transform={`rotate(${k * 3})`}
					stroke="#cfebff"
					opacity=".06"
				/>
			))}
			{seq(60).map((k) => (
				<path
					key={k}
					d={k % 5 ? 'M0 -171v8' : 'M0 -170v27'}
					transform={`rotate(${k * 6})`}
					stroke={k % 5 ? a : 'url(#metal)'}
					strokeWidth={k % 5 ? 1.5 : 7}
				/>
			))}
			<Text
				font="cormorantgaramond"
				x={0}
				y={-76}
				size={fit(brand, 22, 119)}
				fill={a}
				space={2}
			>
				{brand}
			</Text>
			<circle cy="85" r="37" fill="#07191d" stroke={a} />
			{seq(12).map((k) => (
				<path
					key={k}
					d="M0 -33v5"
					stroke={a}
					transform={`translate(0 85) rotate(${k * 30})`}
				/>
			))}
			<path
				d="M0 85v-26"
				transform={`rotate(${t * 145} 0 85)`}
				stroke={a}
				strokeWidth="2"
			/>
			{[
				[-57, 100],
				[57, 144],
			].map(([ang, len]) => (
				<path
					key={ang}
					d={`M-6 14L-4 ${-len + 14}L0 ${-len}L4 ${-len + 14}L6 14Z`}
					fill="url(#metal)"
					transform={`rotate(${ang})`}
				/>
			))}
			<path
				d="M0 36V-154"
				stroke={a}
				strokeWidth="2"
				transform={`rotate(${140 + i * 18 + t * 18})`}
			/>
			<circle r="8" fill={a} />
			<circle r="182" fill="url(#shine)" />
		</g>
	);
}
export function Meridian(p: Beat) {
	const {i, t, lines, detail, accent: a} = p;
	return (
		<>
			{bg('#0b0d0c')}
			<defs>
				<radialGradient id="light">
					<stop stopColor="#845e36" />
					<stop offset="1" stopColor="#0b0d0c" />
				</radialGradient>
			</defs>
			<ellipse cx="240" cy="486" rx="488" ry="564" fill="url(#light)" />
			<g
				transform={`translate(${[342, 48, 267][i]} ${[646, 236, 378][i] + t * 28}) rotate(${[-27, 47, -78][i] + 8 * t}) scale(${[1.42, 2.22, 0.81][i] + 0.1 * t})`}
			>
				<Dial {...p} />
			</g>
			<g transform={`translate(0 ${i === 0 ? 0 : 510})`}>
				<rect
					y={i === 0 ? -62 : 86}
					width="540"
					height="372"
					fill="#0b0d0c"
					opacity={i === 0 ? 0.32 : 0.94}
				/>
				<Text
					font="cormorantgaramond"
					y={215}
					w={500}
					fill={white}
					size={fit(lines[i], 108, 483)}
				>
					{lines[i]}
				</Text>
				<Text y={264} fill={a} size={fit(detail[i], 20, 350)} space={2} w={500}>
					{detail[i]}
				</Text>
			</g>
		</>
	);
}
export function InFigures({
	i,
	t,
	accent: a,
	lines,
	values: v,
	detail,
	source,
}: Beat) {
	const max = Math.max(...v),
		last = v[5],
		rate = (last / v[0] - 1) * 100;
	const num = i === 0 ? v[0] : i === 1 ? last : rate;
	const text =
		(i === 2 && rate > 0 ? '+' : '') +
		Math.round(num * ease(t * 4.3)) +
		(i === 2 ? '%' : '');
	const y = i === 1 ? 660 : 751;
	const xy = v.map((n, k) => [
		60 + k * 81,
		y - (n / max) * (i === 1 ? 325 : 201),
	]);
	return (
		<>
			{bg(i === 2 ? a : '#f6f2e9')}
			<path d="M48 137H482" stroke={black} strokeWidth="3" />
			<Text start x={48} y={196} size={38} w={800}>
				{lines[i]}
			</Text>
			{i === 1 ? (
				<Text start x={48} y={274} size={fit(detail[i], 42)}>
					{detail[i]}
				</Text>
			) : (
				<g>
					<Text
						x={39}
						start
						y={448}
						size={Math.min(232, 785 / text.length)}
						font="anton"
						w={400}
						fill={i === 0 ? a : black}
						space={-5}
					>
						{text}
					</Text>
					<Text start x={48} y={503} size={fit(detail[i], 30)}>
						{detail[i]}
					</Text>
				</g>
			)}
			{seq(4).map((k) => (
				<path
					key={k}
					d={`M48 ${y - k * (i === 1 ? 110 : 61)}H482`}
					stroke={black}
					opacity=".25"
					strokeDasharray="3 4"
				/>
			))}
			{i === 0 ? (
				xy.map(([x], k) => (
					<rect
						key={k}
						x={x - 10}
						width="50"
						y={y - (k ? 0 : 165) * ease(t * 3)}
						height={(k ? 0 : 165) * ease(t * 3)}
						fill={k ? '#cecabd' : a}
					/>
				))
			) : (
				<>
					<path
						d={'M' + xy.map((p) => p.join(' ')).join('L')}
						fill="none"
						stroke={black}
						strokeWidth="7"
						pathLength="1"
						strokeDasharray="1"
						strokeDashoffset={i === 1 ? 1 - ease(t * 1.6) : 0}
					/>
					{xy.map(([x, vY], k) => (
						<g key={k} opacity={i === 2 ? 1 : ease((t - k * 0.092) * 7)}>
							<circle
								cx={x}
								cy={vY}
								r="10"
								fill={i === 1 ? a : white}
								stroke={black}
								strokeWidth="3"
							/>
							{i === 1 && (
								<Text x={x} y={vY - 24} size={20}>
									{v[k]}
								</Text>
							)}
						</g>
					))}
				</>
			)}
			{['J', 'F', 'M', 'A', 'M', 'J'].map((m, k) => (
				<Text key={k} x={67 + k * 81} y={y + 30} size={17}>
					{m}
				</Text>
			))}
			<Text x={48} start y={i === 1 ? 765 : 812} size={17} w={600}>
				{source}
			</Text>
		</>
	);
}
