import { json } from '@sveltejs/kit';
import { getActiveProviders } from '$lib/helpers/providerStatus';
import { handleOptions, withCorsHeaders } from '$lib/server/apiHandler';
import { providers } from '$data/providers';

export const OPTIONS = handleOptions;

export const GET = async () => {
	const list = getActiveProviders(providers).map((p) => ({
		id: p.id,
		title: p.title,
		url: p.url,
		icon: p.icon
	}));

	const response = json({ providers: list });
	return withCorsHeaders(response);
};
