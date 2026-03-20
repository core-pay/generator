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
			paymentVia: 'Zahlung über',
			buttonPayment: 'Zahlen',
			buttonDonation: 'Spenden',
			buttonPayWithReceiving: 'mit {currency}'
		}
	}
};

const de: Translation = deepMergeDict(en as any, dePartial as DeepPartial<Translation>);
export default de;
