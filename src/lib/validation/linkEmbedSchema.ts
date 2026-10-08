import * as z from 'zod';
import {
	LINK_ADDRESS_BOOK_COMPACT_MAX_LENGTH,
	serializeAddressBookCompact
} from '#lib/helpers/linkAddressBookFormat.js';
import { canonicalJson } from '#lib/helpers/linkCanonicalJson.js';
import { getActiveProviders } from '#lib/helpers/providerStatus.js';
import { providers } from '$data/providers';
import type { Translation } from '../../i18n/i18n-types';

const RC_RE = /^([1-9]\d*)?[ymwd]$/;
const BIC_RE = /^[A-Z]{4}[A-Z]{2}[A-Z0-9]{2}([A-Z0-9]{3})?$/i;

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

/** Runtime messages from `t()`; widened from generated types (e.g. `{max}` templates). */
export type LinkEmbedValidationMessages = Record<
	keyof Translation['content']['generatorPage']['validation'],
	string
>;

function isIpHostname(hostname: string): boolean {
	return (
		hostname === 'localhost' ||
		hostname === '::1' ||
		/^\d{1,3}(?:\.\d{1,3}){3}$/.test(hostname) ||
		hostname.includes(':')
	);
}

function checkOptionalUrl(
	s: string | undefined,
	schemeMsg: string,
	invalidMsg: string,
	ctx: z.RefinementCtx,
	path: (string | number)[],
	options?: {
		allowHttpLocalhost?: boolean;
		allowIpfs?: boolean;
	}
) {
	if (!s?.trim()) return;
	const raw = s.trim();
	try {
		const u = new URL(raw);
		if (u.protocol === 'https:') {
			if (!isIpHostname(u.hostname)) return;
			ctx.addIssue({
				code: 'custom',
				path,
				message: schemeMsg
			});
			return;
		}
		if (options?.allowHttpLocalhost && u.protocol === 'http:') {
			if (u.hostname === 'localhost' || u.hostname === '127.0.0.1') return;
		}
		if (options?.allowIpfs && u.protocol === 'ipfs:') return;
		ctx.addIssue({
			code: 'custom',
			path,
			message: schemeMsg
		});
	} catch {
		ctx.addIssue({ code: 'custom', path, message: invalidMsg });
	}
}

/** Zod schema for the generator form; messages come from the active locale. */
export function createLinkEmbedFormSchema(m: LinkEmbedValidationMessages) {
	const addressBookRowSchema = z.object({
		providerId: z
			.string()
			.trim()
			.min(1, m.providerRequired)
			.refine((s) => !s.includes(':'), m.providerIdNoColon),
		receiver: z
			.string()
			.trim()
			.min(1, m.receiverRequired)
			.refine((s) => !s.includes(','), m.receiverNoComma)
	});

	return z
		.object({
			addressBookRows: z.array(addressBookRowSchema).min(1, m.addressBookMin),
			currency: z
				.string()
				.trim()
				.min(1, m.currencyRequired)
				.transform((s) => s.toUpperCase())
				.refine((s) => /^[A-Z0-9._-]+$/.test(s), m.currencyInvalid),
			amount: z
				.string()
				.trim()
				.refine((s) => !s || /^\d+(\.\d+)?$/.test(s), m.amountInvalid)
				.transform((s) => (s === '' ? undefined : s)),
			/** Default true: forward <code>digitize=1</code> to the provider; when false, omit (provider treats as false). */
			digitize: z.boolean().default(true),
			dl: z
				.string()
				.trim()
				.transform((s) => (s === '' ? undefined : s)),
			fiat: z
				.string()
				.trim()
				.transform((s) => (s === '' ? undefined : s.toUpperCase())),
			donate: z.boolean().optional(),
			rc: z
				.string()
				.trim()
				.transform((s) => (s === '' ? undefined : s.toLowerCase()))
				.refine((s) => !s || RC_RE.test(s), m.rcInvalid),
			swap: z
				.string()
				.trim()
				.transform((s) => (s === '' ? undefined : s)),
			org: z
				.string()
				.trim()
				.transform((s) => (s === '' ? undefined : BIC_RE.test(s) ? s.toUpperCase() : s))
				.refine((s) => !s || [...s].length <= 25, m.orgTooLong),
			item: z
				.string()
				.trim()
				.transform((s) => (s === '' ? undefined : s))
				.refine((s) => !s || [...s].length <= 40, m.itemTooLong),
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
					ctx.addIssue({ code: 'custom', path: ['dl'], message: m.dlInvalid });
				} else if (n > 400) {
					const deadlineMs = n < 1e12 ? n * 1000 : n;
					if (Date.now() > deadlineMs) {
						ctx.addIssue({ code: 'custom', path: ['dl'], message: m.dlPast });
					}
				}
			}

			const dj = val.dataJson?.trim();
			if (dj) {
				let parsed: unknown;
				try {
					parsed = JSON.parse(dj) as unknown;
				} catch {
					ctx.addIssue({ code: 'custom', path: ['dataJson'], message: m.dataJsonInvalid });
					return;
				}
				if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
					ctx.addIssue({
						code: 'custom',
						path: ['dataJson'],
						message: m.dataJsonNotObject
					});
					return;
				}
				const c = canonicalJson(parsed);
				if (c.length > LINK_DATA_JSON_MAX_LENGTH) {
					ctx.addIssue({
						code: 'custom',
						path: ['dataJson'],
						message: m.dataJsonTooLong
					});
				}
			}

			checkOptionalUrl(val.photo, m.photoUrlScheme, m.photoUrlInvalid, ctx, ['photo'], {
				allowHttpLocalhost: true,
				allowIpfs: true
			});
			checkOptionalUrl(val.itemPhoto, m.itemPhotoUrlScheme, m.itemPhotoUrlInvalid, ctx, [
				'itemPhoto'
			], {
				allowHttpLocalhost: true,
				allowIpfs: true
			});
			checkOptionalUrl(val.wh, m.webhookUrlScheme, m.webhookUrlInvalid, ctx, ['wh']);

			if (val.dataJson?.trim() && !val.wh?.trim()) {
				ctx.addIssue({ code: 'custom', path: ['dataJson'], message: m.dataRequiresWh });
			}

			const activeIds = new Set(getActiveProviders(providers).map((p) => p.id));
			const seen = new Set<string>();
			const compact = serializeAddressBookCompact(val.addressBookRows);
			if (compact.length > LINK_ADDRESS_BOOK_COMPACT_MAX_LENGTH) {
				ctx.addIssue({
					code: 'custom',
					path: ['addressBookRows'],
					message: m.addressBookTooLong
				});
			}
			for (let i = 0; i < val.addressBookRows.length; i++) {
				const id = val.addressBookRows[i].providerId;
				if (!activeIds.has(id)) {
					ctx.addIssue({
						code: 'custom',
						path: ['addressBookRows', i, 'providerId'],
						message: m.providerUnknown
					});
				}
				if (seen.has(id)) {
					ctx.addIssue({
						code: 'custom',
						path: ['addressBookRows', i, 'providerId'],
						message: m.providerDuplicate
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
}

export type LinkEmbedFormSchema = ReturnType<typeof createLinkEmbedFormSchema>;
export type LinkEmbedFormInput = z.input<LinkEmbedFormSchema>;
export type LinkEmbedFormValues = z.output<LinkEmbedFormSchema>;
