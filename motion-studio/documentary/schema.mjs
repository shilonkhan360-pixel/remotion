import {z} from 'zod';
import rows from './manifest.json' with {type: 'json'};
import {place, chunks} from './timing.mjs';
export const schema = z.object({
	accent: z.string().regex(/^#[0-9a-f]{6}$/i),
	titles: z.array(z.string().min(1).max(32)).length(3),
	credit: z.string().max(19).default(''),
	values: z
		.tuple([
			z.literal(4),
			...Array.from({length: 3}, () => z.number().int().min(4).max(64)),
		])
		.default([4, 16, 32, 64]),
	items: z.array(z.string().min(1).max(19)).length(3).default(['A', 'B', 'C']),
	lines: z
		.array(
			z.object({
				seconds: z.number().min(1).max(30),
				words: z
					.array(
						z.object({
							w: z.string().min(1).max(20),
							start: z.number().nonnegative(),
							end: z.number().positive(),
						}),
					)
					.min(2)
					.max(28),
			}),
		)
		.length(3),
});
export function validate(p) {
	const props = schema.parse(p);
	for (const {words, seconds} of props.lines) {
		words.forEach(({start, end}, i) => {
			if (start < (words[i - 1]?.end ?? 0) || end <= start || end > seconds)
				throw Error('Invalid word interval');
		});
		if (
			chunks(words).some((group) => group.map((w) => w.w).join(' ').length > 35)
		)
			throw Error('Caption too long');
	}
	return props;
}
export const catalog = rows.map(({id, tags, fonts, phrases, ...p}) => ({
	id,
	tags,
	fonts,
	props: validate({
		...p,
		lines: phrases.map((text, k) => {
			const tokens = text.split(' '),
				seconds = [3, 3.5, 3.5][k];
			return {
				seconds,
				words: tokens.map((w, i) => ({
					w,
					start: (seconds * i) / tokens.length,
					end: (seconds * (i + 1)) / tokens.length,
				})),
			};
		}),
	}),
}));
export const duration = (p) =>
	place(validate(p).lines).reduce((n, s) => n + s.frames, 0);
