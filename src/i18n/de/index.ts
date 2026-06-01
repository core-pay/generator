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
			title: 'Support',
			supportType: 'Support-Typ',
			askAI: 'KI fragen',
			createTicket: 'Ticket erstellen',
			subject: 'Betreff',
			question: 'Frage',
			coreId: 'Core ID',
			followUpQuestion: 'Rückfrage',
			askYourQuestion: 'Stellen Sie Ihre Frage…',
			send: 'Senden',
			processing: 'Wird verarbeitet…',
			sendTicketByEmail: 'Ticket per E-Mail senden',
			aiResponse: 'KI-Antwort',
			errors: {
				pleaseEnterYourQuestion: 'Bitte geben Sie Ihre Frage ein',
				aiServiceNotAvailable: 'Der KI-Dienst ist nicht verfügbar',
				supportEmailNotConfigured: 'Die Support-E-Mail ist nicht konfiguriert',
				anErrorOccurredWhileAskingAI: 'Beim Fragen der KI ist ein Fehler aufgetreten',
				failedToGetAIResponse: 'Die KI-Antwort konnte nicht abgerufen werden',
				supportIsNotAvailable: 'Support ist nicht verfügbar',
				coreIdError: 'Bitte geben Sie eine gültige Core ID ein'
			},
			subjects: {
				general: 'Allgemeine Anfrage',
				account: 'Kontoanfrage',
				technical: 'Technische Frage',
				providerListing: 'Anbieterliste',
				other: 'Sonstiges'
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
			failedToCopy: "Schlüssel konnte nicht kopiert werden",
			backToList: "Zurück zur Liste"
		}
	},

	content: {
		homePage: {
			metaTitle: 'CorePay — Dezentrale globale Zahlungslinks',
			metaDescription:
				'Erstellen Sie Zahlungslinks und statische HTML-Einbettungen für dezentrale globale Zahlungen mit einem Klick.',
			heroTitle: 'CorePay',
			heroTagline: 'Dezentrale globale Zahlungslinks und statische Einbettungen für jede Website.',
			heroLead:
							'Erstellen Sie Zahlungslinks mit einem Klick, kopieren Sie eine HTML-Einbettung ohne JavaScript und lassen Sie Kunden weltweit über unterstützte Anbieter bezahlen.',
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
				'Händler können wh bei GET /link registrieren; nach POST der Zahlungsfelder an /api/v1/data sendet CorePay kanonischen JSON mit X-Signature (abgetrennter kompakter JWS, EdDSA). Prüfen Sie mit /.well-known/jwks.json.',
			topicKeysTitle: 'Webhook-Signierschlüssel',
			topicKeysBody:
				'Ed25519-Öffentliche Schlüssel im JWKS-Format unter /.well-known/jwks.json für Prüfer und Integratoren zur Verifizierung ausgehender Webhook-Signaturen dieser CorePay-Instanz.',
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
				'Entwicklerreferenz für CorePay: Anbieteranforderungen, Anbieter-Datenweiterleitung, Zahlungs-Einbettungsgenerator, signierte Webhooks, JOSE- (EdDSA-)Prüfung und REST-API.',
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
				'Integratoren erstellen typischerweise Links oder Formulare für GET /link, nutzen GET /api/v1/providers für UI-Listen und prüfen Webhook-Bodies mit /.well-known/jwks.json.',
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
			linkParamsTitle: 'Zusammensetzung des Zahlungslinks (GET /link)',
			linkParamsIntro1:
				'Dieser Ablauf ist ein klar strukturierter Zahlungslink: CorePay normalisiert Ihre Parameter und leitet den Zahler direkt zur Zahlungs-App des Anbieters weiter. Das ist nicht dasselbe wie der eigene Händler- oder Marketinglink des Anbieters—das sind getrennte Produkte.',
			linkParamsIntro2:
				'Sie rufen GET /link auf Ihrer CorePay-Origin auf. Das Gateway prüft die Abfrage, löst Anbieter und Zahlungsempfänger auf und antwortet mit HTTP 302 auf die konfigurierte Zahlungs-URL des Anbieters (paymentUrl oder url in providers.ts). Ist wh gesetzt, validiert CorePay wh und optionale data, speichert sie in D1 unter der neuen payment-id und setzt wh sowie data nie auf die Redirect-URL.',
			linkParamsIntro3:
				'Der Einbettungsgenerator verwendet die Parameternamen der ersten Tabelle. Die orangefarbene Vorschau öffnet die aktuellen Werte in einem neuen Tab. Das kompakte Adressbuch (und ggf. ein interner Portal-Selector bei Mehrfach-Einbettungen) existiert nur auf der CorePay-Anfrage. Bei GET /link dürfen Sie den Parameter provider als Synonym für portal nutzen; beide werden nicht an die Zahlungs-App weitergegeben. Auf der Anbieter-URL steht address für eine einzelne Empfänger-ID (den aufgelösten Empfänger)—nicht für die komma-separierte Buch-Zeichenkette.',
			linkParamsInboundTitle: 'Parameter auf der CorePay-/link-Anfrage',
			linkTableColParameter: 'Parameter',
			linkTableColReq: 'Pflicht / optional',
			linkTableColDesc: 'Beschreibung',
			linkReqBadgeRequired: 'Pflicht',
			linkReqBadgeOptional: 'Optional',
			linkParamDescAddress:
				'Nur auf GET /link: komma-separiertes kompaktes Buch aus providerId:Empfänger. CorePay löst es zu einem Anbieter und einer Empfänger-ID auf. Bei der Weiterleitung wird diese ID als einzelner address=-Wert gesendet (nicht die ganze Buch-Zeichenkette). Jede Anbieter-ID muss hier registriert und aktiv sein.',
			linkParamDescCurrency:
				'Empfangs-Asset-Code (vom Server kleingeschrieben). Nur Buchstaben, Ziffern, „.“ , „_“ und „-“.',
			linkParamDescPortal:
				'Wenn <code>address</code> mehrere <code>providerId:Empfänger</code>-Paare enthält, Pflicht: diese Anbieter-ID wählt die Empfängerzeile. Bei nur einem Paar optional (falls gesetzt, muss sie dazu passen). Nur CorePay; nicht auf der Weiterleitung.',
			linkParamDescProvider:
				'Synonym für <code>portal</code> (gleiche Regeln). Pro Anfrage nur <code>portal</code> oder <code>provider</code> verwenden. Nur CorePay; wird nie an die Zahlungs-App weitergegeben.',
			linkParamDescLang:
				'Sprache der UI / Zahlungs-App; muss eine auf dieser Site aktivierte Locale sein. Weglassen für Standard en.',
			linkParamDescAmount:
				'Optionaler positiver Dezimalbetrag, der an die Zahlungs-App weitergegeben wird.',
			linkParamDescDigitize:
				'Optional. Bei <code>true</code>, <code>1</code> oder <code>yes</code> wird <code>digitize=true</code> weitergegeben, damit der Anbieter digitalisierte Alternativen (USDX, USDC, RUBX, …) anbieten kann, wenn das passende Fiat fehlt. Die Priorität legt der Anbieter oder die Benutzereinstellung fest. Bei <code>false</code>, <code>0</code>, <code>no</code> oder wenn weggelassen, wird der Parameter nicht gesendet—Anbieter werten Fehlen als false.',
			linkParamDescDonate:
				'donate=1 senden, um einen Spendenfluss zu kennzeichnen, falls der Anbieter das unterstützt.',
			linkParamDescRc:
				'Optionales Wiederholungsmuster (z. B. d, m, 3d, 2w), vom Gateway geprüft.',
			linkParamDescFiat:
				'Optionales Fiat-Kurs-Ticker-Symbol (weitergegeben kleingeschrieben).',
			linkParamDescDl:
				'Optionale Frist: Werte ≤400 = Minuten ab jetzt; größere Werte = Unix-Zeit (Sekunden wenn &lt;1e12, sonst ms). Abgelaufene Fristen werden abgelehnt.',
			linkParamDescSwap:
				'Optionaler Hinweis auf die auszuzahlende Währung für die Zahlungs-App.',
			linkParamDescOrg:
				'Optionale Organisationsbezeichnung, höchstens 25 Unicode-Zeichen.',
			linkParamDescItem:
				'Optionale Artikel- oder Verwendungsbezeichnung, höchstens 40 Unicode-Zeichen.',
			linkParamDescPhoto:
				'Optionale Händler-Bild-URL (https, ipfs oder http auf localhost). Akzeptiert die App nur https, <code>ipfs://</code> durch das Gateway <code>https://ipf.sk/</code> im gleichen Pfadlayout ersetzen (z. B. <code>ipfs://bafy…/file</code> → <code>https://ipf.sk/ipfs/bafy…/file</code>).',
			linkParamDescItemPhoto:
				'Optionale Artikel-Bild-URL (gleiche URL-Regeln wie photo), inkl. Umschreiben von <code>ipfs://</code> zu <code>https://ipf.sk/</code> bei Bedarf.',
			linkParamDescWh:
				'Optionale Webhook-URL (nur https). Wenn gesetzt, validiert CorePay sie, speichert sie in D1 mit der generierten payment-id und hängt sie nicht an die Anbieter-Weiterleitung. Zustellung erfolgt später, wenn Ihr Backend Zahlungsdaten per /api/v1/data sendet.',
			linkParamDescData:
				'Optionales JSON-Objekt (URL-kodiert); nur erlaubt, wenn wh gesetzt ist. Vor Speicherung kanonisiert (Schlüssel sortiert, minifiziert). Wird nicht an die Zahlungs-URL des Anbieters gesendet. Wird bei Vorhandensein zu <code>customData</code> im ausgehenden Webhook.',
			linkParamsOutboundTitle: 'Was die Zahlungs-URL des Anbieters erhält',
			linkParamsOutboundIntro:
				'Der Browser folgt der Weiterleitung zum echten Zahlungseingang des Anbieters—dort schließt der Zahler die Überweisung ab. CorePay sendet address= (aufgelöste Empfänger-ID), currency= (kleingeschrieben) und payment-id (neu pro Weiterleitung). ref-code wird gesendet, wenn providers.ts refCode setzt. lang= erscheint, wenn die aufgelöste UI-Sprache nicht Englisch ist; bei Englisch entfällt es. Jede optionale Zeile unten wird nur gesendet, wenn sie auf GET /link vorhanden und gültig ist. Die Parameter data und wh gehen nie an den Anbieter. Kompaktes Buch, portal und provider erscheinen auf dieser URL nicht.',
			linkParamsOutboundRemapNote:
				'Optionales remapKeys pro Anbieter in providers.ts benennt Standard-Abfrageschlüssel um (z. B. ref-code → affiliate, payment-id → txn, amount → amt) für die Zahlungs-App dieses Anbieters. Schlüssel in der Map sind die kanonischen Namen von CorePay; fehlende Schlüssel behalten den Standard. Gleiches gilt für jeden optionalen weitergeleiteten Parameter in der Tabelle.',
			linkOutDescAddress:
				'Eine Empfänger-ID: der Empfänger aus Ihrem Buch für den gewählten Anbieter (Wert nach providerId: in dieser Zeile). Der Name address entspricht GET /link, hier ist es aber eine einzelne ID, nicht die komma-separierte Buch-Zeichenkette. Die App liest sie aus dem Query-Parameter address.',
			linkOutDescCurrency: 'Aus der Anfrage kleingeschriebene Währung.',
			linkOutDescLang:
				'Entfällt, wenn die Zahlungssprache Englisch (Standard) ist. Als lang= gesendet, wenn die Anfrage auf eine nicht-englische, auf dieser Site aktivierte Locale aufgelöst wird.',
			linkOutDescRefCode:
				'Optional, wenn in providers.ts refCode für diesen Anbieter gesetzt ist; als ref-code gesendet, sofern remapKeys es nicht umbenennt.',
			linkOutDescPaymentId:
				'Pflicht. Von CorePay für diese Weiterleitung erzeugt: UUID v4 ohne Bindestriche, hex kleingeschrieben (z. B. a1b2c3d4e5f6789012345678abcdef). Für Webhooks und Abgleich nutzen; remapKeys kann den Query-Schlüssel umbenennen.',
			linkOutDescAmount:
				'Optional. Wird mitgesendet, wenn auf GET /link vorhanden und gültig: positiver Dezimalbetrag. remapKeys kann den Query-Schlüssel umbenennen.',
			linkOutDescDigitize:
				'Optional. Nur wenn GET /link ein wahres <code>digitize</code> sendet (<code>true</code>, <code>1</code> oder <code>yes</code>); Wert <code>true</code>. Entfällt bei false oder wenn auf dem Gateway fehlend. remapKeys kann den Query-Schlüssel umbenennen.',
			linkOutDescDl:
				'Optional. Wenn auf GET /link gesendet und gültig: Frist (≤400 = Minuten ab jetzt; größer = Unix-Zeit in Sekunden wenn &lt;1e12, sonst ms). Abgelaufene Fristen lehnt das Gateway ab.',
			linkOutDescFiat:
				'Optional. Wenn auf GET /link gesendet; Wert auf der ausgehenden URL kleingeschrieben.',
			linkOutDescDonate:
				'Optional. Wenn auf GET /link donate=1 oder true.',
			linkOutDescRc:
				'Optional. Wenn auf GET /link gesendet und gültiges Wiederholungsmuster (z. B. d, m, 3d, 2w), kleingeschrieben.',
			linkOutDescSwap:
				'Optional. Wenn auf GET /link gesendet (Hinweis auf gelieferte Währung für die Zahlungs-App).',
			linkOutDescOrg:
				'Optional. Wenn auf GET /link gesendet und gültig: Organisationsbezeichnung, höchstens 25 Unicode-Zeichen.',
			linkOutDescItem:
				'Optional. Wenn auf GET /link gesendet und gültig: Artikel- oder Verwendungsbezeichnung, höchstens 40 Unicode-Zeichen.',
			linkOutDescPhoto:
				'Optional. Wenn auf GET /link gesendet und gültig: Händler-Bild-URL (https, ipfs oder http auf localhost). Für reine-https-Oberflächen <code>ipfs://</code> zu <code>https://ipf.sk/</code> umschreiben, gleicher Pfad (z. B. über <code>/ipfs/…</code>).',
			linkOutDescItemPhoto:
				'Optional. Wenn auf GET /link gesendet und gültig: Artikel-Bild-URL (gleiche Regeln wie photo), inkl. <code>ipfs://</code> → <code>https://ipf.sk/</code> bei Bedarf.',
			linkExampleInboundTitle: 'Beispiel GET /link (CorePay-Gateway)',
			linkExampleInboundNote:
				'Dies trifft zuerst Ihr CorePay-Deployment. Der Zahler wird dann zum eigenen Host und Pfad des Anbieters weitergeleitet.',
			linkExampleOutboundTitle: 'Beispiel-URL beim Anbieter (illustrativ)',
			linkParamsProviderCustomizationNote:
				'Der Browser des Zahlers lädt diese URL beim Zielanbieter. Wenn Sie bereits ein anderes Zahlungslink-Layout nutzen oder der Anbieter nur ein festes Format dokumentiert, kontaktieren Sie uns zur Anpassung.',
			apiTitle: 'REST-API — /api/v1/…',
			apiP1:
				'JSON-Antworten. OPTIONS wird unterstützt; Antworten enthalten CORS-Header (z. B. Access-Control-Allow-Origin: *) und X-APP-Version. Passen Sie die Versions-Segmentierung an, wenn Ihr Deployment einen anderen API-Ordner nutzt.',
			apiLiProviders:
				'GET /api/v1/providers — JSON-Objekt mit providers-Array (id, title, url, icon) je aktivem Anbieter (nicht gesperrt, nicht abgelaufen).',
			apiLiData:
				'POST /api/v1/data — Anbieter-Backend meldet eine Zahlung: striktes JSON mit Pflichtfeldern paymentId, amount, currency, status (sent oder completed), addressTo, addressFrom, optional boolesches <code>swap</code>. CorePay sucht die payment-id in D1; fehlt sie, HTTP 200 mit JSON-Body {{ "status": "ok", "wh": "notFound" }}. Wenn vorhanden, baut CorePay kanonisches JSON (plus optionales customData aus dem Link), signiert es, POSTet an die gespeicherte wh mit X-Signature, bis zu drei Wiederholungen, dann HTTP 200 mit {{ "status": "ok", "wh": "found", "delivered": &lt;boolean&gt; }}. Max. Body 64 KiB.',
			apiLiHealth:
				'GET /api/v1/health — JSON mit status, timestamp, environment und version für Uptime-Checks.',
			apiLiPing:
				'GET /api/v1/ping — einfaches JSON mit status, message und timestamp.',
			webhooksTitle: 'Webhooks und X-Signature',
			webhooksP1:
				'Öffnet ein Zahler GET /link mit wh, speichert CorePay die Webhook-URL und optionale Daten in D1 unter der generierten payment-id und leitet den Browser zum Anbieter weiter. Bei der Weiterleitung gibt es keinen POST an Ihren Server.',
			webhooksP2:
				'Das Anbieter-Backend ruft <code>POST /api/v1/data</code> mit den Pflichtschlüsseln in der Tabelle unten auf und kann optional <code>swap</code> (Boolean) angeben—unbekannte Schlüssel führen zu 400. CorePay führt sie mit optionalem <code>customData</code> aus dem Link zusammen, kanonisiert das gesamte Objekt (sortierte Schlüssel, minifiziert), signiert es und <code>POST</code>et es an die registrierte <code>wh</code> mit <code>Content-Type: application/json</code>.',
			webhooksTableTitle: 'JSON-Body per POST an Ihre Webhook-URL',
			webhooksTableColKey: 'JSON-Schlüssel',
			webhooksBodyDescPaymentId:
				'Identisch mit <code>payment-id</code> im Zahlungslink: UUID v4 ohne Bindestriche, 32 hexadezimale Kleinbuchstaben. Für den Abgleich verwenden.',
			webhooksBodyDescAmount:
				'Dezimalbetrag als Zeichenkette (z. B. <code>\"100\"</code> oder <code>\"3.14\"</code>) oder JSON-Zahl; im ausgehenden Body als Dezimalzeichenkette normalisiert. Wenn <code>swap</code> <code>true</code> ist, ist dies der Betrag in der gelieferten (nach-Swap-)Währung.',
			webhooksBodyDescCurrency:
				'Asset-Code; von CorePay kleingeschrieben. Nur Buchstaben, Ziffern, „.“ , „_“ und „-“. Wenn <code>swap</code> <code>true</code> ist, ist dies das gelieferte Asset nach dem Swap des Anbieters.',
			webhooksBodyDescSwap:
				'Optionales Boolean aus dem <code>POST /api/v1/data</code> des Anbieters. <code>true</code> bedeutet, der Anbieter hat in ein anderes Asset als vom Zahler ursprünglich gewünscht getauscht; <code>amount</code> und <code>currency</code> sind dann die tatsächlich gelieferten Werte nach dem Swap. Weglassen oder <code>false</code>, wenn kein Swap stattfand.',
			webhooksBodyDescStatus:
				'<code>sent</code> — Nutzer hat die Überweisung an der Börse gesendet oder eingereicht (unterwegs). <code>completed</code> — Anbieter meldet, dass die Mittel dem Händlerkonto gutgeschrieben sind.',
			webhooksBodyDescAddressTo:
				'Empfangsseitige Kennung (z. B. Händlerkonto oder Einzahlungs-ID), wie vom Anbieter gemeldet.',
			webhooksBodyDescAddressFrom:
				'Sendeseitige Kennung (z. B. Nutzer-Wallet oder Börsenkonto-ID), wie vom Anbieter gemeldet.',
			webhooksBodyDescCustomData:
				'Nur wenn der GET-/link des Zahlers gültige <code>data</code> enthielt. Kanonisches JSON-Objekt aus dem Link (Schlüssel sortiert, bei Speicherung minifiziert); die vollständige Webhook-Nutzlast wird beim Versand erneut kanonisiert.',
			webhooksP3:
				'Header <code>X-Signature</code>: abgetrennter kompakter JWS (JOSE, EdDSA / Ed25519, RFC 7797 <code>b64:false</code>) über die exakten UTF-8-Bytes des JSON-Bodys—Form <code>protected..signature</code> (zwei Punkte).',
			webhooksP4:
				'Zustellung mit bis zu drei Versuchen (sofort, dann nach 10 s, dann nach 60 s). Signaturen mit den Schlüsseln in <code>/.well-known/jwks.json</code> prüfen.',
			webhooksExampleTitle:
				'Beispiel-JSON-POST-Body, den Ihr Webhook erhält (customData nur wenn der Link des Zahlers data enthielt):',
			dataApiTitle: 'Anbieter-Datenweiterleitung — POST /api/v1/data',
			dataApiP1:
				'Wird von den Servern des Anbieters aufgerufen (nicht vom Browser des Zahlers). Der Body muss ein JSON-Objekt mit nur den erforderlichen Webhook-Schlüsseln aus der Tabelle oben, optionalem <code>swap</code> (Boolean) und ohne <code>customData</code> oder <code>wh</code> sein—die Ziel-URL wurde beim ursprünglichen GET /link gesetzt.',
			dataApiP2:
				'Fehlt ein Eintrag zu paymentId, ist die Antwort dennoch HTTP 200 mit <code>{{ "status": "ok", "wh": "notFound" }}</code>. Existiert ein Eintrag, signiert CorePay und POSTet an die registrierte wh; die Antwort ist <code>{{ "status": "ok", "wh": "found", "delivered": &lt;boolean&gt; }}</code> nach Abschluss der Versuche. Ohne Signaturkonfiguration, wenn env DB_BINDING_NAME fehlt oder D1 nicht verfügbar ist, kann 503 zurückkommen.',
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
				'Sobald Sie den Zahlungsstatus kennen, JSON an unser /api/v1/data mit paymentId, amount, currency, status (sent oder completed), addressTo und addressFrom senden (und optional boolesches swap, falls Sie das Asset geändert haben), damit wir den signierten Webhook an die registrierte URL des Händlers zustellen können.',
			providerRequirementsReqReferral: 'Empfehlungscode',
			providerRequirementsDescReferral:
				'Erstellen Sie einen Empfehlungscode für uns, damit von uns gesendete Nutzer korrekt zugeordnet werden.',
			providerSignatureTitle: 'Signierter Provider-Callback',
			providerSignatureBody:
				'Wenn für den ausgewählten Anbieter in <code>src/data/providers.ts</code> eine JWKS-URL konfiguriert ist, muss <code>POST /api/v1/data</code> einen detached compact JWS in <code>X-Signature</code> über den exakten UTF-8-Request-Body enthalten. CorePay ermittelt den Anbieter über die gespeicherte <code>paymentId</code>, lädt dessen <code>jwks.json</code> und gibt <code>401</code> zurück, wenn die Signatur fehlt, fehlerhaft ist oder mit dem falschen Schlüssel signiert wurde.',
			jwksTitle: 'Ed25519-Schlüssel und JWKS erzeugen',
			jwksStep1:
				'Erzeugen Sie ein Ed25519-Schlüsselpaar und bewahren Sie den privaten JWK ausschließlich auf Ihrem Server auf.',
			jwksStep2:
				'Weisen Sie ein stabiles <code>kid</code> zu, zum Beispiel <code>signing-key-01</code>.',
			jwksStep3:
				'Veröffentlichen Sie nur den öffentlichen Teil an einem HTTPS-Endpunkt wie <code>https://ihre-domain/.well-known/jwks.json</code>.',
			jwksStep4:
				'Signieren Sie den exakten UTF-8-JSON-Body von <code>POST /api/v1/data</code> als detached compact JWS mit <code>alg=EdDSA</code> und <code>b64=false</code> und senden Sie ihn dann in <code>X-Signature</code>.',
			jwksStep5:
				'Setzen Sie <code>keyFile</code> auf Ihre JWKS-URL und optional <code>keyId</code> in <code>src/data/providers.ts</code>, damit CorePay den Callback verifizieren kann.',
			jwksPrivateLabel: 'Privater JWK auf dem Provider-Backend',
			jwksPublicLabel:
				'Öffentlicher JWKS veröffentlicht unter <code>/.well-known/jwks.json</code>',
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
						'🇨🇭 Schweizer Hybridbörse für Kryptowährungen und digitalisierte Vermögenswerte.'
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
				'JWKS-ähnliche Signierschlüssel zur Verifizierung von CorePay-Webhook-Signaturen (X-Signature, JOSE EdDSA) und anderer signierter Nutzlasten.',
			lead: 'Nutzen Sie /.well-known/jwks.json, um abgetrennte kompakte JWS auf Webhook-HTTP-Anfragen (Header X-Signature) zu prüfen. Die Schlüssel passen zur Signaturidentität dieses CorePay-Deployments.'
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
			addressBookReceiverPlaceholder: 'CB…',
			addressBookReceiverColumn: 'Core ID / ID',
			addressBookProviderColumn: 'Anbieter',
			addressBookAdd: 'Hinzufügen',
			addressBookMoveUp: 'Nach oben',
			addressBookMoveDown: 'Nach unten',
			addressBookDelete: 'Entfernen',
			addressBookEmpty: 'Noch keine Adressen—Anbieter wählen, Empfänger eingeben, dann hinzufügen.',
			fieldCurrency: 'Asset',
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
				'Wenn der Anbieter das passende Fiat nicht anbietet, eine digitalisierte Alternative zulassen (z. B. USD→USDC, RUB→RUBX). Die Priorität legt der Anbieter oder die Benutzereinstellung fest.',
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
				'Jede Zustellung ist mit JOSE EdDSA signiert (HTTP-Header X-Signature: abgetrennter kompakter JWS über den rohen JSON-Body). Prüfen Sie mit ',
			fieldWhSigningKeysLink: 'jwks.json',
			fieldWhHintAfter: ' (Issuer und Ed25519-Schlüssel im JWKS-Format).',
			optionalLegend: 'Optionale Felder',
			sectionAdvancedSettings: 'Erweiterte Einstellungen',
			requiredNote: 'Mindestens eine Anbieteradresse. Asset ist erforderlich.',
			snippetEmpty: '„HTML generieren“ ausführen, um Einbettungscode zu erzeugen.',
			embedNote:
				'Das Formular sendet an die /link-URL dieser Site (absolute URL von der Seite, auf der Sie generieren). Ersetzen Sie die Origin durch Ihre Produktions-Domain beim Livegang.',
			validation: {
				addressBookMin: 'Mindestens einen Anbieter und eine Empfängeradresse hinzufügen.',
				providerRequired: 'Anbieter ist erforderlich.',
				providerIdNoColon: 'Anbieter-ID darf kein „:“ enthalten.',
				receiverRequired: 'Core ID oder ID darf nicht leer sein.',
				receiverNoComma:
					'Empfänger darf kein Komma enthalten (eine Zeile pro Anbieter).',
				currencyRequired: 'Asset ist erforderlich.',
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
				webhookUrlScheme: 'Webhook-URL muss nur https verwenden.',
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
