import type { Provider } from '$data/providers';

/** Canonical query name for the referral value from `Provider.refCode`. */
export const OUTBOUND_REF_CODE_QUERY_KEY = 'ref-code';

/**
 * Maps a canonical CorePay outbound query name to the name the provider expects.
 * @param canonical — Name CorePay uses before remapping (e.g. `ref-code`, `payment-id`, `address`).
 * @param remap — Optional per-provider map from canonical name → provider-specific name.
 */
export function outboundQueryKey(
	canonical: string,
	remap: Provider['remapKeys'] | undefined
): string {
	if (!remap) return canonical;
	return remap[canonical] ?? canonical;
}
