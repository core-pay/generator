import { spawnSync } from 'node:child_process';
import { readFile, rm, writeFile } from 'node:fs/promises';

const configPath = '.wrangler-preview-migrations.jsonc';
const config = JSON.parse(await readFile('wrangler.jsonc', 'utf8'));
const previewDatabases = config.previews?.d1_databases;

if (!Array.isArray(previewDatabases) || previewDatabases.length !== 1) {
	throw new Error('Expected exactly one preview D1 binding in generated wrangler.jsonc.');
}

config.d1_databases = previewDatabases;
delete config.previews;

try {
	await writeFile(configPath, `${JSON.stringify(config, null, '\t')}\n`);
	const result = spawnSync(process.execPath, [
		'node_modules/wrangler/bin/wrangler.js',
		'd1',
		'migrations',
		'apply',
		previewDatabases[0].binding,
		'--remote',
		'--config',
		configPath,
		'--force'
	], { stdio: 'inherit' });

	if (result.error) throw result.error;
	if (result.status !== 0) process.exitCode = result.status ?? 1;
} finally {
	await rm(configPath, { force: true });
}
