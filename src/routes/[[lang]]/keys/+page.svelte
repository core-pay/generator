<script lang="ts">
	import { LL, t } from '$lib/helpers/i18n';
</script>

<svelte:head>
	<title>{t('content.keysPage.metaTitle', $LL)}</title>
	<meta name="description" content={t('content.keysPage.metaDescription', $LL)} />
</svelte:head>

<div class="box-border mx-auto max-w-3xl px-4 pb-16 pt-8 md:pt-12">
	<h1 class="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
		{t('footer.keyRegistry', $LL)}
	</h1>
	<p class="mt-4 max-w-2xl text-[1.0625rem] leading-relaxed text-gray-600 dark:text-gray-400">
		{t('content.keysPage.lead', $LL)}
	</p>
</div>
