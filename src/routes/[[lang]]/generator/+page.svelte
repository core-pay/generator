<script lang="ts">
	import { browser } from '$app/env';
	import { ChevronDown, ChevronUp, Copy, Plus, Trash2 } from '@lucide/svelte';
	import ICAN from '@blockchainhub/ican';
	import { page } from '$app/state';
	import type { PageData } from './$types';
	import { canonicalJson } from '#lib/helpers/linkCanonicalJson.js';
	import { copyToClipboard } from '#lib/helpers/keys.js';
	import { buildLinkGatewayHref } from '#lib/helpers/linkGatewayQuery.js';
	import { buildLinkEmbedFormHtml, escapeHtmlAttr } from '#lib/helpers/linkEmbedSnippet.js';
	import { get } from 'svelte/store';
	import { LL, pathWithLocale, t, type LLType } from '#lib/helpers/i18n.js';
	import { formatPaymentEmbedButtonLabel } from '#lib/helpers/paymentButtonLabel.js';
	import { getSiteConfig } from '#lib/helpers/siteConfig.js';
	import { LINK_ADDRESS_BOOK_COMPACT_MAX_LENGTH } from '#lib/helpers/linkAddressBookFormat.js';
	import {
		composeRcValue,
		createLinkEmbedFormSchema,
		LINK_DATA_JSON_MAX_LENGTH,
		type RcPeriodKey
	} from '#lib/validation/linkEmbedSchema.js';

	export let data: PageData;

	const defaultLocale = getSiteConfig()?.language?.defaultLocale ?? 'en';
	$: locale = (page.data as { locale?: string }).locale ?? defaultLocale;
	$: keysHref = pathWithLocale('/keys', locale, defaultLocale);

	/** Unified height (`h-10`) for generator inputs, selects, and row buttons */
	const genControl = 'box-border h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm leading-5 text-gray-900 outline-none focus:border-indigo-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white';

	const genBtnSecondary = 'inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium leading-none text-gray-800 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700';

	type AddressRow = { providerId: string; receiver: string };
	const CORE_ID_RE = /^(CB|CE|AB)[0-9]{2}[A-F0-9]{40}$/i;
	const CORE_ID_LIKE_RE = /^(CB|CE|AB)[0-9A-F]*$/i;
	const BIC_RE = /^[A-Z]{4}[A-Z]{2}[A-Z0-9]{2}([A-Z0-9]{3})?$/i;
	const BREAKING_CHAR_RE = /[\s\u00A0\u1680\u2000-\u200D\u2028\u2029\u202F\u205F\u3000\uFEFF]+/g;
	type EmbedMode = 'native_html' | 'widget_script';

	let addressRows: AddressRow[] = [];
	let addProviderId = '';
	let addReceiver = '';
	let currency = '';
	let amount = '';
	let digitize = true;
	let dl = '';
	let fiat = '';
	let donate = false;
	let rcCount = '';
	let rcPeriod: RcPeriodKey = '';
	let swap = '';
	let org = '';
	let item = '';
	let dataJson = '';
	let photo = '';
	let itemPhoto = '';
	let wh = '';

	let fieldErrors: Record<string, string[]> = {};
	let formError = '';
	let advancedOpen = false;
	let nativeSnippet = '';
	let widgetSnippet = '';
	let previewPortal = '';
	let embedLang = getPreferredEmbedLang((page.data as { locale?: string }).locale);
	let embedMode: EmbedMode = 'native_html';
	let embedLangTouched = false;
	let embedPreviewLL: LLType = get(LL) as LLType;
	let embedPreviewSeq = 0;
	const embedLocaleModules = import.meta.glob('../../../i18n/*/index.ts');
	$: snippet = embedMode === 'widget_script' ? widgetSnippet : nativeSnippet;

	function stripBreakingCharacters(value: string): string {
		return value.replace(BREAKING_CHAR_RE, '');
	}

	function sanitizeReceiverInput(value: string): string {
		const cleaned = stripBreakingCharacters(value);
		return CORE_ID_LIKE_RE.test(cleaned) ? cleaned.toUpperCase() : cleaned;
	}

	function sanitizeTokenInput(value: string): string {
		return stripBreakingCharacters(value);
	}

	function sanitizeTickerInput(value: string): string {
		return sanitizeTokenInput(value).toUpperCase();
	}

	function sanitizeOrganizationInput(value: string): string {
		const cleaned = stripBreakingCharacters(value);
		return BIC_RE.test(cleaned) ? cleaned.toUpperCase() : cleaned;
	}

	function sanitizeIntegerInput(value: string): string {
		return stripBreakingCharacters(value).replace(/[^0-9]/g, '');
	}

	function sanitizeDecimalInput(value: string): string {
		const cleaned = stripBreakingCharacters(value).replace(/[^0-9.]/g, '');
		const firstDot = cleaned.indexOf('.');
		if (firstDot === -1) return cleaned;
		return `${cleaned.slice(0, firstDot + 1)}${cleaned.slice(firstDot + 1).replace(/\./g, '')}`;
	}

	function isCoreIdCandidate(value: string): boolean {
		return CORE_ID_RE.test(value);
	}

	function isValidCoreId(value: string): boolean {
		if (!isCoreIdCandidate(value)) return false;
		try {
			return ICAN.isValid(value, true);
		} catch {
			return false;
		}
	}

	function formatReceiverDisplay(value: string): string {
		const trimmed = value.trim();
		if (!trimmed) return trimmed;
		if (isValidCoreId(trimmed)) {
			return ICAN.shortFormat(trimmed, '…', 4, 4, 3);
		}
		if (trimmed.length <= 12) return trimmed;
		return `${trimmed.slice(0, 6)}…${trimmed.slice(-6)}`;
	}

	function llIsRtl(ll: LLType): boolean {
		const rtl = (ll as Record<string, any>)?.language?.rtl;
		return typeof rtl === 'function' ? Boolean(rtl()) : Boolean(rtl);
	}

	async function getEmbedLL(code: string): Promise<LLType> {
		const loadDict = async (localeCode: string): Promise<LLType | null> => {
			const key = `../../../i18n/${localeCode}/index.ts`;
			const loader = embedLocaleModules[key];
			if (!loader) return null;
			try {
				const mod = await loader();
				const dict = (mod as { default?: unknown }).default as LLType | undefined;
				if (!dict) return null;
				if (t('content.generatorPage.brandName', dict) === 'content.generatorPage.brandName') return null;
				return dict;
			} catch {
				return null;
			}
		};

		return await loadDict(code) ?? await loadDict('en') ?? get(LL) as LLType;
	}

	function buildLinkEmbedValidationMessages(ll: LLType) {
		return {
			addressBookMin: t('content.generatorPage.validation.addressBookMin', ll),
			providerRequired: t('content.generatorPage.validation.providerRequired', ll),
			providerIdNoColon: t('content.generatorPage.validation.providerIdNoColon', ll),
			receiverRequired: t('content.generatorPage.validation.receiverRequired', ll),
			receiverNoComma: t('content.generatorPage.validation.receiverNoComma', ll),
			currencyRequired: t('content.generatorPage.validation.currencyRequired', ll),
			currencyInvalid: t('content.generatorPage.validation.currencyInvalid', ll),
			networkRequired: t('content.generatorPage.validation.networkRequired', ll),
			networkInvalid: t('content.generatorPage.validation.networkInvalid', ll),
			amountInvalid: t('content.generatorPage.validation.amountInvalid', ll),
			chainInvalid: t('content.generatorPage.validation.chainInvalid', ll),
			rcInvalid: t('content.generatorPage.validation.rcInvalid', ll),
			orgTooLong: t('content.generatorPage.validation.orgTooLong', ll),
			itemTooLong: t('content.generatorPage.validation.itemTooLong', ll),
			dlInvalid: t('content.generatorPage.validation.dlInvalid', ll),
			dlPast: t('content.generatorPage.validation.dlPast', ll),
			dataJsonInvalid: t('content.generatorPage.validation.dataJsonInvalid', ll),
			dataJsonNotObject: t('content.generatorPage.validation.dataJsonNotObject', ll),
			dataJsonTooLong: t('content.generatorPage.validation.dataJsonTooLong', ll, {
				max: String(LINK_DATA_JSON_MAX_LENGTH)
			}),
			dataRequiresWh: t('content.generatorPage.validation.dataRequiresWh', ll),
			photoUrlScheme: t('content.generatorPage.validation.photoUrlScheme', ll),
			photoUrlInvalid: t('content.generatorPage.validation.photoUrlInvalid', ll),
			itemPhotoUrlScheme: t('content.generatorPage.validation.itemPhotoUrlScheme', ll),
			itemPhotoUrlInvalid: t('content.generatorPage.validation.itemPhotoUrlInvalid', ll),
			webhookUrlScheme: t('content.generatorPage.validation.webhookUrlScheme', ll),
			webhookUrlInvalid: t('content.generatorPage.validation.webhookUrlInvalid', ll),
			addressBookTooLong: t('content.generatorPage.validation.addressBookTooLong', ll, {
				max: String(LINK_ADDRESS_BOOK_COMPACT_MAX_LENGTH)
			}),
			providerUnknown: t('content.generatorPage.validation.providerUnknown', ll),
			providerDuplicate: t('content.generatorPage.validation.providerDuplicate', ll)
		};
	}

	$: linkEmbedSchema = createLinkEmbedFormSchema(buildLinkEmbedValidationMessages($LL));

	function resolveEmbedLangCode(): string {
		const allowedCodes = data.localeOptions.map((o) => o.code);
		const normalized = embedLang.trim().toLowerCase();
		return allowedCodes.find((c) => c.toLowerCase() === normalized) ?? 'en';
	}

	function getPreferredEmbedLang(pageLocale?: string): string {
		const allowedCodes = data.localeOptions.map((o) => o.code);
		const normalizedPageLocale = (pageLocale ?? defaultLocale).toLowerCase();
		const pageMatch = allowedCodes.find((c) => c.toLowerCase() === normalizedPageLocale);
		if (pageMatch) return pageMatch;

		return allowedCodes.find((c) => c.toLowerCase() === 'en') ?? data.defaultEmbedLang ?? allowedCodes[0] ?? 'en';
	}

	async function syncEmbedPreviewLL() {
		const seq = ++embedPreviewSeq;
		const code = resolveEmbedLangCode();
		const ll = await getEmbedLL(code);
		if (seq !== embedPreviewSeq) return;
		embedPreviewLL = ll;
	}

	$: {
		embedLang;
		data;
		void syncEmbedPreviewLL();
	}

	$: {
		locale;
		data;
		if (!embedLangTouched) {
			embedLang = getPreferredEmbedLang(locale);
		}
	}

	$: providersSorted = [...data.activeProviders].sort((a, b) =>
		a.title.localeCompare(b.title, undefined, { sensitivity: 'base' })
	);

	$: {
		const next = sanitizeReceiverInput(addReceiver);
		if (next !== addReceiver) addReceiver = next;
	}

	$: {
		const next = sanitizeTickerInput(currency);
		if (next !== currency) currency = next;
	}

	$: {
		const next = sanitizeDecimalInput(amount);
		if (next !== amount) amount = next;
	}

	$: {
		const next = sanitizeIntegerInput(rcCount);
		if (next !== rcCount) rcCount = next;
	}

	$: {
		const next = sanitizeTickerInput(fiat);
		if (next !== fiat) fiat = next;
	}

	$: {
		const next = sanitizeIntegerInput(dl);
		if (next !== dl) dl = next;
	}

	$: {
		const next = sanitizeTokenInput(swap);
		if (next !== swap) swap = next;
	}

	$: {
		const next = sanitizeOrganizationInput(org);
		if (next !== org) org = next;
	}

	$: providersAvailableToAdd = providersSorted.filter(
		(p) => !addressRows.some((r) => r.providerId === p.id)
	);
	$: addProvider = providersAvailableToAdd.find((p) => p.id === addProviderId);
	$: addReceiverPlaceholder = addProvider?.userIdPlaceholder?.trim() || 'CB…';

	$: {
		providersAvailableToAdd;
		if (!providersAvailableToAdd.some((p) => p.id === addProviderId)) {
			addProviderId = providersAvailableToAdd[0]?.id ?? '';
		}
	}

	$: portalOptionsForPreview = addressRows.map((r) => ({
		id: r.providerId,
		title: data.activeProviders.find((p) => p.id === r.providerId)?.title ?? r.providerId
	}));

	$: canGenerateEmbed = data.activeProviders.length > 0 && addressRows.length >= 1 && currency.trim().length > 0 && (/^[a-z0-9._-]+$/i).test(currency.trim());
	$: addReceiverCoreIdCandidate = isCoreIdCandidate(addReceiver);
	$: addReceiverCoreIdValid = addReceiverCoreIdCandidate && isValidCoreId(addReceiver);
	$: addReceiverInputStateClass = addReceiverCoreIdCandidate
		? addReceiverCoreIdValid
			? 'border-green-500 focus:border-green-500 dark:border-green-500'
			: 'border-red-500 focus:border-red-500 dark:border-red-500'
		: '';
	$: addReceiverCoreIdError = addReceiverCoreIdCandidate && !addReceiverCoreIdValid
		? t('helpers.coreIdValidation.error', $LL)
		: '';
	$: canAddAddressRow =
		!!addProviderId &&
		!!addReceiver.trim() &&
		!!providersAvailableToAdd.length &&
		(!addReceiverCoreIdCandidate || addReceiverCoreIdValid);

	$: {
		addressRows;
		const ids = portalOptionsForPreview.map((p) => p.id);
		if (!previewPortal || !ids.includes(previewPortal)) {
			previewPortal = ids[0] ?? '';
		}
	}

	function providerTitle(providerId: string): string {
		return data.activeProviders.find((p) => p.id === providerId)?.title ?? providerId;
	}

	function addAddressRow() {
		const pid = addProviderId.trim();
		const rec = sanitizeReceiverInput(addReceiver.trim());
		if (!pid || !rec) return;
		if (isCoreIdCandidate(rec) && !isValidCoreId(rec)) return;
		if (addressRows.some((r) => r.providerId === pid)) return;
		addressRows = [
			...addressRows,
			{
				providerId: pid,
				receiver: isCoreIdCandidate(rec) ? ICAN.electronicFormat(rec) : rec
			}
		];
		addReceiver = '';
	}

	function removeAddressRow(index: number) {
		addressRows = addressRows.filter((_, i) => i !== index);
	}

	function moveAddressRow(index: number, delta: number) {
		const j = index + delta;
		if (j < 0 || j >= addressRows.length) return;
		const next = [...addressRows];
		[next[index], next[j]] = [next[j], next[index]];
		addressRows = next;
	}

	$: if (!wh.trim()) {
		dataJson = '';
	}

	function collectPayload() {
		return {
			addressBookRows: addressRows.map((r) => ({
				providerId: r.providerId,
				receiver: r.receiver
			})),
			currency,
			amount,
			digitize,
			dl,
			fiat,
			donate,
			rc: composeRcValue(rcCount, rcPeriod),
			swap,
			org,
			item,
			dataJson,
			photo,
			itemPhoto,
			wh
		};
	}

	function issuesToFieldErrors(issues: { path: (string | number | symbol)[]; message: string }[]) {
		const out: Record<string, string[]> = {};
		for (const issue of issues) {
			const key = issue.path[0];
			if (typeof key !== 'string') continue;
			if (!out[key]) out[key] = [];
			out[key].push(issue.message);
		}
		return out;
	}

	function openPaymentLinkPreview() {
		if (!browser) return;
		formError = '';
		fieldErrors = {};
		if (!data.activeProviders.length) {
			formError = t('content.generatorPage.noProviders', $LL);
			return;
		}
		const r = linkEmbedSchema.safeParse(collectPayload());
		if (!r.success) {
			fieldErrors = issuesToFieldErrors(r.error.issues);
			return;
		}
		const d = r.data;
		const lang = resolveEmbedLangCode();
		const portal = addressRows.length > 1 ? previewPortal : undefined;
		const href = buildLinkGatewayHref(data.linkBaseUrl, d, { embedLangCode: lang, portal });
		window.open(href, '_blank', 'noopener,noreferrer');
	}

	async function generateEmbed() {
		formError = '';
		fieldErrors = {};
		embedMode = 'native_html';
		nativeSnippet = '';
		widgetSnippet = '';

		if (!data.activeProviders.length) {
			formError = t('content.generatorPage.noProviders', $LL);
			return;
		}

		const r = linkEmbedSchema.safeParse(collectPayload());
		if (!r.success) {
			fieldErrors = issuesToFieldErrors(r.error.issues);
			return;
		}

		const d = r.data;
		const dataCanonical = d.dataJson ? canonicalJson(JSON.parse(d.dataJson)) : undefined;

		try {
			const resolvedLang = resolveEmbedLangCode();
			const ll = await getEmbedLL(resolvedLang);
			const linkAction = new URL('/link', data.linkBaseUrl).href;
			const fields = {
				address: d.address,
				currency: d.currency,
				...resolvedLang.toLowerCase() !== 'en' ? { lang: resolvedLang } : {},
				amount: d.amount,
				digitize: d.digitize,
				dl: d.dl,
				fiat: d.fiat,
				donate: d.donate,
				rc: d.rc,
				swap: d.swap,
				org: d.org,
				item: d.item,
				dataCanonical,
				photo: d.photo,
				itemPhoto: d.itemPhoto,
				wh: d.wh
			};
			const portalOptions = addressRows.map((r) => ({
				id: r.providerId,
				title: data.activeProviders.find((p) => p.id === r.providerId)?.title ?? r.providerId
			}));

			nativeSnippet = buildLinkEmbedFormHtml({
				linkAction,
				portalOptions,
				fields,
				labels: {
					brandName: t('content.generatorPage.brandName', ll),
					paymentVia: t('content.generatorPage.paymentVia', ll),
					buttonLabel: embedButtonLabel(
						ll,
						!!d.donate,
						d.amount ?? '',
						d.currency,
						d.fiat ?? '',
						resolvedLang
					)
				},
				rtl: llIsRtl(ll)
			});
			widgetSnippet = buildWidgetEmbedScriptHtml({
				baseUrl: data.linkBaseUrl,
				targetId: 'corepay-widget',
				fields
			});
		} catch (error) {
			formError = error instanceof Error && error.message ? error.message : t('common.error', $LL);
		}
	}

	function buildWidgetEmbedScriptHtml(opts: {
		baseUrl: string;
		targetId: string;
		fields: {
			address: string;
			currency: string;
			lang?: string;
			amount?: string;
			digitize?: boolean;
			dl?: string;
			fiat?: string;
			donate?: boolean;
			rc?: string;
			swap?: string;
			org?: string;
			item?: string;
			dataCanonical?: string;
			photo?: string;
			itemPhoto?: string;
			wh?: string;
		};
	}): string {
		const attrs: Array<[string, string]> = [
			['src', new URL('/widget', opts.baseUrl).href],
			['data-address', opts.fields.address],
			['data-currency', opts.fields.currency],
			['data-theme', 'auto'],
			['data-target', opts.targetId]
		];

		if (opts.fields.lang) attrs.push(['data-lang', opts.fields.lang]);
		if (opts.fields.amount) attrs.push(['data-amount', opts.fields.amount]);
		if (opts.fields.digitize) attrs.push(['data-digitize', '1']);
		if (opts.fields.dl) attrs.push(['data-dl', opts.fields.dl]);
		if (opts.fields.fiat) attrs.push(['data-fiat', opts.fields.fiat]);
		if (opts.fields.donate) attrs.push(['data-donate', '1']);
		if (opts.fields.rc) attrs.push(['data-rc', opts.fields.rc]);
		if (opts.fields.swap) attrs.push(['data-swap', opts.fields.swap]);
		if (opts.fields.org) attrs.push(['data-org', opts.fields.org]);
		if (opts.fields.item) attrs.push(['data-item', opts.fields.item]);
		if (opts.fields.dataCanonical) attrs.push(['data-data', opts.fields.dataCanonical]);
		if (opts.fields.photo) attrs.push(['data-photo', opts.fields.photo]);
		if (opts.fields.itemPhoto) attrs.push(['data-item-photo', opts.fields.itemPhoto]);
		if (opts.fields.wh) attrs.push(['data-wh', opts.fields.wh]);

		const [src, ...dataAttrs] = attrs;
		const attrLines = dataAttrs
			.map(([name, value]) => `  ${name}="${escapeHtmlAttr(value)}"`)
			.join('\n');

		return `<div id="${escapeHtmlAttr(opts.targetId)}"></div>
<${'script'}
  src="${escapeHtmlAttr((src!)[1])}"
${attrLines}>
<${'/'}script>`;
	}

	function copySnippet() {
		if (!browser || !snippet) return;
		const ll = get(LL);
		copyToClipboard(
			snippet,
			t('content.generatorPage.copied', ll),
			t('content.generatorPage.copyFailed', ll)
		);
	}

	function err(name: string): string {
		return fieldErrors[name]?.[0] ?? '';
	}

	function embedButtonLabel(
		ll: LLType,
		donateFlag: boolean,
		amountStr: string,
		currencyStr: string,
		fiatStr: string,
		embedLocaleCode: string
	): string {
		const base = donateFlag
			? t('content.generatorPage.buttonDonation', ll)
			: t('content.generatorPage.buttonPayment', ll);
		return formatPaymentEmbedButtonLabel({
			baseLabel: base,
			embedLocaleCode,
			amount: amountStr,
			currency: currencyStr,
			fiat: fiatStr,
			withReceivingCurrency: (recv) =>
				t('content.generatorPage.buttonPayWithReceiving', ll, { currency: recv })
		});
	}

	$: previewButtonLabel = embedButtonLabel(
		embedPreviewLL,
		donate,
		amount,
		currency,
		fiat,
		resolveEmbedLangCode()
	);
	$: embedPreviewRtl = llIsRtl(embedPreviewLL);
</script>

<svelte:head>
	<title>{t('content.generatorPage.metaTitle', $LL)}</title>
	<meta name="description" content={t('content.generatorPage.metaDescription', $LL)} />
</svelte:head>

<div class="box-border mx-auto max-w-4xl px-4 pb-16 pt-8 md:pt-12">
	<header class="mb-10">
		<h1 class="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
			{t('content.generatorPage.title', $LL)}
		</h1>
		<p class="mt-3 max-w-2xl text-[1.0625rem] leading-relaxed text-gray-600 dark:text-gray-400">
			{t('content.generatorPage.lead', $LL)}
		</p>
	</header>

	{#if !data.activeProviders.length}
		<p class="rounded-xl border border-amber-300/80 bg-amber-50 px-4 py-3 text-amber-950 dark:border-amber-700/60 dark:bg-amber-950/30 dark:text-amber-100">
			{t('content.generatorPage.noProviders', $LL)}
		</p>
	{:else}
		<div class="grid gap-12 lg:grid-cols-2 lg:items-start">
			<section class="space-y-6">
				<h2
					class="text-lg font-semibold text-gray-900 dark:text-white"
				>{t('content.generatorPage.sectionForm', $LL)}</h2>

				<p class="text-sm text-gray-500 dark:text-gray-400">{t('content.generatorPage.requiredNote', $LL)}</p>

				<div class="space-y-4">
					<div>
						<span
							class="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
						>{t('content.generatorPage.fieldAddress', $LL)}</span>

						<p
							class="mb-3 text-xs text-gray-500 dark:text-gray-400"
						>{t('content.generatorPage.fieldAddressHint', $LL)}</p>

						<div
							class="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700"
						>
							<table
								class="w-full min-w-[320px] border-collapse text-left text-sm"
							>
								<thead>
									<tr class="border-b border-slate-200 bg-slate-50 dark:border-slate-600 dark:bg-slate-800/80">
										<th class="px-3 py-2 font-medium text-gray-700 dark:text-gray-300"
											>{t('content.generatorPage.addressBookProviderColumn', $LL)}</th
										>
										<th class="px-3 py-2 font-medium text-gray-700 dark:text-gray-300"
											>{t('content.generatorPage.addressBookReceiverColumn', $LL)}</th
										>
										<th class="w-28 px-2 py-2 font-medium text-gray-700 dark:text-gray-300"></th>
									</tr>
								</thead>
								<tbody>
									{#if addressRows.length === 0}
										<tr>
											<td colspan="3" class="px-3 py-4 text-center text-gray-500 dark:text-gray-400">
												{t('content.generatorPage.addressBookEmpty', $LL)}
											</td>
										</tr>
									{:else}
										{#each addressRows as row, i (row.providerId)}
											<tr class="border-b border-slate-100 last:border-0 dark:border-slate-700/80">
												<td class="px-3 py-2 align-middle font-medium text-gray-900 dark:text-white">
													{providerTitle(row.providerId)}
												</td>
												<td class="px-3 py-2 align-middle text-gray-800 dark:text-gray-200 font-zephirum" title={row.receiver}>
													{formatReceiverDisplay(row.receiver)}
												</td>
												<td class="px-1 py-1 align-middle">
													<div class="flex flex-wrap items-center justify-end gap-0.5">
														<button
															type="button"
															class="rounded p-1.5 text-gray-600 hover:bg-slate-100 disabled:opacity-30 dark:text-gray-400 dark:hover:bg-slate-700"
															disabled={i === 0}
															onclick={() => moveAddressRow(i, -1)}
															aria-label={t('content.generatorPage.addressBookMoveUp', $LL)}
														>
															<ChevronUp class="size-4" aria-hidden="true" />
														</button>
														<button
															type="button"
															class="rounded p-1.5 text-gray-600 hover:bg-slate-100 disabled:opacity-30 dark:text-gray-400 dark:hover:bg-slate-700"
															disabled={i === addressRows.length - 1}
															onclick={() => moveAddressRow(i, 1)}
															aria-label={t('content.generatorPage.addressBookMoveDown', $LL)}
														>
															<ChevronDown class="size-4" aria-hidden="true" />
														</button>
														<button
															type="button"
															class="rounded p-1.5 text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
															onclick={() => removeAddressRow(i)}
															aria-label={t('content.generatorPage.addressBookDelete', $LL)}
														>
															<Trash2 class="size-4" aria-hidden="true" />
														</button>
													</div>
												</td>
											</tr>
										{/each}
									{/if}
								</tbody>
							</table>
						</div>
						{#if fieldErrors.addressBookRows?.length}
							{#each fieldErrors.addressBookRows as msg (msg)}
								<p class="mt-1 text-sm text-red-600 dark:text-red-400">{msg}</p>
							{/each}
						{/if}
						<div class="mt-3 space-y-3">
							<div>
								<label for="gen-add-provider" class="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
									>{t('content.generatorPage.addressBookPickProvider', $LL)}</label
								>
								<select
									id="gen-add-provider"
									bind:value={addProviderId}
									disabled={!providersAvailableToAdd.length}
									dir="ltr"
									class="{genControl} w-full cursor-context-menu text-left [text-align-last:left]"
								>
									{#each providersAvailableToAdd as p (p.id)}
										<option value={p.id}>{p.title}</option>
									{/each}
								</select>
							</div>
							<div class="flex flex-col gap-2 sm:flex-row sm:items-end">
								<div class="min-w-0 flex-1">
									<label for="gen-add-receiver" class="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
										>{t('content.generatorPage.addressBookReceiverColumn', $LL)}</label
									>
									<input
										id="gen-add-receiver"
										bind:value={addReceiver}
										type="text"
										autocomplete="off"
										placeholder={addReceiverPlaceholder}
										class="{genControl} {addReceiverInputStateClass} w-full min-w-0 font-zephirum"
									/>
									{#if addReceiverCoreIdError}
										<p class="mt-1 text-sm text-red-600 dark:text-red-400">{addReceiverCoreIdError}</p>
									{/if}
								</div>
								<button
									type="button"
									class={genBtnSecondary}
									disabled={!canAddAddressRow}
									onclick={addAddressRow}
								>
									<Plus class="size-4" aria-hidden="true" />
									{t('content.generatorPage.addressBookAdd', $LL)}
								</button>
							</div>
						</div>
					</div>
					<div class="max-w-md">
						<label for="gen-currency" class="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
							>{t('content.generatorPage.fieldCurrency', $LL)}</label
						>
						<input
							id="gen-currency"
							bind:value={currency}
							type="text"
							placeholder="XCB"
							autocomplete="off"
							inputmode="text"
							class="{genControl} w-full font-zephirum"
						/>
						{#if err('currency')}
							<p class="mt-1 text-sm text-red-600 dark:text-red-400">{err('currency')}</p>
						{/if}
					</div>
				</div>

				<fieldset class="rounded-xl border border-slate-200 px-4 pb-3 pt-1 dark:border-slate-700">
					<legend class="px-1 text-sm font-medium text-gray-700 dark:text-gray-300">
						{t('content.generatorPage.optionalLegend', $LL)}
					</legend>
					<div class="mt-1 space-y-3">
						<div>
						<label for="gen-amount" class="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
							>{t('content.generatorPage.fieldAmount', $LL)}</label
						>
						<input id="gen-amount" bind:value={amount} type="text" inputmode="decimal" class="{genControl} w-full" />
							{#if err('amount')}
							<p class="mt-1 text-sm text-red-600 dark:text-red-400">{err('amount')}</p>
							{/if}
						</div>
						<div>
						<label class="flex cursor-pointer items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
								<input
									type="checkbox"
									bind:checked={digitize}
									class="mt-0.5 size-4 shrink-0 rounded border-slate-400"
								/>
								<span>
									<span class="font-medium">{t('content.generatorPage.fieldDigitize', $LL)}</span>

									<span
										class="mt-0.5 block text-xs font-normal text-gray-500 dark:text-gray-400"
									>{t('content.generatorPage.fieldDigitizeHint', $LL)}</span>
								</span>
							</label>
						</div>
					<label class="flex cursor-pointer items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
						<input type="checkbox" bind:checked={donate} class="size-4 rounded border-slate-400" />
							{t('content.generatorPage.fieldDonate', $LL)}
						</label>
						<div>
						<span class="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300" id="gen-rc-label"
							>{t('content.generatorPage.fieldRc', $LL)}</span
						>
						<p class="mb-1 text-xs text-gray-500 dark:text-gray-400">{t('content.generatorPage.fieldRcHint', $LL)}</p>
							<div class="flex flex-wrap items-stretch gap-2">
								<input
									id="gen-rc-count"
									bind:value={rcCount}
									type="text"
									inputmode="numeric"
									autocomplete="off"
									aria-labelledby="gen-rc-label"
									class="{genControl} w-24 shrink-0 tabular-nums"
								/>
								<select
									id="gen-rc-period"
									bind:value={rcPeriod}
									aria-labelledby="gen-rc-label"
									class="{genControl} min-w-0 flex-1 cursor-context-menu"
								>
									<option value="">{t('content.generatorPage.rcPeriodNone', $LL)}</option>
									<option value="d">{t('content.generatorPage.rcPeriodDay', $LL)}</option>
									<option value="m">{t('content.generatorPage.rcPeriodMonth', $LL)}</option>
									<option value="w">{t('content.generatorPage.rcPeriodWeek', $LL)}</option>
									<option value="y">{t('content.generatorPage.rcPeriodYear', $LL)}</option>
								</select>
							</div>
							{#if err('rc')}
							<p class="mt-1 text-sm text-red-600 dark:text-red-400">{err('rc')}</p>
							{/if}
						</div>
						<div>
						<label for="gen-fiat" class="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
							>{t('content.generatorPage.fieldFiat', $LL)}</label
						>
							<input
								id="gen-fiat"
								bind:value={fiat}
								type="text"
								placeholder="USD"
								inputmode="text"
								class="{genControl} w-full font-zephirum"
							/>
							{#if err('fiat')}
							<p class="mt-1 text-sm text-red-600 dark:text-red-400">{err('fiat')}</p>
							{/if}
						</div>
						<div>
						<label for="gen-embed-lang" class="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
							>{t('content.generatorPage.fieldLanguage', $LL)}</label
						>
							<select
								id="gen-embed-lang"
								bind:value={embedLang}
								class="{genControl} w-full cursor-context-menu"
								onchange={() => embedLangTouched = true}
							>
								{#each data.localeOptions as lo (lo.code)}
									<option value={lo.code}>{lo.name}</option>
								{/each}
							</select>
						</div>
					<div class="border-t border-slate-200 pt-2 dark:border-slate-600">
							<button
								type="button"
								id="gen-advanced-toggle"
								class="flex h-10 w-full items-center justify-between gap-2 rounded-lg px-1 text-left text-sm font-medium text-gray-800 hover:bg-slate-50 dark:text-gray-200 dark:hover:bg-slate-800/60"
								aria-expanded={advancedOpen}
								aria-controls="gen-advanced-panel"
								onclick={() => advancedOpen = !advancedOpen}
							>
								<span>{t('content.generatorPage.sectionAdvancedSettings', $LL)}</span>
								{#if advancedOpen}
								<ChevronUp class="size-4 shrink-0 opacity-70" aria-hidden="true" />
								{:else}
								<ChevronDown class="size-4 shrink-0 opacity-70" aria-hidden="true" />
								{/if}
							</button>
							{#if advancedOpen}
								<div
									id="gen-advanced-panel"
									class="mt-3 space-y-4"
									role="region"
									aria-labelledby="gen-advanced-toggle"
								>
									<div>
									<label for="gen-dl" class="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
										>{t('content.generatorPage.fieldDl', $LL)}</label
									>
									<p class="mb-1 text-xs text-gray-500 dark:text-gray-400">
										{t('content.generatorPage.fieldDlHint', $LL)}
									</p>
									<input id="gen-dl" bind:value={dl} type="text" inputmode="numeric" class="{genControl} w-full" />
										{#if err('dl')}
										<p class="mt-1 text-sm text-red-600 dark:text-red-400">{err('dl')}</p>
										{/if}
									</div>
									<div>
									<label for="gen-swap" class="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
										>{t('content.generatorPage.fieldSwap', $LL)}</label
									>
									<input id="gen-swap" bind:value={swap} type="text" inputmode="text" class="{genControl} w-full" />
										{#if err('swap')}
										<p class="mt-1 text-sm text-red-600 dark:text-red-400">{err('swap')}</p>
										{/if}
									</div>
									<div>
									<label for="gen-org" class="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
										>{t('content.generatorPage.fieldOrg', $LL)}</label
									>
									<input id="gen-org" bind:value={org} type="text" class="{genControl} w-full" />
										{#if err('org')}
										<p class="mt-1 text-sm text-red-600 dark:text-red-400">{err('org')}</p>
										{/if}
									</div>
									<div>
									<label for="gen-item" class="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
										>{t('content.generatorPage.fieldItem', $LL)}</label
									>
									<input id="gen-item" bind:value={item} type="text" class="{genControl} w-full" />
										{#if err('item')}
										<p class="mt-1 text-sm text-red-600 dark:text-red-400">{err('item')}</p>
										{/if}
									</div>
									<div>
									<label for="gen-photo" class="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
										>{t('content.generatorPage.fieldPhoto', $LL)}</label
									>
									<input id="gen-photo" bind:value={photo} type="url" class="{genControl} w-full" />
										{#if err('photo')}
										<p class="mt-1 text-sm text-red-600 dark:text-red-400">{err('photo')}</p>
										{/if}
									</div>
									<div>
									<label for="gen-item-photo" class="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
										>{t('content.generatorPage.fieldItemPhoto', $LL)}</label
									>
									<input id="gen-item-photo" bind:value={itemPhoto} type="url" class="{genControl} w-full" />
										{#if err('itemPhoto')}
										<p class="mt-1 text-sm text-red-600 dark:text-red-400">{err('itemPhoto')}</p>
										{/if}
									</div>
									<div>
									<label for="gen-wh" class="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
										>{t('content.generatorPage.fieldWh', $LL)}</label
									>
										<input
											id="gen-wh"
											bind:value={wh}
											type="url"
											aria-describedby="gen-wh-hint"
											class="{genControl} w-full"
										/>
										<p
											id="gen-wh-hint"
											class="mt-1.5 text-xs leading-relaxed text-gray-500 dark:text-gray-400"
										>
										{t('content.generatorPage.fieldWhHintBefore', $LL)}<a
												href="/.well-known/jwks.json"
											class="font-medium text-indigo-600 underline decoration-indigo-600/30 underline-offset-2 hover:text-indigo-500 dark:text-indigo-400 dark:decoration-indigo-400/30">{t(
												'content.generatorPage.fieldWhSigningKeysLink',
												$LL
											)}</a>{t('content.generatorPage.fieldWhHintAfter', $LL)} · <a
												href={keysHref}
											class="font-medium text-indigo-600 underline decoration-indigo-600/30 underline-offset-2 hover:text-indigo-500 dark:text-indigo-400 dark:decoration-indigo-400/30">{t(
												'footer.keyRegistry',
												$LL
											)}</a>.
										</p>
										{#if err('wh')}
										<p class="mt-1 text-sm text-red-600 dark:text-red-400">{err('wh')}</p>
										{/if}
									</div>
									{#if wh.trim()}
										<div>
										<label for="gen-data" class="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
											>{t('content.generatorPage.fieldDataJson', $LL)}</label
										>
											<textarea
												id="gen-data"
												bind:value={dataJson}
												rows="3"
												placeholder={'{"orderId":"…"}'}
												class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm leading-5 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
											></textarea>
											{#if err('dataJson')}
											<p class="mt-1 text-sm text-red-600 dark:text-red-400">{err('dataJson')}</p>
											{/if}
										</div>
									{/if}
								</div>
							{/if}
						</div>
					</div>
				</fieldset>

				{#if formError}
					<p class="text-sm text-red-600 dark:text-red-400">{formError}</p>
				{/if}

				<button
					type="button"
					disabled={!canGenerateEmbed}
					class="flex h-10 w-full cursor-pointer items-center justify-center rounded-full bg-indigo-600 px-6 text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-45"
					onclick={generateEmbed}
				>
					{t('content.generatorPage.generate', $LL)}
				</button>
			</section>

			<div class="min-w-0 space-y-10">
				<section>
					<h2 class="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
						{t('content.generatorPage.sectionPreview', $LL)}
					</h2>
					<div
						class="max-w-[420px] rounded-2xl border border-[#b45309] bg-[#fde6d8] p-4 text-slate-900"
						dir={embedPreviewRtl ? 'rtl' : 'ltr'}
					>
						<div class="flex items-start gap-3.5">
							<img
								src="https://corecdn.info/mark/64/corepay.svg"
								alt=""
								width="48"
								height="48"
								class="size-12 shrink-0 rounded-[10px] object-contain"
								decoding="async"
							/>
							<div class="min-w-0 flex-1 {embedPreviewRtl ? 'text-right' : 'text-left'}">
								<div class="mb-0.5 text-lg font-bold leading-tight tracking-tight">
									{t('content.generatorPage.brandName', embedPreviewLL)}
								</div>
								<div class="flex flex-wrap items-center gap-2 {embedPreviewRtl ? 'justify-end' : ''}">
									{#if portalOptionsForPreview.length > 1}
										<span class="whitespace-nowrap text-sm">{t('content.generatorPage.paymentVia', embedPreviewLL)}</span>
										<div class="relative min-w-[140px] flex-1">
											<select
												id="gen-preview-portal"
												name="portal"
												bind:value={previewPortal}
												dir={embedPreviewRtl ? 'rtl' : 'ltr'}
												class="w-full cursor-context-menu appearance-none border-0 bg-transparent py-1 text-sm font-bold text-slate-900 focus:outline-none focus:ring-0 {embedPreviewRtl ? 'pl-7 text-right' : 'pr-7 text-left'}"
												aria-label={t('content.generatorPage.paymentVia', embedPreviewLL)}
											>
												{#each portalOptionsForPreview as p (p.id)}
													<option value={p.id}>{p.title}</option>
												{/each}
											</select>
											<span
												class="pointer-events-none absolute top-1/2 -mt-0.5 border-x-[5px] border-x-transparent border-t-[6px] border-t-slate-800 {embedPreviewRtl ? 'left-1' : 'right-1'}"
												aria-hidden="true"
											></span>
										</div>
									{:else if portalOptionsForPreview[0]}
										<div
											class="flex w-full flex-wrap items-center gap-2 {embedPreviewRtl ? 'justify-start' : ''}"
											dir={embedPreviewRtl ? 'rtl' : 'ltr'}
										>
											<span class="whitespace-nowrap text-sm">{t('content.generatorPage.paymentVia', embedPreviewLL)}</span>
											<span class="whitespace-nowrap text-sm font-medium" dir="auto">{portalOptionsForPreview[0].title}</span>
										</div>
									{/if}
								</div>
							</div>
						</div>
						<button
							id="gen-preview-submit"
							type="button"
							disabled={!canGenerateEmbed}
							class="mt-3 flex h-10 w-full cursor-pointer items-center justify-center rounded-full bg-[#ef6100] text-sm font-semibold text-white shadow-md shadow-orange-500/35 disabled:cursor-not-allowed disabled:opacity-45"
							onclick={openPaymentLinkPreview}
							aria-label={t('content.generatorPage.previewOpenLinkAria', $LL)}
						>
							{previewButtonLabel}
						</button>
					</div>
				</section>

				<section class="min-w-0">
					<h2 class="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
						{t('content.generatorPage.sectionSnippet', $LL)}
					</h2>
					{#if snippet}
						<div class="min-w-0 space-y-3">
							<div>
								<label for="gen-embed-mode" class="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
									>{t('content.generatorPage.fieldEmbedMode', $LL)}</label
								>
								<select
									id="gen-embed-mode"
									bind:value={embedMode}
									class="{genControl} w-full cursor-context-menu"
								>
									<option value="native_html">{t('content.generatorPage.embedModeNative', $LL)}</option>
									<option value="widget_script">{t('content.generatorPage.embedModeWidget', $LL)}</option>
								</select>
							</div>
							<textarea
								readonly
								rows="14"
								value={snippet}
								class="box-border max-h-80 min-h-48 w-full max-w-full resize-y overflow-auto rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-800 outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
								aria-label={t('content.generatorPage.sectionSnippet', $LL)}
							></textarea>
							<button
								type="button"
								class="box-border flex h-10 w-full max-w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
								onclick={copySnippet}
							>
								<Copy class="size-4 shrink-0" aria-hidden="true" />
								{t('content.generatorPage.copy', $LL)}
							</button>
						</div>
					{:else}
						<p class="text-sm text-gray-500 dark:text-gray-400">
							{t('content.generatorPage.snippetEmpty', $LL)}
						</p>
						{/if}
				</section>
			</div>
		</div>
	{/if}
</div>
