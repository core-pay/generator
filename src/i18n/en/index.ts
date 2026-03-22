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
				"GET /link parses the address book (providerId:receiver pairs). With one pair, portal is optional; with several, portal selects the provider. The redirect uses address= with that single payee id, plus currency and other fields—not the compact book string.",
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
			lead: "Use these keys to verify detached OpenPGP signatures on webhook HTTP requests (header X-Signature). They match the signing identity used by this CorePay deployment."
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
			previewOpenLinkAria: "Open payment link in a new tab",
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
			requiredNote: "Add at least one provider address. Currency is required.",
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
				"Developer reference for CorePay: provider requirements, provider data relay, payment embed generator, signed webhooks, OpenPGP verification, and REST API.",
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
				"CorePay is a SvelteKit site that sends payers to configured providers (exchanges and similar integrations), optionally notifies your server via signed webhooks, and exposes small JSON APIs for listings and server-to-server relay.",
			overviewP2:
				"Integrators typically build links or forms that hit GET /link, use GET /api/v1/providers for UI lists, and verify webhook bodies using the published OpenPGP public keys.",
			stackTitle: "Stack and configuration",
			stackP1:
				"The app uses the MOTA ĐApp stack (SvelteKit). Locales and navigation come from site config (e.g. vite-plugin-config); payment providers are defined in src/data/providers.ts (ids, URLs, optional dataUrl, optional refCode, optional remapKeys, suspension, expiration).",
			stackP2:
				"The payment link handler lives under src/lib/server/link; webhook signing and delivery are shared between /link and POST /api/v1/data.",
			tableColRequirement: "Requirement",
			tableColDesc: "Description",
			generatorTitle: "Payment embed generator",
			generatorP1:
				"The /generator page builds a static HTML form (no JavaScript) whose action is this site’s /link URL. Fields follow the same rules as the payment link gateway (currency required). Use your production origin in the snippet when going live.",
			linkParamsTitle: "Payment link composition (GET /link)",
			linkParamsIntro1:
				"This flow is a cleaned payment link: CorePay normalizes your parameters and forwards the payer straight to the provider’s payment app. It is not the same as that provider’s own merchant or marketing link—those are separate products.",
			linkParamsIntro2:
				"You call GET /link on your CorePay origin. The gateway validates the query, resolves provider and payee, then responds with HTTP 302 to the provider’s configured payment URL (paymentUrl or url in providers.ts). Webhook configuration (wh) is handled only on CorePay and is never forwarded on the redirect.",
			linkParamsIntro3:
				"The embed generator uses the parameter names in the first table. The orange preview opens the current values in a new tab. The compact address book (and any internal portal selector on multi-provider embeds) exists only on the CorePay request. On the provider URL, the same name address means a single payee id (the resolved receiver)—not the comma-separated book.",
			linkParamsInboundTitle: "Parameters on the CorePay /link request",
			linkTableColParameter: "Parameter",
			linkTableColReq: "Required / optional",
			linkTableColDesc: "Description",
			linkReqBadgeRequired: "Required",
			linkReqBadgeOptional: "Optional",
			linkParamDescAddress:
				"Required on GET /link only: comma-separated providerId:receiver compact book. CorePay resolves it to one provider and one payee id. On the redirect, that id is sent as a single address= query value (not the whole book string). Every provider id must be registered and active here.",
			linkParamDescCurrency:
				"Receiving asset code (lowercased by the server). Letters, digits, “.”, “_”, and “-” only.",
			linkParamDescLang:
				"UI / payment-app language; must be a locale enabled on this site. Omit to default to en.",
			linkParamDescAmount:
				"Optional positive decimal amount forwarded to the payment app.",
			linkParamDescDonate:
				"Send donate=1 to mark a donation flow when the provider supports it.",
			linkParamDescRc:
				"Optional recurring pattern (e.g. d, m, 3d, 2w) validated by the gateway.",
			linkParamDescFiat:
				"Optional fiat quote ticker (lowercased when forwarded).",
			linkParamDescDl:
				"Optional deadline: values ≤400 are treated as minutes from now; larger values as Unix time (seconds if &lt;1e12, else ms). Past deadlines are rejected.",
			linkParamDescSwap:
				"Optional delivered-currency hint for the payment app.",
			linkParamDescOrg:
				"Optional organization label, at most 25 Unicode characters.",
			linkParamDescItem:
				"Optional item or purpose label, at most 40 Unicode characters.",
			linkParamDescPhoto:
				"Optional merchant image URL (https, ipfs, or http on localhost). If the payment app only accepts https, replace <code>ipfs://</code> with the gateway <code>https://ipf.sk/</code> in the same path layout (e.g. <code>ipfs://bafy…/file</code> → <code>https://ipf.sk/ipfs/bafy…/file</code>).",
			linkParamDescItemPhoto:
				"Optional item image URL (same URL rules as photo), including rewriting <code>ipfs://</code> to <code>https://ipf.sk/</code> when you need https.",
			linkParamDescWh:
				"Optional HTTPS webhook for a signed JSON callback after redirect (OpenPGP detached signature in X-Signature). Requires signing to be configured on the server.",
			linkParamDescData:
				"Optional JSON object (URL-encoded). Not sent on the provider payment URL. When wh is set, merged into the signed webhook JSON (canonical minified length limit applies).",
			linkParamsOutboundTitle: "What the end provider’s payment URL receives",
			linkParamsOutboundIntro:
				"The browser follows the redirect to the provider’s real payment entry—the environment where the payer completes the transfer. CorePay sends address= (resolved payee id), currency= (lowercased), and payment-id (new for each redirect). ref-code is included when providers.ts sets refCode. lang= is included when the resolved UI language is not English; omitted for English. Each optional row below is sent only when present and valid on GET /link. The data parameter is never sent to the provider; when wh is set it is merged into the signed webhook JSON only. The compact book, portal selector, and wh never appear on this URL.",
			linkParamsOutboundRemapNote:
				"Optional per-provider remapKeys in providers.ts renames any default query key (e.g. ref-code → affiliate, payment-id → txn, amount → amt) for that provider’s payment app. Keys in the map are CorePay’s canonical names; omitted keys keep the default. The same applies to every optional forwarded parameter in the table.",
			linkOutDescAddress:
				"Single payee id: the receiver from your book for the selected provider (the value after providerId: in that row). The name address matches GET /link, but here it is one id, not the comma-separated book. The payment app reads it from the address query parameter.",
			linkOutDescCurrency: "Lowercased currency from the request.",
			linkOutDescLang:
				"Omitted when the payment language is English (the default). Present as lang= when the request resolves to a non-English locale enabled on this site.",
			linkOutDescRefCode:
				"Optional when refCode is set in providers.ts for this provider; sent as ref-code unless remapKeys renames it.",
			linkOutDescPaymentId:
				"Required. Generated by CorePay for this redirect: UUID v4 with hyphens removed, lowercase hexadecimal (e.g. a1b2c3d4e5f6789012345678abcdef). Use it in webhooks and reconciliation; remapKeys may rename the query key.",
			linkOutDescAmount:
				"Optional. Included when sent on GET /link and valid: positive decimal amount. remapKeys may rename the query key.",
			linkOutDescDl:
				"Optional. Included when sent on GET /link and valid: deadline (≤400 = minutes from now; larger = Unix time in seconds if &lt;1e12, else ms). Past deadlines are rejected on the gateway.",
			linkOutDescFiat:
				"Optional. Included when sent on GET /link; value is lowercased on the outbound URL.",
			linkOutDescDonate:
				"Optional. Included when donate=1 or true on GET /link.",
			linkOutDescRc:
				"Optional. Included when sent on GET /link and valid recurring pattern (e.g. d, m, 3d, 2w), lowercased.",
			linkOutDescSwap:
				"Optional. Included when sent on GET /link (delivered-currency hint for the payment app).",
			linkOutDescOrg:
				"Optional. Included when sent on GET /link and valid: organization label, at most 25 Unicode characters.",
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
				"POST /api/v1/data — JSON object body; wh (HTTPS URL, required) must have the same hostname as some active provider’s dataUrl. wh is stripped; the rest is canonical JSON, signed, and POSTed to wh with X-Signature. Max body size 64 KiB. Returns a JSON object with ok set to true after scheduling delivery (retries: immediate, +10s, +60s).",
			apiLiHealth:
				"GET /api/v1/health — JSON with status, timestamp, environment, and version fields for uptime checks.",
			apiLiPing:
				"GET /api/v1/ping — simple JSON with status, message, and timestamp.",
			webhooksTitle: "Webhooks and X-Signature",
			webhooksP1:
				"When /link is called with wh, after a successful redirect the server POSTs canonical JSON to that URL with Content-Type application/json. The body includes paymentId, provider, status set to ok, and an ISO timestamp. If a valid data JSON object was sent on the link, its properties are merged into the same object (paymentId, provider, status, and timestamp always take precedence). See example below.",
			webhooksP2:
				"The X-Signature header is a base64-encoded OpenPGP detached signature over the exact UTF-8 body bytes (same canonical JSON rules: sorted keys at every level, undefined omitted). Private signing credentials stay on the server; verify payloads with the published public keys.",
			webhooksP3:
				"Delivery uses up to three attempts (immediate, then after 10s, then after 60s). Verify signatures using the public keys listed under /keys (GPG).",
			dataApiTitle: "Provider data relay — POST /api/v1/data",
			dataApiP1:
				"Lets a backend send arbitrary JSON (as a single object) to an HTTPS endpoint on a provider host that matches dataUrl. The wh field is removed before signing; the signed payload never includes wh. Hostname must match exactly (no subdomain bypass).",
			dataApiP2:
				"If wh is missing, invalid, or not HTTPS, the handler returns 400 before signing and logs an error. If signing is not configured, the handler returns 503 and does not send.",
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
				"After a successful transfer, send us a webhook with: amount, currency, time, and the same payment ID.",
			providerRequirementsReqReferral: "Referral code",
			providerRequirementsDescReferral: "Create a referral code for us so users we send are attributed correctly.",
			versionNote:
				"API responses may include the X-APP-Version header (from VITE_APP_VERSION at build time)."
		}
	}
};

export default en;
