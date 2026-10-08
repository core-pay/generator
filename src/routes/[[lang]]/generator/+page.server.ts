import { providers } from '$data/providers';
import { getAvailableLocalesWithNamesAsync } from '#lib/helpers/i18n.js';
import { getActiveProviders } from '#lib/helpers/providerStatus.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
	const localeRows = await getAvailableLocalesWithNamesAsync();
	const localeOptions = localeRows.map((l) => ({ code: l.code, name: l.name }));
	const codes = localeOptions.map((l) => l.code);
	const defaultEmbedLang =
		codes.find((c) => c.toLowerCase() === 'en') ?? codes[0] ?? 'en';

	return {
		activeProviders: getActiveProviders(providers),
		linkBaseUrl: url.origin,
		localeOptions,
		defaultEmbedLang
	};
};
