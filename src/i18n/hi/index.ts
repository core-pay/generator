import type { Translation } from '../i18n-types';
import type { DeepPartial } from '#lib/helpers/i18n.js';
import { deepMergeDict } from '#lib/helpers/i18n.js';
import en from '../en/index';

const hiPartial: DeepPartial<Translation> = {
	language: {
		name: 'हिन्दी',
		fullName: 'हिन्दी',
		descriptiveName: 'हिन्दी',
		code: 'hi',
		icon: '🇮🇳'
	},
	navbar: {
		home: 'होम',
		generator: 'जनरेटर',
		info: 'जानकारी',
		providers: 'प्रदाता',
		support: 'सहायता'
	},
	common: {
		online: 'ऑनलाइन',
		offline: 'ऑफ़लाइन'
	},
	footer: {
		ecosystem: 'इकोसिस्टम',
		developers: 'डेवलपर',
		contact: 'संपर्क',
		generator: 'जनरेटर',
		info: 'जानकारी',
		github: 'गिटहब',
		payto: 'पे-टू',
		providers: 'प्रदाता',
		support: 'सहायता',
		coretalk: 'कोरटॉक',
		termsOfService: 'सेवा की शर्तें',
		privacyPolicy: 'गोपनीयता नीति',
		keyRegistry: 'कुंजी रजिस्ट्री',
		poweredBy: 'MOTA द्वारा संचालित'
	},
	modules: {
		support: {
			title: 'सहायता',
			supportType: 'सहायता प्रकार',
			askAI: 'AI से पूछें',
			createTicket: 'टिकट बनाएँ',
			subject: 'विषय',
			question: 'प्रश्न',
			coreId: 'Core ID',
			followUpQuestion: 'अगला प्रश्न',
			askYourQuestion: 'अपना प्रश्न पूछें…',
			send: 'भेजें',
			processing: 'प्रसंस्करण हो रहा है…',
			sendTicketByEmail: 'ईमेल द्वारा टिकट भेजें',
			aiResponse: 'AI उत्तर',
			errors: {
				pleaseEnterYourQuestion: 'कृपया अपना प्रश्न दर्ज करें',
				aiServiceNotAvailable: 'AI सेवा उपलब्ध नहीं है',
				supportEmailNotConfigured: 'सहायता ईमेल कॉन्फ़िगर नहीं है',
				anErrorOccurredWhileAskingAI: 'AI से पूछते समय त्रुटि हुई',
				failedToGetAIResponse: 'AI उत्तर प्राप्त नहीं हो सका',
				supportIsNotAvailable: 'सहायता उपलब्ध नहीं है',
				coreIdError: 'कृपया मान्य Core ID दर्ज करें'
			},
			subjects: {
				general: 'सामान्य पूछताछ',
				account: 'खाता संबंधी पूछताछ',
				technical: 'तकनीकी प्रश्न',
				providerListing: 'प्रदाता सूचीकरण',
				other: 'अन्य'
			}
		},
		keyRegistry: {
			keyRegistry: 'कुंजी रजिस्ट्री',
			welcome: 'कुंजी रजिस्ट्री में आपका स्वागत है। यहाँ आप हमारी सेवाओं के लिए सभी प्रकार की कुंजियाँ पा सकते हैं।',
			keyTypes: 'कुंजी प्रकार',
			keyTypeRegistry: '{key} कुंजी रजिस्ट्री',
			welcomeTypeRegistry: '{key} कुंजियों की रजिस्ट्री। यहाँ आप हमारी सेवाओं में प्रयुक्त सभी कुंजियाँ पा सकते हैं।',
			keyTypeInfo: 'कुंजी प्रकार',
			publicKeyFor: '{keyName} के लिए सार्वजनिक कुंजी',
			keyId: 'कुंजी आईडी: {keyId}',
			copyKey: 'कुंजी कॉपी करें',
			downloadKey: '{keyName} डाउनलोड करें',
			viewOnKeyServer: 'कुंजी सर्वर पर देखें',
			copiedToClipboard: 'कुंजी क्लिपबोर्ड पर कॉपी की गई',
			failedToCopy: 'कुंजी कॉपी नहीं हो सकी',
			backToList: 'सूची पर वापस जाएँ'
		}
	},
	content: {
		homePage: {
			metaTitle: 'CorePay — Decentralized global payment links',
			metaDescription:
				'एक क्लिक में decentralized global payments के लिए payment links और static HTML embeds बनाएँ।',
			heroTitle: 'CorePay',
			heroTagline: 'किसी भी वेबसाइट के लिए decentralized global payment links और static HTML embeds.',
			heroLead:
							'One-click payment links बनाएँ, no-JavaScript HTML embed कॉपी करें, और customers को supported providers के ज़रिए दुनिया भर में भुगतान करने दें।',
			ctaBuildEmbed: 'पेमेंट एम्बेड बनाएँ',
			ctaSystemInfo: 'सिस्टम जानकारी',
			ctaProviders: 'प्रदाता',
			ctaSupport: 'सहायता',
			ctaKeyRegistry: 'कुंजी रजिस्ट्री',
			topicsTitle: 'आप यहाँ क्या कर सकते हैं',
			topicGatewayTitle: 'पेमेंट लिंक गेटवे',
			topicGatewayBody:
				'GET /link पता-पुस्तिका (providerId:receiver जोड़े) को पार्स करता है। एक जोड़ी होने पर portal या provider वैकल्पिक है; कई जोड़ों पर portal या provider प्रदाता चुनता है। रीडायरेक्ट address= के साथ उसी एक payee id, currency और अन्य फ़ील्ड भेजता है—पूरा compact book string नहीं। portal और provider कभी फ़ॉरवर्ड नहीं होते।',
			topicGeneratorTitle: 'पेमेंट एम्बेड जनरेटर',
			topicGeneratorBody:
				'एक साधारण HTML+CSS फ़ॉर्म (बिना JavaScript) बनाता है जो इसी साइट के /link पर सबमिट होता है और गेटवे जैसे ही फ़ील्ड इस्तेमाल करता है। कई address rows होने पर provider selector जुड़ता है; एक row होने पर नहीं।',
			topicApiTitle: 'REST API',
			topicApiBody:
				'सक्रिय एकीकरणों के लिए GET /api/v1/providers; संचालन के लिए GET health और ping; और provider backend से POST /api/v1/data ताकि payment-id के साथ संग्रहीत webhook URL पर signed delivery ट्रिगर हो सके।',
			topicWebhooksTitle: 'हस्ताक्षरित webhook',
			topicWebhooksBody:
				'व्यापारी GET /link पर wh पंजीकृत कर सकते हैं; /api/v1/data पर payment fields POST करने के बाद CorePay X-Signature (detached compact JWS, EdDSA) के साथ canonical minified JSON भेजता है। इसे /.well-known/jwks.json से सत्यापित करें।',
			topicKeysTitle: 'Webhook signing keys',
			topicKeysBody:
				'इस CorePay instance से निकलने वाले webhook हस्ताक्षरों को सत्यापित करने वाले ऑडिटर और integrator के लिए /.well-known/jwks.json पर JWKS रूप में Ed25519 public keys उपलब्ध हैं।',
			topicProvidersTitle: 'प्रदाता निर्देशिका',
			topicProvidersBody:
				'समर्थित एक्सचेंज, ऐप्स, outbound URL और स्थिति देखें। आपकी अपनी UI के लिए JSON listing providers API से आती है।',
			multiProviderTitle: 'मल्टी-प्रदाता समर्थन',
			multiProviderBody:
				'कई भुगतान प्रदाता मूल रूप से समर्थित हैं। अंतिम उपयोगकर्ता साझा किए जा सकने वाले /link URL, जनरेटर के static HTML embed, या providers API का उपयोग करने वाले आपके checkout में drop-down से चुनते हैं कि भुगतान कहाँ करना है। हर entry एक provider को receiving wallet या client id से जोड़ती है ताकि redirects, referrals और webhooks एकसमान रहें।',
			ctaProviderList: 'प्रदाता सूची',
			ctaBecomeProvider: 'नया प्रदाता बनें',
			integrationCtaTitle: 'भुगतान स्वीकार करना शुरू करें',
			integrationCtaBody:
				'क्या आप अपनी साइट पर भुगतान स्वीकार करने के लिए तैयार हैं? एम्बेड जनरेटर खोलें, प्रत्येक प्रदाता के लिए receiving addresses जोड़ें, currency सेट करें, फिर static HTML form कॉपी करें और अपना integration शुरू करें।',
			integrationCtaGenerateNow: 'अभी बनाएँ'
		},
		providersPage: {
			metaTitle: 'प्रदाता — CorePay',
			metaDescription: 'CorePay द्वारा समर्थित सभी प्रदाता और इंटीग्रेशन।',
			title: 'प्रदाता',
			lead: 'CorePay द्वारा समर्थित सभी प्रदाता और इंटीग्रेशन।',
			listAriaLabel: 'प्रदाता सूची',
			ctaTitle: 'CorePay प्रदाता बनें',
			ctaText: 'अब तक सूची में नहीं हैं? हम लगातार इकोसिस्टम का विस्तार कर रहे हैं। हमसे संपर्क करें और हम आपके प्रदाता आवेदन की समीक्षा करेंगे।',
			ctaButton: 'आवेदन करें',
			badgeSuspended: 'निलंबित',
			badgeExpired: 'समाप्त',
			providers: {
				ping: {
					description: '🇨🇭 क्रिप्टोकरेंसी और डिजिटाइज़्ड एसेट्स के लिए स्विट्ज़रलैंड-आधारित हाइब्रिड एक्सचेंज।'
				}
			}
		},
		supportPage: {
			metaTitle: 'सहायता — CorePay',
			metaDescription: 'CorePay के लिए मदद पाएँ—AI से पूछें या ईमेल द्वारा सहायता अनुरोध भेजें।'
		},
		keysPage: {
			metaTitle: 'कुंजी रजिस्ट्री — CorePay',
			metaDescription: 'CorePay webhook हस्ताक्षरों को सत्यापित करने के लिए JWKS-शैली signing keys।',
			lead: 'Webhook HTTP requests पर detached compact JWS को सत्यापित करने के लिए /.well-known/jwks.json का उपयोग करें।'
		},
		generatorPage: {
			metaTitle: 'पेमेंट एम्बेड — CorePay',
			title: 'पेमेंट एम्बेड जनरेटर',
			lead: '/link गेटवे वाले ही पैरामीटर भरें, प्रत्येक प्रदाता के लिए कम से कम एक रिसीविंग पता जोड़ें, फिर स्थिर HTML+CSS स्निपेट बनाएँ।',
			sectionEmbed: 'एम्बेड सेटिंग्स',
			fieldLanguage: 'भाषा',
			sectionForm: 'पैरामीटर',
			sectionPreview: 'पूर्वावलोकन',
			sectionSnippet: 'एम्बेड कोड',
			generate: 'HTML बनाएँ',
			copy: 'HTML कॉपी करें',
			copied: 'कॉपी हो गया',
			copyFailed: 'क्लिपबोर्ड में कॉपी नहीं किया जा सका।',
			paymentVia: 'भुगतान माध्यम',
			buttonPayment: 'भुगतान करें',
			buttonDonation: 'दान करें',
			buttonPayWithReceiving: '{currency} के साथ',
			fieldAddress: 'रिसीविंग पते',
			fieldAddressHint:
				'हर पंक्ति एक सक्रिय प्रदाता को रिसीवर वॉलेट या क्लाइंट ID से जोड़ती है। यदि आपके पास कई प्रदाता हैं तो ड्रॉपडाउन क्रम तय करने के लिए पंक्तियों को पुनर्व्यवस्थित करें; एकल पंक्ति के लिए portal field की आवश्यकता नहीं होती।',
			addressBookPickProvider: 'प्रदाता',
			addressBookReceiverPlaceholder: 'CB…',
			addressBookReceiverColumn: 'Core ID / ID',
			addressBookProviderColumn: 'प्रदाता',
			addressBookAdd: 'जोड़ें',
			addressBookMoveUp: 'ऊपर ले जाएँ',
			addressBookMoveDown: 'नीचे ले जाएँ',
			addressBookDelete: 'हटाएँ',
			addressBookEmpty: 'अभी कोई पता नहीं है—प्रदाता चुनें, रिसीवर दर्ज करें, फिर जोड़ें।',
			fieldCurrency: 'एसेट',
			fieldAmount: 'राशि',
			fieldDigitize: 'डिजिटाइज़्ड एसेट्स',
			fieldDigitizeHint:
				'अगर प्रदाता अनुरोधित फ़िएट मुद्रा उपलब्ध नहीं करा सकता, तो डिजिटल विकल्प की अनुमति दें। प्रदाता या उपयोगकर्ता की सेटिंग तय करती हैं कि किस विकल्प को प्राथमिकता मिलेगी।',
			fieldDl: 'समय-सीमा',
			fieldDlHint: '≤400 = भुगतान से मिनट; अधिक = Unix timestamp (यदि <1e12 तो सेकंड, नहीं तो ms)।',
			fieldFiat: 'Fiat quote',
			fieldSwap: 'स्वैप (प्राप्त मुद्रा)',
			fieldOrg: 'संगठन (≤25 अक्षर)',
			fieldItem: 'आइटम / उद्देश्य (≤40 अक्षर)',
			fieldDataJson: 'अतिरिक्त डेटा (JSON object, ≤250 canonical अक्षर)',
			fieldPhoto: 'व्यापारी फोटो URL',
			fieldItemPhoto: 'आइटम फोटो URL',
			fieldWh: 'Webhook URL',
			fieldWhHintBefore:
				'हर delivery JOSE EdDSA से signed होती है (HTTP header X-Signature: raw JSON body पर detached compact JWS)। Verify करने के लिए ',
			fieldWhSigningKeysLink: 'jwks.json',
			fieldWhHintAfter: ' का उपयोग करें (issuer और Ed25519 keys JWKS form में)।',
			optionalLegend: 'वैकल्पिक फ़ील्ड',
			sectionAdvancedSettings: 'उन्नत सेटिंग्स',
			fieldDonate: 'दान',
			fieldRc: 'आवर्ती',
			fieldRcHint: 'हर अवधि में दोहराने के लिए संख्या खाली छोड़ दें (जैसे हर दिन)।',
			rcPeriodNone: 'कोई नहीं',
			rcPeriodDay: 'दिन',
			rcPeriodMonth: 'महीना',
			rcPeriodWeek: 'सप्ताह',
			rcPeriodYear: 'वर्ष',
			requiredNote: 'कम से कम एक प्रदाता पता जोड़ें। एसेट आवश्यक है।',
			snippetEmpty: 'एम्बेड कोड बनाने के लिए “HTML बनाएँ” चलाएँ।'
		},
		infoPage: {
			metaTitle: 'सिस्टम जानकारी — CorePay',
			metaDescription:
				'CorePay के लिए डेवलपर संदर्भ: प्रदाता आवश्यकताएँ, प्रदाता डेटा रिले, भुगतान एम्बेड जनरेटर, हस्ताक्षरित webhooks, JOSE (EdDSA) सत्यापन और REST API।',
			title: 'सिस्टम जानकारी',
			lead: 'इस डिप्लॉयमेंट का तकनीकी अवलोकन — प्रदाता आवश्यकताएँ, server-to-server relay, embed generator, webhook signing और JSON API.',
			toc: 'इस पेज पर',
			navOverview: 'अवलोकन',
			navStack: 'स्टैक',
			navGenerator: 'जनरेटर',
			navLinkParams: 'पेमेंट लिंक पैरामीटर',
			navApi: 'REST API',
			navWebhooks: 'Webhook और हस्ताक्षर',
			navDataApi: 'प्रदाता डेटा रिले',
			navProviderRequirements: 'प्रदाता आवश्यकताएँ',
			overviewTitle: 'अवलोकन',
			overviewP1:
				'CorePay एक SvelteKit साइट है जो payer को configured providers (exchange और समान integrations) की ओर भेजती है, हर payment link के लिए signed webhook register कर सकती है, और listing तथा server-to-server relay के लिए छोटे JSON API प्रदान करती है।',
			overviewP2:
				'Integrator आम तौर पर ऐसे links या forms बनाते हैं जो GET /link को hit करें, UI lists के लिए GET /api/v1/providers उपयोग करें, और webhook body को /.well-known/jwks.json से verify करें।',
			stackTitle: 'स्टैक और configuration',
			stackP1:
				'यह app MOTA ĐApp stack (SvelteKit) का उपयोग करती है। Locales और navigation site config (जैसे vite-plugin-config) से आते हैं; payment providers को src/data/providers.ts में define किया गया है (ids, URLs, optional dataUrl, optional refCode, optional remapKeys, suspension, expiration)।',
			stackP2:
				'Payment link handler src/lib/server/link के अंतर्गत है; GET /link पर optional wh + data को env DB_BINDING_NAME नाम वाले Workers binding के जरिए Cloudflare D1 में store किया जाता है। _migrations/ का SQL उसी database पर apply करें। Provider से आने वाला POST /api/v1/data signed webhook body बनाकर stored URL पर deliver करता है।',
			tableColRequirement: 'आवश्यकता',
			tableColDesc: 'विवरण',
			generatorTitle: 'पेमेंट embed generator',
			generatorP1:
				'/generator पेज native HTML embed (बिना JavaScript वाला static form) या /widget से data-* attributes के साथ लोड होने वाला Widget embed बना सकता है। दोनों modes /link gateway के समान rules इस्तेमाल करते हैं (currency required है), और widget versioned API से rendered HTML मांगता है।',
			linkParamsTitle: 'पेमेंट लिंक संरचना (GET /link)',
			linkParamsIntro1:
				'यह flow एक साफ किया गया payment link है: CorePay आपके parameters normalize करता है और payer को सीधे provider की payment app पर forward करता है। यह provider के अपने merchant या marketing link जैसा नहीं है; वे अलग products हैं।',
			linkParamsIntro2:
				'आप अपने CorePay origin पर GET /link call करते हैं। Gateway query को validate करता है, provider और payee resolve करता है, फिर provider के configured payment URL (providers.ts में paymentUrl या url) पर HTTP 302 भेजता है। यदि wh set हो, तो CorePay wh और optional data को validate करता है, उन्हें नई payment-id के तहत D1 में store करता है, और redirect URL पर wh या data कभी नहीं जोड़ता।',
			linkParamsIntro3:
				'Embed generator पहले table के parameter names का उपयोग करता है। Orange preview वर्तमान values को नए tab में खोलता है। Compact address book (और multi-provider embeds में internal portal selector) केवल CorePay request पर मौजूद होता है। GET /link पर आप provider parameter को portal के synonym की तरह उपयोग कर सकते हैं; दोनों में से कोई भी payment app को नहीं भेजा जाता। Provider URL पर address का अर्थ केवल एक resolved receiver id होता है, comma-separated book नहीं।',
			linkParamsInboundTitle: 'CorePay /link request के parameters',
			linkTableColParameter: 'पैरामीटर',
			linkTableColReq: 'आवश्यक / वैकल्पिक',
			linkTableColDesc: 'विवरण',
			linkReqBadgeRequired: 'आवश्यक',
			linkReqBadgeOptional: 'वैकल्पिक',
			linkParamDescAddress:
				'केवल GET /link पर required: comma-separated providerId:receiver compact book। CorePay इसे एक provider और एक payee id में resolve करता है। Redirect में वही id address= query value के रूप में भेजी जाती है, पूरा book string नहीं। हर provider id यहाँ registered और active होना चाहिए।',
			linkParamDescCurrency:
				'Receiving asset code (server इसे lowercase करता है)। केवल letters, digits, ".", "_" और "-".',
			linkParamDescPortal:
				'जब <code>address</code> में कई <code>providerId:receiver</code> pairs हों, यह required है: वही provider id payee row चुनता है। एक pair होने पर optional है (यदि मौजूद हो तो उसी id से match होना चाहिए)। यह CorePay-only है; redirect में नहीं भेजा जाता।',
			linkParamDescProvider:
				'<code>portal</code> का synonym है (same rules)। हर request में <code>portal</code> या <code>provider</code> में से केवल एक भेजें। यह CorePay-only है; payment app को कभी forward नहीं होता।',
			linkParamDescLang:
				'UI / payment app language; यह इस साइट पर enabled locale होना चाहिए। Default en के लिए इसे omit करें।',
			linkParamDescAmount:
				'Optional positive decimal amount जो payment app को forward होता है।',
			linkParamDescDigitize:
				'वैकल्पिक। मान <code>true</code>, <code>1</code> या <code>yes</code> होने पर इसे <code>digitize=true</code> के रूप में भेजा जाता है। यदि अनुरोधित फ़िएट मुद्रा उपलब्ध नहीं है, तो प्रदाता डिजिटल विकल्प दे सकता है। प्रदाता या उपयोगकर्ता की सेटिंग तय करती हैं कि किस विकल्प को प्राथमिकता मिलेगी। मान <code>false</code>, <code>0</code> या <code>no</code> होने पर, या पैरामीटर छोड़ देने पर, इसे नहीं भेजा जाता। प्रदाता अनुपस्थित पैरामीटर को false मानते हैं।',
			linkParamDescDonate:
				'जब provider support करे, donation flow चिह्नित करने के लिए donate=1 भेजें।',
			linkParamDescRc:
				'Optional recurring pattern (जैसे d, m, 3d, 2w) जिसे gateway validate करता है।',
			linkParamDescFiat:
				'Optional fiat quote ticker (forward होने पर lowercase किया जाता है)।',
			linkParamDescDl:
				'Optional deadline: ≤400 values को अभी से minutes माना जाता है; बड़े values Unix time माने जाते हैं (यदि &lt;1e12 तो seconds, अन्यथा ms)। Past deadlines reject हो जाते हैं।',
			linkParamDescSwap:
				'Payment app के लिए optional delivered-currency hint.',
			linkParamDescOrg:
				'Optional organization label, अधिकतम 25 Unicode characters.',
			linkParamDescItem:
				'Optional item या purpose label, अधिकतम 40 Unicode characters.',
			linkParamDescPhoto:
				'Optional merchant image URL (https, ipfs, या localhost पर http)। यदि payment app केवल https स्वीकार करती है, तो <code>ipfs://</code> को उसी path layout के साथ <code>https://ipf.sk/</code> से बदलें।',
			linkParamDescItemPhoto:
				'Optional item image URL (photo के समान rules), आवश्यकता होने पर <code>ipfs://</code> को <code>https://ipf.sk/</code> में rewrite करना शामिल है।',
			linkParamDescWh:
				'Optional webhook URL (केवल secure https website; localhost या IP-literal target नहीं)। यदि set हो, तो CorePay इसे validate कर generated payment-id के साथ D1 में store करता है और provider redirect में append नहीं करता। Delivery बाद में तब होती है जब आपका backend /api/v1/data पर payment details POST करता है।',
			linkParamDescData:
				'Optional JSON object (URL-encoded); केवल wh set होने पर मान्य। Store करने से पहले canonicalize किया जाता है (keys sorted, minified)। Provider payment URL पर नहीं भेजा जाता। उपस्थित होने पर outgoing webhook में <code>customData</code> बनता है।',
			linkParamsOutboundTitle: 'अंतिम provider के payment URL को क्या मिलता है',
			linkParamsOutboundIntro:
				'Browser redirect का अनुसरण provider के वास्तविक payment entry तक करता है, जहाँ payer transfer पूरा करता है। CorePay address= (resolved payee id), currency= (lowercased), और payment-id (हर redirect के लिए नया) भेजता है। providers.ts में refCode होने पर ref-code शामिल होता है। यदि resolved UI language English नहीं है तो lang= शामिल होता है; English के लिए omitted रहता है। नीचे के optional rows केवल तभी भेजे जाते हैं जब वे GET /link पर present और valid हों। data और wh parameters provider को कभी नहीं भेजे जाते। Compact book, portal और provider selector भी इस URL पर नहीं आते।',
			linkParamsOutboundRemapNote:
				'providers.ts में optional per-provider remapKeys default query keys का नाम बदल सकते हैं (जैसे ref-code → affiliate, payment-id → txn, amount → amt)। Map की keys CorePay के canonical names हैं; जो नहीं दिए गए, वे default ही रहते हैं। यही नियम table के सभी optional forwarded parameters पर लागू होता है।',
			linkOutDescAddress: 'Selected provider के लिए आपके book से एक single payee id.',
			linkOutDescCurrency: 'Request से आया lowercase currency value.',
			linkOutDescLang:
				'यदि payment language English हो तो omitted। यदि request किसी enabled non-English locale पर resolve हो, तो lang= के रूप में शामिल।',
			linkOutDescRefCode:
				'यदि इस provider के लिए providers.ts में refCode set है तो optional; remapKeys rename न करे तो ref-code के रूप में भेजा जाता है।',
			linkOutDescPaymentId:
				'Required. इस redirect के लिए CorePay द्वारा बनाया गया UUID v4 (hyphen हटाकर, lowercase hexadecimal)। Webhooks और reconciliation में इसका उपयोग करें।',
			linkOutDescAmount:
				'Optional. GET /link पर valid positive decimal amount होने पर शामिल।',
			linkOutDescDigitize:
				'Optional. केवल तभी शामिल जब GET /link पर <code>digitize</code> truthy हो; value <code>true</code> रहती है।',
			linkOutDescDl:
				'Optional. Valid deadline होने पर शामिल (≤400 = अब से minutes; अन्यथा Unix time)।',
			linkOutDescFiat:
				'Optional. GET /link पर भेजे जाने पर outbound URL में lowercase करके शामिल।',
			linkOutDescDonate:
				'Optional. GET /link पर donate=1 या true होने पर शामिल।',
			linkOutDescRc:
				'Optional. Valid recurring pattern होने पर lowercase करके शामिल।',
			linkOutDescSwap:
				'Optional. GET /link पर भेजे जाने पर delivered-currency hint के रूप में शामिल।',
			linkOutDescOrg:
				'Optional. Valid organization label होने पर शामिल।',
			linkOutDescItem:
				'Optional. Valid item या purpose label होने पर शामिल।',
			linkOutDescPhoto:
				'Optional. Valid merchant image URL होने पर शामिल।',
			linkOutDescItemPhoto:
				'Optional. Valid item image URL होने पर शामिल।',
			linkExampleInboundTitle: 'उदाहरण GET /link (CorePay gateway)',
			linkExampleInboundNote:
				'यह पहले आपके CorePay deployment पर जाता है, फिर payer को provider के host और path पर redirect किया जाता है।',
			linkExampleOutboundTitle: 'Provider पर उदाहरण URL',
			linkParamsProviderCustomizationNote:
				'Payer का browser यह URL अंतिम provider पर load करता है। यदि आप पहले से किसी अलग payment-link layout पर निर्भर हैं, तो customization के लिए हमसे संपर्क करें।',
			apiTitle: 'REST API — /api/v1/…',
			apiP1:
				'Responses JSON में हैं। OPTIONS supported है; responses में CORS headers और X-APP-Version शामिल हैं।',
			apiLiProviders:
				'GET /api/v1/providers — हर active provider के लिए id, title, url, icon वाले providers array के साथ JSON object।',
			apiLiData:
				'POST /api/v1/data — provider backend payment report भेजता है: required paymentId, amount, currency, status, addressTo, addressFrom और optional boolean <code>swap</code> के साथ strict JSON। यदि payment-id D1 में नहीं मिले, तो HTTP 200 के साथ {{ "status": "ok", "wh": "notFound" }} लौटता है। यदि मिल जाए, तो CorePay canonical JSON बनाकर sign करता है, stored wh पर POST करता है, retry करता है, और फिर delivery status लौटाता है।',
			apiLiHealth:
				'GET /api/v1/health — status, timestamp, environment और version fields वाला JSON।',
			apiLiPing:
				'GET /api/v1/ping — status, message और timestamp वाला simple JSON।',
			webhooksTitle: 'Webhook और X-Signature',
			webhooksP1:
				'जब payer GET /link को wh के साथ खोलता है, CorePay webhook URL और optional data को generated payment-id के तहत D1 में store करता है, फिर browser को provider पर redirect करता है। Redirect के समय आपके server पर कोई POST नहीं होता।',
			webhooksP2:
				'Provider backend <code>POST /api/v1/data</code> को नीचे दिए गए required keys के साथ call करता है और optional <code>swap</code> जोड़ सकता है। CorePay इसे optional <code>customData</code> के साथ merge कर canonicalize करता है, sign करता है, और registered <code>wh</code> पर <code>Content-Type: application/json</code> के साथ POST करता है।',
			webhooksTableTitle: 'आपके webhook URL पर POST होने वाला JSON body',
			webhooksTableColKey: 'JSON key',
			webhooksBodyDescPaymentId:
				'Payment link के <code>payment-id</code> के समान value।',
			webhooksBodyDescAmount:
				'Decimal amount string या JSON number; outgoing body में decimal string में normalize होता है।',
			webhooksBodyDescCurrency:
				'Asset code; CorePay इसे lowercase करता है।',
			webhooksBodyDescSwap:
				'Optional boolean जो दर्शाता है कि provider ने asset swap किया या नहीं।',
			webhooksBodyDescStatus:
				'<code>sent</code> या <code>completed</code> payment status।',
			webhooksBodyDescAddressTo:
				'Provider द्वारा रिपोर्ट किया गया receiving-side identifier।',
			webhooksBodyDescAddressFrom:
				'Provider द्वारा रिपोर्ट किया गया sending-side identifier।',
			webhooksBodyDescCustomData:
				'केवल तब उपस्थित जब payer की GET /link request में valid <code>data</code> शामिल हो।',
			webhooksP3:
				'<code>X-Signature</code> header detached compact JWS है जो JSON body के exact UTF-8 bytes पर लागू होता है।',
			webhooksP4:
				'Delivery अधिकतम तीन attempts का उपयोग करती है। Signatures को <code>/.well-known/jwks.json</code> की keys से verify करें।',
			webhooksExampleTitle:
				'आपके webhook को मिलने वाला example JSON POST body:',
			dataApiTitle: 'प्रदाता डेटा रिले — POST /api/v1/data',
			dataApiP1:
				'इसे provider के servers call करते हैं, payer का browser नहीं। Body में केवल required webhook keys, optional <code>swap</code> और बिना <code>customData</code> या <code>wh</code> वाला JSON object होना चाहिए। यदि provider के पास JWKS है, तो exact UTF-8 body को sign करके detached compact JWS को <code>X-Signature</code> में भेजें।',
			dataApiP2:
				'यदि paymentId के लिए row नहीं मिलती, तो response फिर भी HTTP 200 और <code>{{ "status": "ok", "wh": "notFound" }}</code> होता है। यदि row मौजूद हो, तो CorePay provider JWKS के खिलाफ <code>X-Signature</code> verify करता है, registered wh पर sign करके POST करता है, और अंत में delivery result देता है।',
			providerRequirementsTitle: 'प्रदाता आवश्यकताएँ',
			providerRequirementsIntro:
				'CorePay के साथ integrate करने वाले payment providers से अपेक्षा है कि वे ऐसा payment link दें जो आपके portal में transfer details को prefill करे, हमारा payment ID स्वीकार करे, settlement की पुष्टि हमें भेजे, और हमारे भेजे गए users के लिए referral code दे।',
			providerRequirementsReqPaymentLink: 'पेमेंट लिंक',
			providerRequirementsDescPaymentLink:
				'ऐसा payment link बनाएँ जो payer के portal खोलने पर transfer information को prefill करे।',
			providerRequirementsReqPaymentId: 'Payment ID variable',
			providerRequirementsDescPaymentId:
				'हमारे भेजे गए payment ID variable को अपने flow में integrate करें और end to end consistent रखें।',
			providerRequirementsReqWebhook: 'सफल transfer के बाद webhook',
			providerRequirementsDescWebhook:
				'Payment state पता चलने पर paymentId, amount, currency, status, addressTo और addressFrom के साथ हमारे /api/v1/data पर JSON POST करें। यदि आपका provider callbacks sign करता है, तो JWKS publish करें और exact body को <code>X-Signature</code> में sign करें ताकि CorePay merchant webhook भेजने से पहले verify कर सके।',
			providerRequirementsReqReferral: 'Referral code',
			providerRequirementsDescReferral:
				'हमारे लिए referral code बनाएँ ताकि हम जिन users को भेजते हैं वे सही तरह attributed हों।',
			providerSignatureTitle: 'Signed provider callback',
			providerSignatureBody:
				'जब selected provider के पास <code>src/data/providers.ts</code> में configured JWKS URL हो, तो <code>POST /api/v1/data</code> में exact UTF-8 request body पर detached compact JWS को <code>X-Signature</code> में शामिल करना चाहिए।',
			jwksTitle: 'Ed25519 keys और JWKS बनाएँ',
			jwksStep1:
				'Ed25519 keypair बनाएँ और private JWK केवल अपने server पर रखें।',
			jwksStep2:
				'<code>signing-key-01</code> जैसा stable <code>kid</code> assign करें।',
			jwksStep3:
				'केवल public part को <code>https://your-domain/.well-known/jwks.json</code> जैसे HTTPS endpoint पर publish करें।',
			jwksStep4:
				'<code>POST /api/v1/data</code> की exact UTF-8 JSON body को <code>alg=EdDSA</code> और <code>b64=false</code> के साथ detached compact JWS के रूप में sign करें और इसे <code>X-Signature</code> में भेजें।',
			jwksStep5:
				'CorePay callback verify कर सके, इसके लिए <code>src/data/providers.ts</code> में <code>keyFile</code> को अपने JWKS URL पर set करें और optional रूप से <code>keyId</code> भी दें।',
			jwksPrivateLabel: 'Provider backend पर रखी जाने वाली private JWK',
			jwksPublicLabel: '<code>/.well-known/jwks.json</code> पर प्रकाशित public JWKS',
			versionNote:
				'API responses में X-APP-Version header शामिल हो सकता है (build time पर VITE_APP_VERSION से)।'
		}
	}
};

const hi: Translation = deepMergeDict(en as any, hiPartial as DeepPartial<Translation>);
export default hi;
