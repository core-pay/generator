import type { RequestHandler } from '@sveltejs/kit';
import { handleOptions, withCorsHeaders } from '#lib/server/apiHandler.js';
import { renderWidgetHtml } from '#lib/server/widget/render.js';

export const OPTIONS = handleOptions;

export const GET: RequestHandler = async ({ url }) => {
	try {
		const html = await renderWidgetHtml(url.searchParams, url.origin);
		return withCorsHeaders(
			new Response(html, {
				headers: {
					'Content-Type': 'text/html; charset=utf-8',
					'Cache-Control': 'no-store'
				}
			})
		);
	} catch (error) {
		const message = error instanceof Error && error.message ? error.message : 'Widget render failed.';
		return withCorsHeaders(
			new Response(message, {
				status: 400,
				headers: {
					'Content-Type': 'text/plain; charset=utf-8',
					'Cache-Control': 'no-store'
				}
			})
		);
	}
};
