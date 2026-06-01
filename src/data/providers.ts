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
	/** Optional data URL - for providing data for webhooks (https) */
	dataUrl?: string;
	/** Remote JWKS URL used to verify signed POSTs sent by this provider to `/api/v1/data` */
	keyFile?: string;
	/** Expected JWK kid for signed provider payloads; when omitted, any matching key in the JWKS may verify */
	keyId?: string;
	/** Header carrying the detached compact JWS for signed provider payloads. Default `X-Signature`. */
	signatureHeader?: string;
	/** When true, listing is shown as inactive (default false if omitted) */
	suspended?: boolean;
	/** ISO date `YYYY-MM-DD`; inactive after that calendar day (local). Omit or `null` for no expiry */
	expiration?: string | null;
	/**
	 * Optional referral code merged into the payment redirect as query **`ref-code`** when set (value only here).
	 * Use `remapKeys` if the provider expects a different parameter name.
	 */
	refCode?: string;
	/** Optional placeholder for the provider user/client id input on the payment embed generator. */
	userIdPlaceholder?: string;
	/**
	 * Optional map from **canonical** outbound names CorePay emits to **provider** query names.
	 * Example: `{ "ref-code": "affiliate", "payment-id": "txn" }`. Omitted keys keep the default name.
	 */
	remapKeys?: Record<string, string>;
};

export const providers: Provider[] = [
	{
		id: 'ping',
		title: 'Ping Exchange',
		description:
			'🇨🇭 Swiss-based hybrid exchange for cryptocurrencies and digitized assets.',
		icon: 'https://corecdn.info/mark/64/ping.svg',
		url: 'https://app.hextestnet.eu',
		paymentUrl: 'https://app.hextestnet.eu/pay',
		dataUrl: 'https://app.hextestnet.eu',
		refCode: 'c3nBSzDn',
		keyFile: 'https://app.hextestnet.eu/frontoffice/.well-known/jwks.json',
		keyId: 'signing-key-01',
		signatureHeader: 'X-Signature',
		userIdPlaceholder: 'CB…'
	}
];
