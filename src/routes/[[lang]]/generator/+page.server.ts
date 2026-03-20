import { providers } from '$data/providers';
import { getActiveProviders } from '$lib/helpers/providerStatus';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
	return {
		activeProviders: getActiveProviders(providers),
		linkBaseUrl: url.origin
	};
};
