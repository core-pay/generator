<script lang="ts">
	import { browser } from '$app/environment';
	import { Copy } from 'lucide-svelte';
	import type { PageData } from './$types';
	import { DEFAULT_EMBED_PORTAL_ID } from '$data/providers';
	import { canonicalJson } from '$lib/helpers/linkCanonicalJson';
	import { buildLinkEmbedFormHtml, resolveSelectedPortalId } from '$lib/helpers/linkEmbedSnippet';
	import { get } from 'svelte/store';
	import { getLLForLocale, LL, t, type LLType } from '$lib/helpers/i18n';
	import {
		composeRcValue,
		linkEmbedFormSchema,
		type RcPeriodKey
	} from '$lib/validation/linkEmbedSchema';

	export let data: PageData;

	let address = '';
	let currency = '';
	let amount = '';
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
	let snippet = '';
	let copied = false;
	let defaultEmbedPortal = '';
	let previewPortal = '';
	let embedLang = data.defaultEmbedLang;
	let embedPreviewLL: LLType = get(LL) as LLType;
	let embedPreviewSeq = 0;

	function resolveEmbedLangCode(): string {
		const allowedCodes = data.localeOptions.map((o) => o.code);
		return (
			allowedCodes.find((c) => c.toLowerCase() === embedLang.trim().toLowerCase()) ??
			data.defaultEmbedLang
		);
	}

	async function syncEmbedPreviewLL() {
		const seq = ++embedPreviewSeq;
		const code = resolveEmbedLangCode();
		const ll = await getLLForLocale(code);
		if (seq !== embedPreviewSeq) return;
		embedPreviewLL = ll;
	}

	$: {
		embedLang;
		data;
		void syncEmbedPreviewLL();
	}

	$: providersSorted = [...data.activeProviders].sort((a, b) =>
		a.title.localeCompare(b.title, undefined, { sensitivity: 'base' })
	);

	$: {
		defaultEmbedPortal;
		data.activeProviders;
		previewPortal = resolveSelectedPortalId(
			data.activeProviders.map((p) => ({ id: p.id, title: p.title })),
			defaultEmbedPortal.trim() || undefined
		);
	}

	$: if (!wh.trim()) {
		dataJson = '';
	}

	function collectPayload() {
		return {
			address,
			currency,
			amount,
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

	async function generateEmbed() {
		copied = false;
		formError = '';
		fieldErrors = {};
		snippet = '';

		if (!data.activeProviders.length) {
			formError = t('content.generatorPage.noProviders', $LL);
			return;
		}

		const r = linkEmbedFormSchema.safeParse(collectPayload());
		if (!r.success) {
			fieldErrors = issuesToFieldErrors(r.error.issues);
			return;
		}

		const d = r.data;
		const dataCanonical = d.dataJson ? canonicalJson(JSON.parse(d.dataJson)) : undefined;
		const linkAction = new URL('/link', data.linkBaseUrl).href;

		const resolvedLang = resolveEmbedLangCode();
		const ll = await getLLForLocale(resolvedLang);

		snippet = buildLinkEmbedFormHtml({
			linkAction,
			providers: data.activeProviders.map((p) => ({ id: p.id, title: p.title })),
			selectedPortalId: defaultEmbedPortal.trim() || undefined,
			fields: {
				address: d.address,
				currency: d.currency,
				lang: resolvedLang,
				amount: d.amount,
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
			},
			labels: {
				brandName: t('content.generatorPage.brandName', ll),
				paymentVia: t('content.generatorPage.paymentVia', ll),
				buttonLabel: d.donate
					? t('content.generatorPage.buttonDonation', ll)
					: t('content.generatorPage.buttonPayment', ll)
			}
		});
	}

	async function copySnippet() {
		if (!browser || !snippet) return;
		try {
			await navigator.clipboard.writeText(snippet);
			copied = true;
			setTimeout(() => {
				copied = false;
			}, 2000);
		} catch {
			formError = t('content.generatorPage.copyFailed', $LL);
		}
	}

	function err(name: string): string {
		return fieldErrors[name]?.[0] ?? '';
	}

	$: previewButtonLabel = donate
		? t('content.generatorPage.buttonDonation', embedPreviewLL)
		: t('content.generatorPage.buttonPayment', embedPreviewLL);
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
				<h2 class="text-lg font-semibold text-gray-900 dark:text-white">
					{t('content.generatorPage.sectionForm', $LL)}
				</h2>
				<p class="text-sm text-gray-500 dark:text-gray-400">
					{t('content.generatorPage.requiredNote', $LL)}
				</p>

				<div class="space-y-4">
					<div>
						<label for="gen-address" class="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
							>{t('content.generatorPage.fieldAddress', $LL)}</label
						>
						<input
							id="gen-address"
							bind:value={address}
							type="text"
							autocomplete="off"
							class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-gray-900 outline-none focus:border-indigo-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
						/>
						<p class="mt-1 text-xs text-gray-500 dark:text-gray-400">
							{t('content.generatorPage.fieldAddressHint', $LL)}
						</p>
						{#if err('address')}
							<p class="mt-1 text-sm text-red-600 dark:text-red-400">{err('address')}</p>
						{/if}
					</div>
					<div>
						<label for="gen-currency" class="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
							>{t('content.generatorPage.fieldCurrency', $LL)}</label
						>
						<input
							id="gen-currency"
							bind:value={currency}
							type="text"
							placeholder="xcb"
							autocomplete="off"
							class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-gray-900 outline-none focus:border-indigo-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
						/>
						{#if err('currency')}
							<p class="mt-1 text-sm text-red-600 dark:text-red-400">{err('currency')}</p>
						{/if}
					</div>
				</div>

				<fieldset class="space-y-2 rounded-xl border border-slate-200 p-4 dark:border-slate-700">
					<legend class="px-1 text-sm font-medium text-gray-700 dark:text-gray-300">
						{t('content.generatorPage.sectionEmbed', $LL)}
					</legend>
					<div>
						<label for="gen-embed-lang" class="mb-1 block text-sm text-gray-700 dark:text-gray-300"
							>{t('content.generatorPage.fieldLanguage', $LL)}</label
						>
						<select
							id="gen-embed-lang"
							bind:value={embedLang}
							class="w-full max-w-xs rounded-lg border border-slate-300 bg-white px-3 py-2 text-gray-900 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
						>
							{#each data.localeOptions as lo (lo.code)}
								<option value={lo.code}>{lo.name}</option>
							{/each}
						</select>
					</div>
					<div>
						<label for="gen-default-portal" class="mb-1 block text-sm text-gray-700 dark:text-gray-300"
							>{t('content.generatorPage.fieldDefaultProvider', $LL)}</label
						>
						<select
							id="gen-default-portal"
							bind:value={defaultEmbedPortal}
							class="w-full max-w-xs rounded-lg border border-slate-300 bg-white px-3 py-2 text-gray-900 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
						>
							<option value="">{t('content.generatorPage.defaultProviderPingOption', $LL)}</option>
							{#each providersSorted as p (p.id)}
								{#if p.id !== DEFAULT_EMBED_PORTAL_ID}
									<option value={p.id}>{p.title}</option>
								{/if}
							{/each}
						</select>
					</div>
				</fieldset>

				<fieldset class="space-y-4 rounded-xl border border-slate-200 p-4 dark:border-slate-700">
					<legend class="px-1 text-sm font-medium text-gray-700 dark:text-gray-300">
						{t('content.generatorPage.optionalLegend', $LL)}
					</legend>
					<div>
						<label for="gen-amount" class="mb-1 block text-sm text-gray-700 dark:text-gray-300"
							>{t('content.generatorPage.fieldAmount', $LL)}</label
						>
						<input
							id="gen-amount"
							bind:value={amount}
							type="text"
							placeholder="20.15"
							class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
						/>
						{#if err('amount')}
							<p class="mt-1 text-sm text-red-600 dark:text-red-400">{err('amount')}</p>
						{/if}
					</div>
					<label class="flex cursor-pointer items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
						<input type="checkbox" bind:checked={donate} class="size-4 rounded border-slate-400" />
						{t('content.generatorPage.fieldDonate', $LL)}
					</label>
					<div>
						<span class="mb-1 block text-sm text-gray-700 dark:text-gray-300" id="gen-rc-label"
							>{t('content.generatorPage.fieldRc', $LL)}</span
						>
						<p class="mb-1 text-xs text-gray-500 dark:text-gray-400">{t('content.generatorPage.fieldRcHint', $LL)}</p>
						<div class="flex flex-wrap items-center gap-2">
							<input
								id="gen-rc-count"
								bind:value={rcCount}
								type="text"
								inputmode="numeric"
								autocomplete="off"
								aria-labelledby="gen-rc-label"
								class="w-24 shrink-0 rounded-lg border border-slate-300 bg-white px-3 py-2 tabular-nums dark:border-slate-600 dark:bg-slate-800 dark:text-white"
							/>
							<select
								id="gen-rc-period"
								bind:value={rcPeriod}
								aria-labelledby="gen-rc-label"
								class="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-gray-900 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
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
						<label for="gen-fiat" class="mb-1 block text-sm text-gray-700 dark:text-gray-300"
							>{t('content.generatorPage.fieldFiat', $LL)}</label
						>
						<input
							id="gen-fiat"
							bind:value={fiat}
							type="text"
							placeholder="usd"
							class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
						/>
						{#if err('fiat')}
							<p class="mt-1 text-sm text-red-600 dark:text-red-400">{err('fiat')}</p>
						{/if}
					</div>
					<div>
						<label for="gen-dl" class="mb-1 block text-sm text-gray-700 dark:text-gray-300"
							>{t('content.generatorPage.fieldDl', $LL)}</label
						>
						<p class="mb-1 text-xs text-gray-500 dark:text-gray-400">{t('content.generatorPage.fieldDlHint', $LL)}</p>
						<input
							id="gen-dl"
							bind:value={dl}
							type="text"
							class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
						/>
						{#if err('dl')}
							<p class="mt-1 text-sm text-red-600 dark:text-red-400">{err('dl')}</p>
						{/if}
					</div>
					<div>
						<label for="gen-swap" class="mb-1 block text-sm text-gray-700 dark:text-gray-300"
							>{t('content.generatorPage.fieldSwap', $LL)}</label
						>
						<input
							id="gen-swap"
							bind:value={swap}
							type="text"
							class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
						/>
						{#if err('swap')}
							<p class="mt-1 text-sm text-red-600 dark:text-red-400">{err('swap')}</p>
						{/if}
					</div>
					<div>
						<label for="gen-org" class="mb-1 block text-sm text-gray-700 dark:text-gray-300"
							>{t('content.generatorPage.fieldOrg', $LL)}</label
						>
						<input
							id="gen-org"
							bind:value={org}
							type="text"
							class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
						/>
						{#if err('org')}
							<p class="mt-1 text-sm text-red-600 dark:text-red-400">{err('org')}</p>
						{/if}
					</div>
					<div>
						<label for="gen-item" class="mb-1 block text-sm text-gray-700 dark:text-gray-300"
							>{t('content.generatorPage.fieldItem', $LL)}</label
						>
						<input
							id="gen-item"
							bind:value={item}
							type="text"
							class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
						/>
						{#if err('item')}
							<p class="mt-1 text-sm text-red-600 dark:text-red-400">{err('item')}</p>
						{/if}
					</div>
					<div>
						<label for="gen-photo" class="mb-1 block text-sm text-gray-700 dark:text-gray-300"
							>{t('content.generatorPage.fieldPhoto', $LL)}</label
						>
						<input
							id="gen-photo"
							bind:value={photo}
							type="url"
							class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
						/>
						{#if err('photo')}
							<p class="mt-1 text-sm text-red-600 dark:text-red-400">{err('photo')}</p>
						{/if}
					</div>
					<div>
						<label for="gen-item-photo" class="mb-1 block text-sm text-gray-700 dark:text-gray-300"
							>{t('content.generatorPage.fieldItemPhoto', $LL)}</label
						>
						<input
							id="gen-item-photo"
							bind:value={itemPhoto}
							type="url"
							class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
						/>
						{#if err('itemPhoto')}
							<p class="mt-1 text-sm text-red-600 dark:text-red-400">{err('itemPhoto')}</p>
						{/if}
					</div>
					<div>
						<label for="gen-wh" class="mb-1 block text-sm text-gray-700 dark:text-gray-300"
							>{t('content.generatorPage.fieldWh', $LL)}</label
						>
						<input
							id="gen-wh"
							bind:value={wh}
							type="url"
							class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
						/>
						{#if err('wh')}
							<p class="mt-1 text-sm text-red-600 dark:text-red-400">{err('wh')}</p>
						{/if}
					</div>
					{#if wh.trim()}
						<div>
							<label for="gen-data" class="mb-1 block text-sm text-gray-700 dark:text-gray-300"
								>{t('content.generatorPage.fieldDataJson', $LL)}</label
							>
							<textarea
								id="gen-data"
								bind:value={dataJson}
								rows="3"
								placeholder={'{"orderId":"…"}'}
								class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"
							></textarea>
							{#if err('dataJson')}
								<p class="mt-1 text-sm text-red-600 dark:text-red-400">{err('dataJson')}</p>
							{/if}
						</div>
					{/if}
				</fieldset>

				{#if formError}
					<p class="text-sm text-red-600 dark:text-red-400">{formError}</p>
				{/if}

				<button
					type="button"
					class="w-full rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
					onclick={generateEmbed}
				>
					{t('content.generatorPage.generate', $LL)}
				</button>
			</section>

			<div class="space-y-10">
				<section>
					<h2 class="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
						{t('content.generatorPage.sectionPreview', $LL)}
					</h2>
					<div
						class="max-w-[420px] rounded-2xl border border-slate-600 bg-[#fde6d8] p-4 text-slate-900 dark:border-slate-500"
					>
						<div class="flex gap-3.5">
							<img
								src="https://corecdn.info/mark/64/corepay.svg"
								alt=""
								width="48"
								height="48"
								class="size-12 shrink-0 rounded-[10px] object-contain"
								decoding="async"
							/>
							<div class="min-w-0 flex-1">
								<div class="mb-0.5 text-lg font-bold leading-tight tracking-tight">
									{t('content.generatorPage.brandName', embedPreviewLL)}
								</div>
								<div class="flex flex-wrap items-center gap-2">
									<span class="whitespace-nowrap text-sm">{t('content.generatorPage.paymentVia', embedPreviewLL)}</span>
									<div class="relative min-w-[140px] flex-1">
										<select
											bind:value={previewPortal}
											class="w-full cursor-context-menu appearance-none border-0 bg-transparent py-1 pr-7 text-sm font-bold text-slate-900 focus:outline-none focus:ring-0"
											aria-label={t('content.generatorPage.paymentVia', embedPreviewLL)}
										>
											{#each providersSorted as p (p.id)}
												<option value={p.id}>{p.title}</option>
											{/each}
										</select>
										<span
											class="pointer-events-none absolute right-1 top-1/2 -mt-0.5 border-x-[5px] border-x-transparent border-t-[6px] border-t-slate-800"
											aria-hidden="true"
										></span>
									</div>
								</div>
							</div>
						</div>
						<button
							type="button"
							disabled
							class="mt-3 w-full cursor-pointer rounded-full bg-[#ef6100] py-2.5 text-sm font-semibold text-white shadow-md shadow-orange-500/35"
						>
							{previewButtonLabel}
						</button>
					</div>
				</section>

				<section>
					<h2 class="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
						{t('content.generatorPage.sectionSnippet', $LL)}
					</h2>
					{#if snippet}
						<div class="space-y-3">
							<p class="text-xs text-gray-500 dark:text-gray-400">
								{t('content.generatorPage.embedNote', $LL)}
							</p>
							<pre
								class="max-h-80 overflow-auto rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
							><code>{snippet}</code></pre>
							<button
								type="button"
								class="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
								onclick={copySnippet}
							>
								<Copy class="size-4" aria-hidden="true" />
								{copied ? t('content.generatorPage.copied', $LL) : t('content.generatorPage.copy', $LL)}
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
