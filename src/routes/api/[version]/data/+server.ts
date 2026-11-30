import type { RequestHandler } from '@sveltejs/kit';
import { providers } from '$data/providers';
import { handleOptions, withCorsHeaders } from '#lib/server/apiHandler.js';
import {
	deleteLinkWebhookPending,
	getLinkWebhookD1,
	selectLinkWebhookPending
} from '#lib/server/link/linkWebhookD1.js';
import {
	buildPortalWebhookBody,
	parsePortalDataObject
} from '#lib/server/link/portalDataPayload.js';
import { verifyProviderSignedPayload } from '#lib/server/link/providerDataSignature.js';
import { deliverWebhookWithRetriesSuccess } from '#lib/server/link/webhookDeliver.js';
import { signLinkWebhookBody } from '#lib/server/link/webhookPayload.js';

const MAX_BODY_BYTES = 65_536;

export const OPTIONS = handleOptions;

export const POST: RequestHandler = async (event) => {
	try {
		const raw = await event.request.text();
		if (raw.length > MAX_BODY_BYTES) {
			return withCorsHeaders(Response.json({ error: 'Request body too large' }, { status: 413 }));
		}

		let parsed: unknown;
		try {
			parsed = JSON.parse(raw);
		} catch {
			return withCorsHeaders(Response.json({ error: 'Invalid JSON' }, { status: 400 }));
		}

		if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
			return withCorsHeaders(Response.json({ error: 'Body must be a JSON object' }, { status: 400 }));
		}

		const parsedObj = parsePortalDataObject(parsed as Record<string, unknown>);
		if (!parsedObj.ok) {
			return withCorsHeaders(Response.json({ error: parsedObj.message }, { status: 400 }));
		}

		const db = getLinkWebhookD1(event);
		if (!db) {
			console.error('[api/data] D1 missing: set DB_BINDING_NAME and bind D1 on the worker');
			return withCorsHeaders(
				Response.json(
					{ error: 'Webhook storage is not configured (DB_BINDING_NAME / D1 binding).' },
					{ status: 503 }
				)
			);
		}

		const row = await selectLinkWebhookPending(db, parsedObj.fields.normalizedPaymentId);
		if (!row) {
			return withCorsHeaders(Response.json({ status: 'ok', wh: 'notFound' }));
		}
		if (row.rc?.trim() && parsedObj.fields.status === 'completed' && !parsedObj.fields.transactionId) {
			return withCorsHeaders(Response.json({ error: 'A unique transactionId is required for each completed recurring payment.' }, { status: 400 }));
		}

		if (!row.provider_id?.trim()) {
			console.error('[api/data] Pending webhook row is missing provider_id. Apply migration 0002.');
			return withCorsHeaders(
				Response.json(
					{
						error:
							'Webhook storage is missing provider metadata. Apply migration 0002_link_webhook_pending_provider_id.sql and recreate pending payment links.'
					},
					{ status: 503 }
				)
			);
		}

		const provider = providers.find((entry) => entry.id === row.provider_id);
		if (!provider) {
			console.error(`[api/data] Unknown provider_id on pending webhook row: ${row.provider_id}`);
			return withCorsHeaders(
				Response.json(
					{ error: `Unknown provider configuration for provider_id ${row.provider_id}.` },
					{ status: 503 }
				)
			);
		}

		const verifiedInbound = await verifyProviderSignedPayload({
			provider,
			rawBody: raw,
			headers: event.request.headers,
			fetchImpl: event.fetch
		});
		if (!verifiedInbound.ok) {
			return withCorsHeaders(
				Response.json({ error: verifiedInbound.error }, { status: verifiedInbound.status })
			);
		}

		let body: string;
		try {
			body = buildPortalWebhookBody(row, parsedObj.fields);
		} catch (e) {
			console.error('[api/data] Failed to compose webhook body:', e);
			return withCorsHeaders(Response.json({ error: 'Invalid stored webhook data' }, { status: 500 }));
		}

		const signature = await signLinkWebhookBody(body);
		if (!signature) {
			return withCorsHeaders(
				Response.json(
					{
						error:
							'Signing is not configured. Set PRIVATE_WEBHOOK_JWK (Ed25519 JWK with d) and optional WEBHOOK_SIGNING_KID if kid is not in the JWK.'
					},
					{ status: 503 }
				)
			);
		}

		const delivered = await deliverWebhookWithRetriesSuccess(row.wh, body, signature, event.fetch);

		if (delivered && !row.rc?.trim()) {
			try {
				await deleteLinkWebhookPending(db, parsedObj.fields.normalizedPaymentId);
			} catch (e) {
				console.error('[api/data] Failed to delete pending row after delivery:', e);
			}
		}

		return withCorsHeaders(
			Response.json({
				status: 'ok',
				wh: 'found',
				delivered
			})
		);
	} catch (error) {
		console.error('[api/data] Unhandled error:', error);
		return withCorsHeaders(Response.json({ error: 'Internal server error' }, { status: 500 }));
	}
};
