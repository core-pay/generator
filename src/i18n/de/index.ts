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
				'GET /link verarbeitet das Adressbuch (Paare providerId:Empfänger). Bei nur einem Paar ist portal optional; bei mehreren wählt portal den Anbieter. Die Weiterleitung setzt wallet= auf genau diesen Empfänger plus Währung und weitere Felder—nicht das vollständige Adressbuch.',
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
				'Entwicklerreferenz für CorePay: Zahlungslink-Gateway, REST-API, Webhooks, OpenPGP-Signaturen, Anbieter-Datenweiterleitung, Schlüsselregister, Anbieter und Support.',
			title: 'Systeminformationen',
			lead: 'Technischer Überblick über dieses Deployment—öffentliche Routen, HTTP-APIs, wie Webhooks signiert werden und wo Sie Schlüssel und Support finden.',
			toc: 'Auf dieser Seite',
			navOverview: 'Überblick',
			navStack: 'Stack',
			navPublicPages: 'Öffentliche Seiten',
			navLink: 'Zahlungslink (/link)',
			navGenerator: 'Einbettungsgenerator',
			navApi: 'REST-API',
			navWebhooks: 'Webhooks & Signaturen',
			navDataApi: 'Anbieter-Datenweiterleitung',
			navKeys: 'Schlüsselregister',
			navProviders: 'Anbieter',
			navSupport: 'Support',
			navEnv: 'Umgebungsvariablen',
			overviewTitle: 'Überblick',
			overviewP1:
				'CorePay ist eine SvelteKit-Site, die Zahler zu konfigurierten Anbietern (Börsen und ähnliche Integrationen) leitet, optional Ihren Server per signierten Webhooks benachrichtigt und kleine JSON-APIs für Listings und Server-zu-Server-Weiterleitung bereitstellt.',
			overviewP2:
				'Integratoren erstellen typischerweise Links oder Formulare für GET /link, nutzen GET /api/v1/providers für UI-Listen und prüfen Webhook-Bodies mit den veröffentlichten OpenPGP-Öffentlichen Schlüsseln.',
			stackTitle: 'Stack und Konfiguration',
			stackP1:
				'Die App nutzt den MOTA-ĐApp-Stack (SvelteKit). Locales und Navigation kommen aus der Site-Konfiguration (z. B. vite-plugin-config); Zahlungsanbieter sind in src/data/providers.ts definiert (IDs, URLs, optionales dataUrl, refId, Sperre, Ablauf).',
			stackP2:
				'Der Zahlungslink-Handler liegt unter src/lib/server/link; Webhook-Signierung und -Zustellung werden zwischen /link und POST /api/v1/data geteilt.',
			publicPagesTitle: 'Öffentliche Seiten',
			publicPagesIntro:
				'Benutzer-Routen nutzen optional das Präfix [[lang]] für nicht-Standard-Sprachen (die Standard-Locale entfällt). Technische Endpunkte wie /link und /api/v1/… stehen nicht unter einem Sprachsegment.',
			tableColPath: 'Pfad',
			tableColDesc: 'Beschreibung',
			descPathHome: 'Landing und Einstieg.',
			descPathGenerator: 'Statischer HTML-Zahlungsformular-Builder für GET /link.',
			descPathInfo: 'Diese technische Dokumentationsseite.',
			descPathProviders: 'Lesbares Anbieter- und Integrationsverzeichnis.',
			descPathSupport: 'Support-Anfragen und optionaler KI-Assistent.',
			descPathKeys: 'Index veröffentlichter Verifikationsschlüssel.',
			descPathKeysGpg: 'OpenPGP-Öffentliche Schlüssel zur Webhook-Signaturprüfung.',
			descPathKeysOric: 'Weitere Schlüsseltypen (wenn konfiguriert).',
			descPathLink:
				'Serverseitiges Zahlungslink-Gateway (Query-String-API, 302-Redirect). Ohne Locale-Präfix.',
			gatewayTitle: 'Zahlungslink-Gateway — GET /link',
			gatewayP1:
				'Prüft Abfrageparameter, parst address als Paare providerId:Empfänger, löst die Wallet für den gewählten Anbieter auf (portal nur nötig bei mehr als einem Paar), führt refId des Anbieters ein, hängt payment-id an und antwortet mit HTTP 302 auf die Zahlungs-URL mit wallet= für diesen Empfänger—nicht address=.',
			gatewayP2:
				'Erforderlich: address (kompaktes Buch), network (Netzwerk-/Ticker-ID, kleingeschrieben). portal (Anbieter-ID) ist nötig, wenn address mehrere Anbieter listet; optional bei einem einzelnen Paar (falls gesetzt, muss es passen). Optional: lang, currency (kleingeschrieben; weglassen = natives Asset des Netzes in der Zahlungs-App), amount, dl, chain (Chain-ID, nur Dezimalziffern), fiat, donate, rc, swap, org (≤25 Zeichen), item (≤40 Zeichen), wh, data, photo, item-photo. portal, address und wh werden nicht an die Zahlungs-App weitergegeben.',
			gatewayDl:
				'dl: Werte ≤400 werden als Minuten ab jetzt interpretiert; größere Werte sind Unix-Deadlines (Sekunden wenn <1e12, sonst Millisekunden). Abgelaufene Deadlines werden abgelehnt.',
			generatorTitle: 'Generator für Zahlungseinbettung',
			generatorP1:
				'Die Seite /generator erzeugt ein statisches HTML-Formular (ohne JavaScript), dessen Action die /link-URL dieser Site ist. Parameter wie beim Gateway: network ist Pflicht; currency und chain optional (currency weglassen = natives Asset des Netzes); nutzen Sie bei Livegang Ihre Produktions-Origin im Snippet.',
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
			apiLiSupportAi:
				'POST /api/v1/support/ai — Support-Chat nur von der Site: Same-Origin gegen konfigurierte Site-URL; erfordert Modul support.ai und Server AI_API_KEY / AI_API_URL. JSON-Body: subject, question, optionales coreId (validiert wenn nötig).',
			webhooksTitle: 'Webhooks und X-Signature',
			webhooksP1:
				'Wenn /link mit wh aufgerufen wird, POSTet der Server nach erfolgreicher Weiterleitung kanonisches JSON an diese URL mit Content-Type application/json. Der Body enthält paymentId, provider, status ok und einen ISO-Zeitstempel (siehe Beispiel unten).',
			webhooksP2:
				'Der Header X-Signature ist eine Base64-kodierte OpenPGP-Detached-Signatur über die exakten UTF-8-Body-Bytes (gleiche kanonische JSON-Regeln: sortierte Schlüssel auf jeder Ebene, undefined weggelassen). Signaturschlüssel: PRIVATE_WEBHOOK_GPG_PRIVATE_KEY und optional PRIVATE_WEBHOOK_GPG_PRIVATE_KEY_PASSPHRASE (wie bei coreport).',
			webhooksP3:
				'Zustellung mit bis zu drei Versuchen (sofort, nach 10s, nach 60s). Signaturen mit den unter /keys (GPG) gelisteten öffentlichen Schlüsseln prüfen.',
			dataApiTitle: 'Anbieter-Datenweiterleitung — POST /api/v1/data',
			dataApiP1:
				'Erlaubt einem Backend, beliebiges JSON (als ein Objekt) an einen HTTPS-Endpunkt auf einem Anbieter-Host zu senden, der zu dataUrl passt. Das Feld wh wird vor der Signatur entfernt; die signierte Nutzlast enthält nie wh. Hostname muss exakt übereinstimmen (kein Subdomain-Umgehen).',
			dataApiP2:
				'Fehlt wh, ist ungültig oder nicht HTTPS, antwortet der Handler mit 400 vor der Signatur und protokolliert einen Fehler. Ohne Signaturkonfiguration: 503 ohne Versand.',
			keyRegistryTitle: 'Schlüsselregister — /keys',
			keyRegistryP1:
				'Die Schlüsselseiten listen öffentliches Verifikationsmaterial—OpenPGP-Schlüssel für Webhook-Signaturen (GPG) und weitere Typen. Nutzen Sie sie zur Prüfung von X-Signature auf eingehenden Webhook-HTTP-Anfragen dieses Deployments.',
			providersTitle: 'Anbieter — /providers',
			providersP1:
				'Die Anbieterseite listet Integrationen aus src/data/providers.ts mit Status-Badges für gesperrte oder abgelaufene Einträge. GET /api/v1/providers liefert dieselbe aktive Teilmenge als JSON für Apps.',
			supportTitle: 'Support — /support',
			supportP1:
				'Die Support-Seite kann je nach Modulkonfiguration KI-gestützte Antworten und/oder E-Mail-Tickets bieten (siehe Site-Konfiguration modules.support). Die Support-KI-API ist auf Same-Origin-Browsernutzung wie konfiguriert beschränkt.',
			envTitle: 'Server-Umgebung (Referenz)',
			envP1:
				'Typische private Umgebungsvariablen für dieses Projekt:',
			envLiWebhookKey:
				'PRIVATE_WEBHOOK_GPG_PRIVATE_KEY — OpenPGP-Privatschlüssel (armored) zum Signieren von Webhook-Bodies.',
			envLiWebhookPass:
				'PRIVATE_WEBHOOK_GPG_PRIVATE_KEY_PASSPHRASE — optionale Passphrase für diesen Schlüssel.',
			envLiAiKey: 'AI_API_KEY, AI_API_URL — wenn POST /api/v1/support/ai aktiviert und konfiguriert ist.',
			envP2:
				'Öffentliche PUBLIC_*-Variablen können für Build-Zeit-Konfiguration gesetzt werden (z. B. PUBLIC_SITE_URL). Genaues Setup hängt von Hosting und aktivierten Features ab.',
			versionNote:
				'API-Antworten können den Header X-APP-Version enthalten (aus VITE_APP_VERSION zur Build-Zeit).',
			deployNote:
				'Ersetzen Sie Beispiel-Origins und Pfade durch Ihre Produktions-URL bei der Integration.'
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
			lead: 'Mit diesen Schlüsseln prüfen Sie abgetrennte OpenPGP-Signaturen auf Webhook-HTTP-Anfragen (Header X-Signature). Sie entsprechen dem Signaturmaterial dieses CorePay-Deployments (siehe README: PRIVATE_WEBHOOK_GPG_PRIVATE_KEY).'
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
			requiredNote:
				'Mindestens eine Anbieteradresse. Netzwerk ist Pflicht; Währung optional (weglassen = natives Asset des Netzes in der Zahlungs-App).',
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
