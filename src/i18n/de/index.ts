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
			topicGatewayBody:
				'GET /link verarbeitet das Adressbuch (Paare providerId:Empfänger). Bei nur einem Paar ist portal optional; bei mehreren wählt portal den Anbieter. Die Weiterleitung setzt wallet= auf genau diesen Empfänger plus Währung und weitere Felder—nicht das vollständige Adressbuch.',
			topicGeneratorBody:
				'Erzeugt ein statisches HTML+CSS-Formular (ohne JavaScript), das per GET an /link dieser Website sendet—dieselben Felder wie das Gateway. Mehrere Adresszeilen erzeugen eine Anbieterauswahl; eine einzelne Zeile nicht.',
			multiProviderBody:
				'Mehrere Zahlungsanbieter sind nativ integriert. Nutzer wählen per Dropdown, wo sie zahlen—bei teilbaren /link-URLs, in statischen HTML-Einbettungen aus dem Generator oder in Ihrem Checkout über die Providers-API. Jeder Eintrag verbindet einen Anbieter mit Empfänger-Wallet oder Kunden-ID, damit Weiterleitungen, Referrals und Webhooks konsistent bleiben.'
		},
		infoPage: {
			gatewayP1:
				'Prüft Abfrageparameter, parst address als Paare providerId:Empfänger, löst die Wallet für den gewählten Anbieter auf (portal nur nötig bei mehr als einem Paar), führt refId des Anbieters ein, hängt payment-id an und antwortet mit HTTP 302 auf die Zahlungs-URL mit wallet= für diesen Empfänger—nicht address=.',
			gatewayP2:
				'Erforderlich: address (kompaktes Buch), currency (kleingeschrieben). portal (Anbieter-ID) ist nötig, wenn address mehrere Anbieter listet; optional bei einem einzelnen Paar (falls gesetzt, muss es passen). Optional: lang, amount, dl, network (Chain-ID, nur Dezimalziffern), fiat, donate, rc, swap, org (≤25 Zeichen), item (≤40 Zeichen), wh, data, photo, item-photo. portal, address und wh werden nicht an die Zahlungs-App weitergegeben.'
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
		generatorPage: {
			metaDescription:
				'Erzeugen Sie ein statisches HTML-Zahlungsformular für CorePay /link mit empfängerspezifischen Adressen und optionaler Anbieterauswahl, wenn mehr als einer eingetragen ist.',
			lead: 'Dieselben Parameter wie beim /link-Gateway. Mindestens eine empfängerspezifische Adresse pro Anbieter, dann ein statisches HTML+CSS-Snippet (ohne JavaScript). Bei mehreren Zeilen erscheint ein Anbieter-Dropdown in Listenreihenfolge; bei einer Zeile kein portal-Feld. In Ihre Seite einfügen.',
			fieldAddressHint:
				'Jede Zeile verknüpft einen aktiven Anbieter mit einer Empfänger-Wallet oder Kunden-ID. Reihenfolge für Dropdown und Standard bei mehreren Anbietern; eine einzelne Zeile braucht im Embed kein portal.',
			sectionNetwork: 'Netzwerk',
			fieldNetworkId: 'Netzwerk-ID',
			fieldNetworkIdHint:
				'Optionale Chain-ID nur mit Dezimalziffern (z. B. 137 für Polygon).',
			paymentVia: 'Zahlung über',
			buttonPayment: 'Zahlen',
			buttonDonation: 'Spenden',
			buttonPayWithReceiving: 'mit {currency}',
			addressBookReceiverColumn: 'Core ID / Empfänger-Wallet / ID'
		}
	}
};

const de: Translation = deepMergeDict(en as any, dePartial as DeepPartial<Translation>);
export default de;
