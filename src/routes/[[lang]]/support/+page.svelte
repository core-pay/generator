<script lang="ts">
	import { Support } from '$components/support';
	import { LL, t } from '#lib/helpers/i18n.js';
</script>

<svelte:head>
	<title>{t('content.supportPage.metaTitle', $LL)}</title>
	<meta name="description" content={t('content.supportPage.metaDescription', $LL)} />
</svelte:head>

<div class="box-border mx-auto max-w-6xl px-4 pb-16 pt-8 md:pt-12">
	<Support />
</div>
