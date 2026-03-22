function delay(ms: number): Promise<void> {
	return new Promise((resolve) => setTimeout(resolve, ms));
}

async function postOnce(
	webhookUrl: string,
	body: string,
	signature: string | null,
	fetchImpl: typeof fetch
): Promise<boolean> {
	try {
		const headers: Record<string, string> = {
			'Content-Type': 'application/json',
			Accept: 'application/json'
		};
		if (signature) headers['X-Signature'] = signature;
		const r = await fetchImpl(webhookUrl, {
			method: 'POST',
			headers,
			body,
			signal: AbortSignal.timeout(25_000)
		});
		return r.ok;
	} catch {
		return false;
	}
}

/** Up to 3 attempts: immediate, +10s, +60s after the previous failure. */
export async function deliverWebhookWithRetries(
	webhookUrl: string,
	body: string,
	signature: string | null,
	fetchImpl: typeof fetch
): Promise<void> {
	await deliverWebhookWithRetriesSuccess(webhookUrl, body, signature, fetchImpl);
}

/** @returns whether any attempt returned a successful HTTP response (r.ok). */
export async function deliverWebhookWithRetriesSuccess(
	webhookUrl: string,
	body: string,
	signature: string | null,
	fetchImpl: typeof fetch
): Promise<boolean> {
	if (await postOnce(webhookUrl, body, signature, fetchImpl)) return true;
	await delay(10_000);
	if (await postOnce(webhookUrl, body, signature, fetchImpl)) return true;
	await delay(60_000);
	return postOnce(webhookUrl, body, signature, fetchImpl);
}
