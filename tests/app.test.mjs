import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { setTimeout } from 'node:timers/promises';
import { after, before, test } from 'node:test';

const base = 'http://127.0.0.1:5175';
let server;
let output = '';

before(async () => {
	const command = process.env.TEST_PREVIEW
		? ['node_modules/wrangler/bin/wrangler.js', 'dev', '--local', '--port', '5175']
		: ['node_modules/vite/bin/vite.js', 'dev', '--host', '127.0.0.1', '--port', '5175', '--strictPort'];
	server = spawn(process.execPath, command, {
		stdio: ['ignore', 'pipe', 'pipe']
	});
	server.stdout.on('data', (data) => { output += data; });
	server.stderr.on('data', (data) => { output += data; });
	for (let attempt = 0; attempt < 100; attempt++) {
		if (server.exitCode !== null) throw new Error(`Server exited: ${output}`);
		try {
			const response = await fetch(`${base}/api/v1/ping`);
			if (response.ok) return;
		} catch { /* Wait for startup. */ }
		await setTimeout(200);
	}
	throw new Error(`Server did not start: ${output}`);
});

after(async () => {
	if (server && server.exitCode === null) {
		const stopped = once(server, 'exit');
		server.kill('SIGTERM');
		await stopped;
	}
});

test('pages render, including localized generator', async () => {
	for (const path of ['/', '/generator', '/sk/generator', '/info', '/providers', '/keys', '/support', '/terms/service', '/terms/privacy']) {
		const response = await fetch(`${base}${path}`);
		assert.equal(response.status, 200, path);
		assert.match(response.headers.get('content-type'), /text\/html/);
		assert.match(await response.text(), /CorePay/);
	}
});

test('default locale redirects and unknown locale returns 404', async () => {
	const response = await fetch(`${base}/en/generator`, { redirect: 'manual' });
	assert.equal(response.status, 302);
	assert.equal(response.headers.get('location'), '/generator');
	assert.equal((await fetch(`${base}/xx/generator`)).status, 404);
});

test('API health, providers, CORS, and version validation', async () => {
	const ping = await fetch(`${base}/api/v1/ping`);
	assert.equal((await ping.json()).message, 'pong');
	assert.equal(ping.headers.get('access-control-allow-origin'), '*');
	const health = await fetch(`${base}/api/v1/health`);
	assert.equal((await health.json()).status, 'ok');
	const providers = await fetch(`${base}/api/v1/providers`);
	assert.ok(Array.isArray((await providers.json()).providers));
	const options = await fetch(`${base}/api/v1/ping`, { method: 'OPTIONS' });
	assert.ok(options.ok);
	assert.equal(options.headers.get('access-control-allow-origin'), '*');
	assert.equal((await fetch(`${base}/api/v99/ping`)).status, 404);
});

test('payment gateway preserves external redirect and generated payment id', async () => {
	const response = await fetch(`${base}/link?address=ping:smoke-test&currency=xcb`, { redirect: 'manual' });
	assert.equal(response.status, 302);
	const target = new URL(response.headers.get('location'));
	assert.equal(target.origin, 'https://app.ping.exchange');
	assert.equal(target.searchParams.get('address'), 'smoke-test');
	assert.match(target.searchParams.get('payment-id'), /^[0-9a-f]{32}$/);
});

test('webhook endpoint rejects malformed JSON without touching D1', async () => {
	const response = await fetch(`${base}/api/v1/data`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: '{'
	});
	assert.equal(response.status, 400);
	assert.equal((await response.json()).error, 'Invalid JSON');
});

test('widget loader and icons are served', async () => {
	const widget = await fetch(`${base}/widget`);
	assert.equal(widget.status, 200);
	assert.match(await widget.text(), /document.currentScript/);
	assert.equal((await fetch(`${base}/img/icons/192x192.png`)).status, 200);
	if (process.env.TEST_PREVIEW) {
		const manifest = await fetch(`${base}/manifest.webmanifest`);
		assert.equal(manifest.status, 200);
		assert.equal((await manifest.json()).name, 'CorePay');
		const sw = await fetch(`${base}/sw.js`);
		assert.equal(sw.status, 200);
		assert.match(await sw.text(), /_app\/immutable/);
	}
});
