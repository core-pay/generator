import { canonicalJson } from '$lib/helpers/linkCanonicalJson';
import { env } from '$env/dynamic/private';
import { signEd25519Payload } from './webhookSignature';

export { canonicalJson } from '$lib/helpers/linkCanonicalJson';

export function buildWebhookBody(paymentId: string, providerId: string): string {
	return canonicalJson({
		paymentId,
		provider: providerId,
		status: 'ok',
		timestamp: new Date().toISOString()
	});
}

/** OpenPGP detached signature (base64), same contract as coreport webhooks. */
export async function signLinkWebhookBody(body: string): Promise<string | null> {
	return signEd25519Payload(body, {
		PRIVATE_WEBHOOK_GPG_PRIVATE_KEY: env.PRIVATE_WEBHOOK_GPG_PRIVATE_KEY,
		PRIVATE_WEBHOOK_GPG_PRIVATE_KEY_PASSPHRASE: env.PRIVATE_WEBHOOK_GPG_PRIVATE_KEY_PASSPHRASE
	});
}
