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
			metaTitle: 'Systeminformationen — CorePay',
			metaDescription:
				'Entwicklerreferenz für CorePay: Anbieteranforderungen, Datenweiterleitung, Einbettungsgenerator, signierte Webhooks, OpenPGP-Prüfung und REST-API.',
			title: 'Systeminformationen',
			lead: 'Technischer Überblick über dieses Deployment—Anbieteranforderungen, Server-zu-Server-Datenweiterleitung, Einbettungsgenerator, Webhook-Signierung und JSON-APIs.',
			toc: 'Auf dieser Seite',
			navOverview: 'Überblick',
			navStack: 'Stack',
			navGenerator: 'Einbettungsgenerator',
			navLinkParams: 'Zahlungslink-Parameter',
			navApi: 'REST-API',
			navWebhooks: 'Webhooks & Signaturen',
			navDataApi: 'Anbieter-Datenweiterleitung',
			navProviderRequirements: 'Anforderungen an Anbieter',
			overviewTitle: 'Überblick',
			overviewP1:
				'CorePay ist eine SvelteKit-Site, die Zahler zu konfigurierten Anbietern (Börsen und ähnliche Integrationen) leitet, optional Ihren Server per signierten Webhooks benachrichtigt und kleine JSON-APIs für Listings und Server-zu-Server-Weiterleitung bereitstellt.',
			overviewP2:
				'Integratoren erstellen typischerweise Links oder Formulare für GET /link, nutzen GET /api/v1/providers für UI-Listen und prüfen Webhook-Bodies mit den veröffentlichten OpenPGP-Öffentlichen Schlüsseln.',
			stackTitle: 'Stack und Konfiguration',
			stackP1:
				'Die App nutzt den MOTA-ĐApp-Stack (SvelteKit). Locales und Navigation kommen aus der Site-Konfiguration (z. B. vite-plugin-config); Zahlungsanbieter sind in src/data/providers.ts definiert (IDs, URLs, optionales dataUrl, refCode, optionales remapKeys, Sperre, Ablauf).',
			stackP2:
				'Der Zahlungslink-Handler liegt unter src/lib/server/link; Webhook-Signierung und -Zustellung werden zwischen /link und POST /api/v1/data geteilt.',
			tableColRequirement: 'Anforderung',
			tableColDesc: 'Beschreibung',
			generatorTitle: 'Generator für Zahlungseinbettung',
			generatorP1:
				'Die Seite /generator erzeugt ein statisches HTML-Formular (ohne JavaScript), dessen Action die /link-URL dieser Site ist. Die Felder folgen denselben Regeln wie beim Zahlungslink (Währung Pflicht). Nutzen Sie bei Livegang Ihre Produktions-Origin im Snippet.',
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
			apiTitle: 'REST-API — /api/v1/…',
			apiP1:
				'JSON-Antworten. OPTIONS wird unterstützt; Antworten enthalten CORS-Header (z. B. Access-Control-Allow-Origin: *) und X-APP-Version. Passen Sie die Versions-Segmentierung an, wenn Ihr Deployment einen anderen API-Ordner nutzt.',
			apiLiProviders:
				'GET /api/v1/providers — JSON-Objekt mit providers-Array (id, title, url, icon) je aktivem Anbieter (nicht gesperrt, nicht abgelaufen).',
			apiLiData:
				'POST /api/v1/data — JSON-Objekt im Body; wh (HTTPS-URL, Pflicht) muss denselben Hostnamen wie dataUrl eines aktiven Anbieters haben. wh wird entfernt; der Rest ist kanonisches JSON, signiert und per POST an wh mit X-Signature. Max. Body 64 KiB. Antwort: JSON mit ok true nach Planung der Zustellung (Wiederholungen: sofort, +10s, +60s).',
			apiLiHealth:
				'GET /api/v1/health — JSON mit status, timestamp, environment und version für Uptime-Checks.',
			apiLiPing:
				'GET /api/v1/ping — einfaches JSON mit status, message und timestamp.',
			webhooksTitle: 'Webhooks und X-Signature',
			webhooksP1:
				'Wenn /link mit wh aufgerufen wird, POSTet der Server nach erfolgreicher Weiterleitung kanonisches JSON an diese URL mit Content-Type application/json. Der Body enthält paymentId, provider, status ok und einen ISO-Zeitstempel (siehe Beispiel unten).',
			webhooksP2:
				'Der Header X-Signature ist eine Base64-kodierte OpenPGP-Detached-Signatur über die exakten UTF-8-Body-Bytes (gleiche kanonische JSON-Regeln: sortierte Schlüssel auf jeder Ebene, undefined weggelassen). Private Signaturdaten bleiben auf dem Server; prüfen Sie Nutzdaten mit den veröffentlichten öffentlichen Schlüsseln.',
			webhooksP3:
				'Zustellung mit bis zu drei Versuchen (sofort, nach 10s, nach 60s). Signaturen mit den unter /keys (GPG) gelisteten öffentlichen Schlüsseln prüfen.',
			dataApiTitle: 'Anbieter-Datenweiterleitung — POST /api/v1/data',
			dataApiP1:
				'Erlaubt einem Backend, beliebiges JSON (als ein Objekt) an einen HTTPS-Endpunkt auf einem Anbieter-Host zu senden, der zu dataUrl passt. Das Feld wh wird vor der Signatur entfernt; die signierte Nutzlast enthält nie wh. Hostname muss exakt übereinstimmen (kein Subdomain-Umgehen).',
			dataApiP2:
				'Fehlt wh, ist ungültig oder nicht HTTPS, antwortet der Handler mit 400 vor der Signatur und protokolliert einen Fehler. Ohne Signaturkonfiguration: 503 ohne Versand.',
			providerRequirementsTitle: 'Anforderungen an Anbieter',
			providerRequirementsIntro:
				'Erwartungen an Zahlungsanbieter bei der Integration mit CorePay: stellen Sie einen Zahlungslink bereit, der Überweisungsdaten in Ihrem Portal vorausfüllt, akzeptieren Sie unsere Zahlungs-ID, bestätigen Sie Abwicklungen gegenüber uns und geben Sie uns einen Empfehlungscode für Nutzer, die wir Ihnen schicken.',
			providerRequirementsReqPaymentLink: 'Zahlungslink',
			providerRequirementsDescPaymentLink:
				'Erstellen Sie einen Zahlungslink, der beim Öffnen Ihres Portals durch den Zahler die Überweisungsinformationen vorausfüllt.',
			providerRequirementsReqPaymentId: 'Zahlungs-ID-Variable',
			providerRequirementsDescPaymentId:
				'Binden Sie die Zahlungs-ID-Variable ein, die wir Ihnen senden—nutzen Sie sie in Ihrem Flow und halten Sie sie durchgängig konsistent.',
			providerRequirementsReqWebhook: 'Webhook nach erfolgreicher Überweisung',
			providerRequirementsDescWebhook:
				'Senden Sie uns nach erfolgreicher Überweisung einen Webhook mit: Betrag, Währung, Zeitpunkt und derselben Zahlungs-ID.',
			providerRequirementsReqReferral: 'Empfehlungscode',
			providerRequirementsDescReferral:
				'Erstellen Sie einen Empfehlungscode für uns, damit von uns gesendete Nutzer korrekt zugeordnet werden.',
			versionNote:
				'API-Antworten können den Header X-APP-Version enthalten (aus VITE_APP_VERSION zur Build-Zeit).'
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
			fieldDigitize: 'Assets digitalisieren',
			fieldDigitizeHint:
				'Wenn der Anbieter das passende Fiat nicht anbietet, eine digitalisierte Alternative zulassen (z. B. USD→USDC, RUB→RUBX). Die Priorität legt die Börse oder Ihre Einstellungen fest.',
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
