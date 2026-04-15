import { env } from '$env/dynamic/private';
import { signEd25519Payload } from './webhookSignature';

export { canonicalJson } from '$lib/helpers/linkCanonicalJson';

/** Detached compact JWS (EdDSA), X-Signature header value. */
export async function signLinkWebhookBody(body: string): Promise<string | null> {
	return signEd25519Payload(body, {
		PRIVATE_WEBHOOK_JWK: env.PRIVATE_WEBHOOK_JWK,
		WEBHOOK_SIGNING_KID: env.WEBHOOK_SIGNING_KID
	});
}
