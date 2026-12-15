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
			failedToCopy: "Failed to copy key",
			backToList: "Back to list"
		}
	},

	content: {
		homePage: {
			metaTitle: "CorePay — Decentralized Global Payment Links",
			metaDescription:
				"Create payment links and static HTML embeds for decentralized global payments in one click.",
			heroTitle: "CorePay",
			heroTagline: "Decentralized global payment links and static embeds for any website.",
			heroLead:
				"Create one-click payment links, copy a no-JavaScript HTML embed, and let customers pay through supported providers worldwide.",
			ctaBuildEmbed: "Build payment embed",
			ctaSystemInfo: "System information",
			ctaProviders: "Providers",
			ctaSupport: "Support",
			ctaKeyRegistry: "Key registry",
			topicsTitle: "What you can do here",
			topicGatewayTitle: "Payment link gateway",
			topicGatewayBody:
				"GET /link parses the address book (providerId:receiver pairs). With one pair, portal (or synonym provider) is optional; with several, portal or provider selects the provider. The redirect uses address= with that single payee id, plus currency and other fields—not the compact book string. portal and provider are never forwarded.",
			topicGeneratorTitle: "Payment embed generator",
			topicGeneratorBody:
				"Produce a plain HTML+CSS form (no JavaScript) that submits to this site’s /link—same fields as the gateway. Multiple address rows add a provider selector; a single row does not.",
			topicApiTitle: "REST APIs",
			topicApiBody:
				"GET /api/v1/providers for active integrations; GET health and ping for ops; POST /api/v1/data from a provider backend to trigger signed delivery to the webhook URL stored with the payment-id at link time.",
			topicWebhooksTitle: "Signed webhooks",
			topicWebhooksBody:
				"Merchants can register wh on GET /link; after you POST payment fields to /api/v1/data, CorePay sends canonical minified JSON with X-Signature (detached compact JWS, EdDSA). Verify using /.well-known/jwks.json.",
			topicKeysTitle: "Webhook signing keys",
			topicKeysBody:
				"Ed25519 public keys in JWKS form at /.well-known/jwks.json for auditors and integrators verifying outbound webhook signatures from this CorePay instance.",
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
				"Ready to accept payments on your site? Open the embed generator, add your receiving addresses per provider, set currency, then copy the static HTML form and start generating your integration.",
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
					description: "🇨🇭 Swiss-based hybrid exchange for cryptocurrencies and digitized assets."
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
				"JWKS-style signing keys for verifying CorePay webhook signatures (X-Signature, JOSE EdDSA) and other signed payloads.",
			lead: "Use /.well-known/jwks.json to verify detached compact JWS on webhook HTTP requests (header X-Signature). Keys match the signing identity used by this CorePay deployment."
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
			fieldEmbedMode: "Embed mode",
			embedModeNative: "Native HTML embed",
			embedModeWidget: "Widget embed",
			sectionForm: "Parameters",
			sectionPreview: "Preview",
			sectionSnippet: "Embed code",
			generate: "Generate embed",
			previewOpenLinkAria: "Open payment link in a new tab",
			copy: "Copy embed",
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
			addressBookReceiverPlaceholder: "CB…",
			addressBookReceiverColumn: "Core ID / ID",
			addressBookProviderColumn: "Provider",
			addressBookAdd: "Add",
			addressBookMoveUp: "Move up",
			addressBookMoveDown: "Move down",
			addressBookDelete: "Remove",
			addressBookEmpty: "No addresses yet—pick a provider, enter a receiver, then add.",
			fieldCurrency: "Asset",
			fieldNetwork: "Network",
			fieldNetworkOtherOption: "Other…",
			fieldNetworkCustomPlaceholder: "Enter ticker, e.g. btc",
			networkBackToPresets: "Back to network list",
			sectionChain: "Chain",
			fieldChainId: "Chain ID",
			fieldChainIdHint: "Optional decimal chain id.",
			fieldAmount: "Amount",
			fieldDigitize: "Digitize assets",
			fieldDigitizeHint:
				"If the provider cannot offer the requested fiat currency, allow a digital alternative. The provider or the user's settings determine which option is preferred.",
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
			fieldOrg: "Organization (≤25 characters)",
			fieldItem: "Item / purpose (≤40 characters)",
			fieldDataJson: "Additional data (JSON object, ≤250 characters canonical)",
			fieldPhoto: "Merchant photo URL",
			fieldItemPhoto: "Item photo URL",
			fieldWh: "Webhook URL",
			fieldWhHintBefore:
				"Each delivery is signed with JOSE EdDSA (HTTP header X-Signature: detached compact JWS over the raw JSON body). Verify using ",
			fieldWhSigningKeysLink: "jwks.json",
			fieldWhHintAfter: " (issuer and Ed25519 keys in JWKS form).",
			optionalLegend: "Optional fields",
			sectionAdvancedSettings: "Advanced settings",
			requiredNote: "Add at least one provider address. Asset is required.",
			snippetEmpty: "Run “Generate embed” to produce embed code.",
			validation: {
				addressBookMin: "Add at least one provider and receiving address.",
				providerRequired: "Provider is required.",
				providerIdNoColon: "Provider id cannot contain “:”.",
				receiverRequired: "Core ID or ID cannot be empty.",
				receiverNoComma: "Receiver cannot contain a comma (use one row per provider).",
				currencyRequired: "Asset is required.",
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
				dataRequiresWh: "Additional data (data) requires a webhook URL (wh).",
				photoUrlScheme: "Photo URL must be https, ipfs, or http on localhost only.",
				photoUrlInvalid: "Invalid photo URL.",
				itemPhotoUrlScheme: "Item photo URL must be https, ipfs, or http on localhost only.",
				itemPhotoUrlInvalid: "Invalid item photo URL.",
				webhookUrlScheme: "Webhook URL must be a secure https website URL.",
				webhookUrlInvalid: "Invalid webhook URL.",
				addressBookTooLong: "Receiving addresses string exceeds {max} characters.",
				providerUnknown: "Unknown or inactive provider.",
				providerDuplicate: "Each provider can only appear once."
			}
		},
		infoPage: {
			metaTitle: "System information — CorePay",
			metaDescription:
				"Developer reference for CorePay: provider requirements, provider data relay, payment embed generator, signed webhooks, JOSE (EdDSA) verification, and REST API.",
			title: "System information",
			lead: "Technical overview of this deployment—provider requirements, server-to-server data relay, the embed generator, webhook signing, and JSON APIs.",
			toc: "On this page",
			navOverview: "Overview",
			navStack: "Stack",
			navGenerator: "Embed generator",
			navLinkParams: "Payment link parameters",
			navApi: "REST API",
			navWebhooks: "Webhooks & signatures",
			navDataApi: "Provider data relay",
			navProviderRequirements: "Provider requirements",
			overviewTitle: "Overview",
			overviewP1:
				"CorePay is a SvelteKit site that sends payers to configured providers (exchanges and similar integrations), can register a signed webhook per payment link (stored until the provider confirms), and exposes small JSON APIs for listings and server-to-server relay.",
			overviewP2:
				"Integrators typically build links or forms that hit GET /link, use GET /api/v1/providers for UI lists, and verify webhook bodies using /.well-known/jwks.json.",
			stackTitle: "Stack and configuration",
			stackP1:
				"The app uses the MOTA ĐApp stack (SvelteKit). Locales and navigation come from site config (e.g. vite-plugin-config); payment providers are defined in src/data/providers.ts (ids, URLs, optional dataUrl, optional refCode, optional remapKeys, suspension, expiration).",
			stackP2:
				"The payment link handler lives under src/lib/server/link; optional wh + data on GET /link are persisted in Cloudflare D1 using the Workers binding named by env DB_BINDING_NAME, including rc for recurring links. Apply SQL from _migrations/ on that database. POST /api/v1/data from the provider composes the signed webhook body and delivers it to the stored URL; one-time rows are removed after delivery, recurring rows are kept.",
			tableColRequirement: "Requirement",
			tableColDesc: "Description",
			generatorTitle: "Payment embed generator",
			generatorP1:
				"The /generator page can generate either a native HTML embed (a static form with no JavaScript) or a Widget embed loaded from /widget with data-* attributes. Both modes use the same /link gateway rules (currency required) and the widget requests rendered HTML from the versioned API.",
			linkParamsTitle: "Payment link composition (GET /link)",
			linkParamsIntro1:
				"This flow is a cleaned payment link: CorePay normalizes your parameters and forwards the payer straight to the provider’s payment app. It is not the same as that provider’s own merchant or marketing link—those are separate products.",
			linkParamsIntro2:
				"You call GET /link on your CorePay origin. The gateway validates the query, resolves provider and payee, then responds with HTTP 302 to the provider’s configured payment URL (paymentUrl or url in providers.ts). When wh is set, CorePay validates it and optional data, stores them in D1 keyed by the new payment-id, and never puts wh or data on the redirect URL.",
			linkParamsIntro3:
				"The embed generator uses the parameter names in the first table. The orange preview opens the current values in a new tab. The compact address book (and any internal portal selector on multi-provider embeds) exists only on the CorePay request. On GET /link you may use the provider parameter as a synonym for portal; neither is sent to the payment app. On the provider URL, the same name address means a single payee id (the resolved receiver)—not the comma-separated book.",
			linkParamsInboundTitle: "Parameters on the CorePay /link request",
			linkTableColParameter: "Parameter",
			linkTableColReq: "Required / optional",
			linkTableColDesc: "Description",
			linkReqBadgeRequired: "Required",
			linkReqBadgeOptional: "Optional",
			linkParamDescAddress:
				"Required on GET /link only: comma-separated providerId:receiver compact book. CorePay resolves it to one provider and one payee id. On the redirect, that id is sent as a single address= query value (not the whole book string). Every provider id must be registered and active here.",
			linkParamDescCurrency:
				"Receiving asset code (uppercased by the server). Letters, digits, “.”, “_”, and “-” only.",
			linkParamDescPortal:
				"When <code>address</code> lists multiple <code>providerId:receiver</code> pairs, required: that provider id selects the payee row. With a single pair, optional (if present it must match that id). CorePay-only; not sent on the redirect.",
			linkParamDescProvider:
				"Synonym for <code>portal</code> (same rules). Send only one of <code>portal</code> or <code>provider</code> per request. CorePay-only; never forwarded to the payment app.",
			linkParamDescLang:
				"UI / payment-app language; must be a locale enabled on this site. Omit to default to en.",
			linkParamDescAmount:
				"Optional positive decimal amount forwarded to the payment app.",
			linkParamDescDigitize:
				"Optional. If set to <code>true</code>, <code>1</code>, or <code>yes</code>, this is forwarded as <code>digitize=true</code>. The provider can then offer a digital alternative when the requested fiat currency is unavailable. The provider or the user's settings determine which option is preferred. If set to <code>false</code>, <code>0</code>, or <code>no</code>, or if omitted, the parameter is not sent. Providers treat an omitted parameter as false.",
			linkParamDescDonate:
				"Send donate=1 to mark a donation flow when the provider supports it.",
			linkParamDescRc:
				"Optional recurring pattern (e.g. d, m, 3d, 2w) validated by the gateway.",
			linkParamDescFiat:
				"Optional fiat quote ticker (uppercased when forwarded).",
			linkParamDescDl:
				"Optional deadline: values ≤400 are treated as minutes from now; larger values as Unix time (seconds if &lt;1e12, else ms). Past deadlines are rejected.",
			linkParamDescSwap:
				"Optional delivered-currency hint for the payment app.",
			linkParamDescOrg:
				"Optional organization label, at most 25 Unicode characters. BIC/SWIFT-like values are uppercased on outbound URLs.",
			linkParamDescItem:
				"Optional item or purpose label, at most 40 Unicode characters.",
			linkParamDescPhoto:
				"Optional merchant image URL (https, ipfs, or http on localhost). If the payment app only accepts https, replace <code>ipfs://</code> with the gateway <code>https://ipf.sk/</code> in the same path layout (e.g. <code>ipfs://bafy…/file</code> → <code>https://ipf.sk/ipfs/bafy…/file</code>).",
			linkParamDescItemPhoto:
				"Optional item image URL (same URL rules as photo), including rewriting <code>ipfs://</code> to <code>https://ipf.sk/</code> when you need https.",
			linkParamDescWh:
				"Optional webhook URL (secure https website only; no localhost or IP-literal targets). If set, CorePay validates it, stores it in D1 with the generated payment-id, and does not append it to the provider redirect. Delivery happens later when your backend POSTs payment details to /api/v1/data.",
			linkParamDescData:
				"Optional JSON object (URL-encoded); only allowed when wh is set. Canonicalized (keys sorted, minified) before storage. Not sent on the provider payment URL. Becomes <code>customData</code> on the outgoing webhook when present.",
			linkParamsOutboundTitle: "What the end provider’s payment URL receives",
			linkParamsOutboundIntro:
				"The browser follows the redirect to the provider’s real payment entry—the environment where the payer completes the transfer. CorePay sends address= (resolved payee id), currency= (uppercased), and payment-id (new for each redirect). ref-code is included when providers.ts sets refCode. lang= is included when the resolved UI language is not English; omitted for English. Each optional row below is sent only when present and valid on GET /link. The data and wh parameters are never sent to the provider. The compact book, portal, and provider selector parameters never appear on this URL.",
			linkParamsOutboundRemapNote:
				"Optional per-provider remapKeys in providers.ts renames any default query key (e.g. ref-code → affiliate, payment-id → txn, amount → amt) for that provider’s payment app. Keys in the map are CorePay’s canonical names; omitted keys keep the default. The same applies to every optional forwarded parameter in the table.",
			linkOutDescAddress:
				"Single payee id: the receiver from your book for the selected provider (the value after providerId: in that row). The name address matches GET /link, but here it is one id, not the comma-separated book. The payment app reads it from the address query parameter.",
			linkOutDescCurrency: "Uppercased currency from the request.",
			linkOutDescLang:
				"Omitted when the payment language is English (the default). Present as lang= when the request resolves to a non-English locale enabled on this site.",
			linkOutDescRefCode:
				"Optional when refCode is set in providers.ts for this provider; sent as ref-code unless remapKeys renames it.",
			linkOutDescPaymentId:
				"Required. Generated by CorePay for this redirect: UUID v4 with hyphens removed, lowercase hexadecimal (e.g. a1b2c3d4e5f6789012345678abcdef). Use it in webhooks and reconciliation; remapKeys may rename the query key.",
			linkOutDescAmount:
				"Optional. Included when sent on GET /link and valid: positive decimal amount. remapKeys may rename the query key.",
			linkOutDescDigitize:
				"Optional. Included only when GET /link sends a truthy <code>digitize</code> (<code>true</code>, <code>1</code>, or <code>yes</code>); value is <code>true</code>. Omitted when false or absent on the gateway request. remapKeys may rename the query key.",
			linkOutDescDl:
				"Optional. Included when sent on GET /link and valid: deadline (≤400 = minutes from now; larger = Unix time in seconds if &lt;1e12, else ms). Past deadlines are rejected on the gateway.",
			linkOutDescFiat:
				"Optional. Included when sent on GET /link; value is uppercased on the outbound URL.",
			linkOutDescDonate:
				"Optional. Included when donate=1 or true on GET /link.",
			linkOutDescRc:
				"Optional. Included when sent on GET /link and valid recurring pattern (e.g. d, m, 3d, 2w), lowercased.",
			linkOutDescSwap:
				"Optional. Included when sent on GET /link (delivered-currency hint for the payment app).",
			linkOutDescOrg:
				"Optional. Included when sent on GET /link and valid: organization label, at most 25 Unicode characters. BIC/SWIFT-like values are uppercased on outbound URLs.",
			linkOutDescItem:
				"Optional. Included when sent on GET /link and valid: item or purpose label, at most 40 Unicode characters.",
			linkOutDescPhoto:
				"Optional. Included when sent on GET /link and valid: merchant image URL (https, ipfs, or http on localhost). For https-only UIs, rewrite <code>ipfs://</code> to <code>https://ipf.sk/</code> keeping the equivalent path (e.g. via <code>/ipfs/…</code>).",
			linkOutDescItemPhoto:
				"Optional. Included when sent on GET /link and valid: item image URL (same rules as photo), including <code>ipfs://</code> → <code>https://ipf.sk/</code> when required.",
			linkExampleInboundTitle: "Example GET /link (CorePay gateway)",
			linkExampleInboundNote:
				"This hits your CorePay deployment first. The payer is then redirected to the provider’s own host and path.",
			linkExampleOutboundTitle: "Example URL at the provider (illustrative)",
			linkParamsProviderCustomizationNote:
				"The payer’s browser loads this URL at the end provider. If you already depend on a different payment-link layout or the provider only documents a fixed link format, contact us for customization.",
			apiTitle: "REST API — /api/v1/…",
			apiP1:
				"JSON responses. OPTIONS is supported; responses include CORS headers (e.g. Access-Control-Allow-Origin: *) and X-APP-Version. Replace the version segment if your deployment uses another API version folder.",
			apiLiProviders:
				"GET /api/v1/providers — JSON object with a providers array of entries (id, title, url, icon) for each active provider (not suspended, not past expiration).",
			apiLiData:
				'POST /api/v1/data — provider backend reports a payment: strict JSON with required paymentId, amount, currency, status (sent or completed), addressTo, addressFrom, plus optional boolean <code>swap</code>. CorePay looks up the payment-id in D1; if missing, returns HTTP 200 with JSON body {{ "status": "ok", "wh": "notFound" }}. If found, builds canonical JSON (plus optional rc/customData from the link), signs it, POSTs to the stored wh with X-Signature, retries up to three times, then returns HTTP 200 with {{ "status": "ok", "wh": "found", "delivered": &lt;boolean&gt; }}. One-time rows are removed after successful delivery; recurring rows are kept. Max body 64 KiB.',
			apiLiHealth:
				"GET /api/v1/health — JSON with status, timestamp, environment, and version fields for uptime checks.",
			apiLiPing:
				"GET /api/v1/ping — simple JSON with status, message, and timestamp.",
			webhooksTitle: "Webhooks and X-Signature",
			webhooksP1:
				"When a payer opens GET /link with wh, CorePay stores the webhook URL and optional data in D1 under the generated payment-id, then redirects the browser to the provider. No POST to your server happens at redirect time.",
			webhooksP2:
				"The provider’s backend calls <code>POST /api/v1/data</code> with the required keys in the table below and may add optional <code>swap</code> (boolean)—unknown keys are rejected with 400. CorePay merges them with optional stored <code>rc</code> and <code>customData</code> from the link, canonicalizes the full object (sorted keys, minified), signs it, and <code>POST</code>s it to the registered <code>wh</code> with <code>Content-Type: application/json</code>.",
			webhooksTableTitle: "JSON body POSTed to your webhook URL",
			webhooksTableColKey: "JSON key",
			webhooksBodyDescPaymentId:
				"Same value as <code>payment-id</code> on the payment link: UUID v4 without hyphens, 32 lowercase hex characters. Use for reconciliation.",
			webhooksBodyDescAmount:
				"Decimal amount as a string (e.g. <code>\"100\"</code> or <code>\"3.14\"</code>) or JSON number; normalized to a decimal string in the outgoing body. When <code>swap</code> is <code>true</code>, this is the amount in the delivered (post-swap) currency.",
			webhooksBodyDescCurrency:
				"Asset code; lowercased by CorePay. Letters, digits, “.”, “_”, and “-” only. When <code>swap</code> is <code>true</code>, this is the delivered asset after the provider’s swap.",
			webhooksBodyDescSwap:
				"Optional boolean from the provider’s <code>POST /api/v1/data</code>. <code>true</code> means the provider swapped to a different asset than the payer originally requested; <code>amount</code> and <code>currency</code> are then the post-swap values actually delivered. Omit or <code>false</code> when no swap occurred.",
			webhooksBodyDescStatus:
				"<code>sent</code> — user sent or submitted the transfer at the exchange (in-flight). <code>completed</code> — provider reports funds credited to the merchant account.",
			webhooksBodyDescAddressTo:
				"Receiving-side identifier (e.g. merchant account or deposit id) as reported by the provider.",
			webhooksBodyDescAddressFrom:
				"Sending-side identifier (e.g. user wallet or exchange account id) as reported by the provider.",
			webhooksBodyDescCustomData:
				"Present only if the payer’s GET /link included valid <code>data</code>. Canonical JSON object from the link (keys sorted, minified when stored); the full webhook payload is canonicalized again at send time.",
			webhooksP3:
				"Header <code>X-Signature</code>: detached compact JWS (JOSE, EdDSA / Ed25519, RFC 7797 <code>b64:false</code>) over the exact UTF-8 bytes of the JSON body—form <code>protected..signature</code> (two dots).",
			webhooksP4:
				"Delivery uses up to three attempts (immediate, then after 10s, then after 60s). Verify signatures using the keys in <code>/.well-known/jwks.json</code>.",
			webhooksExampleTitle:
				"Example JSON POST body your webhook receives (customData only if the payer’s link included data):",
			dataApiTitle: "Provider data relay — POST /api/v1/data",
			dataApiP1:
				"Called by the provider’s servers (not the payer’s browser). Body must be a JSON object with only the required webhook keys in the table above, optional <code>swap</code> (boolean), and no <code>customData</code> or <code>wh</code>—the target URL was set on the original GET /link. When the provider has a configured JWKS, sign the exact UTF-8 body and send the detached compact JWS in <code>X-Signature</code>.",
			dataApiP2:
				'If no row exists for paymentId, the response is still HTTP 200 with <code>{{ "status": "ok", "wh": "notFound" }}</code>. If a row exists, CorePay first verifies <code>X-Signature</code> against the provider JWKS resolved from the stored payment link, then signs and POSTs to the registered wh; the response is <code>{{ "status": "ok", "wh": "found", "delivered": &lt;boolean&gt; }}</code> after attempts complete. One-time rows are removed after successful delivery; recurring rows with <code>rc</code> are kept. Missing or invalid provider signatures return 401. If signing is not configured, env DB_BINDING_NAME is unset, D1 is unavailable, or the provider metadata/rc migrations are missing, you may receive 503.',
			providerRequirementsTitle: "Provider requirements",
			providerRequirementsIntro:
				"Expectations for payment providers integrating with CorePay: provide a payment link that prefills transfer details in your portal, accept our payment ID, confirm settlements to us, and give us a referral code for users we send.",
			providerRequirementsReqPaymentLink: "Payment link",
			providerRequirementsDescPaymentLink:
				"Create a payment link whose role is to prefill transfer information when the payer opens your portal.",
			providerRequirementsReqPaymentId: "Payment ID variable",
			providerRequirementsDescPaymentId: "Integrate the payment ID variable we send you—use it in your flow and keep it consistent end to end.",
			providerRequirementsReqWebhook: "Webhook after successful transfer",
			providerRequirementsDescWebhook:
				"After you know the payment state, POST JSON to our /api/v1/data with paymentId, amount, currency, status (sent or completed), addressTo, and addressFrom (and optional boolean swap if you changed the asset). If your provider signs callbacks, publish a JWKS and sign the exact body in <code>X-Signature</code> so CorePay can verify it before delivering the merchant webhook.",
			providerRequirementsReqReferral: "Referral code",
			providerRequirementsDescReferral: "Create a referral code for us so users we send are attributed correctly.",
			providerSignatureTitle: "Signed provider callback",
			providerSignatureBody:
				"When the selected provider has a configured JWKS URL in <code>src/data/providers.ts</code>, <code>POST /api/v1/data</code> must include a detached compact JWS in <code>X-Signature</code> over the exact UTF-8 request body. CorePay resolves the provider from the stored <code>paymentId</code>, fetches that provider’s <code>jwks.json</code>, and returns <code>401</code> when the signature is missing, malformed, or signed by the wrong key.",
			jwksTitle: "Generate Ed25519 keys and JWKS",
			jwksStep1:
				"Generate an Ed25519 keypair and keep the private JWK on your server only.",
			jwksStep2:
				"Assign a stable <code>kid</code> such as <code>signing-key-01</code>.",
			jwksStep3:
				"Publish only the public part at an HTTPS endpoint like <code>https://your-domain/.well-known/jwks.json</code>.",
			jwksStep4:
				"Sign the exact UTF-8 JSON body of <code>POST /api/v1/data</code> as a detached compact JWS with <code>alg=EdDSA</code> and <code>b64=false</code>, then send it in <code>X-Signature</code>.",
			jwksStep5:
				"Set <code>keyFile</code> to your JWKS URL and optionally <code>keyId</code> in <code>src/data/providers.ts</code> so CorePay can verify the callback.",
			jwksPrivateLabel: "Private JWK kept on the provider backend",
			jwksPublicLabel:
				"Public JWKS published at <code>/.well-known/jwks.json</code>",
			versionNote:
				"API responses may include the X-APP-Version header (from VITE_APP_VERSION at build time)."
		}
	}
};

export default en;
