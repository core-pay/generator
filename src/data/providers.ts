/** Integration or partner shown on the /providers page. */
export type Provider = {
	name: string;
	description: string;
	/** Logo image URL (https) or site-root path e.g. `/img/providers/foo.svg` */
	icon: string;
	url: string;
};

export const providers: Provider[] = [
	{
		name: 'Ping Exchange',
		description:
			'Swiss-based hybrid exchange for cryptocurrencies and traditional payment methods.',
		icon: 'https://corecdn.info/mark/64/ping.svg',
		url: 'https://ping.exchange'
	}
];
