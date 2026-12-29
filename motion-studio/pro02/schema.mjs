import {z} from 'zod';
import rows from './manifest.json' with {type: 'json'};
export const schema = z.object({
	frames: z.array(z.number().int().min(36).max(600)).length(3),
	accent: z.string().regex(/^#[0-9a-f]{6}$/i),
	brand: z.string().min(1).max(14),
	lines: z.array(z.string().min(1).max(16)).length(3),
	detail: z.array(z.string().min(1).max(32)).length(3),
	values: z
		.array(z.number().int().min(1).max(9999))
		.length(6)
		.default([1, 2, 3, 4, 5, 6]),
	source: z.string().max(36).default('Illustrative data'),
});
export const catalog = rows.map(({id, tags, use, fonts, ...input}) => ({
	id,
	tags,
	use,
	fonts,
	props: schema.parse(input),
}));
export const lengthOf = (p) => p.frames.reduce((a, b) => a + b, 0);
