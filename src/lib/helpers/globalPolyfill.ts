// Polyfill for global object in browser environment (some bundles expect `global`)
const g = globalThis as typeof globalThis & { global?: unknown };
if (typeof g.global === 'undefined') {
	g.global = globalThis;
}
