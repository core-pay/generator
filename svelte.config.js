import adapter from '@sveltejs/adapter-cloudflare';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://svelte.dev/docs/kit/integrations
	// for more information about preprocessors
	preprocess: vitePreprocess(),

	kit: {
		alias: {
			$data: 'src/data',
			$components: 'src/lib/components',
			$modules: 'src/lib/modules'
		},
		adapter: adapter({
			config: 'wrangler.jsonc'
		})
	}
};

export default config;
