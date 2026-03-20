/** Minimal HTML error page with history.back() for the /link gateway. */

function escapeHtml(s: string): string {
	return s
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;');
}

export function linkGatewayErrorResponse(title: string, message: string): Response {
	const html = `<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="utf-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
	<title>${escapeHtml(title)}</title>
	<style>
		body { font-family: system-ui, sans-serif; margin: 2rem; max-width: 36rem; line-height: 1.5; }
		button { margin-top: 1rem; padding: 0.5rem 1rem; font-size: 1rem; cursor: pointer; }
	</style>
</head>
<body>
	<h1>${escapeHtml(title)}</h1>
	<p>${escapeHtml(message)}</p>
	<button type="button" onclick="history.back()">Go back</button>
</body>
</html>`;
	return new Response(html, {
		status: 400,
		headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }
	});
}
