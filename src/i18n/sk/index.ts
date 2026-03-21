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
				'GET /link spracuje adresár (páry providerId:príjemca). Pri jednom páre je portal voliteľný; pri viacerých vyberá portal poskytovateľa. Presmerovanie používa wallet= len s týmto príjmcom plus mena a ďalšie polia—nie celý adresár.',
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
			metaTitle: 'Systémové informácie — CorePay',
			metaDescription:
				'Referencia pre vývojárov CorePay: brána platobných odkazov, REST API, webhooky, podpisy OpenPGP, presmerovanie dát poskytovateľov, register kľúčov, poskytovatelia a podpora.',
			title: 'Systémové informácie',
			lead: 'Technický prehľad tohto nasadenia—verejné trasy, HTTP API, ako sa webhooky podpisujú a kde nájsť kľúče a podporu.',
			toc: 'Na tejto stránke',
			navOverview: 'Prehľad',
			navStack: 'Stack',
			navPublicPages: 'Verejné stránky',
			navLink: 'Platobný odkaz (/link)',
			navGenerator: 'Generátor vloženia',
			navApi: 'REST API',
			navWebhooks: 'Webhooky a podpisy',
			navDataApi: 'Presmerovanie dát poskytovateľa',
			navKeys: 'Register kľúčov',
			navProviders: 'Poskytovatelia',
			navSupport: 'Podpora',
			navEnv: 'Premenné prostredia',
			overviewTitle: 'Prehľad',
			overviewP1:
				'CorePay je lokalita SvelteKit, ktorá posiela platiteľov k nakonfigurovaným poskytovateľom (burzy a podobné integrácie), voliteľne upozorňuje váš server podpísanými webhookmi a poskytuje malé JSON API pre zoznamy a presmerovanie server-server.',
			overviewP2:
				'Integrátori zvyčajne vytvárajú odkazy alebo formuláre na GET /link, používajú GET /api/v1/providers pre zoznamy v UI a overujú telá webhookov pomocou zverejnených verejných kľúčov OpenPGP.',
			stackTitle: 'Stack a konfigurácia',
			stackP1:
				'Aplikácia používa stack MOTA ĐApp (SvelteKit). Lokalizácie a navigácia pochádzajú z konfigurácie webu (napr. vite-plugin-config); platobní poskytovatelia sú v src/data/providers.ts (id, URL, voliteľné dataUrl, refId, pozastavenie, expirácia).',
			stackP2:
				'Spracovateľ platobného odkazu je v src/lib/server/link; podpisovanie a doručovanie webhookov je zdieľané medzi /link a POST /api/v1/data.',
			publicPagesTitle: 'Verejné stránky',
			publicPagesIntro:
				'Používateľské trasy používajú voliteľný prefix [[lang]] pre jazyky iné ako predvolený (predvolená lokalita prefix vynecháva). Technické koncové body ako /link a /api/v1/… nie sú pod jazykovým segmentom.',
			tableColPath: 'Cesta',
			tableColDesc: 'Popis',
			descPathHome: 'Úvodná stránka a vstup na web.',
			descPathGenerator: 'Tvorca statického HTML platobného formulára pre GET /link.',
			descPathInfo: 'Táto technická dokumentačná stránka.',
			descPathProviders: 'Čitateľný adresár poskytovateľov a integrácií.',
			descPathSupport: 'Žiadosti o podporu a voliteľný AI asistent.',
			descPathKeys: 'Index zverejnených overovacích kľúčov.',
			descPathKeysGpg: 'Verejné kľúče OpenPGP na overenie podpisov webhookov.',
			descPathKeysOric: 'Ďalšie typy kľúčov (ak sú nakonfigurované).',
			descPathLink:
				'Serverová brána platobných odkazov (API query string, presmerovanie 302). Bez jazykového prefixu.',
			gatewayTitle: 'Brána platobných odkazov — GET /link',
			gatewayP1:
				'Overí query parametre, rozparsuje address ako páry providerId:príjemca, vyrieši peňaženku pre zvoleného poskytovateľa (portal len ak je viac ako jeden pár), zlúči refId poskytovateľa ak je nastavené, doplní payment-id a odpovie HTTP 302 na platobnú URL s wallet= pre toho príjcu—nie address=.',
			gatewayP2:
				'Povinné: address (kompaktná kniha), network (ID siete malými písmenami). portal (ID poskytovateľa) je povinný, ak address obsahuje viacerých poskytovateľov; voliteľný pri jedinom páre (ak je uvedený, musí sedieť). Voliteľné: lang, currency (malými písmenami; bez nej = natívne aktívum siete v platobnej aplikácii), amount, dl, chain (ID reťazca v desiatkovej sústave), fiat, donate, rc, swap, org (≤25 znakov), item (≤40 znakov), wh, data, photo, item-photo. portal, address a wh sa neposielajú do platobnej aplikácie.',
			gatewayDl:
				'dl: hodnoty ≤400 sa berú ako minúty od teraz; väčšie hodnoty sú Unix termíny (sekundy ak <1e12, inak milisekundy). Po uplynutí termínu sú zamietnuté.',
			generatorTitle: 'Generátor platobného vloženia',
			generatorP1:
				'Stránka /generator vytvorí statický HTML formulár (bez JavaScriptu) s action na /link tejto lokality. Parametre ako pri bráne: network je povinný; currency a chain sú voliteľné (bez currency = natívne aktívum siete); pri nasadení do produkcie použite produkčný origin v úryvku.',
			apiTitle: 'REST API — /api/v1/…',
			apiP1:
				'JSON odpovede. Podporované OPTIONS; odpovede obsahujú CORS hlavičky (napr. Access-Control-Allow-Origin: *) a X-APP-Version. Upravte segment verzie, ak vaše nasadenie používa inú cestu API.',
			apiLiProviders:
				'GET /api/v1/providers — JSON objekt s poľom providers (id, title, url, icon) pre každého aktívneho poskytovateľa (nie pozastavený, nie expirovaný).',
			apiLiData:
				'POST /api/v1/data — JSON objekt v tele; wh (HTTPS URL, povinné) musí mať rovnaký hostname ako dataUrl aktívneho poskytovateľa. wh sa odstráni; zvyšok je kanonický JSON, podpísaný a odoslaný POSTom na wh s X-Signature. Max. telo 64 KiB. Odpoveď: JSON s ok true po naplánovaní doručenia (opakovania: okamžite, +10s, +60s).',
			apiLiHealth:
				'GET /api/v1/health — JSON so status, timestamp, environment a version pre kontroly dostupnosti.',
			apiLiPing:
				'GET /api/v1/ping — jednoduchý JSON so status, message a timestamp.',
			apiLiSupportAi:
				'POST /api/v1/support/ai — podpora len z webu: same-origin voči nakonfigurovanej URL webu; vyžaduje modul support.ai a AI_API_KEY / AI_API_URL na serveri. JSON telo: subject, question, voliteľné coreId (validované ak treba).',
			webhooksTitle: 'Webhooky a X-Signature',
			webhooksP1:
				'Pri volaní /link s wh server po úspešnom presmerovaní odošle kanonický JSON na túto URL s Content-Type application/json. Telo obsahuje paymentId, provider, status ok a časovú pečiatku ISO (pozri príklad nižšie).',
			webhooksP2:
				'Hlavička X-Signature je Base64 odpojený podpis OpenPGP nad presnými UTF-8 bajtmi tela (rovnaké pravidlá kanonického JSON: zoradené kľúče na každej úrovni, bez undefined). Podpisový kľúč: PRIVATE_WEBHOOK_GPG_PRIVATE_KEY a voliteľne PRIVATE_WEBHOOK_GPG_PRIVATE_KEY_PASSPHRASE (ako pri coreport).',
			webhooksP3:
				'Až tri pokusy o doručenie (okamžite, po 10s, po 60s). Podpisy overujte verejnými kľúčmi uvedenými pod /keys (GPG).',
			dataApiTitle: 'Presmerovanie dát poskytovateľa — POST /api/v1/data',
			dataApiP1:
				'Umožňuje backendu poslať ľubovoľný JSON (ako objekt) na HTTPS koncový bod na hostiteľovi poskytovateľa zodpovedajúcom dataUrl. Pole wh sa pred podpisom odstráni; podpísaný payload nikdy neobsahuje wh. Hostname musí presne sedieť (bez obchádzania subdomén).',
			dataApiP2:
				'Ak chýba wh, je neplatná alebo nie je HTTPS, handler odpovie 400 pred podpisom a zaloguje chybu. Bez konfigurácie podpisu: 503 bez odoslania.',
			keyRegistryTitle: 'Register kľúčov — /keys',
			keyRegistryP1:
				'Stránky kľúčov uvádzajú verejný overovací materiál—kľúče OpenPGP pre podpisy webhookov (GPG) a ďalšie typy. Použite na overenie X-Signature na prichádzajúcich HTTP požiadavkách webhookov tohto nasadenia.',
			providersTitle: 'Poskytovatelia — /providers',
			providersP1:
				'Stránka poskytovateľov zobrazuje integrácie zo src/data/providers.ts so štítkami stavu pre pozastavené alebo expirované záznamy. GET /api/v1/providers vracia rovnakú aktívnu podmnožinu ako JSON pre aplikácie.',
			supportTitle: 'Podpora — /support',
			supportP1:
				'Stránka podpory môže podľa konfigurácie modulu ponúkať odpovede s AI a/alebo e-mailové tikety (pozri modules.support v konfigurácii webu). API AI podpory je obmedzené na použitie z prehliadača so zhodným origin podľa konfigurácie.',
			envTitle: 'Serverové prostredie (referencia)',
			envP1:
				'Typické súkromné premenné prostredia pre tento projekt:',
			envLiWebhookKey:
				'PRIVATE_WEBHOOK_GPG_PRIVATE_KEY — súkromný kľúč OpenPGP (armored) na podpisovanie tel webhookov.',
			envLiWebhookPass:
				'PRIVATE_WEBHOOK_GPG_PRIVATE_KEY_PASSPHRASE — voliteľná prístupová fráza pre tento kľúč.',
			envLiAiKey: 'AI_API_KEY, AI_API_URL — keď je POST /api/v1/support/ai zapnutý a nakonfigurovaný.',
			envP2:
				'Verejné premenné PUBLIC_* môžu byť nastavené pre konfiguráciu pri zostavení (napr. PUBLIC_SITE_URL). Presné nastavenie závisí od hostingu a zapnutých funkcií.',
			versionNote:
				'API odpovede môžu obsahovať hlavičku X-APP-Version (z VITE_APP_VERSION pri zostavení).',
			deployNote:
				'Pri integrácii nahraďte príkladové originy a cesty produkčnou URL.'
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
			lead: 'Tieto kľúče slúžia na overenie odpojených podpisov OpenPGP na HTTP požiadavkách webhookov (hlavička X-Signature). Zodpovedajú podpisovému materiálu nakonfigurovanému na tomto nasadení CorePay (pozri README: PRIVATE_WEBHOOK_GPG_PRIVATE_KEY).'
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
			requiredNote:
				'Aspoň jedna adresa poskytovateľa. Sieť je povinná; mena je voliteľná (bez nej platobná aplikácia použije natívne aktívum siete).',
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
