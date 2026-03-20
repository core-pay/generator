import type { Provider } from '$data/providers';

export type ProviderInactiveReason = 'suspended' | 'expired';

export function providerInactiveReason(p: Provider): ProviderInactiveReason | null {
	if (p.suspended === true) return 'suspended';
	const exp = p.expiration;
	if (exp != null && exp !== '') {
		const today = new Date().toISOString().slice(0, 10);
		if (today > exp) return 'expired';
	}
	return null;
}

export function getActiveProviders(list: readonly Provider[]): Provider[] {
	return list.filter((p) => providerInactiveReason(p) === null);
}
