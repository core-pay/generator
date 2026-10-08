import type { RequestEvent } from '@sveltejs/kit';
import { DB_BINDING_NAME } from '$app/env/private';

/** Minimal D1 surface used by link webhook persistence. */
export type LinkWebhookD1 = {
	prepare(query: string): D1PreparedStatement;
};

type D1PreparedStatement = {
	bind(...values: unknown[]): D1PreparedStatement;
	run(): Promise<{ success: boolean }>;
	first<T = unknown>(colName?: string): Promise<T | null>;
};

export type LinkWebhookPendingRow = {
	id: string;
	wh: string;
	data: string | null;
	provider_id: string | null;
	rc: string | null;
	created_at: string;
};

/**
 * Resolves the D1 database from `event.platform.env[DB_BINDING_NAME]`.
 * Set env var **DB_BINDING_NAME** to the Workers binding identifier you configured (e.g. `COREPAY_DB`).
 */
export function getLinkWebhookD1(event: RequestEvent): LinkWebhookD1 | undefined {
	const bindingName = DB_BINDING_NAME?.trim();
	if (!bindingName) return undefined;
	const platformEnv = (event.platform as { env?: Record<string, unknown> } | undefined)?.env;
	const candidate = platformEnv?.[bindingName];
	if (
		candidate &&
		typeof candidate === 'object' &&
		typeof (candidate as LinkWebhookD1).prepare === 'function'
	) {
		return candidate as LinkWebhookD1;
	}
	return undefined;
}

export async function insertLinkWebhookPending(
	db: LinkWebhookD1,
	row: {
		id: string;
		wh: string;
		data: string | null;
		providerId: string;
		rc: string | null;
		createdAtIso: string;
	}
): Promise<void> {
	await db
		.prepare(
			'INSERT INTO link_webhook_pending (id, wh, data, provider_id, rc, created_at) VALUES (?, ?, ?, ?, ?, ?)'
		)
		.bind(row.id, row.wh, row.data, row.providerId, row.rc, row.createdAtIso)
		.run();
}

export async function selectLinkWebhookPending(
	db: LinkWebhookD1,
	id: string
): Promise<LinkWebhookPendingRow | null> {
	const row = await db
		.prepare('SELECT id, wh, data, provider_id, rc, created_at FROM link_webhook_pending WHERE id = ?')
		.bind(id)
		.first<LinkWebhookPendingRow>();
	return row ?? null;
}

export async function deleteLinkWebhookPending(db: LinkWebhookD1, id: string): Promise<void> {
	await db.prepare('DELETE FROM link_webhook_pending WHERE id = ?').bind(id).run();
}
