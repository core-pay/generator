/** Max length of compact `provider:receiver,…` string in the `address` query param. */
export const LINK_ADDRESS_BOOK_COMPACT_MAX_LENGTH = 8192;

/**
 * Serializes address-book rows as `providerId:receiver,providerId:receiver,…`
 * (first `:` separates id and receiver per segment; receivers may contain `:`).
 */
export function serializeAddressBookCompact(
	rows: readonly { providerId: string; receiver: string }[]
): string {
	return rows.map((r) => `${r.providerId.trim()}:${r.receiver.trim()}`).join(',');
}

/**
 * Parses `providerId:receiver` entries separated by commas. Throws if the string is empty,
 * malformed, uses JSON, or lists the same provider id twice.
 */
export function parseAddressBookCompact(addrRaw: string): Record<string, string> {
	const t = addrRaw.trim();
	if (!t) {
		throw new Error('Missing required parameter: address.');
	}
	if (t.startsWith('{')) {
		throw new Error('address must use provider:receiver pairs separated by commas, not JSON.');
	}
	const parts = t
		.split(',')
		.map((p) => p.trim())
		.filter(Boolean);
	if (parts.length === 0) {
		throw new Error('address must list at least one provider:receiver pair.');
	}
	const out: Record<string, string> = {};
	for (const p of parts) {
		const c = p.indexOf(':');
		if (c <= 0) {
			throw new Error('Each address entry must be providerId:receiver (comma between entries).');
		}
		const pid = p.slice(0, c).trim();
		const recv = p.slice(c + 1).trim();
		if (!pid || !recv) {
			throw new Error('Invalid address book entry (empty provider or receiver).');
		}
		if (out[pid]) {
			throw new Error(`Duplicate provider “${pid}” in address.`);
		}
		out[pid] = recv;
	}
	return out;
}
