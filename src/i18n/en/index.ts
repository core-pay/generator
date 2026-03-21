import type { Translation } from '../i18n-types';

const en: Translation = {
	language: {
		name: "English",
		fullName: "English - International",
		descriptiveName: "English (Int)",
		code: "en",
		icon: "🇺🇸",
		rtl: false
	},

	site: {
		description: "MOTA",
		keywords: "mota, sveltekit, dapp, blockchain, moneyx, paypass, ican, payto, oric, corepass, txms"
	},

	common: {
		account: "Account",
		loading: "Loading…",
		error: "Error",
		success: "Success",
		cancel: "Cancel",
		confirm: "Confirm",
		close: "Close",
		back: "Back",
		menu: "Menu",
		next: "Next",
		submit: "Submit",
		save: "Save",
		edit: "Edit",
		delete: "Delete",
		logout: "Logout",
		online: "Online",
		offline: "Offline",
		theme: {
			light: "Light",
			dark: "Dark",
			system: "System"
		}
	},

	helpers: {
		coreIdValidation: {
			error: "Please enter a valid Core ID",
			enterpriseError: "Enterprise network addresses cannot be used for payments",
			requiredError: "Core ID is required"
		},
		wallet: {
			walletNotConfigured: "Wallet is not configured.",
			walletNotInstalled: "Wallet is not installed or enabled.",
			walletCannotConnect: "Cannot connect to wallet.",
			walletConnected: "Wallet connected.",
			walletDisconnected: "Wallet disconnected."
		}
	},

	navbar: {
		home: "Home",
		generator: "Generator",
		info: "Info",
		providers: "Providers",
		support: "Support",
		register: "Register",
		login: "Login",
		logout: "Logout",
		connect: "Connect",
		disconnect: "Disconnect",
		profile: "Profile",
		settings: "Settings"
	},

	footer: {
		home: "Home",
		ecosystem: "Ecosystem",
		applications: "Applications",
		developers: "Developers",
		contact: "Contact",
		generator: "Generator",
		info: "Info",
		providers: "Providers",
		github: "GitHub",
		payto: "PayTo",
		support: "Support",
		coretalk: "CoreTalk",
		x: "X",
		termsOfService: "Terms of Service",
		privacyPolicy: "Privacy Policy",
		keyRegistry: "Key Registry",
		copyright: "© Copyright 2025-{year} CorePay",
		poweredBy: "Powered by MOTA"
	},

	modules: {
		support: {
			title: "Support",
			supportType: "Support Type",
			askAI: "Ask AI",
			createTicket: "Create Ticket",
			subject: "Subject",
			question: "Question",
			coreId: "Core ID",
			followUpQuestion: "Follow-up Question",
			askYourQuestion: "Ask your question…",
			send: "Send",
			processing: "Processing…",
			sendTicketByEmail: "Send Ticket by Email",
			aiResponse: "AI Response",
			errors: {
				pleaseEnterYourQuestion: "Please enter your question",
				aiServiceNotAvailable: "AI service is not available",
				supportEmailNotConfigured: "Support email is not configured",
				anErrorOccurredWhileAskingAI: "An error occurred while asking AI",
				failedToGetAIResponse: "Failed to get AI response",
				supportIsNotAvailable: "Support is not available",
				coreIdError: "Please enter a valid Core ID"
			},
			subjects: {
				general: "General Inquiry",
				account: "Account Inquiry",
				technical: "Technical Question",
				providerListing: "Provider listing",
				other: "Other"
			}
		},
		keyRegistry: {
			keyRegistry: "Keys Registry",
			welcome: "Welcome to the Keys Registry. Here you can find all types of keys for our services.",
			keyTypes: "Key Types",
			keyTypeRegistry: "{key} Keys Registry",
			welcomeTypeRegistry: "Registry for {key} keys. Here you can find all keys used in our services.",
			keyTypeInfo: "Key Types",
			publicKeyFor: "Public Key for {keyName}",
			keyId: "Key ID: {keyId}",
			copyKey: "Copy Key",
			downloadKey: "Download {keyName}",
			viewOnKeyServer: "View on Key Server",
			copiedToClipboard: "Key copied to clipboard",
			failedToCopy: "Failed to copy key"
		}
	},

	content: {
		homePage: {
			metaTitle: "CorePay — Payment links, embeds & APIs",
			metaDescription:
				"Build /link payment URLs and static HTML embeds, browse providers, verify webhook signatures, and read the CorePay system reference—₡ore and partner integrations.",
			heroTitle: "CorePay",
			heroTagline: "Payment links, static embeds, and APIs for ₡ore and partner providers.",
			heroLead:
				"Send payers to configured apps with GET /link, copy a no-JS HTML form from the generator, and verify OpenPGP-signed webhooks. One site for integrations, keys, and docs.",
			ctaBuildEmbed: "Build payment embed",
			ctaSystemInfo: "System information",
			ctaProviders: "Providers",
			ctaSupport: "Support",
			ctaKeyRegistry: "Key registry",
			topicsTitle: "What you can do here",
			topicGatewayTitle: "Payment link gateway",
			topicGatewayBody:
				"GET /link parses the address book (providerId:receiver pairs). With one pair, portal is optional; with several, portal selects the provider. The redirect uses wallet= with that receiver, required network, optional currency, and other fields—not the raw address book.",
			topicGeneratorTitle: "Payment embed generator",
			topicGeneratorBody:
				"Produce a plain HTML+CSS form (no JavaScript) that submits to this site’s /link—same fields as the gateway. Multiple address rows add a provider selector; a single row does not.",
			topicApiTitle: "REST APIs",
			topicApiBody:
				"GET /api/v1/providers for active integrations; GET health and ping for ops; POST /api/v1/data to relay signed JSON to HTTPS endpoints on provider dataUrl hosts when enabled.",
			topicWebhooksTitle: "Signed webhooks",
			topicWebhooksBody:
				"Payloads are minified JSON with sorted keys. Verify the detached OpenPGP signature in X-Signature using the public keys published under Key registry—same flow as coreport-style deployments.",
			topicKeysTitle: "Key registry",
			topicKeysBody:
				"OpenPGP public keys and related material for auditors and integrators verifying outbound webhook signatures from this CorePay instance.",
			topicProvidersTitle: "Provider directory",
			topicProvidersBody:
				"Browse supported exchanges and apps, outbound URLs, and status. JSON listing for your own UI comes from the providers API.",
			multiProviderTitle: "Multi-provider support",
			multiProviderBody:
				"Multiple payment providers are supported natively. End users choose where they pay with a drop-down—on shareable /link URLs, in static HTML embeds from the generator, or in your own checkout using the providers API. Each entry ties a provider to a receiver wallet or client id so redirects, referrals, and webhooks stay consistent.",
			ctaProviderList: "Provider list",
			ctaBecomeProvider: "Become a new provider",
			integrationCtaTitle: "Start accepting payments",
			integrationCtaBody:
				"Ready to accept payments on your site? Open the embed generator, add your receiving addresses per provider, set network (and optional currency), then copy the static HTML form and start generating your integration.",
			integrationCtaGenerateNow: "Generate now"
		},
		providersPage: {
			metaTitle: "Providers — CorePay",
			metaDescription: "All supported providers and integrations for CorePay.",
			title: "Providers",
			lead: "All supported providers and integrations for CorePay—payments and integrating CorePay into your services.",
			listAriaLabel: "Provider list",
			ctaTitle: "Become a CorePay provider",
			ctaText:
				"Not listed yet? We’re always expanding the ecosystem. Reach out and we’ll review your provider application.",
			ctaButton: "Apply as provider",
			badgeSuspended: "Suspended",
			badgeExpired: "Expired",
			providers: {
				ping: {
					description: "🇨🇭 Swiss-based hybrid exchange for cryptocurrencies and traditional payment methods."
				}
			}
		},
		supportPage: {
			metaTitle: "Support — CorePay",
			metaDescription:
				"Get help with CorePay—ask AI for answers or send a support request by email."
		},
		keysPage: {
			metaTitle: "Key registry — CorePay",
			metaDescription:
				"Public OpenPGP keys for verifying CorePay webhook signatures (X-Signature) and other signed payloads.",
			lead: "Use these keys to verify detached OpenPGP signatures on webhook HTTP requests (header X-Signature). They correspond to signing material configured on this CorePay deployment (see README: PRIVATE_WEBHOOK_GPG_PRIVATE_KEY)."
		},
		generatorPage: {
			metaTitle: "Payment embed — CorePay",
			metaDescription:
				"Build a static HTML payment form that submits to CorePay /link with provider-specific receiving addresses and an optional provider selector when you list more than one.",
			title: "Payment embed generator",
			lead: "Fill in the same parameters as the /link gateway. Add at least one provider-specific receiving address, then generate a plain HTML+CSS snippet (no JavaScript). With multiple rows you get a provider dropdown in list order; with one row, no portal field. Copy it into your site.",
			noProviders: "There are no active providers right now. Suspended or expired entries are excluded.",
			sectionEmbed: "Embed settings",
			fieldLanguage: "Language",
			sectionForm: "Parameters",
			sectionPreview: "Preview",
			sectionSnippet: "Embed code",
			generate: "Generate HTML",
			copy: "Copy HTML",
			copied: "Copied",
			copyFailed: "Could not copy to the clipboard.",
			brandName: "CorePay",
			paymentVia: "Payment via",
			buttonPayment: "Pay",
			buttonDonation: "Donate",
			buttonPayWithReceiving: "with {currency}",
			fieldAddress: "Receiving addresses",
			fieldAddressHint:
				"Each row ties one active provider to a receiver wallet or client ID. Reorder rows to set dropdown order when you have multiple providers; a single row needs no portal in the embed.",
			addressBookPickProvider: "Provider",
			addressBookReceiverPlaceholder: "Wallet or client ID",
			addressBookReceiverColumn: "Core ID / Receiver wallet / ID",
			addressBookProviderColumn: "Provider",
			addressBookAdd: "Add",
			addressBookMoveUp: "Move up",
			addressBookMoveDown: "Move down",
			addressBookDelete: "Remove",
			addressBookEmpty: "No addresses yet—pick a provider, enter a receiver, then add.",
			fieldCurrency: "Currency",
			fieldNetwork: "Network",
			fieldNetworkOtherOption: "Other…",
			fieldNetworkCustomPlaceholder: "Enter ticker, e.g. btc",
			networkBackToPresets: "Back to network list",
			sectionChain: "Chain",
			fieldChainId: "Chain ID",
			fieldChainIdHint: "Optional decimal chain id.",
			fieldAmount: "Amount",
			fieldDl: "Deadline",
			fieldDlHint: "≤400 = minutes from payment; higher = Unix timestamp (seconds if <1e12, else ms).",
			fieldFiat: "Fiat quote",
			fieldDonate: "Donation",
			fieldRc: "Recurring",
			fieldRcHint: "Leave the number empty to repeat every period (e.g. each day).",
			rcPeriodNone: "None",
			rcPeriodDay: "Day",
			rcPeriodMonth: "Month",
			rcPeriodWeek: "Week",
			rcPeriodYear: "Year",
			fieldSwap: "Swap (delivered currency)",
			fieldOrg: "Organization (≤25 chars)",
			fieldItem: "Item / purpose (≤40 chars)",
			fieldDataJson: "Additional data (JSON object, ≤250 chars canonical)",
			fieldPhoto: "Merchant photo URL",
			fieldItemPhoto: "Item photo URL",
			fieldWh: "Webhook URL",
			fieldWhHintBefore:
				"Each delivery is signed with OpenPGP (HTTP header X-Signature). Verify payloads using public keys from the ",
			fieldWhHintAfter: ".",
			optionalLegend: "Optional fields",
			sectionAdvancedSettings: "Advanced settings",
			requiredNote:
				"Add at least one provider address. Network is required; currency is optional (omit for the payment app’s native asset on that network).",
			snippetEmpty: "Run “Generate HTML” to produce embed code.",
			embedNote:
				"The form submits to this site’s /link URL (absolute URL from the page you generate on). Replace the origin with your production domain when you go live.",
			validation: {
				addressBookMin: "Add at least one provider and receiving address.",
				providerRequired: "Provider is required.",
				providerIdNoColon: "Provider id cannot contain “:”.",
				receiverRequired: "Receiver wallet or client ID cannot be empty.",
				receiverNoComma: "Receiver cannot contain a comma (use one row per provider).",
				currencyRequired: "Currency is required.",
				currencyInvalid: "Invalid currency code.",
				networkRequired: "Network is required.",
				networkInvalid: "Invalid network id (use lowercase letters, digits, “.”, “_”, or “-”).",
				amountInvalid: "Amount must be a decimal number (e.g. 3.14).",
				chainInvalid: "Chain id must be decimal digits only.",
				rcInvalid: "Invalid recurring pattern (e.g. y, m, 3d, 2w).",
				orgTooLong: "Organization name must be at most 25 characters.",
				itemTooLong: "Item must be at most 40 characters.",
				dlInvalid: "Invalid dl (deadline) value.",
				dlPast: "This deadline (dl) is already in the past.",
				dataJsonInvalid: "Additional data must be valid JSON.",
				dataJsonNotObject: "Additional data must be a JSON object (not an array).",
				dataJsonTooLong: "Additional data exceeds {max} characters after canonical JSON.",
				photoUrlScheme: "Photo URL must be https, ipfs, or http on localhost only.",
				photoUrlInvalid: "Invalid photo URL.",
				itemPhotoUrlScheme: "Item photo URL must be https, ipfs, or http on localhost only.",
				itemPhotoUrlInvalid: "Invalid item photo URL.",
				webhookUrlScheme: "Webhook URL must be https, ipfs, or http on localhost only.",
				webhookUrlInvalid: "Invalid webhook URL.",
				addressBookTooLong: "Receiving addresses string exceeds {max} characters.",
				providerUnknown: "Unknown or inactive provider.",
				providerDuplicate: "Each provider can only appear once."
			}
		},
		infoPage: {
			metaTitle: "System information — CorePay",
			metaDescription:
				"Developer reference for CorePay: payment link gateway, REST API, webhooks, OpenPGP signatures, provider data relay, key registry, providers, and support.",
			title: "System information",
			lead: "Technical overview of this deployment—public routes, HTTP APIs, how webhooks are signed, and where to find keys and support.",
			toc: "On this page",
			navOverview: "Overview",
			navStack: "Stack",
			navPublicPages: "Public pages",
			navLink: "Payment link (/link)",
			navGenerator: "Embed generator",
			navApi: "REST API",
			navWebhooks: "Webhooks & signatures",
			navDataApi: "Provider data relay",
			navKeys: "Key registry",
			navProviders: "Providers",
			navSupport: "Support",
			navEnv: "Environment variables",
			overviewTitle: "Overview",
			overviewP1:
				"CorePay is a SvelteKit site that sends payers to configured providers (exchanges and similar integrations), optionally notifies your server via signed webhooks, and exposes small JSON APIs for listings and server-to-server relay.",
			overviewP2:
				"Integrators typically build links or forms that hit GET /link, use GET /api/v1/providers for UI lists, and verify webhook bodies using the published OpenPGP public keys.",
			stackTitle: "Stack and configuration",
			stackP1:
				"The app uses the MOTA ĐApp stack (SvelteKit). Locales and navigation come from site config (e.g. vite-plugin-config); payment providers are defined in src/data/providers.ts (ids, URLs, optional dataUrl, refId, suspension, expiration).",
			stackP2:
				"The payment link handler lives under src/lib/server/link; webhook signing and delivery are shared between /link and POST /api/v1/data.",
			publicPagesTitle: "Public pages",
			publicPagesIntro:
				"User-facing routes use the optional [[lang]] prefix for non-default languages (the default locale omits the prefix). Technical endpoints like /link and /api/v1/… are not under a language segment.",
			tableColPath: "Path",
			tableColDesc: "Description",
			descPathHome: "Landing and site entry.",
			descPathGenerator: "Static HTML payment form builder targeting GET /link.",
			descPathInfo: "This technical documentation page.",
			descPathProviders: "Human-readable provider and integration directory.",
			descPathSupport: "Support requests and optional AI assistant.",
			descPathKeys: "Index of published verification keys.",
			descPathKeysGpg: "OpenPGP public keys for webhook signature verification.",
			descPathKeysOric: "Additional key type listings (when configured).",
			descPathLink:
				"Server-side payment link gateway (query-string API, 302 redirect). Not locale-prefixed.",
			gatewayTitle: "Payment link gateway — GET /link",
			gatewayP1:
				"Validates query parameters, parses address as providerId:receiver pairs, resolves the wallet for the chosen provider (portal required only if more than one pair), merges the provider refId when configured, appends payment-id, and responds with HTTP 302 to the payment URL with wallet= set to that receiver, required network, and optional currency—not address=.",
			gatewayP2:
				"Required: address (compact book), network (lowercased network id). Portal (provider id) is required when address lists multiple providers; optional when there is a single pair (must match if sent). Optional: lang, currency (lowercased; omit for the payment app’s native asset on that network), amount, dl, chain (decimal chain id), fiat, donate, rc, swap, org (≤25 chars), item (≤40 chars), wh, data, photo, item-photo. portal, address, and wh are not forwarded to the payment app.",
			gatewayDl:
				"dl: values ≤400 are treated as minutes from now; larger values are Unix deadlines (seconds if <1e12, else milliseconds). Expired deadlines are rejected.",
			generatorTitle: "Payment embed generator",
			generatorP1:
				"The /generator page builds a static HTML form (no JavaScript) whose action is this site’s /link URL. Parameters match the gateway: network is required; currency and chain are optional (omit currency for the payment app’s native asset on that network); use your production origin in the snippet when going live.",
			apiTitle: "REST API — /api/v1/…",
			apiP1:
				"JSON responses. OPTIONS is supported; responses include CORS headers (e.g. Access-Control-Allow-Origin: *) and X-APP-Version. Replace the version segment if your deployment uses another API version folder.",
			apiLiProviders:
				"GET /api/v1/providers — JSON object with a providers array of entries (id, title, url, icon) for each active provider (not suspended, not past expiration).",
			apiLiData:
				"POST /api/v1/data — JSON object body; wh (HTTPS URL, required) must have the same hostname as some active provider’s dataUrl. wh is stripped; the rest is canonical JSON, signed, and POSTed to wh with X-Signature. Max body size 64 KiB. Returns a JSON object with ok set to true after scheduling delivery (retries: immediate, +10s, +60s).",
			apiLiHealth:
				"GET /api/v1/health — JSON with status, timestamp, environment, and version fields for uptime checks.",
			apiLiPing:
				"GET /api/v1/ping — simple JSON with status, message, and timestamp.",
			apiLiSupportAi:
				"POST /api/v1/support/ai — support chat from the site only: same-origin checks against configured site URL; requires module support.ai enabled and server AI_API_KEY / AI_API_URL. JSON body: subject, question, optional coreId (validated when required).",
			webhooksTitle: "Webhooks and X-Signature",
			webhooksP1:
				"When /link is called with wh, after a successful redirect the server POSTs canonical JSON to that URL with Content-Type application/json. The body includes paymentId, provider, status set to ok, and an ISO timestamp (see example below).",
			webhooksP2:
				"The X-Signature header is a base64-encoded OpenPGP detached signature over the exact UTF-8 body bytes (same canonical JSON rules: sorted keys at every level, undefined omitted). Configure the signing key with PRIVATE_WEBHOOK_GPG_PRIVATE_KEY and optional PRIVATE_WEBHOOK_GPG_PRIVATE_KEY_PASSPHRASE (same names as coreport).",
			webhooksP3:
				"Delivery uses up to three attempts (immediate, then after 10s, then after 60s). Verify signatures using the public keys listed under /keys (GPG).",
			dataApiTitle: "Provider data relay — POST /api/v1/data",
			dataApiP1:
				"Lets a backend send arbitrary JSON (as a single object) to an HTTPS endpoint on a provider host that matches dataUrl. The wh field is removed before signing; the signed payload never includes wh. Hostname must match exactly (no subdomain bypass).",
			dataApiP2:
				"If wh is missing, invalid, or not HTTPS, the handler returns 400 before signing and logs an error. If signing is not configured, the handler returns 503 and does not send.",
			keyRegistryTitle: "Key registry — /keys",
			keyRegistryP1:
				"The key registry pages list public verification material—OpenPGP keys for webhook signatures (GPG) and other key types as added. Use them to verify X-Signature on incoming webhook HTTP requests from this deployment.",
			providersTitle: "Providers — /providers",
			providersP1:
				"The providers page lists integrations from src/data/providers.ts with status badges for suspended or expired entries. Use GET /api/v1/providers for the same active subset in JSON for apps.",
			supportTitle: "Support — /support",
			supportP1:
				"The support page can offer AI-assisted answers and/or email tickets depending on module configuration (see site config modules.support). The support AI API is restricted to same-origin browser usage as configured.",
			envTitle: "Server environment (reference)",
			envP1:
				"Typical private environment variables for this project include:",
			envLiWebhookKey: "PRIVATE_WEBHOOK_GPG_PRIVATE_KEY — armored OpenPGP private key used to sign webhook bodies.",
			envLiWebhookPass: "PRIVATE_WEBHOOK_GPG_PRIVATE_KEY_PASSPHRASE — optional passphrase for that key.",
			envLiAiKey: "AI_API_KEY, AI_API_URL — used when POST /api/v1/support/ai is enabled and configured.",
			envP2:
				"Client-visible PUBLIC_* variables may be set for build-time config (e.g. PUBLIC_SITE_URL). Exact requirements depend on your hosting and which features you enable.",
			versionNote:
				"API responses may include the X-APP-Version header (from VITE_APP_VERSION at build time).",
			deployNote:
				"Replace example origins and paths with your production site URL when integrating."
		}
	}
};

export default en;
