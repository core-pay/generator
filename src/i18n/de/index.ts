import type { Translation } from '../i18n-types';
import type { DeepPartial } from '$lib/helpers/i18n';
import { deepMergeDict } from '$lib/helpers/i18n';
import en from '../en/index';

const dePartial: DeepPartial<Translation> = {
	language: {
		name: "Deutsch",
		fullName: "Deutsch (DACH)",
		descriptiveName: "Deutsch",
		code: "de",
		icon: "🇩🇪"
	},

	common: {
		account: "Konto",
		loading: "Lädt…",
		error: "Fehler",
		success: "Erfolg",
		cancel: "Abbrechen",
		confirm: "Bestätigen",
		close: "Schließen",
		back: "Zurück",
		menu: "Menü",
		next: "Weiter",
		submit: "Absenden",
		save: "Speichern",
		edit: "Bearbeiten",
		delete: "Löschen",
		logout: "Abmelden",
		online: "Online",
		offline: "Offline",
		theme: {
			light: "Hell",
			dark: "Dunkel",
			system: "System"
		}
	},

	helpers: {
		coreIdValidation: {
			error: "Bitte geben Sie eine gültige Core ID ein",
			enterpriseError: "Unternehmensnetzwerk-Adressen können nicht für Zahlungen verwendet werden",
			requiredError: "Core ID ist erforderlich"
		},
		wallet: {
			walletNotConfigured: "Wallet ist nicht konfiguriert.",
			walletNotInstalled: "Wallet ist nicht installiert oder aktiviert.",
			walletCannotConnect: "Verbindung zum Wallet nicht möglich.",
			walletConnected: "Wallet verbunden.",
			walletDisconnected: "Wallet getrennt."
		}
	},

	navbar: {
		home: "Startseite",
		generator: "Generator",
		info: "Info",
		providers: "Anbieter",
		support: "Support",
		register: "Registrieren",
		login: "Anmelden",
		logout: "Abmelden",
		connect: "Verbinden",
		disconnect: "Trennen",
		profile: "Profil",
		settings: "Einstellungen"
	},

	footer: {
		home: "Startseite",
		ecosystem: "Ökosystem",
		applications: "Anwendungen",
		developers: "Entwickler",
		contact: "Kontakt",
		generator: "Generator",
		info: "Info",
		providers: "Anbieter",
		github: "GitHub",
		payto: "PayTo",
		support: "Support",
		coretalk: "CoreTalk",
		x: "X",
		termsOfService: "Nutzungsbedingungen",
		privacyPolicy: "Datenschutzrichtlinie",
		keyRegistry: "Schlüsselregister",
		copyright: "© Copyright 2025–{year} CorePay",
		poweredBy: "Powered by MOTA"
	},

	modules: {
		support: {
			subjects: {
				providerListing: "Anbieterliste"
			}
		},
		keyRegistry: {
			keyRegistry: "Schlüsselregister",
			welcome: "Willkommen im Schlüsselregister. Hier finden Sie alle Schlüsseltypen für unsere Dienste.",
			keyTypes: "Schlüsseltypen",
			keyTypeRegistry: "{key}-Schlüsselregister",
			welcomeTypeRegistry: "Register für {key}-Schlüssel. Hier finden Sie alle in unseren Diensten verwendeten Schlüssel.",
			keyTypeInfo: "Schlüsseltypen",
			publicKeyFor: "Öffentlicher Schlüssel für {keyName}",
			keyId: "Schlüssel-ID: {keyId}",
			copyKey: "Schlüssel kopieren",
			downloadKey: "{keyName} herunterladen",
			viewOnKeyServer: "Auf Schlüsselserver anzeigen",
			copiedToClipboard: "Schlüssel in die Zwischenablage kopiert",
			failedToCopy: "Schlüssel konnte nicht kopiert werden"
		}
	},

	content: {
		homePage: {
			metaTitle: 'CorePay — Zahlungslinks, Einbettungen & APIs',
			metaDescription:
				'Erstellen Sie /link-Zahlungs-URLs und statische HTML-Einbettungen, durchsuchen Sie Anbieter, prüfen Sie Webhook-Signaturen und lesen Sie die CorePay-Systemreferenz—₡ore- und Partnerintegrationen.',
			heroTitle: 'CorePay',
			heroTagline: 'Zahlungslinks, statische Einbettungen und APIs für ₡ore und Partneranbieter.',
			heroLead:
				'Leiten Sie Zahler mit GET /link zu konfigurierten Apps, kopieren Sie ein HTML-Formular ohne JS aus dem Generator und prüfen Sie OpenPGP-signierte Webhooks. Eine Website für Integrationen, Schlüssel und Dokumentation.',
			ctaBuildEmbed: 'Zahlungseinbettung erstellen',
			ctaSystemInfo: 'Systeminformationen',
			ctaProviders: 'Anbieter',
			ctaSupport: 'Support',
			ctaKeyRegistry: 'Schlüsselregister',
			topicsTitle: 'Was Sie hier tun können',
			topicGatewayTitle: 'Zahlungslink-Gateway',
			topicGatewayBody:
				'GET /link verarbeitet das Adressbuch (Paare providerId:Empfänger). Bei nur einem Paar ist portal optional; bei mehreren wählt portal den Anbieter. Die Weiterleitung setzt address= auf genau diese eine Empfänger-ID plus Währung und weitere Felder—nicht die kompakte Buch-Zeichenkette.',
			topicGeneratorTitle: 'Generator für Zahlungseinbettung',
			topicGeneratorBody:
				'Erzeugt ein statisches HTML+CSS-Formular (ohne JavaScript), das per GET an /link dieser Website sendet—dieselben Felder wie das Gateway. Mehrere Adresszeilen erzeugen eine Anbieterauswahl; eine einzelne Zeile nicht.',
			topicApiTitle: 'REST-APIs',
			topicApiBody:
				'GET /api/v1/providers für aktive Integrationen; GET health und ping für den Betrieb; POST /api/v1/data leitet signiertes JSON an HTTPS-Endpunkte auf den dataUrl-Hosts der Anbieter weiter, wenn aktiviert.',
			topicWebhooksTitle: 'Signierte Webhooks',
			topicWebhooksBody:
				'Nutzlasten sind minifizierter JSON mit sortierten Schlüsseln. Prüfen Sie die abgetrennte OpenPGP-Signatur in X-Signature mit den unter Schlüsselregister veröffentlichten öffentlichen Schlüsseln—wie bei coreport-ähnlichen Deployments.',
			topicKeysTitle: 'Schlüsselregister',
			topicKeysBody:
				'OpenPGP-Öffentliche Schlüssel und zugehöriges Material für Prüfer und Integratoren zur Verifizierung ausgehender Webhook-Signaturen dieser CorePay-Instanz.',
			topicProvidersTitle: 'Anbieterverzeichnis',
			topicProvidersBody:
				'Unterstützte Börsen und Apps, ausgehende URLs und Status. JSON-Liste für Ihre UI über die Providers-API.',
			multiProviderTitle: 'Multi-Anbieter-Unterstützung',
			multiProviderBody:
				'Mehrere Zahlungsanbieter sind nativ integriert. Nutzer wählen per Dropdown, wo sie zahlen—bei teilbaren /link-URLs, in statischen HTML-Einbettungen aus dem Generator oder in Ihrem Checkout über die Providers-API. Jeder Eintrag verbindet einen Anbieter mit Empfänger-Wallet oder Kunden-ID, damit Weiterleitungen, Referrals und Webhooks konsistent bleiben.',
			ctaProviderList: 'Anbieterliste',
			ctaBecomeProvider: 'Neuer Anbieter werden',
			integrationCtaTitle: 'Zahlungen annehmen',
			integrationCtaBody:
				'Bereit, auf Ihrer Website Zahlungen anzunehmen? Öffnen Sie den Einbettungsgenerator, fügen Sie Empfängeradressen pro Anbieter hinzu, setzen Sie Währung und Optionen, kopieren Sie dann das statische HTML-Formular und starten Sie Ihre Integration.',
			integrationCtaGenerateNow: 'Jetzt generieren'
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
			metaTitle: 'Anbieter — CorePay',
			metaDescription: 'Alle unterstützten Anbieter und Integrationen für CorePay.',
			title: 'Anbieter',
			lead: 'Alle unterstützten Anbieter und Integrationen für CorePay—Zahlungen und Einbindung von CorePay in Ihre Dienste.',
			listAriaLabel: 'Anbieterliste',
			ctaTitle: 'CorePay-Anbieter werden',
			ctaText:
				'Noch nicht gelistet? Wir erweitern das Ökosystem ständig. Melden Sie sich—wir prüfen Ihre Anbieteranfrage.',
			ctaButton: 'Als Anbieter bewerben',
			badgeSuspended: 'Ausgesetzt',
			badgeExpired: 'Abgelaufen',
			providers: {
				ping: {
					description:
						'🇨🇭 Schweizer Hybridbörse für Kryptowährungen und traditionelle Zahlungsmethoden.'
				}
			}
		},
		supportPage: {
			metaTitle: 'Support — CorePay',
			metaDescription:
				'Hilfe zu CorePay—fragen Sie die KI oder senden Sie eine Support-Anfrage per E-Mail.'
		},
		keysPage: {
			metaTitle: 'Schlüsselregister — CorePay',
			metaDescription:
				'Öffentliche OpenPGP-Schlüssel zur Verifizierung von CorePay-Webhook-Signaturen (X-Signature) und anderer signierter Nutzlasten.',
			lead: 'Mit diesen Schlüsseln prüfen Sie abgetrennte OpenPGP-Signaturen auf Webhook-HTTP-Anfragen (Header X-Signature). Sie passen zur Signaturidentität dieses CorePay-Deployments.'
		},
		generatorPage: {
			metaTitle: 'Zahlungseinbettung — CorePay',
			metaDescription:
				'Erzeugen Sie ein statisches HTML-Zahlungsformular für CorePay /link mit empfängerspezifischen Adressen und optionaler Anbieterauswahl, wenn mehr als einer eingetragen ist.',
			title: 'Generator für Zahlungseinbettung',
			lead: 'Dieselben Parameter wie beim /link-Gateway. Mindestens eine empfängerspezifische Adresse pro Anbieter, dann ein statisches HTML+CSS-Snippet (ohne JavaScript). Bei mehreren Zeilen erscheint ein Anbieter-Dropdown in Listenreihenfolge; bei einer Zeile kein portal-Feld. In Ihre Seite einfügen.',
			noProviders: 'Derzeit gibt es keine aktiven Anbieter. Gesperrte oder abgelaufene Einträge sind ausgeschlossen.',
			sectionEmbed: 'Einbettungseinstellungen',
			fieldLanguage: 'Sprache',
			sectionForm: 'Parameter',
			sectionPreview: 'Vorschau',
			sectionSnippet: 'Einbettungscode',
			generate: 'HTML generieren',
			previewOpenLinkAria: 'Zahlungslink in neuem Tab öffnen',
			copy: 'HTML kopieren',
			copied: 'Kopiert',
			copyFailed: 'Kopieren in die Zwischenablage fehlgeschlagen.',
			brandName: 'CorePay',
			paymentVia: 'Zahlung über',
			buttonPayment: 'Zahlen',
			buttonDonation: 'Spenden',
			buttonPayWithReceiving: 'mit {currency}',
			fieldAddress: 'Empfängeradressen',
			fieldAddressHint:
				'Jede Zeile verknüpft einen aktiven Anbieter mit einer Empfänger-Wallet oder Kunden-ID. Reihenfolge für Dropdown und Standard bei mehreren Anbietern; eine einzelne Zeile braucht im Embed kein portal.',
			addressBookPickProvider: 'Anbieter',
			addressBookReceiverPlaceholder: 'Wallet oder Kunden-ID',
			addressBookReceiverColumn: 'Core ID / Empfänger-Wallet / ID',
			addressBookProviderColumn: 'Anbieter',
			addressBookAdd: 'Hinzufügen',
			addressBookMoveUp: 'Nach oben',
			addressBookMoveDown: 'Nach unten',
			addressBookDelete: 'Entfernen',
			addressBookEmpty: 'Noch keine Adressen—Anbieter wählen, Empfänger eingeben, dann hinzufügen.',
			fieldCurrency: 'Währung',
			fieldNetwork: 'Netzwerk',
			fieldNetworkOtherOption: 'Andere…',
			fieldNetworkCustomPlaceholder: 'Ticker eingeben, z. B. btc',
			networkBackToPresets: 'Zurück zur Netzwerkliste',
			sectionChain: 'Chain',
			fieldChainId: 'Chain-ID',
			fieldChainIdHint: 'Optionale Chain-ID nur mit Dezimalziffern.',
			fieldAmount: 'Betrag',
			fieldDl: 'Frist',
			fieldDlHint:
				'≤400 = Minuten ab Zahlung; höher = Unix-Zeitstempel (Sekunden wenn <1e12, sonst ms).',
			fieldFiat: 'Fiat-Notierung',
			fieldDonate: 'Spende',
			fieldRc: 'Wiederkehrend',
			fieldRcHint: 'Zahl leer lassen, um jeden Zeitraum zu wiederholen (z. B. täglich).',
			rcPeriodNone: 'Keine',
			rcPeriodDay: 'Tag',
			rcPeriodMonth: 'Monat',
			rcPeriodWeek: 'Woche',
			rcPeriodYear: 'Jahr',
			fieldSwap: 'Swap (gelieferte Währung)',
			fieldOrg: 'Organisation (≤25 Zeichen)',
			fieldItem: 'Artikel / Zweck (≤40 Zeichen)',
			fieldDataJson: 'Zusätzliche Daten (JSON-Objekt, ≤250 Zeichen kanonisch)',
			fieldPhoto: 'Händler-Foto-URL',
			fieldItemPhoto: 'Artikel-Foto-URL',
			fieldWh: 'Webhook-URL',
			fieldWhHintBefore:
				'Jede Zustellung ist mit OpenPGP signiert (HTTP-Header X-Signature). Prüfen Sie Nutzlasten mit den öffentlichen Schlüsseln aus dem ',
			fieldWhHintAfter: '.',
			optionalLegend: 'Optionale Felder',
			sectionAdvancedSettings: 'Erweiterte Einstellungen',
			requiredNote: 'Mindestens eine Anbieteradresse. Währung ist Pflicht.',
			snippetEmpty: '„HTML generieren“ ausführen, um Einbettungscode zu erzeugen.',
			embedNote:
				'Das Formular sendet an die /link-URL dieser Site (absolute URL von der Seite, auf der Sie generieren). Ersetzen Sie die Origin durch Ihre Produktions-Domain beim Livegang.',
			validation: {
				addressBookMin: 'Mindestens einen Anbieter und eine Empfängeradresse hinzufügen.',
				providerRequired: 'Anbieter ist erforderlich.',
				providerIdNoColon: 'Anbieter-ID darf kein „:“ enthalten.',
				receiverRequired: 'Empfänger-Wallet oder Kunden-ID darf nicht leer sein.',
				receiverNoComma:
					'Empfänger darf kein Komma enthalten (eine Zeile pro Anbieter).',
				currencyRequired: 'Währung ist erforderlich.',
				currencyInvalid: 'Ungültiger Währungscode.',
				networkRequired: 'Netzwerk ist erforderlich.',
				amountInvalid: 'Betrag muss eine Dezimalzahl sein (z. B. 3,14).',
				chainInvalid: 'Chain-ID nur Ziffern.',
				rcInvalid: 'Ungültiges Wiederholungsmuster (z. B. y, m, 3d, 2w).',
				orgTooLong: 'Organisationsname höchstens 25 Zeichen.',
				itemTooLong: 'Artikel höchstens 40 Zeichen.',
				dlInvalid: 'Ungültiger dl-Wert (Frist).',
				dlPast: 'Diese Frist (dl) liegt bereits in der Vergangenheit.',
				dataJsonInvalid: 'Zusätzliche Daten müssen gültiges JSON sein.',
				dataJsonNotObject: 'Zusätzliche Daten müssen ein JSON-Objekt sein (kein Array).',
				dataJsonTooLong:
					'Zusätzliche Daten überschreiten {max} Zeichen nach kanonischem JSON.',
				dataRequiresWh: 'Additional data (data) requires a webhook URL (wh).',
				photoUrlScheme:
					'Foto-URL muss https, ipfs oder http auf localhost sein.',
				photoUrlInvalid: 'Ungültige Foto-URL.',
				itemPhotoUrlScheme:
					'Artikel-Foto-URL muss https, ipfs oder http auf localhost sein.',
				itemPhotoUrlInvalid: 'Ungültige Artikel-Foto-URL.',
				webhookUrlScheme:
					'Webhook-URL muss https, ipfs oder http auf localhost sein.',
				webhookUrlInvalid: 'Ungültige Webhook-URL.',
				addressBookTooLong:
					'Empfängeradressen-String überschreitet {max} Zeichen.',
				providerUnknown: 'Unbekannter oder inaktiver Anbieter.',
				providerDuplicate: 'Jeder Anbieter darf nur einmal vorkommen.'
			}
		}
	}
};

const de: Translation = deepMergeDict(en as any, dePartial as DeepPartial<Translation>);
export default de;
