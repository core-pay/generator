import { getActiveProviders } from '#lib/helpers/providerStatus.js';
import { handleOptions, withCorsHeaders } from '#lib/server/apiHandler.js';
import { providers } from '$data/providers';

export const OPTIONS = handleOptions;

export const GET = async () => {
	const list = getActiveProviders(providers).map((p) => ({
		id: p.id,
		title: p.title,
		url: p.url,
		icon: p.icon
	}));

	const response = Response.json({ providers: list });
	return withCorsHeaders(response);
};
