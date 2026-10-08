<script lang="ts">
	import { page } from '$app/state';
	import {
		BookOpen,
		Code,
		KeyRound,
		LayersPlus,
		Landmark,
		Layers,
		Link2,
		MessageCircleQuestionMark,
		ShieldCheck,
		Zap
	} from '@lucide/svelte';
	import { LL } from '#lib/helpers/i18n.js';
	import { t, pathWithLocale } from '#lib/helpers/i18n.js';
	import { getSiteConfig } from '#lib/helpers/siteConfig.js';

	const defaultLocale = getSiteConfig()?.language?.defaultLocale ?? 'en';
	$: locale = (page.data as { locale?: string }).locale ?? defaultLocale;

	function loc(path: string): string {
		return pathWithLocale(path, locale, defaultLocale);
	}

	$: supportProviderApplyHref = `${loc('/support')}?subject=providerListing`;
</script>

<svelte:head>
	<title>{t('content.homePage.metaTitle', $LL)}</title>
	<meta name="description" content={t('content.homePage.metaDescription', $LL)} />
</svelte:head>

<section class="mx-auto max-w-6xl px-4 pb-2 pt-8 md:pt-10 lg:pt-8">
	<div
		class="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-b from-slate-50 to-white shadow-sm dark:border-slate-700/70 dark:from-slate-900/90 dark:to-slate-950"
	>
		<div
			class="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(16,185,129,0.12),transparent)] dark:bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(16,185,129,0.08),transparent)]"
			aria-hidden="true"
		></div>
		<div class="relative mx-auto flex max-w-3xl flex-col items-center px-4 py-16 text-center md:py-24">
			<h1 class="mb-3 text-4xl font-bold tracking-tight text-slate-900 dark:text-white md:text-6xl">
				{t('content.homePage.heroTitle', $LL)}
			</h1>
			<p class="mb-2 text-xl text-slate-600 dark:text-slate-300 md:text-2xl">
				{t('content.homePage.heroTagline', $LL)}
			</p>
			<p class="mb-10 max-w-2xl text-base leading-relaxed text-slate-500 dark:text-slate-400">
				{t('content.homePage.heroLead', $LL)}
			</p>
			<div class="flex w-full max-w-xl flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
				<a
					href={loc('/generator')}
					class="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-center font-semibold text-white! no-underline! shadow-sm transition-colors hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500"
				>
					<Zap class="h-5 w-5 shrink-0 opacity-95" />
					{t('content.homePage.ctaBuildEmbed', $LL)}
				</a>
				<a
					href={loc('/info')}
					class="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-center font-medium text-slate-800 no-underline shadow-sm transition-colors hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:bg-slate-800"
				>
					<BookOpen class="h-5 w-5 shrink-0 opacity-80" />
					{t('content.homePage.ctaSystemInfo', $LL)}
				</a>
			</div>
			<div class="mt-4 flex w-full max-w-xl flex-wrap justify-center gap-2">
				<a
					href={loc('/providers')}
					class="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-emerald-700 no-underline hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/40"
				>
					<Landmark class="h-4 w-4 shrink-0" />
					{t('content.homePage.ctaProviders', $LL)}
				</a>
				<a
					href={loc('/support')}
					class="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-emerald-700 no-underline hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/40"
				>
					<MessageCircleQuestionMark class="h-4 w-4 shrink-0" />
					{t('content.homePage.ctaSupport', $LL)}
				</a>
				<a
					href={loc('/keys')}
					class="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-emerald-700 no-underline hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/40"
				>
					<KeyRound class="h-4 w-4 shrink-0" />
					{t('content.homePage.ctaKeyRegistry', $LL)}
				</a>
			</div>
		</div>
	</div>
</section>

<section class="mx-auto max-w-6xl px-4 py-14 md:py-20">
	<h2 class="mb-10 text-center text-2xl font-semibold text-slate-900 dark:text-white md:text-3xl">
		{t('content.homePage.topicsTitle', $LL)}
	</h2>
	<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
		<div
			class="rounded-2xl border border-slate-200/90 bg-slate-50/90 p-6 shadow-sm transition-shadow hover:shadow-md dark:border-slate-700/70 dark:bg-slate-800/40"
		>
			<div
				class="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400"
			>
				<Link2 class="h-5 w-5" />
			</div>
			<h3 class="mb-2 text-lg font-semibold text-slate-900 dark:text-white">
				{t('content.homePage.topicGatewayTitle', $LL)}
			</h3>
			<p class="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
				{t('content.homePage.topicGatewayBody', $LL)}
			</p>
		</div>

		<div
			class="rounded-2xl border border-slate-200/90 bg-slate-50/90 p-6 shadow-sm transition-shadow hover:shadow-md dark:border-slate-700/70 dark:bg-slate-800/40"
		>
			<div
				class="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400"
			>
				<Code class="h-5 w-5" />
			</div>
			<h3 class="mb-2 text-lg font-semibold text-slate-900 dark:text-white">
				{t('content.homePage.topicGeneratorTitle', $LL)}
			</h3>
			<p class="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
				{t('content.homePage.topicGeneratorBody', $LL)}
			</p>
		</div>

		<div
			class="rounded-2xl border border-slate-200/90 bg-slate-50/90 p-6 shadow-sm transition-shadow hover:shadow-md dark:border-slate-700/70 dark:bg-slate-800/40"
		>
			<div
				class="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400"
			>
				<Zap class="h-5 w-5" />
			</div>
			<h3 class="mb-2 text-lg font-semibold text-slate-900 dark:text-white">
				{t('content.homePage.topicApiTitle', $LL)}
			</h3>
			<p class="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
				{t('content.homePage.topicApiBody', $LL)}
			</p>
		</div>

		<div
			class="rounded-2xl border border-slate-200/90 bg-slate-50/90 p-6 shadow-sm transition-shadow hover:shadow-md dark:border-slate-700/70 dark:bg-slate-800/40"
		>
			<div
				class="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400"
			>
				<ShieldCheck class="h-5 w-5" />
			</div>
			<h3 class="mb-2 text-lg font-semibold text-slate-900 dark:text-white">
				{t('content.homePage.topicWebhooksTitle', $LL)}
			</h3>
			<p class="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
				{t('content.homePage.topicWebhooksBody', $LL)}
			</p>
		</div>

		<div
			class="rounded-2xl border border-slate-200/90 bg-slate-50/90 p-6 shadow-sm transition-shadow hover:shadow-md dark:border-slate-700/70 dark:bg-slate-800/40"
		>
			<div
				class="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400"
			>
				<KeyRound class="h-5 w-5" />
			</div>
			<h3 class="mb-2 text-lg font-semibold text-slate-900 dark:text-white">
				{t('content.homePage.topicKeysTitle', $LL)}
			</h3>
			<p class="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
				{t('content.homePage.topicKeysBody', $LL)}
			</p>
		</div>

		<div
			class="rounded-2xl border border-slate-200/90 bg-slate-50/90 p-6 shadow-sm transition-shadow hover:shadow-md dark:border-slate-700/70 dark:bg-slate-800/40"
		>
			<div
				class="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400"
			>
				<Landmark class="h-5 w-5" />
			</div>
			<h3 class="mb-2 text-lg font-semibold text-slate-900 dark:text-white">
				{t('content.homePage.topicProvidersTitle', $LL)}
			</h3>
			<p class="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
				{t('content.homePage.topicProvidersBody', $LL)}
			</p>
		</div>
	</div>
</section>

<section class="mx-auto flex max-w-6xl flex-col gap-10 px-4 pb-20 md:gap-12 md:pb-24">
	<div
		class="rounded-2xl border border-slate-200/90 bg-gradient-to-br from-slate-50 to-white p-8 shadow-sm dark:border-slate-700/70 dark:from-slate-800/30 dark:to-slate-900/40 md:p-10"
	>
		<div class="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-slate-200/80 text-slate-700 dark:bg-slate-700 dark:text-slate-200">
			<Layers class="h-5 w-5" />
		</div>
		<h2 class="mb-3 text-xl font-semibold text-slate-900 dark:text-white md:text-2xl">
			{t('content.homePage.multiProviderTitle', $LL)}
		</h2>
		<p class="mb-6 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
			{t('content.homePage.multiProviderBody', $LL)}
		</p>
		<div class="flex flex-wrap gap-3">
			<a
				href={loc('/providers')}
				class="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 no-underline transition-colors hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
			>
				<Landmark class="h-4 w-4 shrink-0 opacity-80" />
				{t('content.homePage.ctaProviderList', $LL)}
			</a>
			<a
				href={supportProviderApplyHref}
				class="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 no-underline transition-colors hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
			>
				<LayersPlus class="h-4 w-4 shrink-0 opacity-80" />
				{t('content.homePage.ctaBecomeProvider', $LL)}
			</a>
		</div>
	</div>

	<section
		class="relative overflow-hidden rounded-3xl border-0 bg-gradient-to-br from-emerald-50/95 via-white to-slate-50/95 px-6 pb-14 pt-12 text-center dark:from-emerald-950/30 dark:via-gray-900/95 dark:to-slate-950 md:px-10 md:pb-16 md:pt-14"
		aria-labelledby="home-integration-cta-heading"
	>
		<div
			class="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full bg-emerald-400/15 blur-[48px] dark:bg-emerald-400/10"
			aria-hidden="true"
		></div>
		<div
			class="pointer-events-none absolute -bottom-16 -left-16 size-48 rounded-full bg-slate-400/15 blur-[48px] dark:bg-white/5"
			aria-hidden="true"
		></div>
		<h2
			id="home-integration-cta-heading"
			class="relative m-0 text-lg font-semibold text-gray-900 md:text-xl dark:text-white"
		>
			{t('content.homePage.integrationCtaTitle', $LL)}
		</h2>
		<p
			class="relative mx-auto mt-3 max-w-md text-sm leading-relaxed text-gray-600 md:text-base dark:text-gray-400"
		>
			{t('content.homePage.integrationCtaBody', $LL)}
		</p>
		<a
			href={loc('/generator')}
			class="relative mx-auto mt-9 flex w-fit min-h-12 cursor-pointer items-center justify-center rounded-full border-0 bg-emerald-600 px-10 py-3.5 text-sm font-semibold leading-snug text-white no-underline shadow-lg shadow-emerald-600/30 transition hover:bg-emerald-700 hover:text-white hover:shadow-xl hover:shadow-emerald-600/35 active:scale-[0.98] dark:bg-emerald-500 dark:shadow-emerald-500/25 dark:hover:bg-emerald-400 dark:hover:text-slate-900 dark:hover:shadow-emerald-400/30"
		>
			{t('content.homePage.integrationCtaGenerateNow', $LL)}
		</a>
	</section>
</section>
