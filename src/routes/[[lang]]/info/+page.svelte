<script lang="ts">
	import { page } from '$app/state';
	import { LL } from '#lib/helpers/i18n.js';
	import { t, pathWithLocale, type LLType } from '#lib/helpers/i18n.js';
	import { getSiteConfig } from '#lib/helpers/siteConfig.js';

	const defaultLocale = getSiteConfig()?.language?.defaultLocale ?? 'en';
	$: locale = (page.data as { locale?: string }).locale ?? defaultLocale;

	function loc(path: string): string {
		return pathWithLocale(path, locale, defaultLocale);
	}

	const merchantWebhookExample =
		'{"addressFrom":"user_wallet_or_id","addressTo":"merchant_recv_id","amount":"100","currency":"xcb","customData":{"orderId":"42"},"paymentId":"a1b2c3d4e5f6789012345678abcdef","status":"completed","swap":false}';
	const providerDataSignatureExample =
		'X-Signature: eyJhbGciOiJFZERTQSIsImI2NCI6ZmFsc2UsImtpZCI6InNpZ25pbmcta2V5LTAxIn0..BASE64URL_SIGNATURE';
	const providerJwksExample = `{
	"keys": [
		{
			"kty": "OKP",
			"crv": "Ed25519",
			"kid": "signing-key-01",
			"use": "sig",
			"alg": "EdDSA",
			"x": "BASE64URL_PUBLIC_KEY"
		}
	]
}`;
	const providerJwkPrivateExample = `{
	"kty": "OKP",
	"crv": "Ed25519",
	"kid": "signing-key-01",
	"use": "sig",
	"alg": "EdDSA",
	"x": "BASE64URL_PUBLIC_KEY",
	"d": "BASE64URL_PRIVATE_KEY"
}`;
	const jwksStepKeys = [
		'content.infoPage.jwksStep1',
		'content.infoPage.jwksStep2',
		'content.infoPage.jwksStep3',
		'content.infoPage.jwksStep4',
		'content.infoPage.jwksStep5'
	] as const;

	/** Illustrative URLs (labels are translated; paths are technical). */
	const linkExampleInbound =
		'https://corepay.money/link?address=ping%3AMERCHANT123&currency=xcb&lang=en';
	const linkExampleOutbound =
		'https://provider-pay.example/path?address=MERCHANT123&currency=xcb&payment-id=a1b2c3d4e5f6789012345678abcdef&ref-code=spjSUXQo';

	type LinkReqKind = 'required' | 'optional';

	const linkInboundRows: { param: string; req: LinkReqKind; descKey: string }[] = [
		{ param: 'address', req: 'required', descKey: 'content.infoPage.linkParamDescAddress' },
		{ param: 'currency', req: 'required', descKey: 'content.infoPage.linkParamDescCurrency' },
		{ param: 'portal', req: 'optional', descKey: 'content.infoPage.linkParamDescPortal' },
		{ param: 'provider', req: 'optional', descKey: 'content.infoPage.linkParamDescProvider' },
		{ param: 'lang', req: 'optional', descKey: 'content.infoPage.linkParamDescLang' },
		{ param: 'amount', req: 'optional', descKey: 'content.infoPage.linkParamDescAmount' },
		{ param: 'digitize', req: 'optional', descKey: 'content.infoPage.linkParamDescDigitize' },
		{ param: 'donate', req: 'optional', descKey: 'content.infoPage.linkParamDescDonate' },
		{ param: 'rc', req: 'optional', descKey: 'content.infoPage.linkParamDescRc' },
		{ param: 'fiat', req: 'optional', descKey: 'content.infoPage.linkParamDescFiat' },
		{ param: 'dl', req: 'optional', descKey: 'content.infoPage.linkParamDescDl' },
		{ param: 'swap', req: 'optional', descKey: 'content.infoPage.linkParamDescSwap' },
		{ param: 'org', req: 'optional', descKey: 'content.infoPage.linkParamDescOrg' },
		{ param: 'item', req: 'optional', descKey: 'content.infoPage.linkParamDescItem' },
		{ param: 'photo', req: 'optional', descKey: 'content.infoPage.linkParamDescPhoto' },
		{ param: 'item-photo', req: 'optional', descKey: 'content.infoPage.linkParamDescItemPhoto' },
		{ param: 'wh', req: 'optional', descKey: 'content.infoPage.linkParamDescWh' },
		{ param: 'data', req: 'optional', descKey: 'content.infoPage.linkParamDescData' }
	];

	const webhookBodyRows: { key: string; req: LinkReqKind; descKey: string }[] = [
		{ key: 'paymentId', req: 'required', descKey: 'content.infoPage.webhooksBodyDescPaymentId' },
		{ key: 'amount', req: 'required', descKey: 'content.infoPage.webhooksBodyDescAmount' },
		{ key: 'currency', req: 'required', descKey: 'content.infoPage.webhooksBodyDescCurrency' },
		{ key: 'swap', req: 'optional', descKey: 'content.infoPage.webhooksBodyDescSwap' },
		{ key: 'status', req: 'required', descKey: 'content.infoPage.webhooksBodyDescStatus' },
		{ key: 'addressTo', req: 'required', descKey: 'content.infoPage.webhooksBodyDescAddressTo' },
		{ key: 'addressFrom', req: 'required', descKey: 'content.infoPage.webhooksBodyDescAddressFrom' },
		{ key: 'customData', req: 'optional', descKey: 'content.infoPage.webhooksBodyDescCustomData' }
	];

	const linkOutboundRows: { param: string; req: LinkReqKind; descKey: string }[] = [
		{ param: 'address', req: 'required', descKey: 'content.infoPage.linkOutDescAddress' },
		{ param: 'currency', req: 'required', descKey: 'content.infoPage.linkOutDescCurrency' },
		{ param: 'payment-id', req: 'required', descKey: 'content.infoPage.linkOutDescPaymentId' },
		{ param: 'ref-code', req: 'optional', descKey: 'content.infoPage.linkOutDescRefCode' },
		{ param: 'lang', req: 'optional', descKey: 'content.infoPage.linkOutDescLang' },
		{ param: 'amount', req: 'optional', descKey: 'content.infoPage.linkOutDescAmount' },
		{ param: 'digitize', req: 'optional', descKey: 'content.infoPage.linkOutDescDigitize' },
		{ param: 'dl', req: 'optional', descKey: 'content.infoPage.linkOutDescDl' },
		{ param: 'fiat', req: 'optional', descKey: 'content.infoPage.linkOutDescFiat' },
		{ param: 'donate', req: 'optional', descKey: 'content.infoPage.linkOutDescDonate' },
		{ param: 'rc', req: 'optional', descKey: 'content.infoPage.linkOutDescRc' },
		{ param: 'swap', req: 'optional', descKey: 'content.infoPage.linkOutDescSwap' },
		{ param: 'org', req: 'optional', descKey: 'content.infoPage.linkOutDescOrg' },
		{ param: 'item', req: 'optional', descKey: 'content.infoPage.linkOutDescItem' },
		{ param: 'photo', req: 'optional', descKey: 'content.infoPage.linkOutDescPhoto' },
		{ param: 'item-photo', req: 'optional', descKey: 'content.infoPage.linkOutDescItemPhoto' }
	];

	function linkReqBadge(kind: LinkReqKind, ll: LLType): string {
		switch (kind) {
			case 'required':
				return t('content.infoPage.linkReqBadgeRequired', ll);
			case 'optional':
				return t('content.infoPage.linkReqBadgeOptional', ll);
		}
	}

	const tocItems = [
		{ href: '#overview', labelKey: 'content.infoPage.navOverview' },
		{ href: '#stack', labelKey: 'content.infoPage.navStack' },
		{ href: '#provider-requirements', labelKey: 'content.infoPage.navProviderRequirements' },
		{ href: '#data-api', labelKey: 'content.infoPage.navDataApi' },
		{ href: '#generator', labelKey: 'content.infoPage.navGenerator' },
		{ href: '#link-params', labelKey: 'content.infoPage.navLinkParams' },
		{ href: '#webhooks', labelKey: 'content.infoPage.navWebhooks' },
		{ href: '#rest-api', labelKey: 'content.infoPage.navApi' }
	] as const;

	const providerRequirementRows = [
		{
			reqKey: 'content.infoPage.providerRequirementsReqPaymentLink',
			descKey: 'content.infoPage.providerRequirementsDescPaymentLink'
		},
		{
			reqKey: 'content.infoPage.providerRequirementsReqPaymentId',
			descKey: 'content.infoPage.providerRequirementsDescPaymentId'
		},
		{
			reqKey: 'content.infoPage.providerRequirementsReqWebhook',
			descKey: 'content.infoPage.providerRequirementsDescWebhook'
		},
		{
			reqKey: 'content.infoPage.providerRequirementsReqReferral',
			descKey: 'content.infoPage.providerRequirementsDescReferral'
		}
	] as const;
</script>

<svelte:head>
	<title>{t('content.infoPage.metaTitle', $LL)}</title>
	<meta name="description" content={t('content.infoPage.metaDescription', $LL)} />
</svelte:head>

<div
	class="box-border mx-auto flex max-w-6xl flex-col gap-10 px-4 pb-16 pt-10 md:gap-14 md:pt-14 lg:gap-16"
>
	<header class="max-w-3xl">
		<h1 class="mb-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-white md:text-4xl">
			{t('content.infoPage.title', $LL)}
		</h1>
		<p class="leading-relaxed text-gray-600 dark:text-gray-400">
			{t('content.infoPage.lead', $LL)}
		</p>
	</header>

	<details class="group rounded-xl border border-slate-300/60 bg-slate-50/90 px-4 py-3 dark:border-slate-600/50 dark:bg-slate-800/35 lg:hidden">
		<summary
			class="cursor-pointer list-none font-medium text-slate-800 dark:text-slate-200 [&::-webkit-details-marker]:hidden"
		>
			{t('content.infoPage.toc', $LL)}
		</summary>
		<ul class="mt-3 space-y-2 border-t border-slate-200/80 pt-3 text-sm dark:border-slate-600/50">
			{#each tocItems as item}
				<li>
					<a
						href={item.href}
						class="text-blue-600 hover:text-blue-800 hover:underline dark:text-blue-400 dark:hover:text-blue-300"
					>
						{t(item.labelKey, $LL)}
					</a>
				</li>
			{/each}
		</ul>
	</details>

	<div class="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,13.5rem)] lg:items-start lg:gap-12 xl:gap-16">
		<div class="min-w-0 space-y-14 md:space-y-16">
			<section id="overview" class="scroll-mt-28">
				<h2 class="mb-4 text-xl font-semibold text-gray-900 dark:text-white md:text-2xl">
					{t('content.infoPage.overviewTitle', $LL)}
				</h2>
				<div class="space-y-4 leading-relaxed text-gray-600 dark:text-gray-400">
					<p>{t('content.infoPage.overviewP1', $LL)}</p>
					<p>{t('content.infoPage.overviewP2', $LL)}</p>
				</div>
			</section>

			<section id="stack" class="scroll-mt-28">
				<h2 class="mb-4 text-xl font-semibold text-gray-900 dark:text-white md:text-2xl">
					{t('content.infoPage.stackTitle', $LL)}
				</h2>
				<div class="space-y-4 leading-relaxed text-gray-600 dark:text-gray-400">
					<p>{t('content.infoPage.stackP1', $LL)}</p>
					<p>{t('content.infoPage.stackP2', $LL)}</p>
				</div>
			</section>

			<section id="provider-requirements" class="scroll-mt-28">
				<h2 class="mb-4 text-xl font-semibold text-gray-900 dark:text-white md:text-2xl">
					{t('content.infoPage.providerRequirementsTitle', $LL)}
				</h2>
				<p class="mb-6 leading-relaxed text-gray-600 dark:text-gray-400">
					{t('content.infoPage.providerRequirementsIntro', $LL)}
				</p>
				<div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-600/60">
					<table class="w-full min-w-[20rem] border-collapse text-left text-sm">
						<thead>
							<tr class="border-b border-slate-200 bg-slate-50/95 dark:border-slate-600/60 dark:bg-slate-800/50">
								<th class="px-4 py-3 font-semibold text-gray-900 dark:text-white">
									{t('content.infoPage.tableColRequirement', $LL)}
								</th>
								<th class="px-4 py-3 font-semibold text-gray-900 dark:text-white">
									{t('content.infoPage.tableColDesc', $LL)}
								</th>
							</tr>
						</thead>
						<tbody class="divide-y divide-slate-200 dark:divide-slate-600/50">
							{#each providerRequirementRows as row}
								<tr class="bg-white/80 dark:bg-slate-900/20">
									<td class="px-4 py-3 align-top font-medium text-slate-800 dark:text-slate-200">
										{t(row.reqKey, $LL)}
									</td>
									<td class="px-4 py-3 text-slate-600 dark:text-slate-400">
										{t(row.descKey, $LL)}
									</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			</section>

			<section id="data-api" class="scroll-mt-28">
				<h2 class="mb-4 text-xl font-semibold text-gray-900 dark:text-white md:text-2xl">
					{t('content.infoPage.dataApiTitle', $LL)}
				</h2>
				<div
					class="space-y-4 leading-relaxed text-gray-600 dark:text-gray-400 [&_code]:rounded [&_code]:bg-slate-100 [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono dark:[&_code]:bg-slate-800 dark:[&_code]:text-slate-200"
				>
					<!-- eslint-disable-next-line svelte/no-at-html-tags -- trusted i18n copy only -->
					<p>{@html t('content.infoPage.dataApiP1', $LL)}</p>
					<!-- eslint-disable-next-line svelte/no-at-html-tags -- trusted i18n copy only -->
					<p>{@html t('content.infoPage.dataApiP2', $LL)}</p>
				</div>
					<div class="mt-6 rounded-2xl border border-slate-200/90 bg-slate-50/90 p-4 dark:border-slate-600/60 dark:bg-slate-900/35">
						<p class="text-sm font-semibold text-slate-900 dark:text-white">
							{t('content.infoPage.providerSignatureTitle', $LL)}
						</p>
						<p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
							<!-- eslint-disable-next-line svelte/no-at-html-tags -- trusted i18n copy only -->
							{@html t('content.infoPage.providerSignatureBody', $LL)}
						</p>
					<pre
						class="mt-3 overflow-x-auto rounded-xl border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-800 dark:border-slate-600/60 dark:bg-slate-950/60 dark:text-slate-200"
					><code>{providerDataSignatureExample}</code></pre>
				</div>
				<div class="mt-6 rounded-2xl border border-slate-200/90 bg-white/90 p-4 dark:border-slate-600/60 dark:bg-slate-950/35">
					<h3 class="text-sm font-semibold text-slate-900 dark:text-white">
						{t('content.infoPage.jwksTitle', $LL)}
					</h3>
					<ol class="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
						{#each jwksStepKeys as key}
							<li>
								<!-- eslint-disable-next-line svelte/no-at-html-tags -- trusted i18n copy only -->
								{@html t(key, $LL)}
							</li>
						{/each}
					</ol>
					<p class="mt-4 text-sm font-medium text-slate-800 dark:text-slate-100">
						{t('content.infoPage.jwksPrivateLabel', $LL)}
					</p>
					<pre
						class="mt-2 overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-800 dark:border-slate-600/60 dark:bg-slate-900/60 dark:text-slate-200"
					><code>{providerJwkPrivateExample}</code></pre>
					<p class="mt-4 text-sm font-medium text-slate-800 dark:text-slate-100">
						<!-- eslint-disable-next-line svelte/no-at-html-tags -- trusted i18n copy only -->
						{@html t('content.infoPage.jwksPublicLabel', $LL)}
					</p>
					<pre
						class="mt-2 overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-800 dark:border-slate-600/60 dark:bg-slate-900/60 dark:text-slate-200"
					><code>{providerJwksExample}</code></pre>
				</div>
			</section>

			<section id="generator" class="scroll-mt-28">
				<h2 class="mb-4 text-xl font-semibold text-gray-900 dark:text-white md:text-2xl">
					{t('content.infoPage.generatorTitle', $LL)}
				</h2>
				<p class="leading-relaxed text-gray-600 dark:text-gray-400">
					{t('content.infoPage.generatorP1', $LL)}
					<a
						href={loc('/generator')}
						class="whitespace-nowrap text-blue-600 hover:underline dark:text-blue-400"
					>
						{loc('/generator')}
					</a>
				</p>
			</section>

			<section id="link-params" class="scroll-mt-28">
				<h2 class="mb-4 text-xl font-semibold text-gray-900 dark:text-white md:text-2xl">
					{t('content.infoPage.linkParamsTitle', $LL)}
				</h2>
				<div class="mb-8 space-y-4 leading-relaxed text-gray-600 dark:text-gray-400">
					<p>{t('content.infoPage.linkParamsIntro1', $LL)}</p>
					<p>{t('content.infoPage.linkParamsIntro2', $LL)}</p>
					<p>{t('content.infoPage.linkParamsIntro3', $LL)}</p>
				</div>

				<h3 class="mb-3 text-lg font-semibold text-gray-900 dark:text-white">
					{t('content.infoPage.linkParamsInboundTitle', $LL)}
				</h3>
				<div class="mb-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-600/60">
					<table class="w-full min-w-[22rem] border-collapse text-left text-sm">
						<thead>
							<tr class="border-b border-slate-200 bg-slate-50/95 dark:border-slate-600/60 dark:bg-slate-800/50">
								<th class="px-4 py-3 font-semibold text-gray-900 dark:text-white">
									{t('content.infoPage.linkTableColParameter', $LL)}
								</th>
								<th class="px-4 py-3 font-semibold text-gray-900 dark:text-white">
									{t('content.infoPage.linkTableColReq', $LL)}
								</th>
								<th class="px-4 py-3 font-semibold text-gray-900 dark:text-white">
									{t('content.infoPage.linkTableColDesc', $LL)}
								</th>
							</tr>
						</thead>
						<tbody class="divide-y divide-slate-200 dark:divide-slate-600/50">
							{#each linkInboundRows as row}
								<tr class="bg-white/80 dark:bg-slate-900/20">
									<td class="px-4 py-3 align-top font-mono text-xs text-slate-900 dark:text-slate-100">
										{row.param}
									</td>
									<td class="whitespace-nowrap px-4 py-3 align-top text-slate-700 dark:text-slate-300">
										{linkReqBadge(row.req, $LL)}
									</td>
									<td class="px-4 py-3 text-slate-600 dark:text-slate-400 [&_code]:rounded [&_code]:bg-slate-100 [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono dark:[&_code]:bg-slate-800 dark:[&_code]:text-slate-200">
										<!-- eslint-disable-next-line svelte/no-at-html-tags -- trusted i18n copy only -->
										{@html t(row.descKey, $LL)}
									</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>

				<p class="mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
					{t('content.infoPage.linkExampleInboundTitle', $LL)}
				</p>
				<pre
					class="mb-2 overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-800 dark:border-slate-600/60 dark:bg-slate-900/60 dark:text-slate-200"
				><code>{linkExampleInbound}</code></pre>
				<p class="mb-10 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
					{t('content.infoPage.linkExampleInboundNote', $LL)}
				</p>

				<h3 class="mb-3 text-lg font-semibold text-gray-900 dark:text-white">
					{t('content.infoPage.linkParamsOutboundTitle', $LL)}
				</h3>
				<p class="mb-4 leading-relaxed text-gray-600 dark:text-gray-400">
					{t('content.infoPage.linkParamsOutboundIntro', $LL)}
				</p>
				<p class="mb-4 leading-relaxed text-gray-600 dark:text-gray-400">
					{t('content.infoPage.linkParamsOutboundRemapNote', $LL)}
				</p>
				<div class="mb-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-600/60">
					<table class="w-full min-w-[22rem] border-collapse text-left text-sm">
						<thead>
							<tr class="border-b border-slate-200 bg-slate-50/95 dark:border-slate-600/60 dark:bg-slate-800/50">
								<th class="px-4 py-3 font-semibold text-gray-900 dark:text-white">
									{t('content.infoPage.linkTableColParameter', $LL)}
								</th>
								<th class="px-4 py-3 font-semibold text-gray-900 dark:text-white">
									{t('content.infoPage.linkTableColReq', $LL)}
								</th>
								<th class="px-4 py-3 font-semibold text-gray-900 dark:text-white">
									{t('content.infoPage.linkTableColDesc', $LL)}
								</th>
							</tr>
						</thead>
						<tbody class="divide-y divide-slate-200 dark:divide-slate-600/50">
							{#each linkOutboundRows as row}
								<tr class="bg-white/80 dark:bg-slate-900/20">
									<td class="px-4 py-3 align-top font-mono text-xs text-slate-900 dark:text-slate-100">
										{row.param}
									</td>
									<td class="whitespace-nowrap px-4 py-3 align-top text-slate-700 dark:text-slate-300">
										{linkReqBadge(row.req, $LL)}
									</td>
									<td class="px-4 py-3 text-slate-600 dark:text-slate-400 [&_code]:rounded [&_code]:bg-slate-100 [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono dark:[&_code]:bg-slate-800 dark:[&_code]:text-slate-200">
										<!-- eslint-disable-next-line svelte/no-at-html-tags -- trusted i18n copy only -->
										{@html t(row.descKey, $LL)}
									</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>

				<p class="mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
					{t('content.infoPage.linkExampleOutboundTitle', $LL)}
				</p>
				<pre
					class="mb-2 overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-800 dark:border-slate-600/60 dark:bg-slate-900/60 dark:text-slate-200"
				><code>{linkExampleOutbound}</code></pre>
				<p class="leading-relaxed text-gray-600 dark:text-gray-400">
					{t('content.infoPage.linkParamsProviderCustomizationNote', $LL)}
				</p>
			</section>

			<section id="webhooks" class="scroll-mt-28">
				<h2 class="mb-4 text-xl font-semibold text-gray-900 dark:text-white md:text-2xl">
					{t('content.infoPage.webhooksTitle', $LL)}
				</h2>
				<div class="space-y-4 leading-relaxed text-gray-600 dark:text-gray-400">
					<p>{t('content.infoPage.webhooksP1', $LL)}</p>
					<!-- eslint-disable-next-line svelte/no-at-html-tags -- trusted i18n copy only -->
					<p>{@html t('content.infoPage.webhooksP2', $LL)}</p>
				</div>

				<h3 class="mb-3 mt-8 text-lg font-semibold text-gray-900 dark:text-white">
					{t('content.infoPage.webhooksTableTitle', $LL)}
				</h3>
				<div class="mb-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-600/60">
					<table class="w-full min-w-[22rem] border-collapse text-left text-sm">
						<thead>
							<tr class="border-b border-slate-200 bg-slate-50/95 dark:border-slate-600/60 dark:bg-slate-800/50">
								<th class="px-4 py-3 font-semibold text-gray-900 dark:text-white">
									{t('content.infoPage.webhooksTableColKey', $LL)}
								</th>
								<th class="px-4 py-3 font-semibold text-gray-900 dark:text-white">
									{t('content.infoPage.linkTableColReq', $LL)}
								</th>
								<th class="px-4 py-3 font-semibold text-gray-900 dark:text-white">
									{t('content.infoPage.linkTableColDesc', $LL)}
								</th>
							</tr>
						</thead>
						<tbody class="divide-y divide-slate-200 dark:divide-slate-600/50">
							{#each webhookBodyRows as row}
								<tr class="bg-white/80 dark:bg-slate-900/20">
									<td class="px-4 py-3 align-top font-mono text-xs text-slate-900 dark:text-slate-100">
										{row.key}
									</td>
									<td class="whitespace-nowrap px-4 py-3 align-top text-slate-700 dark:text-slate-300">
										{linkReqBadge(row.req, $LL)}
									</td>
									<td class="px-4 py-3 text-slate-600 dark:text-slate-400 [&_code]:rounded [&_code]:bg-slate-100 [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono dark:[&_code]:bg-slate-800 dark:[&_code]:text-slate-200">
										<!-- eslint-disable-next-line svelte/no-at-html-tags -- trusted i18n copy only -->
										{@html t(row.descKey, $LL)}
									</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>

				<div
					class="space-y-4 leading-relaxed text-gray-600 dark:text-gray-400 [&_code]:rounded [&_code]:bg-slate-100 [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono dark:[&_code]:bg-slate-800 dark:[&_code]:text-slate-200"
				>
					<!-- eslint-disable-next-line svelte/no-at-html-tags -- trusted i18n copy only -->
					<p>{@html t('content.infoPage.webhooksP3', $LL)}</p>
					<!-- eslint-disable-next-line svelte/no-at-html-tags -- trusted i18n copy only -->
					<p>{@html t('content.infoPage.webhooksP4', $LL)}</p>
					<p class="text-sm font-medium text-slate-700 dark:text-slate-300">
						{t('content.infoPage.webhooksExampleTitle', $LL)}
					</p>
					<pre
						class="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-800 dark:border-slate-600/60 dark:bg-slate-900/60 dark:text-slate-200"
					><code>{merchantWebhookExample}</code></pre>
			</div>
			</section>

			<section id="rest-api" class="scroll-mt-28">
				<h2 class="mb-4 text-xl font-semibold text-gray-900 dark:text-white md:text-2xl">
					{t('content.infoPage.apiTitle', $LL)}
				</h2>
				<p class="mb-4 leading-relaxed text-gray-600 dark:text-gray-400">
					{t('content.infoPage.apiP1', $LL)}
				</p>
				<ul
					class="list-disc space-y-3 pl-5 leading-relaxed text-gray-600 dark:text-gray-400 [&_code]:rounded [&_code]:bg-slate-100 [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono dark:[&_code]:bg-slate-800 dark:[&_code]:text-slate-200"
				>
					<li>{t('content.infoPage.apiLiProviders', $LL)}</li>
					<!-- eslint-disable-next-line svelte/no-at-html-tags -- trusted i18n copy only -->
					<li>{@html t('content.infoPage.apiLiData', $LL)}</li>
					<li>{t('content.infoPage.apiLiHealth', $LL)}</li>
					<li>{t('content.infoPage.apiLiPing', $LL)}</li>
				</ul>
				<p class="mt-4 text-sm text-slate-500 dark:text-slate-500">
					{t('content.infoPage.versionNote', $LL)}
				</p>
			</section>
		</div>

		<nav
			class="sticky top-28 hidden min-w-0 self-start border-l border-slate-200 pl-4 text-left dark:border-slate-600 lg:block"
			aria-label={t('content.infoPage.toc', $LL)}
		>
			<p class="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
				{t('content.infoPage.toc', $LL)}
			</p>
			<ul class="space-y-2 text-sm">
				{#each tocItems as item}
					<li>
						<a
							href={item.href}
							class="text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
						>
							{t(item.labelKey, $LL)}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
	</div>
</div>
