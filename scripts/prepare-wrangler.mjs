import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { previewDatabase } from '../cloudflare.config.ts';

const outputRoot = '.cloudflare/output';
const workerRoot = path.join(outputRoot, 'v1/workers/default');
const wranglerRoot = '.svelte-kit/wrangler';
const workerConfig = JSON.parse(await readFile(path.join(workerRoot, 'worker.config.json'), 'utf8'));

if (workerConfig.manifest?.mainModule !== 'index.js' || !workerConfig.env?.ASSETS) {
	throw new Error('Unexpected Cloudflare adapter output; update the Wrangler preparation script.');
}

const vars = {};
const d1Databases = [];

for (const [binding, value] of Object.entries(workerConfig.env)) {
	if (value.type === 'text') {
		vars[binding] = value.value;
	} else if (value.type === 'd1') {
		d1Databases.push({ binding, database_name: value.name, database_id: value.id, migrations_dir: './_migrations' });
	} else if (binding !== 'ASSETS') {
		throw new Error(`Unsupported Cloudflare binding type: ${binding} (${value.type})`);
	}
}

const wranglerConfig = {
	$schema: './node_modules/wrangler/config-schema.json',
	name: workerConfig.name,
	main: `${wranglerRoot}/bundle/index.js`,
	compatibility_date: workerConfig.compatibilityDate,
	compatibility_flags: workerConfig.compatibilityFlags,
	placement: workerConfig.placement,
	assets: { directory: `${wranglerRoot}/assets`, binding: 'ASSETS' },
	vars,
	d1_databases: d1Databases,
	previews: {
		vars,
		d1_databases: d1Databases.map(({ binding }) => ({
			binding,
			database_name: previewDatabase.name,
			database_id: previewDatabase.id,
			migrations_dir: './_migrations'
		})),
		placement: workerConfig.placement
	},
	keep_vars: true
};

await rm(wranglerRoot, { recursive: true, force: true });
await mkdir(wranglerRoot, { recursive: true });
await cp(path.join(workerRoot, 'bundle'), path.join(wranglerRoot, 'bundle'), { recursive: true });
await cp(path.join(workerRoot, 'assets'), path.join(wranglerRoot, 'assets'), { recursive: true });
await writeFile('wrangler.jsonc', `${JSON.stringify(wranglerConfig, null, '\t')}\n`);
await rm(outputRoot, { recursive: true, force: true });
