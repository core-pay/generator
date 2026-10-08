import type { RequestEvent } from '@sveltejs/kit';
import { getAvailableLocales } from '#lib/helpers/i18n.js';
import { parseAddressBookCompact } from '#lib/helpers/linkAddressBookFormat.js';
import { canonicalJson } from '#lib/helpers/linkCanonicalJson.js';
import { providerInactiveReason } from '#lib/helpers/providerStatus.js';
import { LINK_DATA_JSON_MAX_LENGTH } from '#lib/validation/linkEmbedSchema.js';
import { outboundQueryKey } from '#lib/helpers/outboundQueryKey.js';
import { providers, type Provider } from '$data/providers';
import { linkGatewayErrorResponse } from './htmlError';
import { getLinkWebhookD1, insertLinkWebhookPending } from './linkWebhookD1';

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
const BIC_RE = /^[A-Z]{4}[A-Z]{2}[A-Z0-9]{2}([A-Z0-9]{3})?$/i;

function isIpHostname(hostname: string): boolean {
	return (
		hostname === 'localhost' ||
		hostname === '::1' ||
		/^\d{1,3}(?:\.\d{1,3}){3}$/.test(hostname) ||
		hostname.includes(':')
	);
}

function parseOptionalUrl(label: string, value: string | null, { allowHttpLocalhost }: { allowHttpLocalhost: boolean }): string | null {
	if (value === null || value.trim() === '') return null;
	const t = value.trim();
	try {
		const u = new URL(t);
		if (u.protocol === 'https:') {
			if (!isIpHostname(u.hostname)) return t;
			throw new Error(`${label} must be a secure https website URL.`);
		}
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
 * `address` is `providerId:receiver` entries separated by commas.
 * Single entry: that provider’s receiver is used; `portal` may be omitted (if present, it must match).
 * Multiple entries: `portal` is required to choose which receiver to use.
 */
function resolveWalletAndProvider(addrRaw: string, portalParam: string | null): { wallet: string; provider: Provider } {
	const book = parseAddressBookCompact(addrRaw);
	const ids = Object.keys(book);

	if (ids.length === 1) {
		const onlyId = ids[0]!;
		const pTrim = portalParam?.trim();
		if (pTrim && pTrim !== onlyId) {
			throw new Error(
				`This link lists only one provider (“${onlyId}”). Omit the portal parameter or set portal to “${onlyId}”.`
			);
		}
		const wallet = book[onlyId]!.trim();
		const provider = providers.find((pr) => pr.id === onlyId);
		if (!provider) {
			throw new Error(`No provider registered for “${onlyId}”.`);
		}
		return { wallet, provider };
	}

	const portal = portalParam?.trim();
	if (!portal) {
		throw new Error(
			'Missing required parameter: portal (provider id). It is required when the address lists more than one provider.'
		);
	}
	const w = book[portal];
	if (typeof w !== 'string' || !w.trim()) {
		throw new Error(`No receiving address is defined for provider “${portal}”.`);
	}
	const provider = providers.find((pr) => pr.id === portal);
	if (!provider) {
		throw new Error(`No provider registered for “${portal}”.`);
	}
	return { wallet: w.trim(), provider };
}

function validateRc(rc: string | null): string | null {
	if (rc === null || rc.trim() === '') return null;
	const t = rc.trim().toLowerCase();
	if (!RC_RE.test(t)) throw new Error('Invalid rc (recurring) format. Use y, m, w, d or e.g. 3d, 2w.');
	return t;
}

/** `portal` or synonym `provider` (CorePay-only; never forwarded to the payment app). */
function resolvePortalSelector(sp: URLSearchParams): string | null {
	const portal = sp.get('portal')?.trim();
	const provider = sp.get('provider')?.trim();
	if (portal && provider && portal !== provider) {
		throw new Error(
			'portal and provider disagree; use only one selector (same provider id), or omit one.'
		);
	}
	return portal || provider || null;
}

export async function processLinkGet(event: RequestEvent): Promise<Response> {
	const sp = event.url.searchParams;

	let provider: Provider;
	let wallet: string;
	let currency: string;
	let amount: string | null = null;
	let dlForward: string | null = null;
	let fiat: string | null = null;
	let donate: string | null = null;
	let rc: string | null = null;
	let swap: string | null = null;
	let digitizeForward: string | null = null;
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
		const resolved = resolveWalletAndProvider(addrRaw, resolvePortalSelector(sp));
		provider = resolved.provider;
		wallet = resolved.wallet;

		const cur = sp.get('currency')?.trim();
		if (!cur) throw new Error('Missing required parameter: currency.');
		currency = cur.toUpperCase();
		if (!/^[A-Z0-9._-]+$/.test(currency)) throw new Error('Invalid currency.');

		const amountRaw = sp.get('amount')?.trim();
		if (amountRaw) {
			if (!/^\d+(\.\d+)?$/.test(amountRaw)) throw new Error('Invalid amount (use a decimal number, e.g. 3.14).');
			amount = amountRaw;
		}

		const dlParsed = parseDl(sp.get('dl'));
		if (dlParsed.error) throw new Error(dlParsed.error);
		if (dlParsed.expired) {
			return linkGatewayErrorResponse('Link expired', 'This payment link is past its deadline (dl).');
		}
		dlForward = dlParsed.forward;

		const fiatRaw = sp.get('fiat')?.trim();
		if (fiatRaw) fiat = fiatRaw.toUpperCase();

		const donateRaw = sp.get('donate')?.trim();
		if (donateRaw === '1' || donateRaw?.toLowerCase() === 'true') donate = '1';

		rc = validateRc(sp.get('rc'));

		const swapRaw = sp.get('swap')?.trim();
		if (swapRaw) swap = swapRaw;

		const digitizeRaw = sp.get('digitize')?.trim();
		if (digitizeRaw) {
			const d = digitizeRaw.toLowerCase();
			if (d === 'true' || d === '1' || d === 'yes') {
				digitizeForward = '1';
			} else if (d === 'false' || d === '0' || d === 'no') {
				// Omit from redirect — provider treats absent digitize as false
			} else {
				throw new Error('Invalid digitize (use true, 1, yes, false, 0, no, or omit).');
			}
		}

		const orgRaw = sp.get('org')?.trim();
		if (orgRaw) {
			if ([...orgRaw].length > 25) throw new Error('org must be at most 25 characters.');
			org = BIC_RE.test(orgRaw) ? orgRaw.toUpperCase() : orgRaw;
		}

		const itemRaw = sp.get('item')?.trim();
		if (itemRaw) {
			if ([...itemRaw].length > 40) throw new Error('item must be at most 40 characters.');
			item = itemRaw;
		}

		photo = parseOptionalUrl('photo', sp.get('photo'), { allowHttpLocalhost: true });
		itemPhoto = parseOptionalUrl('item-photo', sp.get('item-photo'), { allowHttpLocalhost: true });

		wh = parseOptionalUrl('wh', sp.get('wh'), { allowHttpLocalhost: true });

		const dataRaw = sp.get('data')?.trim();
		if (dataRaw) {
			if (!wh) {
				throw new Error('Additional webhook data (data) requires wh (webhook URL).');
			}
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
	} catch (e) {
		const msg = e instanceof Error ? e.message : 'Invalid request.';
		return linkGatewayErrorResponse('Invalid link', msg);
	}

	const inactive = providerInactiveReason(provider);
	if (inactive === 'suspended') {
		return linkGatewayErrorResponse('Provider unavailable', 'This provider is suspended.');
	}
	if (inactive === 'expired') {
		return linkGatewayErrorResponse('Provider unavailable', 'This provider listing has expired.');
	}

	const targetBase = provider.paymentUrl?.trim() || provider.url.trim();
	let out: URL;
	try {
		out = new URL(targetBase);
	} catch {
		return linkGatewayErrorResponse('Configuration error', 'Provider payment URL is invalid.');
	}

	const rk = (canonical: string) => outboundQueryKey(canonical, provider.remapKeys);

	const paymentId = globalThis.crypto.randomUUID().replace(/-/g, '').toLowerCase();
	const refTrim = provider.refCode?.trim();

	/** Resolved payee id for this provider (not the compact book from GET /link). */
	out.searchParams.set(rk('address'), wallet);
	out.searchParams.set(rk('currency'), currency);
	out.searchParams.set(rk('payment-id'), paymentId);
	if (refTrim) {
		out.searchParams.set(rk('ref-code'), refTrim);
	}
	if (langForward !== 'en') {
		out.searchParams.set(rk('lang'), langForward);
	}
	if (amount) out.searchParams.set(rk('amount'), amount);
	if (digitizeForward) out.searchParams.set(rk('digitize'), digitizeForward);
	if (dlForward) out.searchParams.set(rk('dl'), dlForward);
	if (fiat) out.searchParams.set(rk('fiat'), fiat);
	if (donate) out.searchParams.set(rk('donate'), donate);
	if (rc) out.searchParams.set(rk('rc'), rc);
	if (swap) out.searchParams.set(rk('swap'), swap);
	if (org) out.searchParams.set(rk('org'), org);
	if (item) out.searchParams.set(rk('item'), item);
	if (photo) out.searchParams.set(rk('photo'), photo);
	if (itemPhoto) out.searchParams.set(rk('item-photo'), itemPhoto);

	const redirectUrl = out.toString();

	if (wh) {
		const db = getLinkWebhookD1(event);
		if (!db) {
			return linkGatewayErrorResponse(
				'Configuration error',
				'Webhook URL was set but D1 is not available. Set env DB_BINDING_NAME to your Workers D1 binding name and bind that database in the dashboard.'
			);
		}
		const createdAtIso = new Date().toISOString();
		try {
			await insertLinkWebhookPending(db, {
				id: paymentId,
				wh,
				data: dataStr,
				providerId: provider.id,
				rc,
				createdAtIso
			});
		} catch (e) {
			console.error('[link] Failed to persist webhook registration:', e);
			return linkGatewayErrorResponse(
				'Configuration error',
				'Could not store webhook registration. Check D1 migrations and binding.'
			);
		}
	}

	return new Response(null, {
		status: 302,
		headers: {
			Location: redirectUrl,
			'Cache-Control': 'no-store'
		}
	});
}
