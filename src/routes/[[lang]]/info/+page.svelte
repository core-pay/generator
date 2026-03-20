<script lang="ts">
	import { page } from '$app/state';
	import { LL } from '$lib/helpers/i18n';
	import { t, pathWithLocale } from '$lib/helpers/i18n';
	import { getSiteConfig } from '$lib/helpers/siteConfig';

	const defaultLocale = getSiteConfig()?.language?.defaultLocale ?? 'en';
	$: locale = (page.data as { locale?: string }).locale ?? defaultLocale;

	function loc(path: string): string {
		return pathWithLocale(path, locale, defaultLocale);
	}

	const linkWebhookExample =
		'{"paymentId":"…","provider":"…","status":"ok","timestamp":"…"}';

	const tocItems = [
		{ href: '#overview', labelKey: 'content.infoPage.navOverview' },
		{ href: '#stack', labelKey: 'content.infoPage.navStack' },
		{ href: '#public-pages', labelKey: 'content.infoPage.navPublicPages' },
		{ href: '#link-gateway', labelKey: 'content.infoPage.navLink' },
		{ href: '#generator', labelKey: 'content.infoPage.navGenerator' },
		{ href: '#rest-api', labelKey: 'content.infoPage.navApi' },
		{ href: '#webhooks', labelKey: 'content.infoPage.navWebhooks' },
		{ href: '#data-api', labelKey: 'content.infoPage.navDataApi' },
		{ href: '#key-registry', labelKey: 'content.infoPage.navKeys' },
		{ href: '#providers', labelKey: 'content.infoPage.navProviders' },
		{ href: '#support', labelKey: 'content.infoPage.navSupport' },
		{ href: '#environment', labelKey: 'content.infoPage.navEnv' }
	] as const;

	$: publicRoutes = [
		{ path: loc('/'), descKey: 'content.infoPage.descPathHome' },
		{ path: loc('/generator'), descKey: 'content.infoPage.descPathGenerator' },
		{ path: loc('/info'), descKey: 'content.infoPage.descPathInfo' },
		{ path: loc('/providers'), descKey: 'content.infoPage.descPathProviders' },
		{ path: loc('/support'), descKey: 'content.infoPage.descPathSupport' },
		{ path: loc('/keys'), descKey: 'content.infoPage.descPathKeys' },
		{ path: loc('/keys/gpg'), descKey: 'content.infoPage.descPathKeysGpg' },
		{ path: loc('/keys/oric'), descKey: 'content.infoPage.descPathKeysOric' },
		{ path: '/link', descKey: 'content.infoPage.descPathLink' }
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
		<p class="text-[1.0625rem] leading-relaxed text-gray-600 dark:text-gray-400">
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
				<div class="space-y-4 text-[1.0625rem] leading-relaxed text-gray-600 dark:text-gray-400">
					<p>{t('content.infoPage.overviewP1', $LL)}</p>
					<p>{t('content.infoPage.overviewP2', $LL)}</p>
				</div>
			</section>

			<section id="stack" class="scroll-mt-28">
				<h2 class="mb-4 text-xl font-semibold text-gray-900 dark:text-white md:text-2xl">
					{t('content.infoPage.stackTitle', $LL)}
				</h2>
				<div class="space-y-4 text-[1.0625rem] leading-relaxed text-gray-600 dark:text-gray-400">
					<p>{t('content.infoPage.stackP1', $LL)}</p>
					<p>{t('content.infoPage.stackP2', $LL)}</p>
				</div>
			</section>

			<section id="public-pages" class="scroll-mt-28">
				<h2 class="mb-4 text-xl font-semibold text-gray-900 dark:text-white md:text-2xl">
					{t('content.infoPage.publicPagesTitle', $LL)}
				</h2>
				<p class="mb-6 text-[1.0625rem] leading-relaxed text-gray-600 dark:text-gray-400">
					{t('content.infoPage.publicPagesIntro', $LL)}
				</p>
				<div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-600/60">
					<table class="w-full min-w-[20rem] border-collapse text-left text-sm">
						<thead>
							<tr class="border-b border-slate-200 bg-slate-50/95 dark:border-slate-600/60 dark:bg-slate-800/50">
								<th class="px-4 py-3 font-semibold text-gray-900 dark:text-white">
									{t('content.infoPage.tableColPath', $LL)}
								</th>
								<th class="px-4 py-3 font-semibold text-gray-900 dark:text-white">
									{t('content.infoPage.tableColDesc', $LL)}
								</th>
							</tr>
						</thead>
						<tbody class="divide-y divide-slate-200 dark:divide-slate-600/50">
							{#each publicRoutes as row}
								<tr class="bg-white/80 dark:bg-slate-900/20">
									<td class="px-4 py-3 align-top font-mono text-xs text-slate-800 dark:text-slate-200">
										{row.path}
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

			<section id="link-gateway" class="scroll-mt-28">
				<h2 class="mb-4 text-xl font-semibold text-gray-900 dark:text-white md:text-2xl">
					{t('content.infoPage.gatewayTitle', $LL)}
				</h2>
				<div class="space-y-4 text-[1.0625rem] leading-relaxed text-gray-600 dark:text-gray-400">
					<p>{t('content.infoPage.gatewayP1', $LL)}</p>
					<p>{t('content.infoPage.gatewayP2', $LL)}</p>
					<p class="rounded-lg border border-amber-200/80 bg-amber-50/80 px-4 py-3 text-[0.9375rem] dark:border-amber-900/40 dark:bg-amber-950/25">
						{t('content.infoPage.gatewayDl', $LL)}
					</p>
				</div>
			</section>

			<section id="generator" class="scroll-mt-28">
				<h2 class="mb-4 text-xl font-semibold text-gray-900 dark:text-white md:text-2xl">
					{t('content.infoPage.generatorTitle', $LL)}
				</h2>
				<p class="text-[1.0625rem] leading-relaxed text-gray-600 dark:text-gray-400">
					{t('content.infoPage.generatorP1', $LL)}
					<a
						href={loc('/generator')}
						class="whitespace-nowrap text-blue-600 hover:underline dark:text-blue-400"
					>
						{loc('/generator')}
					</a>
				</p>
			</section>

			<section id="rest-api" class="scroll-mt-28">
				<h2 class="mb-4 text-xl font-semibold text-gray-900 dark:text-white md:text-2xl">
					{t('content.infoPage.apiTitle', $LL)}
				</h2>
				<p class="mb-4 text-[1.0625rem] leading-relaxed text-gray-600 dark:text-gray-400">
					{t('content.infoPage.apiP1', $LL)}
				</p>
				<ul class="list-disc space-y-3 pl-5 text-[1.0625rem] leading-relaxed text-gray-600 dark:text-gray-400">
					<li>{t('content.infoPage.apiLiProviders', $LL)}</li>
					<li>{t('content.infoPage.apiLiData', $LL)}</li>
					<li>{t('content.infoPage.apiLiHealth', $LL)}</li>
					<li>{t('content.infoPage.apiLiPing', $LL)}</li>
					<li>{t('content.infoPage.apiLiSupportAi', $LL)}</li>
				</ul>
				<p class="mt-4 text-sm text-slate-500 dark:text-slate-500">
					{t('content.infoPage.versionNote', $LL)}
				</p>
			</section>

			<section id="webhooks" class="scroll-mt-28">
				<h2 class="mb-4 text-xl font-semibold text-gray-900 dark:text-white md:text-2xl">
					{t('content.infoPage.webhooksTitle', $LL)}
				</h2>
				<div class="space-y-4 text-[1.0625rem] leading-relaxed text-gray-600 dark:text-gray-400">
					<p>{t('content.infoPage.webhooksP1', $LL)}</p>
					<pre
						class="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-800 dark:border-slate-600/60 dark:bg-slate-900/60 dark:text-slate-200"
					><code>{linkWebhookExample}</code></pre>
					<p>{t('content.infoPage.webhooksP2', $LL)}</p>
					<p>{t('content.infoPage.webhooksP3', $LL)}</p>
				</div>
			</section>

			<section id="data-api" class="scroll-mt-28">
				<h2 class="mb-4 text-xl font-semibold text-gray-900 dark:text-white md:text-2xl">
					{t('content.infoPage.dataApiTitle', $LL)}
				</h2>
				<div class="space-y-4 text-[1.0625rem] leading-relaxed text-gray-600 dark:text-gray-400">
					<p>{t('content.infoPage.dataApiP1', $LL)}</p>
					<p>{t('content.infoPage.dataApiP2', $LL)}</p>
				</div>
			</section>

			<section id="key-registry" class="scroll-mt-28">
				<h2 class="mb-4 text-xl font-semibold text-gray-900 dark:text-white md:text-2xl">
					{t('content.infoPage.keyRegistryTitle', $LL)}
				</h2>
				<p class="mb-4 text-[1.0625rem] leading-relaxed text-gray-600 dark:text-gray-400">
					{t('content.infoPage.keyRegistryP1', $LL)}
				</p>
				<ul class="flex flex-wrap gap-x-4 gap-y-2 text-sm">
					<li>
						<a href={loc('/keys')} class="text-blue-600 hover:underline dark:text-blue-400">
							{loc('/keys')}
						</a>
					</li>
					<li>
						<a href={loc('/keys/gpg')} class="text-blue-600 hover:underline dark:text-blue-400">
							{loc('/keys/gpg')}
						</a>
					</li>
					<li>
						<a href={loc('/keys/oric')} class="text-blue-600 hover:underline dark:text-blue-400">
							{loc('/keys/oric')}
						</a>
					</li>
				</ul>
			</section>

			<section id="providers" class="scroll-mt-28">
				<h2 class="mb-4 text-xl font-semibold text-gray-900 dark:text-white md:text-2xl">
					{t('content.infoPage.providersTitle', $LL)}
				</h2>
				<p class="text-[1.0625rem] leading-relaxed text-gray-600 dark:text-gray-400">
					{t('content.infoPage.providersP1', $LL)}
					<a
						href={loc('/providers')}
						class="whitespace-nowrap text-blue-600 hover:underline dark:text-blue-400"
					>
						{loc('/providers')}
					</a>
				</p>
			</section>

			<section id="support" class="scroll-mt-28">
				<h2 class="mb-4 text-xl font-semibold text-gray-900 dark:text-white md:text-2xl">
					{t('content.infoPage.supportTitle', $LL)}
				</h2>
				<p class="text-[1.0625rem] leading-relaxed text-gray-600 dark:text-gray-400">
					{t('content.infoPage.supportP1', $LL)}
					<a
						href={loc('/support')}
						class="whitespace-nowrap text-blue-600 hover:underline dark:text-blue-400"
					>
						{loc('/support')}
					</a>
				</p>
			</section>

			<section id="environment" class="scroll-mt-28">
				<h2 class="mb-4 text-xl font-semibold text-gray-900 dark:text-white md:text-2xl">
					{t('content.infoPage.envTitle', $LL)}
				</h2>
				<p class="mb-4 text-[1.0625rem] leading-relaxed text-gray-600 dark:text-gray-400">
					{t('content.infoPage.envP1', $LL)}
				</p>
				<ul class="mb-4 list-disc space-y-2 pl-5 text-[1.0625rem] text-gray-600 dark:text-gray-400">
					<li>{t('content.infoPage.envLiWebhookKey', $LL)}</li>
					<li>{t('content.infoPage.envLiWebhookPass', $LL)}</li>
					<li>{t('content.infoPage.envLiAiKey', $LL)}</li>
				</ul>
				<p class="text-[1.0625rem] leading-relaxed text-gray-600 dark:text-gray-400">
					{t('content.infoPage.envP2', $LL)}
				</p>
				<p class="mt-6 text-sm text-slate-500 dark:text-slate-500">
					{t('content.infoPage.deployNote', $LL)}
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
