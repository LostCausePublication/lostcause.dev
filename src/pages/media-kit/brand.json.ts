import type { APIRoute } from 'astro';
import { brandDocument } from '../../lib/brand';

export const GET: APIRoute = () => {
	return new Response(`${JSON.stringify(brandDocument(), null, 2)}\n`, {
		headers: { 'Content-Type': 'application/json; charset=utf-8' },
	});
};
