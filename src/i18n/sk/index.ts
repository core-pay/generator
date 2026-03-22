import type { Translation } from '../i18n-types';
import type { DeepPartial } from '$lib/helpers/i18n';
import { deepMergeDict } from '$lib/helpers/i18n';
import en from '../en/index';

const skPartial: DeepPartial<Translation> = {
	language: {
		name: "Slovenčina",
		fullName: "Slovenčina",
		descriptiveName: "Slovenčina",
		code: "sk",
		icon: "🇸🇰"
	},

	site: {
		description: "MOTA",
		keywords: "mota, sveltekit, dapp, blockchain, moneyx, paypass, ican, payto, oric, corepass, txms"
	},

	common: {
		account: "Účet",
		loading: "Načítavam…",
		error: "Chyba",
		success: "Hotovo",
		cancel: "Zrušiť",
		confirm: "Potvrdiť",
		close: "Zatvoriť",
		back: "Späť",
		menu: "Menu",
		next: "Ďalej",
		submit: "Odoslať",
		save: "Uložiť",
		edit: "Upraviť",
		delete: "Zmazať",
		logout: "Odhlásiť sa",
		online: "Online",
		offline: "Offline",
		theme: {
			light: "Svetlá",
			dark: "Tmavá",
			system: "Systémová"
		}
	},

	helpers: {
		coreIdValidation: {
			error: "Zadajte platné Core ID",
			enterpriseError: "Adresy podnikovej siete nie je možné použiť na platby",
			requiredError: "Core ID je povinné"
		},
		wallet: {
			walletNotConfigured: "Peňaženka nie je nakonfigurovaná.",
			walletNotInstalled: "Peňaženka nie je nainštalovaná alebo povolená.",
			walletCannotConnect: "Nedá sa pripojiť k peňaženke.",
			walletConnected: "Peňaženka pripojená.",
			walletDisconnected: "Peňaženka odpojená."
		}
	},

	navbar: {
		home: "Domov",
		generator: "Generátor",
		info: "Info",
		providers: "Poskytovatelia",
		support: "Podpora",
		register: "Registrácia",
		login: "Prihlásiť sa",
		logout: "Odhlásiť sa",
		connect: "Pripojiť sa",
		disconnect: "Odpojiť sa",
		profile: "Profil",
		settings: "Nastavenia"
	},

	footer: {
		home: "Domov",
		ecosystem: "Ekosystém",
		applications: "Aplikácie",
		developers: "Vývojári",
		contact: "Kontakt",
		generator: "Generátor",
		info: "Info",
		providers: "Poskytovatelia",
		github: "GitHub",
		payto: "PayTo",
		support: "Podpora",
		coretalk: "CoreTalk",
		x: "X",
		termsOfService: "Podmienky používania",
		privacyPolicy: "Zásady ochrany súkromia",
		keyRegistry: "Register kľúčov",
		copyright: "© 2025–{year} CorePay",
		poweredBy: "Poháňané systémom MOTA"
	},

	modules: {
		support: {
			title: "Podpora",
			supportType: "Typ podpory",
			askAI: "Opýtať sa AI",
			createTicket: "Vytvoriť tiket",
			subject: "Predmet",
			question: "Otázka",
			coreId: "Core ID",
			followUpQuestion: "Doplňujúca otázka",
			askYourQuestion: "Zadajte svoju otázku…",
			send: "Odoslať",
			processing: "Spracováva sa…",
			sendTicketByEmail: "Odoslať tiket e-mailom",
			aiResponse: "Odpoveď AI",
			errors: {
				pleaseEnterYourQuestion: "Prosím, zadajte svoju otázku",
				aiServiceNotAvailable: "Služba AI nie je dostupná",
				supportEmailNotConfigured: "Podporný e-mail nie je nakonfigurovaný",
				anErrorOccurredWhileAskingAI: "Pri komunikácii s AI sa vyskytla chyba",
				failedToGetAIResponse: "Nepodarilo sa získať odpoveď od AI",
				supportIsNotAvailable: "Podpora nie je dostupná",
				coreIdError: "Prosím, zadajte platné Core ID"
			},
			subjects: {
				general: "Všeobecný dopyt",
				account: "Otázka k účtu",
				technical: "Technická otázka",
				providerListing: "Zoznam poskytovateľov",
				other: "Iné"
			}
		},
		keyRegistry: {
			keyRegistry: "Register kľúčov",
			welcome: "Vitajte v Registri kľúčov. Tu nájdete všetky typy kľúčov pre naše služby.",
			keyTypes: "Typy kľúčov",
			keyTypeRegistry: "Register kľúčov {key}",
			welcomeTypeRegistry: "Register pre kľúče {key}. Tu nájdete všetky kľúče používané v našich službách.",
			keyTypeInfo: "Typy kľúčov",
			publicKeyFor: "Verejný kľúč pre {keyName}",
			keyId: "ID kľúča: {keyId}",
			copyKey: "Kopírovať kľúč",
			downloadKey: "Stiahnuť {keyName}",
			viewOnKeyServer: "Zobraziť na serveri kľúčov",
			copiedToClipboard: "Kľúč bol skopírovaný do schránky",
			failedToCopy: "Nepodarilo sa skopírovať kľúč"
		}
	},

	content: {
		homePage: {
			metaTitle: 'CorePay — Platobné odkazy, vloženia a API',
			metaDescription:
				'Vytvárajte platobné URL /link a statické HTML vloženia, prehliadajte poskytovateľov, overujte podpisy webhookov a čítajte referenciu systému CorePay—integrácie ₡ore a partnerov.',
			heroTitle: 'CorePay',
			heroTagline: 'Platobné odkazy, statické vloženia a API pre ₡ore a partnerských poskytovateľov.',
			heroLead:
				'Smerujte platiteľov na nakonfigurované aplikácie cez GET /link, skopírujte HTML formulár bez JS z generátora a overujte webhooky podpísané OpenPGP. Jeden web pre integrácie, kľúče a dokumentáciu.',
			ctaBuildEmbed: 'Vytvoriť platobné vloženie',
			ctaSystemInfo: 'Systémové informácie',
			ctaProviders: 'Poskytovatelia',
			ctaSupport: 'Podpora',
			ctaKeyRegistry: 'Register kľúčov',
			topicsTitle: 'Čo tu môžete robiť',
			topicGatewayTitle: 'Brána platobných odkazov',
			topicGatewayBody:
				'GET /link spracuje adresár (páry providerId:príjemca). Pri jednom páre je portal voliteľný; pri viacerých vyberá portal poskytovateľa. Presmerovanie používa address= s jedným identifikátorom príjemcu plus mena a ďalšie polia—nie kompaktný reťazec knihy.',
			topicGeneratorTitle: 'Generátor platobného vloženia',
			topicGeneratorBody:
				'Vytvorí statický formulár HTML+CSS (bez JavaScriptu), ktorý cez GET odošle na /link tejto lokality—rovnaké polia ako brána. Viac riadkov adries pridá výber poskytovateľa; jeden riadok nie.',
			topicApiTitle: 'REST API',
			topicApiBody:
				'GET /api/v1/providers pre aktívne integrácie; GET health a ping pre prevádzku; POST /api/v1/data na presmerovanie podpísaného JSON na HTTPS koncové body na hostiteľoch dataUrl poskytovateľa, ak je zapnuté.',
			topicWebhooksTitle: 'Podpísané webhooky',
			topicWebhooksBody:
				'Payloady sú minifikovaný JSON so zoradenými kľúčmi. Overte odpojený podpis OpenPGP v X-Signature pomocou verejných kľúčov v Registri kľúčov—rovnako ako pri nasadení typu coreport.',
			topicKeysTitle: 'Register kľúčov',
			topicKeysBody:
				'Verejné kľúče OpenPGP a súvisiaci materiál pre audítorov a integrátorov overujúcich odchádzajúce podpisy webhookov tejto inštancie CorePay.',
			topicProvidersTitle: 'Adresár poskytovateľov',
			topicProvidersBody:
				'Prehliadajte podporované burzy a aplikácie, odchádzajúce URL a stav. JSON výpis pre vaše UI poskytuje API poskytovateľov.',
			multiProviderTitle: 'Viac poskytovateľov',
			multiProviderBody:
				'Podpora viacerých platobných poskytovateľov je zabudovaná. Používatelia si vyberajú rozbaľovacím zoznamom—pri zdieľateľných /link URL, v statických HTML embedoch z generátora alebo vo vašej pokladni cez API poskytovateľov. Každý záznam viaže poskytovateľa na peňaženku alebo ID klienta, aby presmerovania, referály a webhooky zostali konzistentné.',
			ctaProviderList: 'Zoznam poskytovateľov',
			ctaBecomeProvider: 'Stať sa poskytovateľom',
			integrationCtaTitle: 'Začať prijímať platby',
			integrationCtaBody:
				'Chcete prijímať platby na webe? Otvorte generátor vložení, pridajte adresy príjemcu podľa poskytovateľa, nastavte menu a možnosti, skopírujte statický HTML formulár a spustite integráciu.',
			integrationCtaGenerateNow: 'Generovať teraz'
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
				"CorePay is a SvelteKit site that sends payers to configured providers (exchanges and similar integrations), can register a signed webhook per payment link (stored until the provider confirms), and exposes small JSON APIs for listings and server-to-server relay.",
			overviewP2:
				"Integrators typically build links or forms that hit GET /link, use GET /api/v1/providers for UI lists, and verify webhook bodies using the published OpenPGP public keys.",
			stackTitle: "Stack and configuration",
			stackP1:
				"The app uses the MOTA ĐApp stack (SvelteKit). Locales and navigation come from site config (e.g. vite-plugin-config); payment providers are defined in src/data/providers.ts (ids, URLs, optional dataUrl, optional refCode, optional remapKeys, suspension, expiration).",
			stackP2:
				"The payment link handler lives under src/lib/server/link; optional wh + data on GET /link are persisted in Cloudflare D1 using the Workers binding named by env DB_BINDING_NAME. Apply SQL from _migrations/ on that database. POST /api/v1/data from the provider composes the signed webhook body and delivers it to the stored URL.",
			tableColRequirement: "Requirement",
			tableColDesc: "Description",
			generatorTitle: "Payment embed generator",
			generatorP1:
				"The /generator page builds a static HTML form (no JavaScript) whose action is this site’s /link URL. Fields follow the same rules as the payment link gateway (currency required). Use your production origin in the snippet when going live.",
			linkParamsTitle: "Payment link composition (GET /link)",
			linkParamsIntro1:
				"This flow is a cleaned payment link: CorePay normalizes your parameters and forwards the payer straight to the provider’s payment app. It is not the same as that provider’s own merchant or marketing link—those are separate products.",
			linkParamsIntro2:
				"You call GET /link on your CorePay origin. The gateway validates the query, resolves provider and payee, then responds with HTTP 302 to the provider’s configured payment URL (paymentUrl or url in providers.ts). When wh is set, CorePay validates it and optional data, stores them in D1 keyed by the new payment-id, and never puts wh or data on the redirect URL.",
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
			linkParamDescPortal:
				"When <code>address</code> lists multiple <code>providerId:receiver</code> pairs, required: that provider id selects the payee row. With a single pair, optional (if present it must match that id). CorePay-only; not sent on the redirect.",
			linkParamDescProvider:
				"Synonym for <code>portal</code> (same rules). Send only one of <code>portal</code> or <code>provider</code> per request. CorePay-only; never forwarded to the payment app.",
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
				"Optional webhook URL (https, ipfs, or http on localhost — same rules as photo). If set, CorePay validates it, stores it in D1 with the generated payment-id, and does not append it to the provider redirect. Delivery happens later when your backend POSTs payment details to /api/v1/data.",
			linkParamDescData:
				"Optional JSON object (URL-encoded); only allowed when wh is set. Canonicalized (keys sorted, minified) before storage. Not sent on the provider payment URL. Becomes <code>customData</code> on the outgoing webhook when present.",
			linkParamsOutboundTitle: "What the end provider’s payment URL receives",
			linkParamsOutboundIntro:
				"The browser follows the redirect to the provider’s real payment entry—the environment where the payer completes the transfer. CorePay sends address= (resolved payee id), currency= (lowercased), and payment-id (new for each redirect). ref-code is included when providers.ts sets refCode. lang= is included when the resolved UI language is not English; omitted for English. Each optional row below is sent only when present and valid on GET /link. The data and wh parameters are never sent to the provider. The compact book and portal selector never appear on this URL.",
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
				'POST /api/v1/data — provider backend reports a payment: strict JSON with required paymentId, amount, currency, status (sent or completed), addressTo, addressFrom, plus optional boolean <code>swap</code>. CorePay looks up the payment-id in D1; if missing, returns HTTP 200 with JSON body {{ "status": "ok", "wh": "notFound" }}. If found, builds canonical JSON (plus optional customData from the link), signs it, POSTs to the stored wh with X-Signature, retries up to three times, then returns HTTP 200 with {{ "status": "ok", "wh": "found", "delivered": &lt;boolean&gt; }}. Max body 64 KiB.',
			apiLiHealth:
				"GET /api/v1/health — JSON with status, timestamp, environment, and version fields for uptime checks.",
			apiLiPing:
				"GET /api/v1/ping — simple JSON with status, message, and timestamp.",
			webhooksTitle: "Webhooks and X-Signature",
			webhooksP1:
				"When a payer opens GET /link with wh, CorePay stores the webhook URL and optional data in D1 under the generated payment-id, then redirects the browser to the provider. No POST to your server happens at redirect time.",
			webhooksP2:
				"The provider’s backend calls <code>POST /api/v1/data</code> with the required keys in the table below and may add optional <code>swap</code> (boolean)—unknown keys are rejected with 400. CorePay merges them with optional <code>customData</code> from the link, canonicalizes the full object (sorted keys, minified), signs it, and <code>POST</code>s it to the registered <code>wh</code> with <code>Content-Type: application/json</code>.",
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
				"Header <code>X-Signature</code>: base64-encoded OpenPGP detached signature over the exact UTF-8 bytes of the JSON body.",
			webhooksP4:
				"Delivery uses up to three attempts (immediate, then after 10s, then after 60s). Verify signatures using the public keys under /keys (GPG).",
			webhooksExampleTitle:
				"Example JSON POST body your webhook receives (customData only if the payer’s link included data):",
			dataApiTitle: "Provider data relay — POST /api/v1/data",
			dataApiP1:
				"Called by the provider’s servers (not the payer’s browser). Body must be a JSON object with only the required webhook keys in the table above, optional <code>swap</code> (boolean), and no <code>customData</code> or <code>wh</code>—the target URL was set on the original GET /link.",
			dataApiP2:
				'If no row exists for paymentId, the response is still HTTP 200 with <code>{{ "status": "ok", "wh": "notFound" }}</code>. If a row exists, CorePay signs and POSTs to the registered wh; the response is <code>{{ "status": "ok", "wh": "found", "delivered": &lt;boolean&gt; }}</code> after attempts complete. If signing or D1 is not configured, you may receive 503.',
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
				"After you know the payment state, POST JSON to our /api/v1/data with paymentId, amount, currency, status (sent or completed), addressTo, and addressFrom (and optional boolean swap if you changed the asset) so we can deliver the signed webhook to the merchant’s registered URL.",
			providerRequirementsReqReferral: "Referral code",
			providerRequirementsDescReferral: "Create a referral code for us so users we send are attributed correctly.",
			versionNote:
				"API responses may include the X-APP-Version header (from VITE_APP_VERSION at build time)."
		},
		providersPage: {
			metaTitle: 'Poskytovatelia — CorePay',
			metaDescription: 'Všetci podporovaní poskytovatelia a integrácie pre CorePay.',
			title: 'Poskytovatelia',
			lead: 'Všetci podporovaní poskytovatelia a integrácie pre CorePay—platby a integrácia CorePay do vašich služieb.',
			listAriaLabel: 'Zoznam poskytovateľov',
			ctaTitle: 'Staňte sa poskytovateľom CorePay',
			ctaText:
				'Ešte nie ste v zozname? Ekosystém neustále rozširujeme. Ozvite sa a posúdime vašu žiadosť o zaradenie medzi poskytovateľov.',
			ctaButton: 'Prihlásiť sa ako poskytovateľ',
			badgeSuspended: 'Pozastavené',
			badgeExpired: 'Platnosť skončila',
			providers: {
				ping: {
					description:
						'🇨🇭 Švajčiarska hybridná burza pre kryptomeny a tradičné platobné metódy.'
				}
			}
		},
		supportPage: {
			metaTitle: 'Podpora — CorePay',
			metaDescription:
				'Pomoc s CorePay—opýtajte sa AI alebo odošlite žiadosť o podporu e-mailom.'
		},
		keysPage: {
			metaTitle: 'Register kľúčov — CorePay',
			metaDescription:
				'Verejné kľúče OpenPGP na overenie podpisov webhookov CorePay (X-Signature) a ďalších podpísaných payloadov.',
			lead: 'Tieto kľúče slúžia na overenie odpojených podpisov OpenPGP na HTTP požiadavkách webhookov (hlavička X-Signature). Zodpovedajú podpisovej identite tohto nasadenia CorePay.'
		},
		generatorPage: {
			metaTitle: 'Platobné vloženie — CorePay',
			metaDescription:
				'Vytvorte statický HTML platobný formulár pre CorePay /link s adresami príjemcu podľa poskytovateľa a voliteľným výberom poskytovateľa, ak ich je viac.',
			title: 'Generátor platobného vloženia',
			lead: 'Rovnaké parametre ako brána /link. Pridajte aspoň jednu adresu príjemcu podľa poskytovateľa, potom vygenerujte úryvok HTML+CSS (bez JavaScriptu). Pri viacerých riadkoch je rozbaľovací zoznam poskytovateľov v poradí zoznamu; pri jednom riadku pole portal nie. Skopírujte do svojej stránky.',
			noProviders: 'Momentálne nie sú žiadni aktívni poskytovatelia. Pozastavené alebo expirované záznamy sú vylúčené.',
			sectionEmbed: 'Nastavenia vloženia',
			fieldLanguage: 'Jazyk',
			sectionForm: 'Parametre',
			sectionPreview: 'Náhľad',
			sectionSnippet: 'Kód vloženia',
			generate: 'Generovať HTML',
			previewOpenLinkAria: 'Otvoriť platobný odkaz na novej karte',
			copy: 'Kopírovať HTML',
			copied: 'Skopírované',
			copyFailed: 'Nepodarilo sa skopírovať do schránky.',
			brandName: 'CorePay',
			paymentVia: 'Platba cez',
			buttonPayment: 'Zaplatiť',
			buttonDonation: 'Darovať',
			buttonPayWithReceiving: 's {currency}',
			fieldAddress: 'Adresy príjemcu',
			fieldAddressHint:
				'Každý riadok spája aktívneho poskytovateľa s peňaženkou alebo ID klienta. Zmeňte poradie riadkov pre poradie v rozbaľovačke pri viacerých poskytovateľoch; jeden riadok nepotrebuje portal vo vložení.',
			addressBookPickProvider: 'Poskytovateľ',
			addressBookReceiverPlaceholder: 'Peňaženka alebo ID klienta',
			addressBookReceiverColumn: 'Core ID / Peňaženka príjemcu / ID',
			addressBookProviderColumn: 'Poskytovateľ',
			addressBookAdd: 'Pridať',
			addressBookMoveUp: 'Hore',
			addressBookMoveDown: 'Dole',
			addressBookDelete: 'Odstrániť',
			addressBookEmpty: 'Zatiaľ žiadne adresy—vyberte poskytovateľa, zadajte príjemcu a pridajte.',
			fieldCurrency: 'Mena',
			fieldNetwork: 'Sieť',
			fieldNetworkOtherOption: 'Iné…',
			fieldNetworkCustomPlaceholder: 'Zadajte ticker, napr. btc',
			networkBackToPresets: 'Späť na zoznam sietí',
			sectionChain: 'Reťazec',
			fieldChainId: 'ID reťazca',
			fieldChainIdHint: 'Voliteľné desiatkové ID reťazca.',
			fieldAmount: 'Suma',
			fieldDl: 'Termín',
			fieldDlHint:
				'≤400 = minúty od platby; vyššie = Unix časová pečiatka (sekundy ak <1e12, inak ms).',
			fieldFiat: 'Fiatová kotácia',
			fieldDonate: 'Dar',
			fieldRc: 'Opakovanie',
			fieldRcHint: 'Nechajte číslo prázdne na opakovanie každé obdobie (napr. denne).',
			rcPeriodNone: 'Žiadne',
			rcPeriodDay: 'Deň',
			rcPeriodMonth: 'Mesiac',
			rcPeriodWeek: 'Týždeň',
			rcPeriodYear: 'Rok',
			fieldSwap: 'Swap (doručená mena)',
			fieldOrg: 'Organizácia (≤25 znakov)',
			fieldItem: 'Položka / účel (≤40 znakov)',
			fieldDataJson: 'Ďalšie dáta (JSON objekt, ≤250 znakov kanonicky)',
			fieldPhoto: 'URL fotky obchodníka',
			fieldItemPhoto: 'URL fotky položky',
			fieldWh: 'URL webhooku',
			fieldWhHintBefore:
				'Každé doručenie je podpísané OpenPGP (HTTP hlavička X-Signature). Overte payloady verejnými kľúčmi z ',
			fieldWhHintAfter: '.',
			optionalLegend: 'Voliteľné polia',
			sectionAdvancedSettings: 'Rozšírené nastavenia',
			requiredNote: 'Aspoň jedna adresa poskytovateľa. Mena je povinná.',
			snippetEmpty: 'Spustite „Generovať HTML“ na vytvorenie kódu vloženia.',
			embedNote:
				'Formulár odosiela na /link tejto lokality (absolútna URL zo stránky, kde generujete). Pri nasadení nahraďte origin produkčnou doménou.',
			validation: {
				addressBookMin: 'Pridajte aspoň jedného poskytovateľa a adresu príjemcu.',
				providerRequired: 'Poskytovateľ je povinný.',
				providerIdNoColon: 'ID poskytovateľa nesmie obsahovať „:“.',
				receiverRequired: 'Peňaženka alebo ID klienta príjemcu nemôže byť prázdne.',
				receiverNoComma:
					'Príjemca nesmie obsahovať čiarku (jeden riadok na poskytovateľa).',
				currencyRequired: 'Mena je povinná.',
				currencyInvalid: 'Neplatný kód meny.',
				networkRequired: 'Sieť je povinná.',
				amountInvalid: 'Suma musí byť desatinné číslo (napr. 3,14).',
				chainInvalid: 'ID reťazca len číslice.',
				rcInvalid: 'Neplatný vzor opakovania (napr. y, m, 3d, 2w).',
				orgTooLong: 'Názov organizácie najviac 25 znakov.',
				itemTooLong: 'Položka najviac 40 znakov.',
				dlInvalid: 'Neplatná hodnota dl (termín).',
				dlPast: 'Tento termín (dl) je už v minulosti.',
				dataJsonInvalid: 'Ďalšie dáta musia byť platný JSON.',
				dataJsonNotObject: 'Ďalšie dáta musia byť JSON objekt (nie pole).',
				dataJsonTooLong:
					'Ďalšie dáta presahujú {max} znakov po kanonickom JSON.',
				dataRequiresWh: 'Additional data (data) requires a webhook URL (wh).',
				photoUrlScheme:
					'URL fotky musí byť https, ipfs alebo http na localhost.',
				photoUrlInvalid: 'Neplatná URL fotky.',
				itemPhotoUrlScheme:
					'URL fotky položky musí byť https, ipfs alebo http na localhost.',
				itemPhotoUrlInvalid: 'Neplatná URL fotky položky.',
				webhookUrlScheme:
					'URL webhooku musí byť https, ipfs alebo http na localhost.',
				webhookUrlInvalid: 'Neplatná URL webhooku.',
				addressBookTooLong:
					'Reťazec adries príjemcu presahuje {max} znakov.',
				providerUnknown: 'Neznámy alebo neaktívny poskytovateľ.',
				providerDuplicate: 'Každý poskytovateľ môže byť len raz.'
			}
		}
	}
};

const sk: Translation = deepMergeDict(en as any, skPartial as DeepPartial<Translation>);
export default sk;
