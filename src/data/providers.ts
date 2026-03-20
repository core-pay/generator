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
	/** URL, required */
	url: string;
	/** Payment URL, default is `url` */
	paymentUrl?: string;
	/** When true, listing is shown as inactive (default false if omitted) */
	suspended?: boolean;
	/** ISO date `YYYY-MM-DD`; inactive after that calendar day (local). Omit or `null` for no expiry */
	expiration?: string | null;
	/** Optional referral query fragment (`key=value` or `a=1&b=2`, no leading `?`) merged into the outbound URL */
	refId?: string;
};

/** Preselected portal in payment embeds when the generator leaves “default” (Ping). Must match an active provider `id`. */
export const DEFAULT_EMBED_PORTAL_ID = 'ping.exchange';

export const providers: Provider[] = [
	{
		id: 'ping.exchange',
		title: 'Ping Exchange',
		description:
			'🇨🇭 Swiss-based hybrid exchange for cryptocurrencies and traditional payment methods.',
		icon: 'https://corecdn.info/mark/64/ping.svg',
		url: 'https://app.ping.exchange',
		paymentUrl: 'https://app.ping.exchange',
		refId: 'ref-code=spjSUXQo'
	}
];
