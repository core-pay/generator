import { createRemoteJWKSet, customFetch, flattenedVerify } from 'jose';
import type { Provider } from '$data/providers';

type VerifyProviderPayloadResult =
	| { ok: true }
	| {
			ok: false;
			error: string;
			status: number;
	  };

type FetchLike = typeof fetch;

const remoteJwksCache = new Map<string, ReturnType<typeof createRemoteJWKSet>>();

function getRemoteJwks(url: string, fetchImpl: FetchLike) {
	const cached = remoteJwksCache.get(url);
	if (cached) return cached;

	const next = createRemoteJWKSet(new URL(url), {
		timeoutDuration: 5_000,
		cacheMaxAge: 10 * 60 * 1_000,
		cooldownDuration: 30_000,
		[customFetch]: (input, init) => fetchImpl(input, init)
	});
	remoteJwksCache.set(url, next);
	return next;
}

function parseDetachedCompactJws(signature: string, payload: string) {
	const trimmed = signature.trim();
	const parts = trimmed.split('.');
	if (parts.length !== 3 || !parts[0] || parts[1] !== '' || !parts[2]) {
		throw new Error(
			'Signature must be a detached compact JWS in protected..signature form.'
		);
	}

	return {
		protected: parts[0],
		payload,
		signature: parts[2]
	};
}

export async function verifyProviderSignedPayload(args: {
	provider: Provider;
	rawBody: string;
	headers: Headers;
	fetchImpl: FetchLike;
}): Promise<VerifyProviderPayloadResult> {
	const jwksUrl = args.provider.keyFile?.trim();
	if (!jwksUrl) {
		return { ok: true };
	}

	const signatureHeader = args.provider.signatureHeader?.trim() || 'X-Signature';
	const signature = args.headers.get(signatureHeader);
	if (!signature?.trim()) {
		return {
			ok: false,
			status: 401,
			error: `Missing ${signatureHeader} header for signed provider payload.`
		};
	}

	try {
		const jws = parseDetachedCompactJws(signature, args.rawBody);
		const jwks = getRemoteJwks(jwksUrl, args.fetchImpl);
		const verified = await flattenedVerify(jws, jwks, {
			algorithms: ['EdDSA']
		});
		const protectedHeader = verified.protectedHeader;
		if (!protectedHeader) {
			return {
				ok: false,
				status: 401,
				error: 'Provider signature is missing a protected JOSE header.'
			};
		}

		if (protectedHeader.alg !== 'EdDSA') {
			return {
				ok: false,
				status: 401,
				error: 'Provider signature must use EdDSA.'
			};
		}

		if (protectedHeader.b64 !== false) {
			return {
				ok: false,
				status: 401,
				error: 'Provider signature must use a detached JWS with b64:false.'
			};
		}

		const expectedKid = args.provider.keyId?.trim();
		if (expectedKid && protectedHeader.kid !== expectedKid) {
			return {
				ok: false,
				status: 401,
				error: `Provider signature kid did not match expected kid ${expectedKid}.`
			};
		}

		return { ok: true };
	} catch (error) {
		const message = error instanceof Error ? error.message : String(error);
		console.error('[api/data] Provider signature verification failed:', message);
		return {
			ok: false,
			status: 401,
			error: 'Invalid provider signature.'
		};
	}
}
