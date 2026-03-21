/**
 * Preset networks for the payment embed generator (`network` query param on `/link` → payment app).
 * Entries with `hiddenInDropdown` are defined for reference but not shown in the UI (e.g. Bitcoin).
 */
export type PaymentNetworkDefinition = {
	id: string;
	/** Dropdown label (English; override with i18n in the UI when needed). */
	label: string;
	/** Forwarded as `network` (trimmed, lowercased). */
	network: string;
	/** When true, the chain id block applies for this preset. */
	showChain: boolean;
	/** Exclude from the generator select (still documented here). */
	hiddenInDropdown?: boolean;
	/** Prefill the chain id input when this preset is chosen. */
	defaultChainId?: string;
};

export const PAYMENT_NETWORKS: readonly PaymentNetworkDefinition[] = [
	{ id: 'core', label: 'Core', network: 'xcb', showChain: true },
	{ id: 'ethereum', label: 'Ethereum', network: 'eth', showChain: true },
	{ id: 'bitcoin', label: 'Bitcoin', network: 'btc', showChain: false, hiddenInDropdown: true },
	{
		id: 'polygon',
		label: 'Polygon',
		network: 'eth',
		showChain: true,
		defaultChainId: '137'
	}
] as const;

export const PAYMENT_NETWORKS_DROPDOWN = PAYMENT_NETWORKS.filter((n) => !n.hiddenInDropdown);
