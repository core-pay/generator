import type { Translation } from '../i18n-types';
import type { DeepPartial } from '$lib/helpers/i18n';
import { deepMergeDict } from '$lib/helpers/i18n';
import en from '../en/index';

const arPartial: DeepPartial<Translation> = {
	language: {
		name: 'العربية',
		fullName: 'العربية',
		descriptiveName: 'العربية',
		code: 'ar',
		icon: '🇸🇦',
		rtl: true
	},
	navbar: {
		home: 'الرئيسية',
		generator: 'المنشئ',
		info: 'معلومات',
		providers: 'المزوّدون',
		support: 'الدعم'
	},
	footer: {
		ecosystem: 'النظام البيئي',
		developers: 'المطورون',
		contact: 'اتصال',
		generator: 'المنشئ',
		info: 'معلومات',
		providers: 'المزوّدون',
		support: 'الدعم',
		termsOfService: 'شروط الخدمة',
		privacyPolicy: 'سياسة الخصوصية',
		keyRegistry: 'سجل المفاتيح'
	},
	content: {
		homePage: {
			metaTitle: 'CorePay — روابط الدفع والنماذج المضمنة وواجهات API',
			metaDescription:
				'أنشئ عناوين دفع /link ونماذج HTML ثابتة، وتصفّح المزوّدين، وتحقق من توقيعات webhook، واقرأ مرجع نظام CorePay.',
			heroTitle: 'CorePay',
			heroTagline: 'روابط دفع ونماذج ثابتة وواجهات API لـ ₡ore والمزوّدين الشركاء.',
			heroLead:
				'أرسل الدافعين إلى التطبيقات المهيأة باستخدام GET /link، وانسخ نموذج HTML بدون JavaScript من المنشئ، وتحقق من webhook الموقّع بـ JOSE.',
			ctaBuildEmbed: 'إنشاء نموذج دفع',
			ctaSystemInfo: 'معلومات النظام',
			ctaProviders: 'المزوّدون',
			ctaSupport: 'الدعم',
			ctaKeyRegistry: 'سجل المفاتيح',
			topicsTitle: 'ما الذي يمكنك فعله هنا',
			topicGatewayTitle: 'بوابة رابط الدفع',
			topicGatewayBody:
				'يقوم GET /link بتحليل دفتر العناوين (أزواج providerId:receiver). عند وجود زوج واحد يكون portal أو provider اختيارياً؛ وعند وجود عدة أزواج يختار portal أو provider المزوّد. تستخدم إعادة التوجيه address= مع معرّف المستلم الواحد هذا، إضافةً إلى العملة وحقول أخرى، وليس سلسلة الدفتر المضغوط. ولا يتم تمرير portal وprovider أبداً.',
			topicGeneratorTitle: 'منشئ نموذج الدفع المضمّن',
			topicGeneratorBody:
				'أنشئ نموذج HTML+CSS بسيطاً (من دون JavaScript) يرسل إلى /link في هذا الموقع باستخدام الحقول نفسها الخاصة بالبوابة. تؤدي عدة صفوف عناوين إلى إضافة محدّد مزوّد، بينما لا يحتاج الصف الواحد إلى ذلك.',
			topicApiTitle: 'واجهات REST API',
			topicApiBody:
				'استخدم GET /api/v1/providers للتكاملات النشطة، وGET health وping للتشغيل، وPOST /api/v1/data من خادم المزوّد لتفعيل التسليم الموقّع إلى عنوان webhook المخزن مع payment-id.',
			topicWebhooksTitle: 'Webhook موقّعة',
			topicWebhooksBody:
				'يمكن للتجّار تسجيل wh عبر GET /link؛ وبعد إرسال حقول الدفع إلى POST /api/v1/data يرسل CorePay JSON قانونياً مصغراً مع X-Signature (JWS مضغوط منفصل، EdDSA). تحقق منه باستخدام /.well-known/jwks.json.',
			topicKeysTitle: 'مفاتيح توقيع webhook',
			topicKeysBody:
				'مفاتيح Ed25519 العامة بصيغة JWKS متاحة على /.well-known/jwks.json للمراجعين والمكاملين الذين يتحققون من توقيعات webhook الصادرة من نسخة CorePay هذه.',
			topicProvidersTitle: 'دليل المزوّدين',
			topicProvidersBody:
				'تصفّح المنصات والتطبيقات المدعومة، وعناوين URL الصادرة، والحالة. تأتي قائمة JSON الخاصة بواجهتك من واجهة برمجة تطبيقات المزوّدين.',
			multiProviderTitle: 'دعم متعدد المزوّدين',
			multiProviderBody:
				'يدعم النظام عدة مزوّدين للدفع بشكل أصيل. يختار المستخدمون مكان الدفع من قائمة منسدلة عبر روابط /link القابلة للمشاركة أو النماذج الثابتة من المنشئ أو صفحة الدفع الخاصة بك باستخدام واجهة API للمزوّدين. يربط كل إدخال مزوّداً بمحفظة مستلِم أو معرّف عميل للحفاظ على اتساق إعادة التوجيه والإحالات وwebhook.',
			ctaProviderList: 'قائمة المزوّدين',
			ctaBecomeProvider: 'كن مزوّداً جديداً',
			integrationCtaTitle: 'ابدأ قبول المدفوعات',
			integrationCtaBody:
				'هل أنت مستعد لقبول المدفوعات على موقعك؟ افتح منشئ النماذج، وأضف عناوين الاستلام لكل مزوّد، وحدد العملة، ثم انسخ نموذج HTML الثابت وابدأ تكاملك.',
			integrationCtaGenerateNow: 'أنشئ الآن'
		},
		providersPage: {
			metaTitle: 'المزوّدون — CorePay',
			metaDescription: 'جميع المزوّدين والتكاملات التي يدعمها CorePay.',
			title: 'المزوّدون',
			lead: 'جميع المزوّدين والتكاملات التي يدعمها CorePay.',
			listAriaLabel: 'قائمة المزوّدين',
			ctaTitle: 'كن مزوّداً لـ CorePay',
			ctaText: 'لست مدرجاً بعد؟ نحن نوسّع المنظومة باستمرار. تواصل معنا وسنراجع طلبك كمزوّد.',
			ctaButton: 'قدّم الآن',
			badgeSuspended: 'معلّق',
			badgeExpired: 'منتهي',
			providers: {
				ping: {
					description: '🇨🇭 منصة هجينة سويسرية للعملات المشفرة ووسائل الدفع التقليدية.'
				}
			}
		},
		supportPage: {
			metaTitle: 'الدعم — CorePay',
			metaDescription: 'احصل على المساعدة مع CorePay — اسأل الذكاء الاصطناعي أو أرسل طلب دعم عبر البريد الإلكتروني.'
		},
		keysPage: {
			metaTitle: 'سجل المفاتيح — CorePay',
			metaDescription: 'مفاتيح توقيع بأسلوب JWKS للتحقق من توقيعات webhook الخاصة بـ CorePay.',
			lead: 'استخدم /.well-known/jwks.json للتحقق من JWS المضغوط المنفصل في طلبات webhook.'
		},
		generatorPage: {
			metaTitle: 'نموذج الدفع — CorePay',
			title: 'منشئ نموذج الدفع',
			lead: 'املأ نفس معلمات بوابة /link، وأضف عنوان استلام واحداً على الأقل لكل مزوّد، ثم أنشئ مقطع HTML+CSS ثابتاً.',
			sectionEmbed: 'إعدادات التضمين',
			fieldLanguage: 'اللغة',
			sectionForm: 'المعلمات',
			sectionPreview: 'المعاينة',
			sectionSnippet: 'كود التضمين',
			generate: 'إنشاء HTML',
			copy: 'نسخ HTML',
			copied: 'تم النسخ',
			paymentVia: 'الدفع عبر',
			buttonPayment: 'ادفع',
			fieldAddress: 'عناوين الاستلام',
			addressBookPickProvider: 'المزوّد',
			addressBookAdd: 'إضافة',
			addressBookDelete: 'إزالة',
			fieldCurrency: 'العملة',
			fieldAmount: 'المبلغ',
			fieldWh: 'رابط webhook',
			requiredNote: 'أضف عنوان مزوّد واحداً على الأقل. العملة مطلوبة.'
		},
		infoPage: {
			metaTitle: 'معلومات النظام — CorePay',
			title: 'معلومات النظام',
			lead: 'نظرة تقنية عامة على هذا النشر — متطلبات المزوّد، ترحيل البيانات بين الخوادم، منشئ التضمين، توقيع webhook، وواجهات JSON API.',
			toc: 'في هذه الصفحة',
			navOverview: 'نظرة عامة',
			navGenerator: 'المنشئ',
			navLinkParams: 'معلمات رابط الدفع',
			navApi: 'REST API',
			navWebhooks: 'الويب هوك والتواقيع',
			navProviderRequirements: 'متطلبات المزوّد'
		}
	}
};

const ar: Translation = deepMergeDict(en as any, arPartial as DeepPartial<Translation>);
export default ar;
