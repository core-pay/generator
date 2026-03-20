/// <reference types="node" />
import { randomUUID } from 'node:crypto';
import type { RequestEvent } from '@sveltejs/kit';
import { getAvailableLocales } from '$lib/helpers/i18n';
import { canonicalJson } from '$lib/helpers/linkCanonicalJson';
import { providerInactiveReason } from '$lib/helpers/providerStatus';
import { LINK_DATA_JSON_MAX_LENGTH } from '$lib/validation/linkEmbedSchema';
import { providers } from '$data/providers';
import { linkGatewayErrorResponse } from './htmlError';
import { buildWebhookBody, signLinkWebhookBody } from './webhookPayload';
import { deliverWebhookWithRetries } from './webhookDeliver';

function parseDl(dl: string | null): { expired: boolean; forward: string | null; error?: string } {
	if (dl === null || dl.trim() === '') return { expired: false, forward: null };
	const raw = dl.trim();
	const n = Number(raw);
	if (!Number.isFinite(n)) {
		return { expired: false, forward: null, error: 'Invalid dl (deadline) value.' };
	}
	if (n <= 400) {
		return { expired: false, forward: raw };
	}
	const deadlineMs = n < 1e12 ? n * 1000 : n;
	if (Date.now() > deadlineMs) {
		return { expired: true, forward: null };
	}
	return { expired: false, forward: raw };
}

const RC_RE = /^([1-9]\d*)?[ymwd]$/;

function parseOptionalUrl(label: string, value: string | null, { allowHttpLocalhost }: { allowHttpLocalhost: boolean }): string | null {
	if (value === null || value.trim() === '') return null;
	const t = value.trim();
	try {
		const u = new URL(t);
		if (u.protocol === 'https:') return t;
		if (u.protocol === 'http:') {
			if (allowHttpLocalhost && (u.hostname === 'localhost' || u.hostname === '127.0.0.1')) return t;
			throw new Error(`${label} must use https.`);
		}
		if (u.protocol === 'ipfs:') return t;
		throw new Error(`${label} must be https, ipfs, or http on localhost.`);
	} catch (e) {
		if (e instanceof Error && e.message.includes('must')) throw e;
		throw new Error(`Invalid ${label} URL.`);
	}
}

/** UI / embed language; defaults to `en` when missing or not in configured locales. */
function resolveLinkLangParam(raw: string | null): string {
	const allowed = getAvailableLocales();
	if (!raw?.trim()) return 'en';
	const t = raw.trim();
	const hit = allowed.find((c) => c.toLowerCase() === t.toLowerCase());
	return hit ?? 'en';
}

/**
 * `address` is either a legacy plain string, or a JSON object `{ [providerId]: receiver }`
 * (from the payment embed). The value for the selected `portal` is forwarded to the provider.
 */
function resolveAddressForPortal(addrRaw: string, portal: string): string {
	const t = addrRaw.trim();
	if (t.startsWith('{')) {
		let parsed: unknown;
		try {
			parsed = JSON.parse(t) as unknown;
		} catch {
			throw new Error('address must be valid JSON when it starts with "{".');
		}
		if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
			throw new Error('address JSON must be an object mapping provider id to receiver wallet or client ID.');
		}
		const rec = (parsed as Record<string, unknown>)[portal];
		if (typeof rec !== 'string' || !rec.trim()) {
			throw new Error(`No receiving address is defined for provider “${portal}”.`);
		}
		return rec.trim();
	}
	return t;
}

function validateRc(rc: string | null): string | null {
	if (rc === null || rc.trim() === '') return null;
	const t = rc.trim().toLowerCase();
	if (!RC_RE.test(t)) throw new Error('Invalid rc (recurring) format. Use y, m, w, d or e.g. 3d, 2w.');
	return t;
}

export async function processLinkGet(event: RequestEvent): Promise<Response> {
	const sp = event.url.searchParams;

	const portal = sp.get('portal')?.trim();
	if (!portal) {
		return linkGatewayErrorResponse('Invalid link', 'Missing required parameter: portal (provider id).');
	}

	const provider = providers.find((p) => p.id === portal);
	if (!provider) {
		return linkGatewayErrorResponse('Unknown provider', `No provider registered for “${portal}”.`);
	}

	const inactive = providerInactiveReason(provider);
	if (inactive === 'suspended') {
		return linkGatewayErrorResponse('Provider unavailable', 'This provider is suspended.');
	}
	if (inactive === 'expired') {
		return linkGatewayErrorResponse('Provider unavailable', 'This provider listing has expired.');
	}

	let address: string;
	let currency: string;
	let amount: string | null = null;
	let dlForward: string | null = null;
	let fiat: string | null = null;
	let donate: string | null = null;
	let rc: string | null = null;
	let swap: string | null = null;
	let org: string | null = null;
	let item: string | null = null;
	let dataStr: string | null = null;
	let photo: string | null = null;
	let itemPhoto: string | null = null;
	let wh: string | null = null;
	const langForward = resolveLinkLangParam(sp.get('lang'));

	try {
		const addrRaw = sp.get('address')?.trim();
		if (!addrRaw) throw new Error('Missing required parameter: address.');
		address = resolveAddressForPortal(addrRaw, portal);

		const cur = sp.get('currency')?.trim();
		if (!cur) throw new Error('Missing required parameter: currency.');
		currency = cur.toLowerCase();
		if (!/^[a-z0-9._-]+$/.test(currency)) throw new Error('Invalid currency.');

		const amountRaw = sp.get('amount')?.trim();
		if (amountRaw) {
			if (!/^\d+(\.\d+)?$/.test(amountRaw)) throw new Error('Invalid amount (use a decimal number, e.g. 20.15).');
			amount = amountRaw;
		}

		const dlParsed = parseDl(sp.get('dl'));
		if (dlParsed.error) throw new Error(dlParsed.error);
		if (dlParsed.expired) {
			return linkGatewayErrorResponse('Link expired', 'This payment link is past its deadline (dl).');
		}
		dlForward = dlParsed.forward;

		const fiatRaw = sp.get('fiat')?.trim();
		if (fiatRaw) fiat = fiatRaw.toLowerCase();

		const donateRaw = sp.get('donate')?.trim();
		if (donateRaw === '1' || donateRaw?.toLowerCase() === 'true') donate = '1';

		rc = validateRc(sp.get('rc'));

		const swapRaw = sp.get('swap')?.trim();
		if (swapRaw) swap = swapRaw;

		const orgRaw = sp.get('org')?.trim();
		if (orgRaw) {
			if ([...orgRaw].length > 25) throw new Error('org must be at most 25 characters.');
			org = orgRaw;
		}

		const itemRaw = sp.get('item')?.trim();
		if (itemRaw) {
			if ([...itemRaw].length > 40) throw new Error('item must be at most 40 characters.');
			item = itemRaw;
		}

		const dataRaw = sp.get('data')?.trim();
		if (dataRaw) {
			let parsed: unknown;
			try {
				parsed = JSON.parse(dataRaw) as unknown;
			} catch {
				throw new Error('Additional webhook data (data) must be valid JSON.');
			}
			if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
				throw new Error('Additional webhook data (data) must be a JSON object (not an array).');
			}
			dataStr = canonicalJson(parsed);
			if (dataStr.length > LINK_DATA_JSON_MAX_LENGTH) {
				throw new Error(
					`Additional webhook data (data) exceeds ${LINK_DATA_JSON_MAX_LENGTH} characters after canonical minified JSON.`
				);
			}
		}

		photo = parseOptionalUrl('photo', sp.get('photo'), { allowHttpLocalhost: true });
		itemPhoto = parseOptionalUrl('item-photo', sp.get('item-photo'), { allowHttpLocalhost: true });

		wh = parseOptionalUrl('wh', sp.get('wh'), { allowHttpLocalhost: true });
	} catch (e) {
		const msg = e instanceof Error ? e.message : 'Invalid request.';
		return linkGatewayErrorResponse('Invalid link', msg);
	}

	const targetBase = provider.paymentUrl?.trim() || provider.url.trim();
	let out: URL;
	try {
		out = new URL(targetBase);
	} catch {
		return linkGatewayErrorResponse('Configuration error', 'Provider payment URL is invalid.');
	}

	out.searchParams.set('address', address);
	out.searchParams.set('currency', currency);
	out.searchParams.set('lang', langForward);
	if (amount) out.searchParams.set('amount', amount);
	if (dlForward) out.searchParams.set('dl', dlForward);
	if (fiat) out.searchParams.set('fiat', fiat);
	if (donate) out.searchParams.set('donate', donate);
	if (rc) out.searchParams.set('rc', rc);
	if (swap) out.searchParams.set('swap', swap);
	if (org) out.searchParams.set('org', org);
	if (item) out.searchParams.set('item', item);
	if (dataStr) out.searchParams.set('data', dataStr);
	if (photo) out.searchParams.set('photo', photo);
	if (itemPhoto) out.searchParams.set('item-photo', itemPhoto);

	if (provider.refId?.trim()) {
		const extra = new URLSearchParams(provider.refId.trim());
		for (const [k, v] of extra.entries()) {
			out.searchParams.set(k, v);
		}
	}

	const paymentId = randomUUID().replace(/-/g, '');
	out.searchParams.set('payment-id', paymentId);

	const redirectUrl = out.toString();

	if (wh) {
		const body = buildWebhookBody(paymentId, provider.id);
		const signature = await signLinkWebhookBody(body);
		if (!signature) {
			return linkGatewayErrorResponse(
				'Configuration error',
				'Webhook URL was set but signing is not configured. Set PRIVATE_WEBHOOK_GPG_PRIVATE_KEY (OpenPGP armored key, same as coreport).'
			);
		}

		const bg = () => deliverWebhookWithRetries(wh, body, signature, event.fetch);
		const wu = (
			event.platform as { context?: { waitUntil: (p: Promise<unknown>) => void } } | undefined
		)?.context?.waitUntil;
		if (wu) wu(bg());
		else void bg();
	}

	return new Response(null, {
		status: 302,
		headers: {
			Location: redirectUrl,
			'Cache-Control': 'no-store'
		}
	});
}
