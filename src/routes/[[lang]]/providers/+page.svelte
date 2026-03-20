<script lang="ts">
	import { ArrowUpRight } from 'lucide-svelte';
	import { page } from '$app/state';
	import { providers, type Provider } from '$data/providers';
	import { LL, t, type LLType, pathWithLocale } from '$lib/helpers/i18n';
	import { getSiteConfig } from '$lib/helpers/siteConfig';

	const defaultLocale = getSiteConfig()?.language?.defaultLocale ?? 'en';
	$: locale = (page.data as { locale?: string }).locale ?? defaultLocale;
	$: supportProviderListingHref = `${pathWithLocale('/support', locale, defaultLocale)}?subject=providerListing`;

	function providerOutboundUrl(urlString: string, refId?: string | null): string {
		let u: URL;
		try {
			u = new URL(urlString);
		} catch {
			if (!refId?.trim()) return urlString;
			return urlString + (urlString.includes('?') ? '&' : '?') + refId;
		}
		if (refId?.trim()) {
			const extra = new URLSearchParams(refId);
			for (const [k, v] of extra.entries()) {
				u.searchParams.append(k, v);
			}
		}
		return u.toString();
	}

	function providerLinkLabel(urlString: string): string {
		try {
			const u = new URL(urlString);
			const path = u.pathname.replace(/\/$/, '');
			return u.hostname + path + u.search + u.hash;
		} catch {
			return urlString.replace(/^https?:\/\//i, '').replace(/\/$/, '');
		}
	}

	function providerDescription(id: string, fallback: string, ll: LLType): string {
		const key = `content.providersPage.providers.${id}.description`;
		const v = t(key, ll as Record<string, unknown>);
		return v === key ? fallback : v;
	}

	type InactiveReason = 'suspended' | 'expired';

	function providerInactiveReason(p: Provider): InactiveReason | null {
		if (p.suspended === true) return 'suspended';
		const exp = p.expiration;
		if (exp != null && exp !== '') {
			const today = new Date().toISOString().slice(0, 10);
			if (today > exp) return 'expired';
		}
		return null;
	}
</script>

<svelte:head>
	<title>{t('content.providersPage.metaTitle', $LL)}</title>
	<meta name="description" content={t('content.providersPage.metaDescription', $LL)} />
</svelte:head>

<div
	class="box-border mx-auto flex max-w-6xl flex-col gap-14 px-4 pb-16 pt-12 md:gap-20 md:py-16 lg:gap-24"
>
	<header class="pb-2 text-center md:pb-4">
		<h1 class="mb-5 text-3xl font-bold leading-tight tracking-tight text-gray-900 dark:text-white">
			{t('content.providersPage.title', $LL)}
		</h1>
		<p class="mx-auto max-w-2xl text-[1.0625rem] leading-relaxed text-gray-600 dark:text-gray-400">
			{t('content.providersPage.lead', $LL)}
		</p>
	</header>

	<ul
		class="m-0 grid list-none grid-cols-1 gap-8 p-0 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-9 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-10"
		aria-label={t('content.providersPage.listAriaLabel', $LL)}
	>
		{#each providers as p (p.id)}
			{@const inactive = providerInactiveReason(p)}
			<li
				class="m-0 flex flex-col rounded-2xl border border-slate-300/55 bg-slate-50/95 p-6 shadow-sm transition-shadow md:rounded-[1.25rem] md:p-7 dark:border-slate-600/55 dark:bg-slate-800/40 dark:shadow-none {inactive
					? 'border-dashed border-amber-400/60 opacity-[0.88] dark:border-amber-600/45'
					: 'hover:shadow-md dark:hover:shadow-xl dark:hover:shadow-black/25'}"
			>
				{#if inactive}
					<div class="mb-3 flex flex-wrap gap-2">
						{#if inactive === 'suspended'}
							<span
								class="inline-flex rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-950 dark:bg-amber-900/40 dark:text-amber-100"
							>
								{t('content.providersPage.badgeSuspended', $LL)}
							</span>
						{:else}
							<span
								class="inline-flex rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-semibold text-rose-950 dark:bg-rose-900/40 dark:text-rose-100"
							>
								{t('content.providersPage.badgeExpired', $LL)}
							</span>
						{/if}
					</div>
				{/if}
				<div
					class="mb-5 box-border flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-300/40 bg-slate-100/75 md:size-16 md:rounded-2xl dark:border-slate-500/40 dark:bg-slate-950/45 {inactive
						? 'grayscale'
						: ''}"
				>
					<img
						src={p.icon}
						alt=""
						class="size-9 object-contain md:size-10"
						width="40"
						height="40"
						loading="lazy"
						decoding="async"
					/>
				</div>
				<h2 class="m-0 text-lg font-semibold text-gray-900 md:text-xl dark:text-white">{p.title}</h2>
				<p class="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-gray-600 dark:text-gray-400">
					{providerDescription(p.id, p.description, $LL)}
				</p>
				{#if inactive}
					<span
						class="mt-5 inline-flex max-w-full items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-500"
						title={inactive === 'suspended'
							? t('content.providersPage.badgeSuspended', $LL)
							: t('content.providersPage.badgeExpired', $LL)}
					>
						<span class="min-w-0 truncate">{providerLinkLabel(p.url)}</span>
					</span>
				{:else}
					<a
						href={providerOutboundUrl(p.url, p.refId)}
						target="_blank"
						rel="noopener noreferrer"
						class="mt-5 box-border inline-flex max-w-full items-center gap-2 text-sm font-medium text-emerald-600 no-underline transition-colors hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
					>
						<span class="min-w-0 truncate">{providerLinkLabel(p.url)}</span>
						<ArrowUpRight class="size-4 shrink-0 opacity-90" aria-hidden="true" />
					</a>
				{/if}
			</li>
		{/each}
	</ul>

	<section
		class="relative overflow-hidden rounded-3xl border-0 bg-gradient-to-br from-emerald-50/95 via-white to-slate-50/95 px-6 pb-14 pt-12 text-center dark:from-emerald-950/30 dark:via-gray-900/95 dark:to-slate-950 md:px-10 md:pb-16 md:pt-14"
		aria-labelledby="providers-cta-heading"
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
			id="providers-cta-heading"
			class="relative m-0 text-lg font-semibold text-gray-900 md:text-xl dark:text-white"
		>
			{t('content.providersPage.ctaTitle', $LL)}
		</h2>
		<p
			class="relative mx-auto mt-3 max-w-md text-sm leading-relaxed text-gray-600 md:text-base dark:text-gray-400"
		>
			{t('content.providersPage.ctaText', $LL)}
		</p>
		<a
			href={supportProviderListingHref}
			class="relative mx-auto mt-9 flex w-fit min-h-12 cursor-pointer items-center justify-center rounded-full border-0 bg-emerald-600 px-10 py-3.5 text-sm font-semibold leading-snug text-white no-underline shadow-lg shadow-emerald-600/30 transition hover:bg-emerald-700 hover:text-white hover:shadow-xl hover:shadow-emerald-600/35 active:scale-[0.98] dark:bg-emerald-500 dark:shadow-emerald-500/25 dark:hover:bg-emerald-400 dark:hover:text-slate-900 dark:hover:shadow-emerald-400/30"
			>{t('content.providersPage.ctaButton', $LL)}</a>
	</section>
</div>
