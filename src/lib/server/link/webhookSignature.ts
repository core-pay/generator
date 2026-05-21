/**
 * Canonical JSON body + JOSE detached compact JWS (EdDSA / Ed25519) for X-Signature.
 * Serialization: BASE64URL(protected) + ".." + BASE64URL(signature) with RFC 7797 b64:false (payload is raw UTF-8 of the body, not embedded).
 */
import { FlattenedSign, importJWK, type JWK } from 'jose';

export type WebhookSignEnv = {
	PRIVATE_WEBHOOK_JWK?: string;
	WEBHOOK_SIGNING_KID?: string;
};

type ResolvedSigner = { key: CryptoKey; kid: string };

const signerCache = new Map<string, ResolvedSigner | null>();

async function resolveSigner(env: WebhookSignEnv): Promise<ResolvedSigner | null> {
	const normalized = env.PRIVATE_WEBHOOK_JWK?.trim();
	if (!normalized) {
		console.warn('[link/webhook] PRIVATE_WEBHOOK_JWK is not configured; skipping signature.');
		return null;
	}

	const cacheKey = `${normalized}:${env.WEBHOOK_SIGNING_KID ?? ''}`;
	if (signerCache.has(cacheKey)) {
		return signerCache.get(cacheKey)!;
	}

	try {
		const jwk = JSON.parse(normalized) as JWK;
		if (jwk.kty !== 'OKP' || jwk.crv !== 'Ed25519' || typeof jwk.d !== 'string') {
			console.error('[link/webhook] PRIVATE_WEBHOOK_JWK must be an Ed25519 OKP JWK including d');
			signerCache.set(cacheKey, null);
			return null;
		}

		const kid =
			typeof env.WEBHOOK_SIGNING_KID === 'string' && env.WEBHOOK_SIGNING_KID.trim()
				? env.WEBHOOK_SIGNING_KID.trim()
				: typeof jwk.kid === 'string'
					? jwk.kid
					: null;

		if (!kid) {
			console.error('[link/webhook] Set kid on the JWK or WEBHOOK_SIGNING_KID');
			signerCache.set(cacheKey, null);
			return null;
		}

		const withKid = { ...jwk, kid };
		const keyMaterial = await importJWK(withKid, 'EdDSA');
		if (!(keyMaterial instanceof CryptoKey)) {
			console.error('[link/webhook] PRIVATE_WEBHOOK_JWK must resolve to a CryptoKey');
			signerCache.set(cacheKey, null);
			return null;
		}
		const result: ResolvedSigner = { key: keyMaterial, kid };
		signerCache.set(cacheKey, result);
		return result;
	} catch (error) {
		const message = error instanceof Error ? error.message : String(error);
		console.error('[link/webhook] Failed to load PRIVATE_WEBHOOK_JWK:', message);
		signerCache.set(cacheKey, null);
		return null;
	}
}

export async function signEd25519Payload(
	message: string,
	env?: WebhookSignEnv
): Promise<string | null> {
	const signer = await resolveSigner(env ?? {});
	if (!signer) {
		return null;
	}

	try {
		const payloadBytes = new TextEncoder().encode(message);
		const jws = await new FlattenedSign(payloadBytes)
			.setProtectedHeader({ alg: 'EdDSA', b64: false, crit: ['b64'], kid: signer.kid })
			.sign(signer.key);
		return `${jws.protected}..${jws.signature}`;
	} catch (error) {
		console.error('[link/webhook] Failed to sign payload with EdDSA JWK:', error);
		return null;
	}
}
