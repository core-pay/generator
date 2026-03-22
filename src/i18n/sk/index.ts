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
			metaTitle: 'Systémové informácie — CorePay',
			metaDescription:
				'Referencia pre vývojárov CorePay: požiadavky na poskytovateľa, presmerovanie dát, generátor vloženia, podpísané webhooky, overenie OpenPGP a REST API.',
			title: 'Systémové informácie',
			lead: 'Technický prehľad tohto nasadenia—požiadavky na poskytovateľa, presmerovanie dát server-server, generátor vloženia, podpisovanie webhookov a JSON API.',
			toc: 'Na tejto stránke',
			navOverview: 'Prehľad',
			navStack: 'Stack',
			navGenerator: 'Generátor vloženia',
			navLinkParams: 'Parametre platobného odkazu',
			navApi: 'REST API',
			navWebhooks: 'Webhooky a podpisy',
			navDataApi: 'Presmerovanie dát poskytovateľa',
			navProviderRequirements: 'Požiadavky na poskytovateľa',
			overviewTitle: 'Prehľad',
			overviewP1:
				'CorePay je lokalita SvelteKit, ktorá posiela platiteľov k nakonfigurovaným poskytovateľom (burzy a podobné integrácie), voliteľne upozorňuje váš server podpísanými webhookmi a poskytuje malé JSON API pre zoznamy a presmerovanie server-server.',
			overviewP2:
				'Integrátori zvyčajne vytvárajú odkazy alebo formuláre na GET /link, používajú GET /api/v1/providers pre zoznamy v UI a overujú telá webhookov pomocou zverejnených verejných kľúčov OpenPGP.',
			stackTitle: 'Stack a konfigurácia',
			stackP1:
				'Aplikácia používa stack MOTA ĐApp (SvelteKit). Lokalizácie a navigácia pochádzajú z konfigurácie webu (napr. vite-plugin-config); platobní poskytovatelia sú v src/data/providers.ts (id, URL, voliteľné dataUrl, refCode, voliteľné remapKeys, pozastavenie, expirácia).',
			stackP2:
				'Spracovateľ platobného odkazu je v src/lib/server/link; podpisovanie a doručovanie webhookov je zdieľané medzi /link a POST /api/v1/data.',
			tableColRequirement: 'Požiadavka',
			tableColDesc: 'Popis',
			generatorTitle: 'Generátor platobného vloženia',
			generatorP1:
				'Stránka /generator vytvorí statický HTML formulár (bez JavaScriptu) s action na /link tejto lokality. Polia zodpovedajú rovnakým pravidlám ako pri platobnom odkaze (mena povinná). Pri nasadení do produkcie použite produkčný origin v úryvku.',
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
			webhooksTitle: 'Webhooky a X-Signature',
			webhooksP1:
				'Pri volaní /link s wh server po úspešnom presmerovaní odošle kanonický JSON na túto URL s Content-Type application/json. Telo obsahuje paymentId, provider, status ok a časovú pečiatku ISO (pozri príklad nižšie).',
			webhooksP2:
				'Hlavička X-Signature je Base64 odpojený podpis OpenPGP nad presnými UTF-8 bajtmi tela (rovnaké pravidlá kanonického JSON: zoradené kľúče na každej úrovni, bez undefined). Súkromné podpisové údaje zostávajú na serveri; overte payloady pomocou zverejnených verejných kľúčov.',
			webhooksP3:
				'Až tri pokusy o doručenie (okamžite, po 10s, po 60s). Podpisy overujte verejnými kľúčmi uvedenými pod /keys (GPG).',
			dataApiTitle: 'Presmerovanie dát poskytovateľa — POST /api/v1/data',
			dataApiP1:
				'Umožňuje backendu poslať ľubovoľný JSON (ako objekt) na HTTPS koncový bod na hostiteľovi poskytovateľa zodpovedajúcom dataUrl. Pole wh sa pred podpisom odstráni; podpísaný payload nikdy neobsahuje wh. Hostname musí presne sedieť (bez obchádzania subdomén).',
			dataApiP2:
				'Ak chýba wh, je neplatná alebo nie je HTTPS, handler odpovie 400 pred podpisom a zaloguje chybu. Bez konfigurácie podpisu: 503 bez odoslania.',
			providerRequirementsTitle: 'Požiadavky na poskytovateľa',
			providerRequirementsIntro:
				'Očakávania voči platobným poskytovateľom pri integrácii s CorePay: poskytnite platobný odkaz, ktorý predvyplní údaje prevodu vo vašom portáli, akceptujte naše platobné ID, potvrďte nám vyrovnanie a dajte nám referenčný kód pre používateľov, ktorých k vám smerujeme.',
			providerRequirementsReqPaymentLink: 'Platobný odkaz',
			providerRequirementsDescPaymentLink:
				'Vytvorte platobný odkaz, ktorého úlohou je predvyplniť informácie o prevode, keď platiteľ otvorí váš portál.',
			providerRequirementsReqPaymentId: 'Premenná platobného ID',
			providerRequirementsDescPaymentId:
				'Integrovať premennú platobného ID, ktorú vám pošleme—používajte ju vo svojom toku a zachovajte ju konzistentne.',
			providerRequirementsReqWebhook: 'Webhook po úspešnom prevode',
			providerRequirementsDescWebhook:
				'Po úspešnom prevode nám poslať webhook s: sumou, menou, časom a rovnakým platobným ID.',
			providerRequirementsReqReferral: 'Referenčný kód',
			providerRequirementsDescReferral:
				'Vytvorte pre nás referenčný kód, aby sa používatelia, ktorých k vám posielame, správne priradili.',
			versionNote:
				'API odpovede môžu obsahovať hlavičku X-APP-Version (z VITE_APP_VERSION pri zostavení).'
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
			fieldDigitize: 'Digitalizovať aktíva',
			fieldDigitizeHint:
				'Ak poskytovateľ nemá zodpovedajúci fiat, povoliť digitálnu alternatívu (napr. USD→USDC, RUB→RUBX). Preferenciu určuje burza alebo vaše nastavenia.',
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
