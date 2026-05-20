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
			failedToCopy: "Nepodarilo sa skopírovať kľúč",
			backToList: "Späť na zoznam"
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
			linkParamsTitle: 'Zloženie platobného odkazu (GET /link)',
			linkParamsIntro1:
				'Tento tok je upravený platobný odkaz: CorePay normalizuje vaše parametre a pošle platiteľa priamo do platobnej aplikácie poskytovateľa. Nie je to isté ako vlastný obchodný alebo marketingový odkaz poskytovateľa—to sú oddelené produkty.',
			linkParamsIntro2:
				'Voláte GET /link na svojej CorePay origin. Brána overí dotaz, vyrieši poskytovateľa a príjemcu a odpovie HTTP 302 na nakonfigurovanú platobnú URL poskytovateľa (paymentUrl alebo url v providers.ts). Ak je nastavené wh, CorePay overí wh a voliteľné data, uloží ich v D1 pod novým payment-id a na presmerovaciu URL nikdy nedá wh ani data.',
			linkParamsIntro3:
				'Generátor vloženia používa názvy parametrov z prvej tabuľky. Oranžový náhľad otvorí aktuálne hodnoty na novej karte. Kompaktná adresa (a prípadný interný výber portálu pri vloženiach s viacerými poskytovateľmi) existuje len pri požiadavke na CorePay. Pri GET /link môžete použiť parameter provider ako synonymum pre portal; ani jeden sa neposiela do platobnej aplikácie. Na URL poskytovateľa address znamená jedno id príjemcu (vyriešeného)—nie kompaktnú knihu oddelenú čiarkami.',
			linkParamsInboundTitle: 'Parametre požiadavky GET /link na CorePay',
			linkTableColParameter: 'Parameter',
			linkTableColReq: 'Povinné / voliteľné',
			linkTableColDesc: 'Popis',
			linkReqBadgeRequired: 'Povinné',
			linkReqBadgeOptional: 'Voliteľné',
			linkParamDescAddress:
				'Povinné len pri GET /link: kompaktná kniha oddelená čiarkami providerId:príjemca. CorePay ju vyrieši na jedného poskytovateľa a jedno id príjemcu. Pri presmerovaní sa toto id pošle ako jedna hodnota address= (nie celý reťazec knihy). Každé id poskytovateľa musí byť tu registrované a aktívne.',
			linkParamDescCurrency:
				'Kód prijímaného aktíva (serverom na malé písmená). Len písmená, číslice, „.“ , „_“ a „-“.',
			linkParamDescPortal:
				'Keď <code>address</code> obsahuje viac párov <code>providerId:príjemca</code>, povinné: toto id poskytovateľa vyberie riadok príjemcu. Pri jednom páre voliteľné (ak je uvedené, musí sedieť). Len CorePay; nie na presmerovaní.',
			linkParamDescProvider:
				'Synonymum pre <code>portal</code> (rovnaké pravidlá). Na požiadavku len jedno z <code>portal</code> alebo <code>provider</code>. Len CorePay; nikdy sa neposiela do platobnej aplikácie.',
			linkParamDescLang:
				'Jazyk UI / platobnej aplikácie; musí byť locale povolená na tomto webe. Vynechaním predvolené en.',
			linkParamDescAmount:
				'Voliteľná kladná desatinná suma poslaná do platobnej aplikácie.',
			linkParamDescDigitize:
				'Voliteľné. Pri <code>true</code>, <code>1</code> alebo <code>yes</code> sa prepošle ako <code>digitize=true</code>, aby poskytovateľ mohol ponúknuť digitalizované alternatívy (USDX, USDC, RUBX, …), keď príslušný fiat nie je k dispozícii. Preferenciu určuje burza alebo vaše nastavenia. Pri <code>false</code>, <code>0</code>, <code>no</code> alebo ak chýba, parameter sa neposiela—poskytovatelia absenciu berú ako false.',
			linkParamDescDonate:
				'Pošlite donate=1 na označenie darovacieho toku, ak to poskytovateľ podporuje.',
			linkParamDescRc:
				'Voliteľný opakujúci sa vzor (napr. d, m, 3d, 2w) overený bránou.',
			linkParamDescFiat:
				'Voliteľný ticker fiat kotácie (pri preposlaní na malé písmená).',
			linkParamDescDl:
				'Voliteľný termín: hodnoty ≤400 = minúty od teraz; väčšie = Unix čas (sekundy ak &lt;1e12, inak ms). Minulosť sa odmietne.',
			linkParamDescSwap:
				'Voliteľná nápoveda doručenej meny pre platobnú aplikáciu.',
			linkParamDescOrg:
				'Voliteľný názov organizácie, najviac 25 znakov Unicode.',
			linkParamDescItem:
				'Voliteľný názov položky alebo účelu, najviac 40 znakov Unicode.',
			linkParamDescPhoto:
				'Voliteľná URL obrázka obchodníka (https, ipfs alebo http na localhost). Ak aplikácia akceptuje len https, nahraďte <code>ipfs://</code> bránou <code>https://ipf.sk/</code> v rovnakom rozložení ciest (napr. <code>ipfs://bafy…/file</code> → <code>https://ipf.sk/ipfs/bafy…/file</code>).',
			linkParamDescItemPhoto:
				'Voliteľná URL obrázka položky (rovnaké pravidlá ako photo), vrátane prepisu <code>ipfs://</code> na <code>https://ipf.sk/</code> pri potrebe https.',
			linkParamDescWh:
				'Voliteľná URL webhooku (iba https). Ak je nastavená, CorePay ju overí, uloží v D1 s vygenerovaným payment-id a nepripojí ju k presmerovaniu na poskytovateľa. Doručenie nasleduje, keď váš backend odošle údaje platby POSTom na /api/v1/data.',
			linkParamDescData:
				'Voliteľný JSON objekt (URL-kódovaný); povolené len ak je wh. Pred uložením sa kanonizuje (zoradené kľúče, minifikované). Neposiela sa na platobnú URL poskytovateľa. Ak je prítomné, na odchádzajúcom webhooku je <code>customData</code>.',
			linkParamsOutboundTitle: 'Čo dostane platobná URL koncového poskytovateľa',
			linkParamsOutboundIntro:
				'Prehliadač sleduje presmerovanie na skutočný vstup platby poskytovateľa—prostredie, kde platiteľ dokončí prevod. CorePay posiela address= (vyriešené id príjemcu), currency= (malé písmená) a payment-id (nové pri každom presmerovaní). ref-code je zahrnuté, ak providers.ts nastaví refCode. lang= je zahrnuté, ak vyriešený jazyk UI nie je angličtina; pre angličtinu sa vynechá. Každý voliteľný riadok nižšie sa pošle len ak je na GET /link prítomný a platný. Parametre data a wh sa poskytovateľovi nikdy neposielajú. Kompaktná kniha, portal a provider sa na tejto URL neobjavia.',
			linkParamsOutboundRemapNote:
				'Voliteľné remapKeys na poskytovateľa v providers.ts premenúvajú predvolené dotazové kľúče (napr. ref-code → affiliate, payment-id → txn, amount → amt) pre platobnú aplikáciu tohto poskytovateľa. Kľúče v mape sú kanonické názvy CorePay; vynechané zostanú predvolené. Rovnako pre každý voliteľný preposielaný parameter v tabuľke.',
			linkOutDescAddress:
				'Jedno id príjemcu: príjemca z vašej knihy pre zvoleného poskytovateľa (hodnota za providerId: v tom riadku). Názov address zodpovedá GET /link, tu je to jedno id, nie kniha oddelená čiarkami. Platobná aplikácia ho číta z query parametra address.',
			linkOutDescCurrency: 'Mena z požiadavky na malé písmená.',
			linkOutDescLang:
				'Vynechané, ak je jazyk platby angličtina (predvolené). Ako lang= ak sa požiadavka vyrieši na neanglickú locale povolenú na tomto webe.',
			linkOutDescRefCode:
				'Voliteľné, ak je v providers.ts pre tohto poskytovateľa refCode; posiela sa ako ref-code, pokiaľ remapKeys nepremenuje.',
			linkOutDescPaymentId:
				'Povinné. CorePay vygeneruje pre toto presmerovanie: UUID v4 bez pomlčiek, hex na malé písmená (napr. a1b2c3d4e5f6789012345678abcdef). Použite vo webhookoch a zúčtovaní; remapKeys môže premenovať kľúč dotazu.',
			linkOutDescAmount:
				'Voliteľné. Zahrnuté ak odoslané na GET /link a platné: kladná desatinná suma. remapKeys môže premenovať kľúč dotazu.',
			linkOutDescDigitize:
				'Voliteľné. Len ak GET /link pošle pravdivé <code>digitize</code> (<code>true</code>, <code>1</code> alebo <code>yes</code>); hodnota <code>true</code>. Vynechané pri false alebo ak chýba na bráne. remapKeys môže premenovať kľúč dotazu.',
			linkOutDescDl:
				'Voliteľné. Zahrnuté ak odoslané na GET /link a platné: termín (≤400 = minúty od teraz; väčšie = Unix v sekundách ak &lt;1e12, inak ms). Minulosť brána odmietne.',
			linkOutDescFiat:
				'Voliteľné. Zahrnuté ak odoslané na GET /link; hodnota na odchádzajúcej URL na malé písmená.',
			linkOutDescDonate:
				'Voliteľné. Zahrnuté pri donate=1 alebo true na GET /link.',
			linkOutDescRc:
				'Voliteľné. Zahrnuté ak odoslané na GET /link a platný opakujúci sa vzor (napr. d, m, 3d, 2w), malé písmená.',
			linkOutDescSwap:
				'Voliteľné. Zahrnuté ak odoslané na GET /link (nápoveda doručenej meny pre platobnú aplikáciu).',
			linkOutDescOrg:
				'Voliteľné. Zahrnuté ak odoslané na GET /link a platné: názov organizácie, najviac 25 znakov Unicode.',
			linkOutDescItem:
				'Voliteľné. Zahrnuté ak odoslané na GET /link a platné: názov položky alebo účelu, najviac 40 znakov Unicode.',
			linkOutDescPhoto:
				'Voliteľné. Zahrnuté ak odoslané na GET /link a platné: URL obrázka obchodníka (https, ipfs alebo http na localhost). Pre UI len https prepíšte <code>ipfs://</code> na <code>https://ipf.sk/</code> so zodpovedajúcou cestou (napr. cez <code>/ipfs/…</code>).',
			linkOutDescItemPhoto:
				'Voliteľné. Zahrnuté ak odoslané na GET /link a platné: URL obrázka položky (rovnaké pravidlá ako photo), vrátane <code>ipfs://</code> → <code>https://ipf.sk/</code> podľa potreby.',
			linkExampleInboundTitle: 'Príklad GET /link (brána CorePay)',
			linkExampleInboundNote:
				'Najprv zasiahne vaše nasadenie CorePay. Potom sa platiteľ presmeruje na vlastný host a cestu poskytovateľa.',
			linkExampleOutboundTitle: 'Príklad URL u poskytovateľa (ilustrácia)',
			linkParamsProviderCustomizationNote:
				'Prehliadač platiteľa načíta túto URL u koncového poskytovateľa. Ak už závisíte na inom rozložení platobného odkazu alebo poskytovateľ dokumentuje len pevný formát, kontaktujte nás kvôli prispôsobeniu.',
			apiTitle: 'REST API — /api/v1/…',
			apiP1:
				'JSON odpovede. Podporované OPTIONS; odpovede obsahujú CORS hlavičky (napr. Access-Control-Allow-Origin: *) a X-APP-Version. Upravte segment verzie, ak vaše nasadenie používa inú cestu API.',
			apiLiProviders:
				'GET /api/v1/providers — JSON objekt s poľom providers (id, title, url, icon) pre každého aktívneho poskytovateľa (nie pozastavený, nie expirovaný).',
			apiLiData:
				'POST /api/v1/data — backend poskytovateľa hlási platbu: striktný JSON s povinnými paymentId, amount, currency, status (sent alebo completed), addressTo, addressFrom a voliteľným booleovským <code>swap</code>. CorePay vyhľadá payment-id v D1; ak chýba, HTTP 200 s telom JSON {{ "status": "ok", "wh": "notFound" }}. Ak existuje, zostaví kanonický JSON (plus voliteľné <code>customData</code> z odkazu), podpíše ho, odošle POST na uloženú wh s X-Signature, až tri opakovania, potom HTTP 200 s {{ "status": "ok", "wh": "found", "delivered": &lt;boolean&gt; }}. Max. telo 64 KiB.',
			apiLiHealth:
				'GET /api/v1/health — JSON so status, timestamp, environment a version pre kontroly dostupnosti.',
			apiLiPing:
				'GET /api/v1/ping — jednoduchý JSON so status, message a timestamp.',
			webhooksTitle: 'Webhooky a X-Signature',
			webhooksP1:
				'Keď platiteľ otvorí GET /link s wh, CorePay uloží URL webhooku a voliteľné data v D1 pod vygenerované payment-id a presmeruje prehliadač k poskytovateľovi. Pri presmerovaní sa na váš server neodošle žiadny POST.',
			webhooksP2:
				'Backend poskytovateľa volá <code>POST /api/v1/data</code> s povinnými kľúčmi v tabuľke nižšie a môže pridať voliteľné <code>swap</code> (boolean)—neznáme kľúče vrátia 400. CorePay ich zlúči s voliteľným <code>customData</code> z odkazu, kanonizuje celý objekt (zoradené kľúče, minifikované), podpíše ho a <code>POST</code>ne na zaregistrovanú <code>wh</code> s <code>Content-Type: application/json</code>.',
			webhooksTableTitle: 'JSON telo odoslané POSTom na vašu URL webhooku',
			webhooksTableColKey: 'JSON kľúč',
			webhooksBodyDescPaymentId:
				'Rovnaká hodnota ako <code>payment-id</code> v platobnom odkaze: UUID v4 bez pomlčiek, 32 hex znakov malými písmenami. Na zúčtovanie.',
			webhooksBodyDescAmount:
				'Desatinná suma ako reťazec (napr. <code>\"100\"</code> alebo <code>\"3.14\"</code>) alebo JSON číslo; v odchádzajúcom tele normalizované na desatinný reťazec. Keď je <code>swap</code> <code>true</code>, ide o sumu v doručenej (po-swape) mene.',
			webhooksBodyDescCurrency:
				'Kód aktíva; CorePay na malé písmená. Len písmená, číslice, „.“ , „_“ a „-“. Keď je <code>swap</code> <code>true</code>, ide o aktíva doručené po swape poskytovateľa.',
			webhooksBodyDescSwap:
				'Voliteľný boolean z <code>POST /api/v1/data</code> poskytovateľa. <code>true</code> znamená, že poskytovateľ zamieňal na iné aktívum, než pôvodne žiadal platiteľ; vtedy sú <code>amount</code> a <code>currency</code> skutočné hodnoty po swape. Vynechať alebo <code>false</code>, ak swap nebol.',
			webhooksBodyDescStatus:
				'<code>sent</code> — používateľ odoslal alebo odovzdal prevod na burze (prebieha). <code>completed</code> — poskytovateľ hlási pripísanie prostriedkov na účet obchodníka.',
			webhooksBodyDescAddressTo:
				'Identifikátor strany príjemcu (napr. účet obchodníka alebo id vkladu) podľa hlásenia poskytovateľa.',
			webhooksBodyDescAddressFrom:
				'Identifikátor strany odosielateľa (napr. peňaženka používateľa alebo id účtu na burze) podľa hlásenia poskytovateľa.',
			webhooksBodyDescCustomData:
				'Prítomné len ak GET /link platiteľa obsahoval platné <code>data</code>. Kanonický JSON objekt z odkazu (zoradené kľúče, minifikované pri uložení); celé telo webhooku sa pri odoslaní znova kanonizuje.',
			webhooksP3:
				'Hlavička <code>X-Signature</code>: Base64 odpojený podpis OpenPGP nad presnými UTF-8 bajtmi JSON tela.',
			webhooksP4:
				'Doručenie používa až tri pokusy (okamžite, potom po 10 s, potom po 60 s). Podpisy overujte verejnými kľúčmi pod /keys (GPG).',
			webhooksExampleTitle:
				'Príklad JSON tela POST, ktoré váš webhook prijme (customData len ak odkaz platiteľa obsahoval data):',
			dataApiTitle: 'Presmerovanie dát poskytovateľa — POST /api/v1/data',
			dataApiP1:
				'Volajú ho servery poskytovateľa (nie prehliadač platiteľa). Telo musí byť JSON objekt len s povinnými kľúčmi webhooku z tabuľky vyššie, voliteľné <code>swap</code> (boolean) a bez <code>customData</code> ani <code>wh</code>—cieľová URL bola nastavená pri pôvodnom GET /link.',
			dataApiP2:
				'Ak pre paymentId neexistuje riadok, odpoveď je stále HTTP 200 s <code>{{ "status": "ok", "wh": "notFound" }}</code>. Ak existuje, CorePay podpíše a odošle POST na zaregistrovanú wh; odpoveď je <code>{{ "status": "ok", "wh": "found", "delivered": &lt;boolean&gt; }}</code> po dokončení pokusov. Ak nie je nakonfigurované podpisovanie, chýba env DB_BINDING_NAME alebo D1 nie je dostupné, môžete dostať 503.',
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
				'Keď poznáte stav platby, odošlite JSON na naše /api/v1/data s paymentId, amount, currency, status (sent alebo completed), addressTo a addressFrom (a voliteľný boolean swap, ak ste zmenili aktívum), aby sme mohli doručiť podpísaný webhook na zaregistrovanú URL obchodníka.',
			providerRequirementsReqReferral: 'Referenčný kód',
			providerRequirementsDescReferral:
				'Vytvorte pre nás referenčný kód, aby sa používatelia, ktorých k vám posielame, správne priradili.',
			providerSignatureTitle: 'Podpísaný callback poskytovateľa',
			providerSignatureBody:
				'Ak má vybraný poskytovateľ v <code>src/data/providers.ts</code> nakonfigurovanú JWKS URL, <code>POST /api/v1/data</code> musí obsahovať detached compact JWS v <code>X-Signature</code> nad presným UTF-8 telom požiadavky. CorePay určí poskytovateľa zo uloženej <code>paymentId</code>, načíta jeho <code>jwks.json</code> a vráti <code>401</code>, ak podpis chýba, je poškodený alebo bol vytvorený nesprávnym kľúčom.',
			jwksTitle: 'Vygenerovanie Ed25519 kľúčov a JWKS',
			jwksStep1:
				'Vygenerujte pár kľúčov Ed25519 a súkromný JWK uchovávajte iba na svojom serveri.',
			jwksStep2:
				'Priraďte stabilné <code>kid</code>, napríklad <code>signing-key-01</code>.',
			jwksStep3:
				'Zverejnite iba verejnú časť na HTTPS adrese ako <code>https://your-domain/.well-known/jwks.json</code>.',
			jwksStep4:
				'Presné UTF-8 JSON telo <code>POST /api/v1/data</code> podpíšte ako detached compact JWS s <code>alg=EdDSA</code> a <code>b64=false</code> a pošlite ho v <code>X-Signature</code>.',
			jwksStep5:
				'Nastavte <code>keyFile</code> na URL vášho JWKS a voliteľne <code>keyId</code> v <code>src/data/providers.ts</code>, aby CorePay mohol callback overiť.',
			jwksPrivateLabel: 'Súkromný JWK uložený na backend-e poskytovateľa',
			jwksPublicLabel:
				'Verejný JWKS zverejnený na <code>/.well-known/jwks.json</code>',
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
				webhookUrlScheme: 'URL webhooku musí používať iba https.',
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
