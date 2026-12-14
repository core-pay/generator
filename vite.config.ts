import adapter from '@sveltejs/adapter-cloudflare';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import type { Config } from 'vite-plugin-config';
import tailwindcss from '@tailwindcss/vite';

declare const process: { env: Record<string, string | undefined> };

/** Project root (vite.config.ts directory). Duplicates kit.alias so Vite/SSR resolves `$components/*` etc. reliably. */
const projectRoot = path.dirname(fileURLToPath(import.meta.url));

// Language configuration: availableLocales as locale codes; names are read from each locale's language.descriptiveName in src/i18n
const languageConfig = {
	enabled: true,
	icon: 'languages',
	showName: true,
	// Order: locales with Latin-script native names first (alphabetical by native name), then non-Latin locales sorted by English name.
	availableLocales: ['de', 'en', 'es', 'fil', 'fr', 'pt-br', 'sk', 'vi', 'tr', 'ar', 'zh-cn', 'hi', 'ja', 'fa', 'ru', 'th'],
	defaultLocale: 'en',
	autoDetect: true,
	addIcons: true
};

const siteUrl = process.env.PUBLIC_SITE_URL || 'http://localhost:5173'; // Site domain

// ─── Client config (no server-only keys; used in define and client bundles) ───
const siteConfigClient: Config = {
	title: 'CorePay | ₡ore' /* Site title: split by "|" → [brand, poweredBy]; e.g. brand "MOTA ĐApp", powered by "₡ore" */,
	url: siteUrl,
	organizationName: 'core-pay' /* Organization name - In most cases it's your GitHub username */,
	projectName: 'generator' /* Project name - In most cases it's your repo name */,
	favicon: '/img/icons/favicon.png' /* Favicon path in static folder */,
	language: languageConfig,
	themeConfig: {
		navbar: {
			logo: {
				src: '/img/logo.svg' /* Logo path in static folder */,
				alt: 'CorePay' /* Logo alt attribute */
			},
			style: 'blur' /* Navbar style (auto, blur, transparent) */,
			orientation: 'vertical' /* Navbar orientation (horizontal, vertical) */,
			hideOnScroll: false /* Hide navbar on scroll down */,
			iconExternal: true /* Icon for external links */,
			itemsPosition: 'center' /* Items position: side (left) or center */,
			// Use `to` for internal links; use string action keys for connect/disconnect (manualConnect, disconnectWallet).
			items: [
				{
					label: 'navbar.generator',
					to: '/generator',
					position: 'left',
					icon: 'zap'
				},
				{
					label: 'navbar.info',
					to: '/info',
					position: 'left',
					icon: 'newspaper'
				},
				{
					label: 'navbar.providers',
					to: '/providers',
					position: 'left',
					icon: 'landmark'
				},
				{
					label: 'navbar.support',
					to: '/support',
					position: 'right',
					icon: 'message-circle-question-mark'
				}
			]
		},
		footer: {
			style: 'transparent' /* Footer style (transparent, light, dark) */,
			logo: {
				src: '/img/logo-footer.svg' /* Logo path in static folder */,
				alt: 'CorePay' /* Logo alt attribute */
			},
			iconExternal: true /* Icon for external links */,
			links: [
				// Footer links
				{
					title: 'footer.ecosystem',
					items: [
						{ label: 'footer.generator', to: '/generator' },
						{ label: 'footer.info', to: '/info' },
						{ label: 'footer.providers', to: '/providers' }
					]
				},
				{
					title: 'footer.developers',
					items: [
						{ label: 'footer.keyRegistry', to: '/keys' },
						{ label: 'footer.github', href: 'https://github.com/core-pay', target: '_blank' },
						{ label: 'footer.payto', href: 'https://payto.money', target: '_blank' }
					]
				},
				{
					title: 'footer.contact',
					items: [
						{ label: 'footer.support', to: '/support' },
						{ label: 'footer.coretalk', href: 'https://coretalk.space/@corepay', target: '_blank' }
					]
				}
			],
			liner: [
				// Footer liner
				{ label: 'footer.termsOfService', to: '/terms/service' },
				{ label: 'footer.privacyPolicy', to: '/terms/privacy' },
				{
					label: 'footer.poweredBy',
					href: 'https://mota.dog',
					target: '_blank'
				}
			],
			copyright: 'footer.copyright' /* Copyright text */
		},
		metadata: [
			// Backup defaults; route-level <svelte:head> is merged after and replaces the same name/property for parsers that use the last matching tag.
			{ name: 'viewport', content: 'width=device-width, initial-scale=1.0' },
			{ name: 'theme-color', content: '#25c19f' },
			{ name: 'keywords', content: 'corepay, generator, core, pay, blockchain, payment, system, transfer, currency, crypto' },
			{ name: 'description', content: 'CorePay Generator' },
			{ property: 'og:type', content: 'website' }
		],
		colorMode: {
			defaultMode: 'dark' /* Default color mode */,
			disableSwitch: false /* Disable color mode switch */,
			respectPrefersColorScheme: true /* Respect browser color scheme preference */
		}
	},
	api: {
		enabled: true,
		activeVersions: ['v1']
	},
	modules: {
		support: {
			enabled: true,
			email: process.env.PUBLIC_SUPPORT_EMAIL,
			requireCoreId: false,
			ai: {
				enabled: false,
				model: "gpt-4o-mini",
				systemMessage: "You are a helpful support assistant. Provide clear, accurate, and helpful answers.",
			subjects: ["general", "account", "technical", "providerListing", "other"],
				temperature: 0.4,
				maxTokens: 150
			}
		}
	}
};

export default defineConfig({
	resolve: {
		alias: {
			$components: path.resolve(projectRoot, 'src/lib/components'),
			$data: path.resolve(projectRoot, 'src/data'),
			$modules: path.resolve(projectRoot, 'src/lib/modules')
		}
	},
	plugins: [
		tailwindcss(),
		sveltekit({
			// Consult https://svelte.dev/docs/kit/integrations
			// for more information about preprocessors
			preprocess: vitePreprocess(),

			alias: {
				$data: 'src/data',
				$components: 'src/lib/components',
				$modules: 'src/lib/modules'
			},
			adapter: adapter()
		}),

		VitePWA({
			registerType: 'autoUpdate',
			outDir: '.svelte-kit/output/client',
			injectRegister: false,
			includeAssets: ['img/icons/favicon.svg', 'robots.txt', 'img/icons/apple-touch-icon.png'],
			workbox: {
				// SvelteKit does not output index.html in precache; disable default fallback to avoid "non-precached-url" error.
				navigateFallback: null
			},
			manifest: {
				name: 'CorePay',
				short_name: 'CP',
				description: 'CorePay Generator',
				theme_color: '#25c19f',
				icons: [
					{ src: '/img/icons/192x192.png', sizes: '192x192', type: 'image/png' },
					{ src: '/img/icons/512x512.png', sizes: '512x512', type: 'image/png' },
					{
						src: '/img/icons/512x512.png',
						sizes: '512x512',
						type: 'image/png',
						purpose: 'any maskable'
					}
				]
			}
		})
	],
	define: {
		__SITE_CONFIG__: JSON.stringify(siteConfigClient),
		'import.meta.env.DEV': process.env.DEV_MODE === '1'
	},
	ssr: {
		noExternal: ['@lucide/svelte'],
		optimizeDeps: {
			noDiscovery: true,
			exclude: [
				'@sveltejs/kit',
				'@sveltejs/kit/hooks',
				'@sveltejs/kit/internal/env',
				'@sveltejs/kit/env',
				'svelte',
				'svelte/internal/server',
				'svelte/server'
			]
		}
	}
});
