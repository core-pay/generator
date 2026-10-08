<script lang="ts">
	import '../css/app.css';
	import { onMount } from 'svelte';

	onMount(() => {
		if (import.meta.env.PROD && 'serviceWorker' in navigator) {
			void navigator.serviceWorker.register('/sw.js').catch(console.error);
		}
	});
	import Toast from '$components/toast/Toast.svelte';
</script>

<svelte:head>
	<link rel="manifest" href="/manifest.webmanifest" />
</svelte:head>

<slot />
<Toast />
