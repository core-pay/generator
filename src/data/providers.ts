/** Integration or partner shown on the /providers page. */
export type Provider = {
	/** Key for optional `content.providersPage.providers.{id}.description` in locale files */
	id: string;
	/** Display name (not translated) */
	title: string;
	/** Default description; overridden when a locale defines a translation for this id */
	description: string;
	/** Logo image URL (https) or site-root path e.g. `/img/providers/foo.svg` */
	icon: string;
	url: string;
};

export const providers: Provider[] = [
	{
		id: 'ping',
		title: 'Ping Exchange',
		description:
			'Swiss-based hybrid exchange for cryptocurrencies and traditional payment methods.',
		icon: 'https://corecdn.info/mark/64/ping.svg',
		url: 'https://ping.exchange'
	}
];
