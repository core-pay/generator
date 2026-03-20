import { json } from '@sveltejs/kit';
import type { RequestHandler } from '@sveltejs/kit';
import { canonicalJson } from '$lib/helpers/linkCanonicalJson';
import { getActiveProviders } from '$lib/helpers/providerStatus';
import { handleOptions, withCorsHeaders } from '$lib/server/apiHandler';
import { deliverWebhookWithRetries } from '$lib/server/link/webhookDeliver';
import { signLinkWebhookBody } from '$lib/server/link/webhookPayload';
import { providers } from '$data/providers';

const MAX_BODY_BYTES = 65_536;

function httpsHostnameFromProviderDataUrl(dataUrl: string): string | null {
	try {
		const u = new URL(dataUrl);
		if (u.protocol !== 'https:') return null;
		const h = u.hostname.toLowerCase();
		return h || null;
	} catch {
		return null;
	}
}

function allowedDataWebhookHosts(): Set<string> {
	const set = new Set<string>();
	for (const p of getActiveProviders(providers)) {
		if (!p.dataUrl) continue;
		const h = httpsHostnameFromProviderDataUrl(p.dataUrl);
		if (h) set.add(h);
		else
			console.warn(`[api/data] Ignoring invalid non-HTTPS dataUrl for provider ${p.id}`);
	}
	return set;
}

export const OPTIONS = handleOptions;

export const POST: RequestHandler = async (event) => {
	const raw = await event.request.text();
	if (raw.length > MAX_BODY_BYTES) {
		return withCorsHeaders(json({ error: 'Request body too large' }, { status: 413 }));
	}

	let parsed: unknown;
	try {
		parsed = JSON.parse(raw);
	} catch {
		return withCorsHeaders(json({ error: 'Invalid JSON' }, { status: 400 }));
	}

	if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
		return withCorsHeaders(json({ error: 'Body must be a JSON object' }, { status: 400 }));
	}

	const obj = parsed as Record<string, unknown>;
	const whRaw = obj.wh;

	if (whRaw === undefined || whRaw === null) {
		console.error('[api/data] Missing required field "wh"');
		return withCorsHeaders(json({ error: 'Missing required field "wh"' }, { status: 400 }));
	}

	if (typeof whRaw !== 'string' || whRaw.trim() === '') {
		console.error('[api/data] Field "wh" must be a non-empty HTTPS URL string');
		return withCorsHeaders(json({ error: 'Field "wh" must be a non-empty HTTPS URL' }, { status: 400 }));
	}

	let whUrl: URL;
	try {
		whUrl = new URL(whRaw.trim());
	} catch {
		console.error('[api/data] Invalid webhook URL');
		return withCorsHeaders(json({ error: 'Invalid webhook URL' }, { status: 400 }));
	}

	if (whUrl.protocol !== 'https:') {
		return withCorsHeaders(json({ error: 'Webhook URL must use https' }, { status: 400 }));
	}

	const whHost = whUrl.hostname.toLowerCase();
	const allowed = allowedDataWebhookHosts();

	if (allowed.size === 0) {
		return withCorsHeaders(json({ error: 'No provider data endpoints configured' }, { status: 503 }));
	}

	if (!allowed.has(whHost)) {
		return withCorsHeaders(
			json({ error: 'Webhook hostname does not match any active provider dataUrl' }, { status: 403 })
		);
	}

	const payload = { ...obj };
	delete payload.wh;

	const body = canonicalJson(payload);
	const signature = await signLinkWebhookBody(body);
	if (!signature) {
		return withCorsHeaders(
			json(
				{
					error:
						'Signing is not configured. Set PRIVATE_WEBHOOK_GPG_PRIVATE_KEY (and optional passphrase).'
				},
				{ status: 503 }
			)
		);
	}

	const webhookHref = whUrl.href;
	const bg = () => deliverWebhookWithRetries(webhookHref, body, signature, event.fetch);
	const wu = (
		event.platform as { context?: { waitUntil: (p: Promise<unknown>) => void } } | undefined
	)?.context?.waitUntil;
	if (wu) wu(bg());
	else void bg();

	return withCorsHeaders(json({ ok: true }));
};

