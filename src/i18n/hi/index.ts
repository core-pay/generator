import type { Translation } from '../i18n-types';
import type { DeepPartial } from '$lib/helpers/i18n';
import { deepMergeDict } from '$lib/helpers/i18n';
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
	footer: {
		ecosystem: 'इकोसिस्टम',
		developers: 'डेवलपर',
		contact: 'संपर्क',
		generator: 'जनरेटर',
		info: 'जानकारी',
		providers: 'प्रदाता',
		support: 'सहायता',
		termsOfService: 'सेवा की शर्तें',
		privacyPolicy: 'गोपनीयता नीति',
		keyRegistry: 'कुंजी रजिस्ट्री'
	},
	content: {
		homePage: {
			metaTitle: 'CorePay — भुगतान लिंक, एम्बेड और API',
			metaDescription:
				'/link भुगतान URL और स्थिर HTML एम्बेड बनाएँ, प्रदाताओं को देखें, webhook हस्ताक्षरों का सत्यापन करें और CorePay सिस्टम संदर्भ पढ़ें।',
			heroTitle: 'CorePay',
			heroTagline: '₡ore और पार्टनर प्रदाताओं के लिए भुगतान लिंक, स्थिर एम्बेड और API.',
			heroLead:
				'GET /link से भुगतानकर्ताओं को कॉन्फ़िगर किए गए ऐप्स पर भेजें, जनरेटर से बिना JavaScript वाला HTML फ़ॉर्म कॉपी करें, और JOSE-हस्ताक्षरित webhook सत्यापित करें।',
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
					description: '🇨🇭 क्रिप्टोकरेंसी और पारंपरिक भुगतान विधियों के लिए स्विट्ज़रलैंड-आधारित हाइब्रिड एक्सचेंज।'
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
			paymentVia: 'भुगतान माध्यम',
			buttonPayment: 'भुगतान करें',
			fieldAddress: 'रिसीविंग पते',
			addressBookPickProvider: 'प्रदाता',
			addressBookAdd: 'जोड़ें',
			addressBookDelete: 'हटाएँ',
			fieldCurrency: 'मुद्रा',
			fieldAmount: 'राशि',
			fieldWh: 'Webhook URL',
			requiredNote: 'कम से कम एक प्रदाता पता जोड़ें। मुद्रा आवश्यक है।'
		},
		infoPage: {
			metaTitle: 'सिस्टम जानकारी — CorePay',
			title: 'सिस्टम जानकारी',
			lead: 'इस डिप्लॉयमेंट का तकनीकी अवलोकन — प्रदाता आवश्यकताएँ, server-to-server relay, embed generator, webhook signing और JSON API.',
			toc: 'इस पेज पर',
			navOverview: 'अवलोकन',
			navGenerator: 'जनरेटर',
			navLinkParams: 'पेमेंट लिंक पैरामीटर',
			navApi: 'REST API',
			navWebhooks: 'Webhook और हस्ताक्षर',
			navProviderRequirements: 'प्रदाता आवश्यकताएँ'
		}
	}
};

const hi: Translation = deepMergeDict(en as any, hiPartial as DeepPartial<Translation>);
export default hi;
