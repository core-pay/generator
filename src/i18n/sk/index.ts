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
		generatorPage: {
			paymentVia: 'Platba cez',
			buttonPayment: 'Zaplatiť',
			buttonDonation: 'Darovať',
			buttonPayWithReceiving: 's {currency}'
		}
	}
};

const sk: Translation = deepMergeDict(en as any, skPartial as DeepPartial<Translation>);
export default sk;
