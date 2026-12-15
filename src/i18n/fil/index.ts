import type { Translation } from '../i18n-types';
import type { DeepPartial } from '#lib/helpers/i18n.js';
import { deepMergeDict } from '#lib/helpers/i18n.js';
import en from '../en/index';

const filPartial: DeepPartial<Translation> = {
	language: {
		name: 'Filipino',
		fullName: 'Filipino',
		descriptiveName: 'Filipino',
		code: 'fil',
		icon: '🇵🇭'
	},
	navbar: {
		home: 'Home',
		generator: 'Generator',
		info: 'Impormasyon',
		providers: 'Mga provider',
		support: 'Suporta'
	},
	common: {
		online: 'Online',
		offline: 'Offline'
	},
	footer: {
		ecosystem: 'Ecosystem',
		developers: 'Mga developer',
		contact: 'Kontak',
		generator: 'Generator',
		info: 'Impormasyon',
		github: 'GitHub',
		payto: 'PayTo',
		providers: 'Mga provider',
		support: 'Suporta',
		coretalk: 'CoreTalk',
		termsOfService: 'Mga tuntunin ng serbisyo',
		privacyPolicy: 'Patakaran sa privacy',
		keyRegistry: 'Talaan ng susi',
		poweredBy: 'Pinapagana ng MOTA'
	},
	modules: {
		support: {
			title: 'Suporta',
			supportType: 'Uri ng suporta',
			askAI: 'Magtanong sa AI',
			createTicket: 'Gumawa ng ticket',
			subject: 'Paksa',
			question: 'Tanong',
			coreId: 'Core ID',
			followUpQuestion: 'Karagdagang tanong',
			askYourQuestion: 'Ilagay ang tanong mo…',
			send: 'Ipadala',
			processing: 'Pinoproseso…',
			sendTicketByEmail: 'Ipadala ang ticket sa email',
			aiResponse: 'Sagot ng AI',
			errors: {
				pleaseEnterYourQuestion: 'Pakilagay ang tanong mo',
				aiServiceNotAvailable: 'Hindi available ang AI service',
				supportEmailNotConfigured: 'Hindi naka-configure ang support email',
				anErrorOccurredWhileAskingAI: 'Nagkaroon ng error habang nagtatanong sa AI',
				failedToGetAIResponse: 'Hindi nakuha ang sagot ng AI',
				supportIsNotAvailable: 'Hindi available ang suporta',
				coreIdError: 'Maglagay ng valid na Core ID'
			},
			subjects: {
				general: 'Pangkalahatang tanong',
				account: 'Tanong sa account',
				technical: 'Teknikal na tanong',
				providerListing: 'Paglilista ng provider',
				other: 'Iba pa'
			}
		},
		keyRegistry: {
			keyRegistry: 'Talaan ng susi',
			welcome: 'Maligayang pagdating sa Talaan ng Susi. Dito mo makikita ang lahat ng uri ng mga susi para sa aming mga serbisyo.',
			keyTypes: 'Mga uri ng susi',
			keyTypeRegistry: 'Talaan ng mga susi ng {key}',
			welcomeTypeRegistry: 'Talaan para sa mga susi ng {key}. Dito mo makikita ang lahat ng susing ginagamit sa aming mga serbisyo.',
			keyTypeInfo: 'Mga uri ng susi',
			publicKeyFor: 'Pampublikong susi para sa {keyName}',
			keyId: 'ID ng susi: {keyId}',
			copyKey: 'Kopyahin ang susi',
			downloadKey: 'I-download ang {keyName}',
			viewOnKeyServer: 'Tingnan sa key server',
			copiedToClipboard: 'Nakopya ang susi sa clipboard',
			failedToCopy: 'Hindi makopya ang susi',
			backToList: 'Bumalik sa listahan'
		}
	},
	content: {
		homePage: {
			metaTitle: 'CorePay — Decentralized global payment links',
			metaDescription:
				'Gumawa ng mga payment link at static HTML embed para sa decentralized global payments sa isang click.',
			heroTitle: 'CorePay',
			heroTagline: 'Decentralized global payment links at static HTML embeds para sa kahit anong website.',
			heroLead:
				'Gumawa ng one-click payment links, kopyahin ang no-JavaScript HTML embed, at hayaang magbayad ang customers gamit ang supported providers sa buong mundo.',
			ctaBuildEmbed: 'Gumawa ng payment embed',
			ctaSystemInfo: 'Impormasyon ng system',
			ctaProviders: 'Mga provider',
			ctaSupport: 'Suporta',
			ctaKeyRegistry: 'Talaan ng susi',
			topicsTitle: 'Mga puwede mong gawin dito',
			topicGatewayTitle: 'Gateway ng payment link',
			topicGatewayBody:
				'Sinusuri ng GET /link ang address book (mga pares na providerId:receiver). Kapag isang pares lang, opsyonal ang portal o provider; kapag marami, portal o provider ang pumipili ng provider. Gumagamit ang redirect ng address= kasama ang iisang payee id na iyon, currency, at iba pang field—hindi ang compact book string. Hindi kailanman ipinapasa ang portal at provider.',
			topicGeneratorTitle: 'Generator ng payment embed',
			topicGeneratorBody:
				'Gumagawa ito ng simpleng HTML+CSS form (walang JavaScript) na nagsa-submit sa /link ng site na ito gamit ang parehong field ng gateway. Kapag maraming address row, nagdadagdag ito ng provider selector; kapag iisa lang, wala.',
			topicApiTitle: 'REST API',
			topicApiBody:
				'GET /api/v1/providers para sa mga aktibong integration; GET health at ping para sa operations; POST /api/v1/data mula sa backend ng provider para ma-trigger ang signed delivery sa webhook URL na naka-store kasama ng payment-id.',
			topicWebhooksTitle: 'Pinirmahang webhook',
			topicWebhooksBody:
				'Maaaring magrehistro ang mga merchant ng wh sa GET /link; pagkatapos mong i-POST ang payment fields sa /api/v1/data, nagpapadala ang CorePay ng canonical minified JSON na may X-Signature (detached compact JWS, EdDSA). I-verify gamit ang /.well-known/jwks.json.',
			topicKeysTitle: 'Mga susi sa paglagda ng webhook',
			topicKeysBody:
				'Mga Ed25519 public key sa anyong JWKS sa /.well-known/jwks.json para sa mga auditor at integrator na nagbe-verify ng papalabas na webhook signatures mula sa CorePay instance na ito.',
			topicProvidersTitle: 'Direktoryo ng provider',
			topicProvidersBody:
				'I-browse ang mga suportadong exchange at app, outbound URL, at status. Ang JSON listing para sa sarili mong UI ay galing sa providers API.',
			multiProviderTitle: 'Suporta sa maraming provider',
			multiProviderBody:
				'Native na suportado ang maraming payment provider. Pinipili ng mga end user kung saan sila magbabayad gamit ang drop-down sa mga shareable /link URL, sa static HTML embed mula sa generator, o sa sarili mong checkout gamit ang providers API. Iniuugnay ng bawat entry ang provider sa receiving wallet o client id para manatiling pare-pareho ang redirects, referrals, at webhooks.',
			ctaProviderList: 'Listahan ng provider',
			ctaBecomeProvider: 'Maging bagong provider',
			integrationCtaTitle: 'Magsimulang tumanggap ng bayad',
			integrationCtaBody:
				'Handa ka na bang tumanggap ng bayad sa iyong site? Buksan ang embed generator, idagdag ang iyong receiving addresses bawat provider, itakda ang currency, pagkatapos ay kopyahin ang static HTML form at simulan ang iyong integration.',
			integrationCtaGenerateNow: 'Gumawa ngayon'
		},
		providersPage: {
			metaTitle: 'Mga provider — CorePay',
			metaDescription: 'Lahat ng provider at integration na suportado ng CorePay.',
			title: 'Mga provider',
			lead: 'Lahat ng provider at integration na suportado ng CorePay.',
			listAriaLabel: 'Listahan ng provider',
			ctaTitle: 'Maging provider ng CorePay',
			ctaText: 'Wala pa sa listahan? Patuloy naming pinalalawak ang ecosystem. Makipag-ugnayan at rerepasuhin namin ang iyong aplikasyon bilang provider.',
			ctaButton: 'Mag-apply',
			badgeSuspended: 'Suspendido',
			badgeExpired: 'Paso',
			providers: {
				ping: {
					description: '🇨🇭 Swiss-based hybrid exchange para sa cryptocurrency at mga digitized asset.'
				}
			}
		},
		supportPage: {
			metaTitle: 'Suporta — CorePay',
			metaDescription: 'Humingi ng tulong sa CorePay—magtanong sa AI o magpadala ng support request sa email.'
		},
		keysPage: {
			metaTitle: 'Talaan ng susi — CorePay',
			metaDescription: 'Mga signing key na nasa JWKS style para i-verify ang mga webhook signature ng CorePay.',
			lead: 'Gamitin ang /.well-known/jwks.json para i-verify ang detached compact JWS sa mga HTTP request ng webhook.'
		},
		generatorPage: {
			metaTitle: 'Payment embed — CorePay',
			title: 'Generator ng payment embed',
			lead: 'Punan ang parehong mga parameter ng /link gateway, magdagdag ng kahit isang receiving address bawat provider, at gumawa ng static na HTML+CSS snippet.',
			sectionEmbed: 'Mga setting ng embed',
			fieldLanguage: 'Wika',
			sectionForm: 'Mga parameter',
			sectionPreview: 'Preview',
			sectionSnippet: 'Embed code',
			generate: 'Gumawa ng HTML',
			copy: 'Kopyahin ang HTML',
			copied: 'Nakopya',
			copyFailed: 'Hindi makopya sa clipboard.',
			paymentVia: 'Magbayad sa pamamagitan ng',
			buttonPayment: 'Magbayad',
			buttonDonation: 'Mag-donate',
			buttonPayWithReceiving: 'gamit ang {currency}',
			fieldAddress: 'Mga receiving address',
			fieldAddressHint:
				'Bawat row ay nag-uugnay ng isang aktibong provider sa receiving wallet o client ID. Ayusin ang pagkakasunod-sunod ng mga row para sa dropdown kapag marami kang provider; kapag isang row lang, walang portal field sa embed.',
			addressBookPickProvider: 'Provider',
			addressBookReceiverPlaceholder: 'CB…',
			addressBookReceiverColumn: 'Core ID / ID',
			addressBookProviderColumn: 'Provider',
			addressBookAdd: 'Idagdag',
			addressBookMoveUp: 'Ilipat pataas',
			addressBookMoveDown: 'Ilipat pababa',
			addressBookDelete: 'Alisin',
			addressBookEmpty: 'Wala pang address—pumili ng provider, ilagay ang receiver, at pagkatapos ay idagdag.',
			fieldCurrency: 'Asset',
			fieldAmount: 'Halaga',
			fieldDigitize: 'I-digitize ang mga asset',
			fieldDigitizeHint:
				'Kung hindi maialok ng provider ang hinihinging fiat currency, payagan ang digital na alternatibo. Ang provider o ang mga setting ng user ang magtatakda kung alin ang uunahin.',
			fieldDl: 'Deadline',
			fieldDlHint: '≤400 = minuto mula sa pagbabayad; mas mataas = Unix timestamp (segundo kung <1e12, kung hindi ms).',
			fieldFiat: 'Fiat quote',
			fieldSwap: 'Swap (delivered currency)',
			fieldOrg: 'Organisasyon (≤25 character)',
			fieldItem: 'Item / layunin (≤40 character)',
			fieldDataJson: 'Karagdagang data (JSON object, ≤250 canonical character)',
			fieldPhoto: 'URL ng larawan ng merchant',
			fieldItemPhoto: 'URL ng larawan ng item',
			fieldWh: 'Webhook URL',
			fieldWhHintBefore:
				'Nilalagdaan ang bawat delivery gamit ang JOSE EdDSA (HTTP header X-Signature: detached compact JWS sa raw JSON body). I-verify gamit ang ',
			fieldWhSigningKeysLink: 'jwks.json',
			fieldWhHintAfter: ' (issuer at Ed25519 keys sa JWKS form).',
			optionalLegend: 'Mga opsyonal na field',
			sectionAdvancedSettings: 'Advanced na settings',
			fieldDonate: 'Donasyon',
			fieldRc: 'Paulit-ulit',
			fieldRcHint: 'Iwanang blangko ang numero para umulit kada period (hal. araw-araw).',
			rcPeriodNone: 'Wala',
			rcPeriodDay: 'Araw',
			rcPeriodMonth: 'Buwan',
			rcPeriodWeek: 'Linggo',
			rcPeriodYear: 'Taon',
			requiredNote: 'Magdagdag ng kahit isang provider address. Kinakailangan ang asset.',
			snippetEmpty: 'Patakbuhin ang “Gumawa ng HTML” para malikha ang embed code.'
		},
		infoPage: {
			metaTitle: 'Impormasyon ng system — CorePay',
			metaDescription:
				'Developer reference para sa CorePay: mga requirement ng provider, relay ng provider data, payment embed generator, mga pinirmahang webhook, JOSE (EdDSA) verification, at REST API.',
			title: 'Impormasyon ng system',
			lead: 'Teknikal na pangkalahatang-ideya ng deployment na ito — mga requirement ng provider, server-to-server relay, embed generator, webhook signing, at JSON API.',
			toc: 'Sa pahinang ito',
			navOverview: 'Pangkalahatang-ideya',
			navStack: 'Stack',
			navGenerator: 'Generator',
			navLinkParams: 'Mga parameter ng payment link',
			navApi: 'REST API',
			navWebhooks: 'Mga webhook at lagda',
			navDataApi: 'Relay ng provider data',
			navProviderRequirements: 'Mga requirement ng provider',
			overviewTitle: 'Pangkalahatang-ideya',
			overviewP1:
				'Ang CorePay ay isang SvelteKit site na nagpapadala ng mga nagbabayad sa mga naka-configure na provider (mga exchange at kahalintulad na integration), kayang magrehistro ng isang pinirmahang webhook sa bawat payment link (nakaimbak hanggang kumpirmahin ng provider), at may maliliit na JSON API para sa mga listing at server-to-server relay.',
			overviewP2:
				'Karaniwang gumagawa ang mga integrator ng mga link o form na tumatama sa GET /link, gumagamit ng GET /api/v1/providers para sa mga UI list, at nagve-verify ng mga webhook body gamit ang /.well-known/jwks.json.',
			stackTitle: 'Stack at configuration',
			stackP1:
				'Ginagamit ng app ang MOTA ĐApp stack (SvelteKit). Ang mga locale at navigation ay mula sa site config (hal. vite-plugin-config); ang mga payment provider ay dine-define sa src/data/providers.ts (ids, URLs, optional na dataUrl, optional na refCode, optional na remapKeys, suspension, expiration).',
			stackP2:
				'Ang payment link handler ay nasa src/lib/server/link; ang optional na wh + data sa GET /link ay naiipon sa Cloudflare D1 gamit ang Workers binding na pinangalanan ng env DB_BINDING_NAME. I-apply ang SQL mula sa _migrations/ sa database na iyon. Ang POST /api/v1/data mula sa provider ang bumubuo sa pinirmahang webhook body at naghahatid nito sa naka-store na URL.',
			tableColRequirement: 'Requirement',
			tableColDesc: 'Paglalarawan',
			generatorTitle: 'Generator ng payment embed',
			generatorP1:
				'Ang pahinang /generator ay puwedeng gumawa ng native HTML embed (static form na walang JavaScript) o Widget embed na nilo-load mula sa /widget gamit ang data-* attributes. Parehong sinusunod ng dalawang mode ang mga patakaran ng /link gateway (required ang currency), at kinukuha ng widget ang rendered HTML mula sa versioned API.',
			linkParamsTitle: 'Pagbuo ng payment link (GET /link)',
			linkParamsIntro1:
				'Ang flow na ito ay isang nilinis na payment link: ni-no-normalize ng CorePay ang mga parameter mo at ipinapasa ang nagbabayad diretso sa payment app ng provider. Hindi ito kapareho ng sariling merchant o marketing link ng provider; magkahiwalay na produkto ang mga iyon.',
			linkParamsIntro2:
				'Tatawag ka ng GET /link sa iyong CorePay origin. Vina-validate ng gateway ang query, nireresolba ang provider at payee, saka tumutugon ng HTTP 302 papunta sa naka-configure na payment URL ng provider (paymentUrl o url sa providers.ts). Kapag naka-set ang wh, vini-validate ng CorePay ito at ang optional na data, iniimbak ang mga iyon sa D1 gamit ang bagong payment-id, at hindi kailanman isinasama ang wh o data sa redirect URL.',
			linkParamsIntro3:
				'Ginagamit ng embed generator ang mga pangalan ng parameter sa unang table. Binubuksan ng orange na preview ang kasalukuyang mga value sa bagong tab. Ang compact address book (at anumang internal portal selector sa multi-provider embeds) ay umiiral lang sa CorePay request. Sa GET /link puwede mong gamitin ang parameter na provider bilang kasingkahulugan ng portal; hindi ipinapasa ang alinman sa payment app. Sa provider URL, ang parehong pangalan na address ay nangangahulugang iisang payee id (ang resolved receiver), hindi ang comma-separated na book.',
			linkParamsInboundTitle: 'Mga parameter sa request na CorePay /link',
			linkTableColParameter: 'Parameter',
			linkTableColReq: 'Required / optional',
			linkTableColDesc: 'Paglalarawan',
			linkReqBadgeRequired: 'Required',
			linkReqBadgeOptional: 'Optional',
			linkParamDescAddress:
				'Required lamang sa GET /link: comma-separated na providerId:receiver compact book. Nireresolba ito ng CorePay sa isang provider at isang payee id. Sa redirect, ang id na iyon ay ipinapadala bilang iisang address= query value (hindi ang buong string ng book). Kailangang rehistrado at active ang bawat provider id dito.',
			linkParamDescCurrency:
				'Code ng natatanggap na asset (ginagawang lowercase ng server). Mga letra, numero, ".", "_" at "-" lamang.',
			linkParamDescPortal:
				'Kapag maraming <code>providerId:receiver</code> pair sa <code>address</code>, required ito: pinipili ng provider id na iyon ang payee row. Kapag iisang pair lang, optional ito (kung present, dapat tumugma sa id na iyon). CorePay-only; hindi ipinapadala sa redirect.',
			linkParamDescProvider:
				'Synonym ng <code>portal</code> (parehong rules). Isa lang sa <code>portal</code> o <code>provider</code> ang ipadala sa bawat request. CorePay-only; hindi kailanman ipinapasa sa payment app.',
			linkParamDescLang:
				'Wika ng UI / payment app; kailangang isang locale na naka-enable sa site na ito. Omit para gumamit ng en bilang default.',
			linkParamDescAmount:
				'Optional na positibong decimal amount na ipinapasa sa payment app.',
			linkParamDescDigitize:
				'Opsyonal. Kapag <code>true</code>, <code>1</code>, o <code>yes</code> ang halaga, ipinapasa ito bilang <code>digitize=true</code>. Maaari nang mag-alok ang provider ng digital na alternatibo kung hindi available ang hinihinging fiat currency. Ang provider o ang mga setting ng user ang magtatakda kung alin ang uunahin. Kapag <code>false</code>, <code>0</code>, o <code>no</code> ang halaga, o kung inalis ang parameter, hindi ito ipinapadala. Itinuturing ng mga provider na false ang hindi ipinadalang parameter.',
			linkParamDescDonate:
				'Ipadala ang donate=1 para markahan ang daloy bilang donation flow kapag suportado ng provider.',
			linkParamDescRc:
				'Optional na recurring pattern (hal. d, m, 3d, 2w) na bina-validate ng gateway.',
			linkParamDescFiat:
				'Optional na fiat quote ticker (ginagawang lowercase kapag ipinasa).',
			linkParamDescDl:
				'Optional na deadline: ang values na ≤400 ay itinuturing na bilang ng minuto mula ngayon; ang mas malalaki ay Unix time (seconds kung &lt;1e12, kung hindi ay ms). Tinatanggihan ang mga lumipas nang deadline.',
			linkParamDescSwap:
				'Optional na delivered-currency hint para sa payment app.',
			linkParamDescOrg:
				'Optional na label ng organisasyon, hanggang 25 Unicode characters.',
			linkParamDescItem:
				'Optional na label ng item o purpose, hanggang 40 Unicode characters.',
			linkParamDescPhoto:
				'Optional na merchant image URL (https, ipfs, o http sa localhost). Kung https lamang ang tinatanggap ng payment app, palitan ang <code>ipfs://</code> ng gateway na <code>https://ipf.sk/</code> na may kaparehong path layout.',
			linkParamDescItemPhoto:
				'Optional na item image URL (parehong URL rules gaya ng photo), kasama ang pag-rewrite mula <code>ipfs://</code> papuntang <code>https://ipf.sk/</code> kapag kailangan ang https.',
			linkParamDescWh:
				'Optional na webhook URL (secure na https website lamang; walang localhost o IP-literal target). Kapag naka-set, vini-validate ito ng CorePay, iniimbak sa D1 kasama ng generated payment-id, at hindi idinadagdag sa provider redirect. Ihahatid ito mamaya kapag nag-POST ang backend mo ng mga detalye ng bayad sa /api/v1/data.',
			linkParamDescData:
				'Optional na JSON object (URL-encoded); pinapayagan lamang kapag may wh. Kino-canonicalize ito (sorted ang keys, minified) bago i-store. Hindi ito ipinapadala sa provider payment URL. Nagiging <code>customData</code> ito sa outgoing webhook kapag present.',
			linkParamsOutboundTitle: 'Ano ang natatanggap ng payment URL ng end provider',
			linkParamsOutboundIntro:
				'Sinusundan ng browser ang redirect papunta sa tunay na payment entry ng provider, kung saan kinukumpleto ng nagbabayad ang transfer. Ipinapadala ng CorePay ang address= (resolved payee id), currency= (lowercased), at payment-id (bago sa bawat redirect). Isinasama ang ref-code kapag may refCode sa providers.ts. Isinasama ang lang= kapag hindi English ang resolved UI language; omitted ito para sa English. Bawat optional row sa ibaba ay ipinapadala lamang kapag present at valid sa GET /link. Hindi kailanman ipinapadala sa provider ang data at wh. Hindi rin lumalabas sa URL na ito ang compact book, portal, at provider selector.',
			linkParamsOutboundRemapNote:
				'Ang optional na remapKeys sa providers.ts ay puwedeng magpalit ng pangalan ng kahit anong default query key (hal. ref-code → affiliate, payment-id → txn, amount → amt) para sa payment app ng provider na iyon. Ang mga key sa map ay ang canonical names ng CorePay; ang hindi kasama ay nananatiling default. Ganoon din para sa bawat optional na forwarded parameter sa table.',
			linkOutDescAddress:
				'Iisang payee id: ang receiver mula sa address book mo para sa napiling provider (ang value pagkatapos ng providerId: sa row na iyon). Pareho ang pangalang address sa GET /link, pero dito iisang id lang ito, hindi ang comma-separated book.',
			linkOutDescCurrency: 'Lowercased na currency mula sa request.',
			linkOutDescLang:
				'Omitted kapag English ang payment language (ang default). Present bilang lang= kapag ang request ay nagre-resolve sa non-English locale na naka-enable sa site na ito.',
			linkOutDescRefCode:
				'Optional kapag may refCode ang provider sa providers.ts; ipinapadala bilang ref-code maliban kung pinalitan ng remapKeys.',
			linkOutDescPaymentId:
				'Required. Ginawa ng CorePay para sa redirect na ito: UUID v4 na walang hyphen, lowercase hexadecimal (hal. a1b2c3d4e5f6789012345678abcdef). Gamitin ito sa mga webhook at reconciliation; puwedeng palitan ng remapKeys ang query key.',
			linkOutDescAmount:
				'Optional. Isinasama kapag ipinadala sa GET /link at valid: positibong decimal amount. Puwedeng baguhin ng remapKeys ang query key.',
			linkOutDescDigitize:
				'Optional. Isinasama lang kapag truthy ang <code>digitize</code> sa GET /link (<code>true</code>, <code>1</code>, o <code>yes</code>); ang value ay <code>true</code>. Omitted kapag false o wala sa gateway request. Puwedeng baguhin ng remapKeys ang query key.',
			linkOutDescDl:
				'Optional. Isinasama kapag ipinadala sa GET /link at valid: deadline (≤400 = minuto mula ngayon; mas malaki = Unix time sa seconds kung &lt;1e12, kung hindi ay ms). Tinatanggihan ng gateway ang lumipas nang deadline.',
			linkOutDescFiat:
				'Optional. Isinasama kapag ipinadala sa GET /link; lowercased ang value sa outbound URL.',
			linkOutDescDonate:
				'Optional. Isinasama kapag donate=1 o true sa GET /link.',
			linkOutDescRc:
				'Optional. Isinasama kapag ipinadala sa GET /link at valid ang recurring pattern (hal. d, m, 3d, 2w), lowercased.',
			linkOutDescSwap:
				'Optional. Isinasama kapag ipinadala sa GET /link (delivered-currency hint para sa payment app).',
			linkOutDescOrg:
				'Optional. Isinasama kapag ipinadala sa GET /link at valid: label ng organisasyon, hanggang 25 Unicode characters.',
			linkOutDescItem:
				'Optional. Isinasama kapag ipinadala sa GET /link at valid: label ng item o purpose, hanggang 40 Unicode characters.',
			linkOutDescPhoto:
				'Optional. Isinasama kapag ipinadala sa GET /link at valid: merchant image URL (https, ipfs, o http sa localhost). Para sa mga UI na https-only, i-rewrite ang <code>ipfs://</code> sa <code>https://ipf.sk/</code> habang pinananatili ang kaparehong path.',
			linkOutDescItemPhoto:
				'Optional. Isinasama kapag ipinadala sa GET /link at valid: item image URL (parehong rules gaya ng photo), kasama ang <code>ipfs://</code> → <code>https://ipf.sk/</code> kapag kailangan.',
			linkExampleInboundTitle: 'Halimbawang GET /link (CorePay gateway)',
			linkExampleInboundNote:
				'Ito ay unang tumatama sa deployment ng CorePay mo. Pagkatapos ay nire-redirect ang nagbabayad sa sariling host at path ng provider.',
			linkExampleOutboundTitle: 'Halimbawang URL sa provider (illustrative)',
			linkParamsProviderCustomizationNote:
				'Ilo-load ng browser ng nagbabayad ang URL na ito sa end provider. Kung umaasa ka na sa ibang layout ng payment link o iisang fixed format lang ang dine-document ng provider, makipag-ugnayan sa amin para sa customization.',
			apiTitle: 'REST API — /api/v1/…',
			apiP1:
				'JSON ang responses. Supported ang OPTIONS; kasama sa responses ang CORS headers (hal. Access-Control-Allow-Origin: *) at X-APP-Version. Palitan ang version segment kung ibang API version folder ang gamit ng deployment mo.',
			apiLiProviders:
				'GET /api/v1/providers — JSON object na may providers array ng mga entry (id, title, url, icon) para sa bawat active provider (hindi suspended, hindi expired).',
			apiLiData:
				'POST /api/v1/data — ang backend ng provider ay nagrereport ng isang payment: strict JSON na may required na paymentId, amount, currency, status (sent o completed), addressTo, at addressFrom, kasama ang optional na boolean na <code>swap</code>. Hinahanap ng CorePay ang payment-id sa D1; kung wala, magbabalik ito ng HTTP 200 na may JSON body na {{ "status": "ok", "wh": "notFound" }}. Kapag nakita, bubuo ito ng canonical JSON (kasama ang optional na customData mula sa link), pipirmahan ito, ipo-POST ito sa naka-store na wh na may X-Signature, susubok muli nang hanggang tatlong beses, at saka magbabalik ng HTTP 200 na may {{ "status": "ok", "wh": "found", "delivered": &lt;boolean&gt; }}. Max body: 64 KiB.',
			apiLiHealth:
				'GET /api/v1/health — JSON na may mga field na status, timestamp, environment, at version para sa uptime checks.',
			apiLiPing:
				'GET /api/v1/ping — simpleng JSON na may status, message, at timestamp.',
			webhooksTitle: 'Mga webhook at X-Signature',
			webhooksP1:
				'Kapag binuksan ng nagbabayad ang GET /link na may wh, iniimbak ng CorePay ang webhook URL at optional na data sa D1 sa ilalim ng generated payment-id, saka nito nire-redirect ang browser sa provider. Walang POST na ginagawa sa server mo sa oras ng redirect.',
			webhooksP2:
				'Tinatawag ng backend ng provider ang <code>POST /api/v1/data</code> gamit ang mga required key sa table sa ibaba at maaaring magdagdag ng optional na <code>swap</code> (boolean) — ang mga unknown key ay nire-reject na may 400. Pinagsasama ito ng CorePay sa optional na <code>customData</code> mula sa link, kino-canonicalize ang buong object (sorted keys, minified), pinipirmahan ito, at sini-send bilang <code>POST</code> sa rehistradong <code>wh</code> na may <code>Content-Type: application/json</code>.',
			webhooksTableTitle: 'JSON body na ipo-POST sa webhook URL mo',
			webhooksTableColKey: 'JSON key',
			webhooksBodyDescPaymentId:
				'Kaparehong value ng <code>payment-id</code> sa payment link: UUID v4 na walang hyphen, 32 lowercase hex character. Gamitin para sa reconciliation.',
			webhooksBodyDescAmount:
				'Decimal amount bilang string (hal. <code>"100"</code> o <code>"3.14"</code>) o JSON number; ni-no-normalize ito bilang decimal string sa outgoing body. Kapag <code>swap</code> ay <code>true</code>, ito ang amount sa delivered currency pagkatapos ng swap.',
			webhooksBodyDescCurrency:
				'Asset code; ginagawang lowercase ng CorePay. Mga letra, numero, ".", "_" at "-" lamang. Kapag <code>swap</code> ay <code>true</code>, ito ang delivered asset matapos ang swap ng provider.',
			webhooksBodyDescSwap:
				'Optional na boolean mula sa <code>POST /api/v1/data</code> ng provider. Ang <code>true</code> ay nangangahulugang nagpalit ang provider sa ibang asset kaysa sa orihinal na hiningi ng nagbabayad; sa gayon, ang <code>amount</code> at <code>currency</code> ay ang aktuwal na post-swap values na naihatid. Omit o gumamit ng <code>false</code> kapag walang swap na nangyari.',
			webhooksBodyDescStatus:
				'<code>sent</code> — naipadala o naisumite ng user ang transfer sa exchange (in-flight). <code>completed</code> — iniulat ng provider na na-credit na ang pondo sa merchant account.',
			webhooksBodyDescAddressTo:
				'Receiving-side identifier (hal. merchant account o deposit id) ayon sa ulat ng provider.',
			webhooksBodyDescAddressFrom:
				'Sending-side identifier (hal. user wallet o exchange account id) ayon sa ulat ng provider.',
			webhooksBodyDescCustomData:
				'Present lamang kung may valid na <code>data</code> ang GET /link ng nagbabayad. Canonical na JSON object ito mula sa link (sorted ang keys, minified kapag na-store); ang buong webhook payload ay kino-canonicalize muli sa oras ng pagpapadala.',
			webhooksP3:
				'Header na <code>X-Signature</code>: detached compact JWS (JOSE, EdDSA / Ed25519, RFC 7797 na may <code>b64:false</code>) sa eksaktong UTF-8 bytes ng JSON body — anyong <code>protected..signature</code> (dalawang tuldok).',
			webhooksP4:
				'Umaabot sa tatlong pagtatangka ang delivery (agad, pagkatapos ng 10s, at pagkatapos ng 60s). I-verify ang mga lagda gamit ang mga key sa <code>/.well-known/jwks.json</code>.',
			webhooksExampleTitle:
				'Halimbawang JSON POST body na natatanggap ng webhook mo (customData lamang kung may data ang link ng nagbabayad):',
			dataApiTitle: 'Relay ng provider data — POST /api/v1/data',
			dataApiP1:
				'Tinatawag ito ng mga server ng provider (hindi ng browser ng nagbabayad). Ang body ay dapat JSON object na naglalaman lamang ng mga required webhook key sa table sa itaas, optional na <code>swap</code> (boolean), at walang <code>customData</code> o <code>wh</code> — dahil ang target URL ay itinakda sa orihinal na GET /link. Kapag may configured na JWKS ang provider, pirmahan ang eksaktong UTF-8 body at ipadala ang detached compact JWS sa <code>X-Signature</code>.',
			dataApiP2:
				'Kung walang row para sa paymentId, HTTP 200 pa rin ang sagot na may <code>{{ "status": "ok", "wh": "notFound" }}</code>. Kung may row, ibe-verify muna ng CorePay ang <code>X-Signature</code> laban sa provider JWKS na nakuha mula sa naka-store na payment link, pagkatapos ay pipirma at magpo-POST sa rehistradong wh; ang response ay <code>{{ "status": "ok", "wh": "found", "delivered": &lt;boolean&gt; }}</code> matapos ang mga pagtatangka. Ang nawawala o invalid na provider signature ay magbabalik ng 401. Kung hindi naka-configure ang signing, walang env DB_BINDING_NAME, unavailable ang D1, o kulang ang provider metadata migration, puwede kang makatanggap ng 503.',
			providerRequirementsTitle: 'Mga requirement ng provider',
			providerRequirementsIntro:
				'Mga inaasahan sa mga payment provider na nag-iintegrate sa CorePay: magbigay ng payment link na magpa-prefill ng transfer details sa portal mo, tanggapin ang payment ID namin, kumpirmahin sa amin ang settlements, at bigyan kami ng referral code para sa mga user na ipinapadala namin.',
			providerRequirementsReqPaymentLink: 'Payment link',
			providerRequirementsDescPaymentLink:
				'Gumawa ng payment link na ang layunin ay i-prefill ang transfer information kapag binuksan ng nagbabayad ang portal mo.',
			providerRequirementsReqPaymentId: 'Payment ID variable',
			providerRequirementsDescPaymentId:
				'I-integrate ang payment ID variable na ipinapadala namin sa iyo — gamitin ito sa flow mo at panatilihin itong consistent mula umpisa hanggang dulo.',
			providerRequirementsReqWebhook: 'Webhook pagkatapos ng matagumpay na transfer',
			providerRequirementsDescWebhook:
				'Kapag alam mo na ang estado ng payment, mag-POST ng JSON sa aming /api/v1/data na may paymentId, amount, currency, status (sent o completed), addressTo, at addressFrom (at optional na boolean na swap kung binago mo ang asset). Kung pinipirmahan ng provider mo ang callbacks, mag-publish ng JWKS at pirmahan ang eksaktong body sa <code>X-Signature</code> para ma-verify ito ng CorePay bago ihatid ang merchant webhook.',
			providerRequirementsReqReferral: 'Referral code',
			providerRequirementsDescReferral:
				'Gumawa ng referral code para sa amin para ma-attribute nang tama ang mga user na ipinapadala namin.',
			providerSignatureTitle: 'Pinirmahang callback ng provider',
			providerSignatureBody:
				'Kapag may naka-configure na JWKS URL ang napiling provider sa <code>src/data/providers.ts</code>, kailangang magsama ang <code>POST /api/v1/data</code> ng detached compact JWS sa <code>X-Signature</code> sa eksaktong UTF-8 request body. Nireresolba ng CorePay ang provider mula sa naka-store na <code>paymentId</code>, kinukuha ang <code>jwks.json</code> ng provider na iyon, at nagbabalik ng <code>401</code> kapag kulang, malformed, o mali ang key ng lagda.',
			jwksTitle: 'Gumawa ng Ed25519 keys at JWKS',
			jwksStep1:
				'Gumawa ng Ed25519 keypair at itago ang private JWK sa server mo lamang.',
			jwksStep2:
				'Magtalaga ng stable na <code>kid</code> tulad ng <code>signing-key-01</code>.',
			jwksStep3:
				'I-publish lamang ang public part sa isang HTTPS endpoint gaya ng <code>https://your-domain/.well-known/jwks.json</code>.',
			jwksStep4:
				'Pirmahan ang eksaktong UTF-8 JSON body ng <code>POST /api/v1/data</code> bilang detached compact JWS gamit ang <code>alg=EdDSA</code> at <code>b64=false</code>, pagkatapos ay ipadala ito sa <code>X-Signature</code>.',
			jwksStep5:
				'Itakda ang <code>keyFile</code> sa JWKS URL mo at opsyonal ang <code>keyId</code> sa <code>src/data/providers.ts</code> para ma-verify ng CorePay ang callback.',
			jwksPrivateLabel: 'Private JWK na nakatago sa provider backend',
			jwksPublicLabel: 'Public na JWKS na naka-publish sa <code>/.well-known/jwks.json</code>',
			versionNote:
				'Maaaring magsama ang mga API response ng header na X-APP-Version (mula sa VITE_APP_VERSION sa build time).'
		}
	}
};

const fil: Translation = deepMergeDict(en as any, filPartial as DeepPartial<Translation>);
export default fil;
