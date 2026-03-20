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
	if (await postOnce(webhookUrl, body, signature, fetchImpl)) return;
	await delay(10_000);
	if (await postOnce(webhookUrl, body, signature, fetchImpl)) return;
	await delay(60_000);
	await postOnce(webhookUrl, body, signature, fetchImpl);
}
