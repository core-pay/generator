import * as z from 'zod';
import {
	LINK_ADDRESS_BOOK_COMPACT_MAX_LENGTH,
	serializeAddressBookCompact
} from '$lib/helpers/linkAddressBookFormat';
import { canonicalJson } from '$lib/helpers/linkCanonicalJson';
import { getActiveProviders } from '$lib/helpers/providerStatus';
import { providers } from '$data/providers';

const RC_RE = /^([1-9]\d*)?[ymwd]$/;

/** `rc` period letter for `/link`; empty string = not recurring in the UI. */
export type RcPeriodKey = '' | 'd' | 'm' | 'w' | 'y';

/** Builds `rc` for validation: no period → empty; no count → `d` / `m` / …; otherwise `3d`, `2w`, etc. */
export function composeRcValue(countStr: string, period: RcPeriodKey): string {
	if (!period) return '';
	const n = countStr.trim();
	if (!n) return period;
	return `${n}${period}`;
}

/** Same limit as `/link` handler (canonical minified JSON length). */
export const LINK_DATA_JSON_MAX_LENGTH = 250;

function checkOptionalUrl(s: string | undefined, label: string, ctx: z.RefinementCtx, path: (string | number)[]) {
	if (!s?.trim()) return;
	const t = s.trim();
	try {
		const u = new URL(t);
		if (u.protocol === 'https:') return;
		if (u.protocol === 'http:') {
			if (u.hostname === 'localhost' || u.hostname === '127.0.0.1') return;
		}
		if (u.protocol === 'ipfs:') return;
		ctx.addIssue({
			code: 'custom',
			path,
			message: `${label} must be https, ipfs, or http on localhost only.`
		});
	} catch {
		ctx.addIssue({ code: 'custom', path, message: `Invalid ${label} URL.` });
	}
}

const addressBookRowSchema = z.object({
	providerId: z
		.string()
		.trim()
		.min(1, 'Provider is required.')
		.refine((s) => !s.includes(':'), 'Provider id cannot contain “:”.'),
	receiver: z
		.string()
		.trim()
		.min(1, 'Receiver wallet or client ID cannot be empty.')
		.refine((s) => !s.includes(','), 'Receiver cannot contain a comma (use one row per provider).')
});

export const linkEmbedFormSchema = z
	.object({
		addressBookRows: z
			.array(addressBookRowSchema)
			.min(1, 'Add at least one provider and receiving address.'),
		currency: z
			.string()
			.trim()
			.min(1, 'Currency is required.')
			.transform((s) => s.toLowerCase())
			.refine((s) => /^[a-z0-9._-]+$/.test(s), 'Invalid currency code.'),
		amount: z
			.string()
			.trim()
			.refine((s) => !s || /^\d+(\.\d+)?$/.test(s), 'Amount must be a decimal number (e.g. 3.14).')
			.transform((s) => (s === '' ? undefined : s)),
		dl: z
			.string()
			.trim()
			.transform((s) => (s === '' ? undefined : s)),
		network: z
			.string()
			.trim()
			.refine((s) => s === '' || /^[0-9]+$/.test(s), 'Network id must be decimal digits only (e.g. 137).')
			.transform((s) => (s === '' ? undefined : s)),
		fiat: z
			.string()
			.trim()
			.transform((s) => (s === '' ? undefined : s.toLowerCase())),
		donate: z.boolean().optional(),
		rc: z
			.string()
			.trim()
			.transform((s) => (s === '' ? undefined : s.toLowerCase()))
			.refine((s) => !s || RC_RE.test(s), 'Invalid recurring pattern (e.g. y, m, 3d, 2w).'),
		swap: z
			.string()
			.trim()
			.transform((s) => (s === '' ? undefined : s)),
		org: z
			.string()
			.trim()
			.transform((s) => (s === '' ? undefined : s))
			.refine((s) => !s || [...s].length <= 25, 'Organization name must be at most 25 characters.'),
		item: z
			.string()
			.trim()
			.transform((s) => (s === '' ? undefined : s))
			.refine((s) => !s || [...s].length <= 40, 'Item must be at most 40 characters.'),
		dataJson: z
			.string()
			.optional()
			.transform((s) => (s?.trim() ? s.trim() : undefined)),
		photo: z
			.string()
			.trim()
			.transform((s) => (s === '' ? undefined : s)),
		itemPhoto: z
			.string()
			.trim()
			.transform((s) => (s === '' ? undefined : s)),
		wh: z
			.string()
			.trim()
			.transform((s) => (s === '' ? undefined : s))
	})
	.superRefine((val, ctx) => {
		if (val.dl?.trim()) {
			const raw = val.dl.trim();
			const n = Number(raw);
			if (!Number.isFinite(n)) {
				ctx.addIssue({ code: 'custom', path: ['dl'], message: 'Invalid dl (deadline) value.' });
			} else if (n > 400) {
				const deadlineMs = n < 1e12 ? n * 1000 : n;
				if (Date.now() > deadlineMs) {
					ctx.addIssue({ code: 'custom', path: ['dl'], message: 'This deadline (dl) is already in the past.' });
				}
			}
		}

		const dj = val.dataJson?.trim();
		if (dj) {
			let parsed: unknown;
			try {
				parsed = JSON.parse(dj) as unknown;
			} catch {
				ctx.addIssue({ code: 'custom', path: ['dataJson'], message: 'Additional data must be valid JSON.' });
				return;
			}
			if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
				ctx.addIssue({
					code: 'custom',
					path: ['dataJson'],
					message: 'Additional data must be a JSON object (not an array).'
				});
				return;
			}
			const c = canonicalJson(parsed);
			if (c.length > LINK_DATA_JSON_MAX_LENGTH) {
				ctx.addIssue({
					code: 'custom',
					path: ['dataJson'],
					message: `Additional data exceeds ${LINK_DATA_JSON_MAX_LENGTH} characters after canonical JSON.`
				});
			}
		}

		checkOptionalUrl(val.photo, 'Photo', ctx, ['photo']);
		checkOptionalUrl(val.itemPhoto, 'Item photo', ctx, ['itemPhoto']);
		checkOptionalUrl(val.wh, 'Webhook', ctx, ['wh']);

		const activeIds = new Set(getActiveProviders(providers).map((p) => p.id));
		const seen = new Set<string>();
		const compact = serializeAddressBookCompact(val.addressBookRows);
		if (compact.length > LINK_ADDRESS_BOOK_COMPACT_MAX_LENGTH) {
			ctx.addIssue({
				code: 'custom',
				path: ['addressBookRows'],
				message: `Receiving addresses string exceeds ${LINK_ADDRESS_BOOK_COMPACT_MAX_LENGTH} characters.`
			});
		}
		for (let i = 0; i < val.addressBookRows.length; i++) {
			const id = val.addressBookRows[i].providerId;
			if (!activeIds.has(id)) {
				ctx.addIssue({
					code: 'custom',
					path: ['addressBookRows', i, 'providerId'],
					message: 'Unknown or inactive provider.'
				});
			}
			if (seen.has(id)) {
				ctx.addIssue({
					code: 'custom',
					path: ['addressBookRows', i, 'providerId'],
					message: 'Each provider can only appear once.'
				});
			}
			seen.add(id);
		}
	})
	.transform((val) => {
		const { addressBookRows, ...rest } = val;
		const address = serializeAddressBookCompact(addressBookRows);
		return { ...rest, address };
	});

export type LinkEmbedFormInput = z.input<typeof linkEmbedFormSchema>;
export type LinkEmbedFormValues = z.output<typeof linkEmbedFormSchema>;
