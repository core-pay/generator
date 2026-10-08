import { providers } from '$data/providers';
import { getAvailableLocales } from '#lib/helpers/i18n.js';
import { parseAddressBookCompact } from '#lib/helpers/linkAddressBookFormat.js';
import { canonicalJson } from '#lib/helpers/linkCanonicalJson.js';
import { buildLinkEmbedFormHtml } from '#lib/helpers/linkEmbedSnippet.js';
import { formatPaymentEmbedButtonLabel } from '#lib/helpers/paymentButtonLabel.js';
import { getActiveProviders } from '#lib/helpers/providerStatus.js';
import {
	createLinkEmbedFormSchema,
	LINK_DATA_JSON_MAX_LENGTH,
	type LinkEmbedFormValues
} from '#lib/validation/linkEmbedSchema.js';
import type { LLType } from '#lib/helpers/i18n.js';

const localeModules = import.meta.glob<{ default: LLType }>('../../../i18n/*/index.ts');

const ALLOWED_WIDGET_PARAMS = new Set([
	'address',
	'currency',
	'lang',
	'amount',
	'digitize',
	'dl',
	'fiat',
	'donate',
	'rc',
	'swap',
	'org',
	'item',
	'product',
	'data',
	'photo',
	'item-photo',
	'itemPhoto',
	'wh',
	'portal',
	'provider',
	'theme'
]);

const validationMessages = {
	addressBookMin: 'Add at least one provider and receiver.',
	providerRequired: 'Provider is required.',
	providerIdNoColon: 'Provider id cannot include a colon.',
	receiverRequired: 'Receiver is required.',
	receiverNoComma: 'Receiver cannot include a comma.',
	currencyRequired: 'Currency is required.',
	currencyInvalid: 'Currency may contain letters, numbers, dot, underscore, and hyphen only.',
	networkRequired: 'Network is required.',
	networkInvalid: 'Network is invalid.',
	amountInvalid: 'Amount must be a positive decimal number.',
	chainInvalid: 'Chain is invalid.',
	rcInvalid: 'Recurring value must use y, m, w, d or e.g. 3d.',
	orgTooLong: 'Organization must be at most 25 characters.',
	itemTooLong: 'Item must be at most 40 characters.',
	dlInvalid: 'Deadline must be a number.',
	dlPast: 'Deadline is in the past.',
	dataJsonInvalid: 'Data must be valid JSON.',
	dataJsonNotObject: 'Data must be a JSON object.',
	dataJsonTooLong: `Data JSON is too long. Maximum ${LINK_DATA_JSON_MAX_LENGTH} characters.`,
	dataRequiresWh: 'Data requires a webhook URL.',
	photoUrlScheme: 'Photo must be https, ipfs, or http on localhost.',
	photoUrlInvalid: 'Photo URL is invalid.',
	itemPhotoUrlScheme: 'Item photo must be https, ipfs, or http on localhost.',
	itemPhotoUrlInvalid: 'Item photo URL is invalid.',
	webhookUrlScheme: 'Webhook URL must be https.',
	webhookUrlInvalid: 'Webhook URL is invalid.',
	addressBookTooLong: 'Address book is too long.',
	providerUnknown: 'Provider is not active.',
	providerDuplicate: 'Provider is duplicated.'
};

function t(key: string, ll: LLType, vars?: Record<string, string>): string {
	let node: unknown = ll;
	for (const part of key.split('.')) {
		node = (node as Record<string, unknown> | undefined)?.[part];
	}
	if (typeof node === 'function') return String(node(vars ?? {}));
	if (typeof node === 'string') {
		return Object.entries(vars ?? {}).reduce(
			(text, [name, value]) => text.replaceAll(`{${name}}`, value),
			node
		);
	}
	return key;
}

function llIsRtl(ll: LLType): boolean {
	const rtl = (ll as Record<string, any>)?.language?.rtl;
	return typeof rtl === 'function' ? Boolean(rtl()) : Boolean(rtl);
}

async function getEmbedLL(code: string): Promise<LLType> {
	const loadDict = async (localeCode: string): Promise<LLType | null> => {
		const key = `../../../i18n/${localeCode}/index.ts`;
		const loader = localeModules[key];
		if (!loader) return null;
		try {
			const mod = await loader();
			return mod.default ?? null;
		} catch {
			return null;
		}
	};

	return (await loadDict(code)) ?? (await loadDict('en')) ?? {};
}

function resolveEmbedLang(raw: string | null): string {
	const allowed = getAvailableLocales();
	const normalized = raw?.trim();
	if (!normalized) return 'en';
	return allowed.find((code) => code.toLowerCase() === normalized.toLowerCase()) ?? 'en';
}

function booleanString(name: string, value: string | null, defaultValue = false): boolean {
	if (value === null || value.trim() === '') return defaultValue;
	const normalized = value.trim().toLowerCase();
	if (normalized === '1' || normalized === 'true' || normalized === 'yes') return true;
	if (normalized === '0' || normalized === 'false' || normalized === 'no') return false;
	throw new Error(`Invalid ${name}; use true, 1, yes, false, 0, no, or omit.`);
}

function assertAllowedParams(params: URLSearchParams): void {
	for (const key of params.keys()) {
		if (!ALLOWED_WIDGET_PARAMS.has(key)) {
			throw new Error(`Unsupported widget parameter: ${key}`);
		}
	}

	const theme = params.get('theme')?.trim().toLowerCase();
	if (theme && !['auto', 'light', 'dark'].includes(theme)) {
		throw new Error('Invalid theme; use auto, light, dark, or omit.');
	}
}

function resolvePortalParam(params: URLSearchParams): string | undefined {
	const portal = params.get('portal')?.trim();
	const provider = params.get('provider')?.trim();
	if (portal && provider && portal !== provider) {
		throw new Error('portal and provider disagree; use only one selector.');
	}
	return portal || provider || undefined;
}

function paramsToEmbedValues(params: URLSearchParams): LinkEmbedFormValues {
	assertAllowedParams(params);

	const address = params.get('address')?.trim();
	if (!address) throw new Error('Missing required parameter: address.');

	const book = parseAddressBookCompact(address);
	const addressBookRows = Object.entries(book).map(([providerId, receiver]) => ({ providerId, receiver }));
	const dataJson = params.get('data')?.trim() || undefined;
	const item = params.get('item')?.trim() || params.get('product')?.trim() || '';

	const parsed = createLinkEmbedFormSchema(validationMessages).parse({
		addressBookRows,
		currency: params.get('currency') ?? '',
		amount: params.get('amount') ?? '',
		digitize: booleanString('digitize', params.get('digitize')),
		dl: params.get('dl') ?? '',
		fiat: params.get('fiat') ?? '',
		donate: booleanString('donate', params.get('donate')),
		rc: params.get('rc') ?? '',
		swap: params.get('swap') ?? '',
		org: params.get('org') ?? '',
		item,
		dataJson: dataJson ?? '',
		photo: params.get('photo') ?? '',
		itemPhoto: params.get('item-photo') ?? params.get('itemPhoto') ?? '',
		wh: params.get('wh') ?? ''
	});

	return parsed;
}

function portalOptionsForAddress(address: string) {
	const activeProviders = getActiveProviders(providers);
	const book = parseAddressBookCompact(address);
	return Object.keys(book).map((id) => ({
		id,
		title: activeProviders.find((provider) => provider.id === id)?.title ?? id
	}));
}

export async function renderWidgetHtml(params: URLSearchParams, baseUrl: string): Promise<string> {
	const values = paramsToEmbedValues(params);
	const lang = resolveEmbedLang(params.get('lang'));
	const ll = await getEmbedLL(lang);
	const linkAction = new URL('/link', baseUrl).href;
	const portalOptions = portalOptionsForAddress(values.address);
	const portal = resolvePortalParam(params);

	if (portal && !portalOptions.some((option) => option.id === portal)) {
		throw new Error(`No receiving address is defined for provider “${portal}”.`);
	}

	return buildLinkEmbedFormHtml({
		linkAction,
		portalOptions,
		fields: {
			address: values.address,
			currency: values.currency,
			...(lang.toLowerCase() !== 'en' ? { lang } : {}),
			amount: values.amount,
			digitize: values.digitize,
			dl: values.dl,
			fiat: values.fiat,
			donate: values.donate,
			rc: values.rc,
			swap: values.swap,
			org: values.org,
			item: values.item,
			dataCanonical: values.dataJson ? canonicalJson(JSON.parse(values.dataJson)) : undefined,
			photo: values.photo,
			itemPhoto: values.itemPhoto,
			wh: values.wh
		},
		labels: {
			brandName: t('content.generatorPage.brandName', ll),
			paymentVia: t('content.generatorPage.paymentVia', ll),
			buttonLabel: formatPaymentEmbedButtonLabel({
				baseLabel: values.donate
					? t('content.generatorPage.buttonDonation', ll)
					: t('content.generatorPage.buttonPayment', ll),
				embedLocaleCode: lang,
				amount: values.amount ?? '',
				currency: values.currency,
				fiat: values.fiat ?? '',
				withReceivingCurrency: (currency) =>
					t('content.generatorPage.buttonPayWithReceiving', ll, { currency })
			})
		},
		rtl: llIsRtl(ll)
	});
}
