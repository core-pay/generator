import { canonicalJson } from '#lib/helpers/linkCanonicalJson.js';
import type { LinkWebhookPendingRow } from './linkWebhookD1';

const PAYMENT_ID_HEX = /^[0-9a-f]{32}$/;

const PORTAL_KEYS = ['paymentId', 'amount', 'currency', 'status', 'addressTo', 'addressFrom', 'swap', 'transactionId'] as const;

export function normalizePortalPaymentId(raw: string): string {
	return raw.trim().replace(/-/g, '').toLowerCase();
}

export type PortalDataFields = {
	normalizedPaymentId: string;
	amount: string;
	currency: string;
	status: 'sent' | 'completed';
	addressTo: string;
	addressFrom: string;
	/** Unique settlement reference; required for a completed recurring payment. */
	transactionId?: string;
	/** Present when provider sent `swap` on POST /api/v1/data. */
	swap?: boolean;
};

export type PortalDataParse = { ok: true; fields: PortalDataFields } | { ok: false; message: string };

export function parsePortalDataObject(obj: Record<string, unknown>): PortalDataParse {
	for (const k of Object.keys(obj)) {
		if (!(PORTAL_KEYS as readonly string[]).includes(k)) {
			return { ok: false, message: `Unknown field: ${k}` };
		}
	}

	const pid = obj.paymentId;
	if (typeof pid !== 'string' || !pid.trim()) {
		return { ok: false, message: 'paymentId must be a non-empty string.' };
	}
	const normalizedPaymentId = normalizePortalPaymentId(pid);
	if (!PAYMENT_ID_HEX.test(normalizedPaymentId)) {
		return {
			ok: false,
			message: 'paymentId must be 32 lowercase hex digits (hyphen-free UUID from payment-id).'
		};
	}

	const amountRaw = obj.amount;
	let amount: string;
	if (typeof amountRaw === 'number' && Number.isFinite(amountRaw)) {
		amount = String(amountRaw);
	} else if (typeof amountRaw === 'string' && amountRaw.trim()) {
		amount = amountRaw.trim();
	} else {
		return { ok: false, message: 'amount must be a non-empty string or a finite number.' };
	}
	if (!/^\d+(\.\d+)?$/.test(amount)) {
		return { ok: false, message: 'amount must be a positive decimal (e.g. 3.14).' };
	}

	const cur = obj.currency;
	if (typeof cur !== 'string' || !cur.trim()) {
		return { ok: false, message: 'currency must be a non-empty string.' };
	}
	const currency = cur.trim().toLowerCase();
	if (!/^[a-z0-9._-]+$/.test(currency)) {
		return { ok: false, message: 'Invalid currency.' };
	}

	const st = obj.status;
	if (st !== 'sent' && st !== 'completed') {
		return { ok: false, message: 'status must be "sent" or "completed".' };
	}

	const to = obj.addressTo;
	const from = obj.addressFrom;
	if (typeof to !== 'string' || !to.trim()) {
		return { ok: false, message: 'addressTo must be a non-empty string.' };
	}
	if (typeof from !== 'string' || !from.trim()) {
		return { ok: false, message: 'addressFrom must be a non-empty string.' };
	}
	const transactionId = obj.transactionId;
	if (transactionId !== undefined && (typeof transactionId !== 'string' || !/^[A-Za-z0-9._:-]{8,128}$/.test(transactionId.trim()))) {
		return { ok: false, message: 'transactionId must be a unique 8–128 character settlement reference.' };
	}

	let swap: boolean | undefined;
	if (Object.prototype.hasOwnProperty.call(obj, 'swap')) {
		const sw = obj.swap;
		if (typeof sw !== 'boolean') {
			return { ok: false, message: 'swap must be a JSON boolean (true or false) when present.' };
		}
		swap = sw;
	}

	return {
		ok: true,
		fields: {
			normalizedPaymentId,
			amount,
			currency,
			status: st,
			addressTo: to.trim(),
			addressFrom: from.trim(),
			...(typeof transactionId === 'string' ? { transactionId: transactionId.trim() } : {}),
			...(swap !== undefined ? { swap } : {})
		}
	};
}

/** Canonical minified JSON string for signing and POST to wh. */
export function buildPortalWebhookBody(row: LinkWebhookPendingRow, f: PortalDataFields): string {
	const base: Record<string, unknown> = {
		addressFrom: f.addressFrom,
		addressTo: f.addressTo,
		amount: f.amount,
		currency: f.currency,
		paymentId: f.normalizedPaymentId,
		status: f.status,
		...(row.rc?.trim() ? { rc: row.rc.trim() } : {}),
		...(f.transactionId ? { transactionId: f.transactionId } : {}),
		...(f.swap !== undefined ? { swap: f.swap } : {})
	};

	if (row.data?.trim()) {
		const parsed = JSON.parse(row.data) as unknown;
		if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
			throw new Error('Stored webhook data is not a JSON object.');
		}
		base.customData = parsed;
	}

	return canonicalJson(base);
}
