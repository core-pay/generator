import type { Translation } from '../i18n-types';
import type { DeepPartial } from '$lib/helpers/i18n';
import { deepMergeDict } from '$lib/helpers/i18n';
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
	footer: {
		ecosystem: 'Ecosystem',
		developers: 'Mga developer',
		contact: 'Kontak',
		generator: 'Generator',
		info: 'Impormasyon',
		providers: 'Mga provider',
		support: 'Suporta',
		termsOfService: 'Mga tuntunin ng serbisyo',
		privacyPolicy: 'Patakaran sa privacy',
		keyRegistry: 'Talaan ng susi'
	},
	content: {
		homePage: {
			metaTitle: 'CorePay — Mga payment link, embed, at API',
			metaDescription:
				'Bumuo ng mga URL ng pagbabayad na /link at static HTML embed, mag-browse ng mga provider, mag-verify ng mga lagda ng webhook, at basahin ang system reference ng CorePay.',
			heroTitle: 'CorePay',
			heroTagline: 'Mga payment link, static embed, at API para sa ₡ore at mga partner provider.',
			heroLead:
				'Idirekta ang mga nagbabayad sa mga naka-configure na app gamit ang GET /link, kopyahin ang HTML form na walang JavaScript mula sa generator, at i-verify ang mga webhook na nilagdaan gamit ang JOSE.',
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
					description: '🇨🇭 Swiss-based hybrid exchange para sa cryptocurrency at tradisyunal na paraan ng pagbabayad.'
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
			paymentVia: 'Magbayad sa pamamagitan ng',
			buttonPayment: 'Magbayad',
			fieldAddress: 'Mga receiving address',
			addressBookPickProvider: 'Provider',
			addressBookAdd: 'Idagdag',
			addressBookDelete: 'Alisin',
			fieldCurrency: 'Currency',
			fieldAmount: 'Halaga',
			fieldWh: 'Webhook URL',
			requiredNote: 'Magdagdag ng kahit isang provider address. Kinakailangan ang currency.'
		},
		infoPage: {
			metaTitle: 'Impormasyon ng system — CorePay',
			title: 'Impormasyon ng system',
			lead: 'Teknikal na pangkalahatang-ideya ng deployment na ito — mga requirement ng provider, server-to-server relay, embed generator, webhook signing, at JSON API.',
			toc: 'Sa pahinang ito',
			navOverview: 'Pangkalahatang-ideya',
			navGenerator: 'Generator',
			navLinkParams: 'Mga parameter ng payment link',
			navApi: 'REST API',
			navWebhooks: 'Mga webhook at lagda',
			navProviderRequirements: 'Mga requirement ng provider'
		}
	}
};

const fil: Translation = deepMergeDict(en as any, filPartial as DeepPartial<Translation>);
export default fil;
