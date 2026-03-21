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
			topicGatewayBody:
				'GET /link spracuje adresár (páry providerId:príjemca). Pri jednom páre je portal voliteľný; pri viacerých vyberá portal poskytovateľa. Presmerovanie používa wallet= len s týmto príjmcom plus mena a ďalšie polia—nie celý adresár.',
			topicGeneratorBody:
				'Vytvorí statický formulár HTML+CSS (bez JavaScriptu), ktorý cez GET odošle na /link tejto lokality—rovnaké polia ako brána. Viac riadkov adries pridá výber poskytovateľa; jeden riadok nie.',
			multiProviderBody:
				'Podpora viacerých platobných poskytovateľov je zabudovaná. Používatelia si vyberajú rozbaľovacím zoznamom—pri zdieľateľných /link URL, v statických HTML embedoch z generátora alebo vo vašej pokladni cez API poskytovateľov. Každý záznam viaže poskytovateľa na peňaženku alebo ID klienta, aby presmerovania, referály a webhooky zostali konzistentné.'
		},
		infoPage: {
			gatewayP1:
				'Overí query parametre, rozparsuje address ako páry providerId:príjemca, vyrieši peňaženku pre zvoleného poskytovateľa (portal len ak je viac ako jeden pár), zlúči refId poskytovateľa, doplní payment-id a odpovie HTTP 302 na platobnú URL s wallet= pre toho príjcu—nie address=.',
			gatewayP2:
				'Povinné: address (kompaktná kniha), currency (malými písmenami). portal (ID poskytovateľa) je povinný, ak address obsahuje viacerých poskytovateľov; voliteľný pri jedinom páre (ak je uvedený, musí sedieť). Voliteľné: lang, amount, dl, network (ID reťazca, len desiatkové číslice), fiat, donate, rc, swap, org (≤25 znakov), item (≤40 znakov), wh, data, photo, item-photo. portal, address a wh sa neposielajú do platobnej aplikácie.'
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
		generatorPage: {
			metaDescription:
				'Vytvorte statický HTML platobný formulár pre CorePay /link s adresami príjemcu podľa poskytovateľa a voliteľným výberom poskytovateľa, ak ich je viac.',
			lead: 'Rovnaké parametre ako brána /link. Pridajte aspoň jednu adresu príjemcu podľa poskytovateľa, potom vygenerujte úryvok HTML+CSS (bez JavaScriptu). Pri viacerých riadkoch je rozbaľovací zoznam poskytovateľov v poradí zoznamu; pri jednom riadku pole portal nie. Skopírujte do svojej stránky.',
			fieldAddressHint:
				'Každý riadok spája aktívneho poskytovateľa s peňaženkou alebo ID klienta. Poradie riadkov určí poradie v rozbaľovačke pri viacerých poskytovateľoch; jeden riadok nepotrebuje portal v embede.',
			sectionNetwork: 'Sieť',
			fieldNetworkId: 'ID siete',
			fieldNetworkIdHint:
				'Voliteľné ID reťazca len ako desiatkové číslice (napr. 137 pre Polygon).',
			paymentVia: 'Platba cez',
			buttonPayment: 'Zaplatiť',
			buttonDonation: 'Darovať',
			buttonPayWithReceiving: 's {currency}',
			addressBookReceiverColumn: 'Core ID / Peňaženka príjemcu / ID'
		}
	}
};

const sk: Translation = deepMergeDict(en as any, skPartial as DeepPartial<Translation>);
export default sk;
