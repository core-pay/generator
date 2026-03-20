/**
 * Matches coreport `src/lib/server/webhookSignature.ts`: canonical JSON + OpenPGP detached signature (base64) for X-Signature.
 * Base64 uses Web APIs so this module runs on Cloudflare Workers (no node:buffer).
 */
import {
	createMessage,
	readPrivateKey as openpgpReadPrivateKey,
	decryptKey as openpgpDecryptKey,
	sign as openpgpSign,
	type PrivateKey
} from 'openpgp';

const keyCache = new Map<string, PrivateKey | null>();

function uint8ToBase64(bytes: Uint8Array): string {
	let binary = '';
	for (let i = 0; i < bytes.byteLength; i++) {
		binary += String.fromCharCode(bytes[i]!);
	}
	return btoa(binary);
}

async function getPrivateKey(
	armoredKey: string | undefined,
	passphrase: string | undefined
): Promise<PrivateKey | null> {
	if (!armoredKey) {
		console.warn('[link/webhook] PRIVATE_WEBHOOK_GPG_PRIVATE_KEY is not configured; skipping signature.');
		return null;
	}

	const normalizedKey = armoredKey.replace(/\\n/g, '\n');
	const cacheKey = `${normalizedKey}:${passphrase || ''}`;
	if (keyCache.has(cacheKey)) {
		return keyCache.get(cacheKey)!;
	}

	try {
		let privateKey = await openpgpReadPrivateKey({ armoredKey: normalizedKey });
		if (passphrase) {
			privateKey = await openpgpDecryptKey({ privateKey, passphrase });
		}
		keyCache.set(cacheKey, privateKey);
		return privateKey;
	} catch (error) {
		const errorMessage = error instanceof Error ? error.message : String(error);
		console.error('[link/webhook] Failed to read GPG private key:', {
			error: errorMessage,
			keyPrefix: normalizedKey?.substring(0, 50),
			keyLength: normalizedKey?.length,
			hasPassphrase: !!passphrase
		});
		keyCache.set(cacheKey, null);
		return null;
	}
}

export async function signEd25519Payload(
	message: string,
	env?: { PRIVATE_WEBHOOK_GPG_PRIVATE_KEY?: string; PRIVATE_WEBHOOK_GPG_PRIVATE_KEY_PASSPHRASE?: string }
): Promise<string | null> {
	const armoredKey = env?.PRIVATE_WEBHOOK_GPG_PRIVATE_KEY;
	const passphrase = env?.PRIVATE_WEBHOOK_GPG_PRIVATE_KEY_PASSPHRASE;

	const privateKey = await getPrivateKey(armoredKey, passphrase);
	if (!privateKey) {
		return null;
	}

	try {
		const msg = await createMessage({ text: message });
		const signature = await openpgpSign({
			message: msg,
			signingKeys: privateKey,
			format: 'binary',
			detached: true
		});

		const signatureBytes = signature as Uint8Array;
		return uint8ToBase64(signatureBytes);
	} catch (error) {
		console.error('[link/webhook] Failed to sign payload with GPG key:', error);
		return null;
	}
}
