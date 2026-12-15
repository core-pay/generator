import type { Translation } from '../i18n-types';
import type { DeepPartial } from '#lib/helpers/i18n.js';
import { deepMergeDict } from '#lib/helpers/i18n.js';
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
	common: {
		online: 'متصل',
		offline: 'غير متصل'
	},
	footer: {
		ecosystem: 'النظام البيئي',
		developers: 'المطورون',
		contact: 'اتصال',
		generator: 'المنشئ',
		info: 'معلومات',
		github: 'غيت هب',
		payto: 'باي تو',
		providers: 'المزوّدون',
		support: 'الدعم',
		coretalk: 'كور توك',
		termsOfService: 'شروط الخدمة',
		privacyPolicy: 'سياسة الخصوصية',
		keyRegistry: 'سجل المفاتيح',
		poweredBy: 'بدعم من MOTA'
	},
	modules: {
		support: {
			title: 'الدعم',
			supportType: 'نوع الدعم',
			askAI: 'اسأل الذكاء الاصطناعي',
			createTicket: 'إنشاء تذكرة',
			subject: 'الموضوع',
			question: 'السؤال',
			coreId: 'معرّف Core',
			followUpQuestion: 'سؤال متابعة',
			askYourQuestion: 'اكتب سؤالك…',
			send: 'إرسال',
			processing: 'جارٍ المعالجة…',
			sendTicketByEmail: 'إرسال التذكرة عبر البريد الإلكتروني',
			aiResponse: 'رد الذكاء الاصطناعي',
			errors: {
				pleaseEnterYourQuestion: 'يرجى إدخال سؤالك',
				aiServiceNotAvailable: 'خدمة الذكاء الاصطناعي غير متاحة',
				supportEmailNotConfigured: 'لم يتم إعداد بريد الدعم الإلكتروني',
				anErrorOccurredWhileAskingAI: 'حدث خطأ أثناء سؤال الذكاء الاصطناعي',
				failedToGetAIResponse: 'تعذّر الحصول على رد من الذكاء الاصطناعي',
				supportIsNotAvailable: 'الدعم غير متاح',
				coreIdError: 'يرجى إدخال معرّف Core صالح'
			},
			subjects: {
				general: 'استفسار عام',
				account: 'استفسار عن الحساب',
				technical: 'سؤال تقني',
				providerListing: 'إدراج مزوّد',
				other: 'أخرى'
			}
		},
		keyRegistry: {
			keyRegistry: 'سجل المفاتيح',
			welcome: 'مرحباً بك في سجل المفاتيح. هنا يمكنك العثور على جميع أنواع المفاتيح الخاصة بخدماتنا.',
			keyTypes: 'أنواع المفاتيح',
			keyTypeRegistry: 'سجل مفاتيح {key}',
			welcomeTypeRegistry: 'سجل لمفاتيح {key}. هنا يمكنك العثور على جميع المفاتيح المستخدمة في خدماتنا.',
			keyTypeInfo: 'أنواع المفاتيح',
			publicKeyFor: 'المفتاح العام لـ {keyName}',
			keyId: 'معرّف المفتاح: {keyId}',
			copyKey: 'نسخ المفتاح',
			downloadKey: 'تنزيل {keyName}',
			viewOnKeyServer: 'عرض على خادم المفاتيح',
			copiedToClipboard: 'تم نسخ المفتاح إلى الحافظة',
			failedToCopy: 'تعذر نسخ المفتاح',
			backToList: 'العودة إلى القائمة'
		}
	},
	content: {
		homePage: {
			metaTitle: 'CorePay — روابط دفع عالمية لامركزية',
			metaDescription:
				'أنشئ روابط دفع وتضمينات HTML ثابتة لمدفوعات عالمية لامركزية بنقرة واحدة.',
			heroTitle: 'CorePay',
			heroTagline: 'روابط دفع عالمية لامركزية وتضمينات HTML ثابتة لأي موقع.',
			heroLead:
				'أنشئ روابط دفع بنقرة واحدة، وانسخ تضمين HTML بلا JavaScript، ودع العملاء يدفعون عبر المزوّدين المدعومين حول العالم.',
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
					description: '🇨🇭 منصة هجينة سويسرية للعملات المشفرة والأصول المُرقمنة.'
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
			copyFailed: 'تعذر النسخ إلى الحافظة.',
			paymentVia: 'الدفع عبر',
			buttonPayment: 'ادفع',
			buttonDonation: 'تبرع',
			buttonPayWithReceiving: 'باستخدام {currency}',
			fieldAddress: 'عناوين الاستلام',
			fieldAddressHint:
				'يربط كل صف مزوّداً نشطاً واحداً بمحفظة استلام أو معرّف عميل. أعد ترتيب الصفوف لتحديد ترتيب القائمة المنسدلة عندما يكون لديك أكثر من مزوّد؛ ولا يحتاج الصف الواحد إلى حقل portal في التضمين.',
			addressBookPickProvider: 'المزوّد',
			addressBookReceiverPlaceholder: 'CB…',
			addressBookReceiverColumn: 'معرّف Core / المعرّف',
			addressBookProviderColumn: 'المزوّد',
			addressBookAdd: 'إضافة',
			addressBookMoveUp: 'انقل للأعلى',
			addressBookMoveDown: 'انقل للأسفل',
			addressBookDelete: 'إزالة',
			addressBookEmpty: 'لا توجد عناوين بعد — اختر مزوّداً، وأدخل المستلم، ثم أضف.',
			fieldCurrency: 'الأصل',
			fieldAmount: 'المبلغ',
			fieldDigitize: 'رقمنة الأصول',
			fieldDigitizeHint:
				'إذا لم يتمكن المزوّد من توفير العملة الورقية المطلوبة، فاسمح ببديل رقمي. يحدد المزوّد أو إعدادات المستخدم الخيار المفضّل.',
			fieldDl: 'المهلة',
			fieldDlHint: '≤400 = دقائق من وقت الدفع؛ القيم الأعلى = طابع Unix الزمني (ثوانٍ إذا كانت <1e12، وإلا ms).',
			fieldFiat: 'تسعير fiat',
			fieldSwap: 'تبديل (عملة التسليم)',
			fieldOrg: 'المؤسسة (≤25 حرفاً)',
			fieldItem: 'العنصر / الغرض (≤40 حرفاً)',
			fieldDataJson: 'بيانات إضافية (كائن JSON، ≤250 حرفاً canonical)',
			fieldPhoto: 'رابط صورة التاجر',
			fieldItemPhoto: 'رابط صورة العنصر',
			fieldWh: 'رابط webhook',
			fieldWhHintBefore:
				'يتم توقيع كل تسليم باستخدام JOSE EdDSA (ترويسة HTTP X-Signature: ‏JWS compact منفصل فوق جسم JSON الخام). تحقق باستخدام ',
			fieldWhSigningKeysLink: 'jwks.json',
			fieldWhHintAfter: ' (المُصدِر ومفاتيح Ed25519 بصيغة JWKS).',
			optionalLegend: 'حقول اختيارية',
			sectionAdvancedSettings: 'إعدادات متقدمة',
			fieldDonate: 'تبرع',
			fieldRc: 'متكرر',
			fieldRcHint: 'اترك الرقم فارغاً للتكرار في كل فترة (مثلاً كل يوم).',
			rcPeriodNone: 'لا شيء',
			rcPeriodDay: 'يوم',
			rcPeriodMonth: 'شهر',
			rcPeriodWeek: 'أسبوع',
			rcPeriodYear: 'سنة',
			requiredNote: 'أضف عنوان مزوّد واحداً على الأقل. الأصل مطلوب.',
			snippetEmpty: 'شغّل «إنشاء HTML» لإنتاج كود التضمين.'
		},
		infoPage: {
			metaTitle: 'معلومات النظام — CorePay',
			metaDescription:
				'مرجع المطورين لـ CorePay: متطلبات المزوّد، ترحيل بيانات المزوّد، منشئ تضمين الدفع، webhooks الموقّعة، التحقق عبر JOSE (EdDSA)، وواجهة REST API.',
			title: 'معلومات النظام',
			lead: 'نظرة تقنية عامة على هذا النشر — متطلبات المزوّد، ترحيل البيانات بين الخوادم، منشئ التضمين، توقيع webhook، وواجهات JSON API.',
			toc: 'في هذه الصفحة',
			navOverview: 'نظرة عامة',
			navStack: 'المكدس',
			navGenerator: 'المنشئ',
			navLinkParams: 'معلمات رابط الدفع',
			navApi: 'REST API',
			navWebhooks: 'الويب هوك والتواقيع',
			navDataApi: 'ترحيل بيانات المزوّد',
			navProviderRequirements: 'متطلبات المزوّد',
			overviewTitle: 'نظرة عامة',
			overviewP1:
				'CorePay هو موقع مبني على SvelteKit يوجّه الدافعين إلى المزوّدين المهيئين (منصات التبادل والتكاملات المشابهة)، ويمكنه تسجيل webhook موقّع لكل رابط دفع (ويُحفظ حتى يؤكد المزوّد العملية)، كما يوفّر واجهات JSON API صغيرة للقوائم والترحيل بين الخوادم.',
			overviewP2:
				'عادةً ما يبني المدمجون روابط أو نماذج تستدعي GET /link، ويستخدمون GET /api/v1/providers لقوائم الواجهة، ويتحققون من أجسام webhook عبر /.well-known/jwks.json.',
			stackTitle: 'المكدس والإعداد',
			stackP1:
				'يستخدم التطبيق حزمة MOTA ĐApp المبنية على SvelteKit. تأتي اللغات والتنقل من إعدادات الموقع (مثل vite-plugin-config)، وتُعرَّف مزوّدات الدفع في src/data/providers.ts (المعرّفات، الروابط، dataUrl الاختيارية، refCode الاختياري، remapKeys الاختيارية، التعليق، والانتهاء).',
			stackP2:
				'يقع معالج رابط الدفع تحت src/lib/server/link؛ وتُحفَظ القيم الاختيارية wh + data على GET /link داخل Cloudflare D1 باستخدام ربط Workers المحدد بالمتغير DB_BINDING_NAME. طبّق ملفات SQL من _migrations/ على قاعدة البيانات تلك. ويقوم POST /api/v1/data من جهة المزوّد بتجميع جسم webhook الموقّع وإرساله إلى الرابط المخزّن.',
			tableColRequirement: 'المتطلب',
			tableColDesc: 'الوصف',
			generatorTitle: 'منشئ تضمين الدفع',
			generatorP1:
				'يمكن لصفحة /generator إنشاء تضمين HTML أصلي (نموذج ثابت من دون JavaScript) أو تضمين Widget يُحمّل من /widget باستخدام سمات data-*. يستخدم الوضعان قواعد بوابة /link نفسها (العملة مطلوبة)، ويطلب الـ Widget HTML مُصيّراً من واجهة API ذات الإصدار.',
			linkParamsTitle: 'تكوين رابط الدفع (GET /link)',
			linkParamsIntro1:
				'هذا التدفق هو رابط دفع منظّف: يقوم CorePay بتطبيع معلماتك ثم يوجّه الدافع مباشرةً إلى تطبيق الدفع الخاص بالمزوّد. وهو ليس المنتج نفسه كرابط التاجر أو التسويق الخاص بذلك المزوّد، فهذه منتجات منفصلة.',
			linkParamsIntro2:
				'أنت تستدعي GET /link على أصل CorePay الخاص بك. تتحقق البوابة من سلسلة الاستعلام، وتحدّد المزوّد والجهة المستلمة، ثم ترد بتحويل HTTP 302 إلى رابط الدفع المهيأ لدى المزوّد (paymentUrl أو url في providers.ts). وعند ضبط wh، يتحقق CorePay منه ومن data الاختيارية، ويحفظهما في D1 باستخدام payment-id الجديد كمفتاح، ولا يضع wh أو data أبداً على رابط التحويل.',
			linkParamsIntro3:
				'يستخدم منشئ التضمين أسماء المعلمات الموجودة في الجدول الأول. تفتح المعاينة البرتقالية القيم الحالية في تبويب جديد. يوجد دفتر العناوين المضغوط (وأي محدد portal داخلي في تضمينات متعددة المزوّدين) فقط في طلب CorePay. في GET /link يمكنك استخدام المعلمة provider كمرادف لـ portal؛ ولا يتم إرسال أي منهما إلى تطبيق الدفع. أما على رابط المزوّد فالمعلمة address نفسها تعني معرف مستلم واحداً (المستلم الذي تم حله) وليس الدفتر المفصول بفواصل.',
			linkParamsInboundTitle: 'المعلمات في طلب CorePay /link',
			linkTableColParameter: 'المعلمة',
			linkTableColReq: 'مطلوب / اختياري',
			linkTableColDesc: 'الوصف',
			linkReqBadgeRequired: 'مطلوب',
			linkReqBadgeOptional: 'اختياري',
			linkParamDescAddress:
				'مطلوب في GET /link فقط: دفتر مضغوط مفصول بفواصل من providerId:receiver. يحله CorePay إلى مزوّد واحد ومعرّف مستفيد واحد. وعند التحويل، يُرسَل هذا المعرّف كقيمة استعلام address= واحدة (وليس كسلسلة الدفتر كاملة). يجب أن يكون كل provider id مسجلاً ونشطاً هنا.',
			linkParamDescCurrency:
				'رمز الأصل المستلَم (ويحوّله الخادم إلى أحرف صغيرة). يُسمح فقط بالحروف والأرقام و "." و "_" و "-".',
			linkParamDescPortal:
				'عندما يحتوي <code>address</code> على عدة أزواج <code>providerId:receiver</code> يكون هذا الحقل مطلوباً: يحدد provider id صف المستلم. ومع وجود زوج واحد فقط يصبح اختيارياً (وإذا وُجد يجب أن يطابق ذلك المعرف). خاص بـ CorePay فقط؛ ولا يُرسَل مع التحويل.',
			linkParamDescProvider:
				'مرادف لـ <code>portal</code> (بالقواعد نفسها). أرسل واحداً فقط من <code>portal</code> أو <code>provider</code> لكل طلب. خاص بـ CorePay فقط؛ ولا يُمرَّر أبداً إلى تطبيق الدفع.',
			linkParamDescLang:
				'لغة واجهة المستخدم / تطبيق الدفع؛ يجب أن تكون من اللغات المفعّلة في هذا الموقع. احذفها لاستخدام en افتراضياً.',
			linkParamDescAmount:
				'مقدار عشري موجب اختياري يُمرَّر إلى تطبيق الدفع.',
			linkParamDescDigitize:
				'اختياري. إذا كانت القيمة <code>true</code> أو <code>1</code> أو <code>yes</code>، تُرسل المعلمة بصيغة <code>digitize=true</code>. عندئذٍ يمكن للمزوّد تقديم بديل رقمي إذا لم تتوفر العملة الورقية المطلوبة. يحدد المزوّد أو إعدادات المستخدم الخيار المفضّل. إذا كانت القيمة <code>false</code> أو <code>0</code> أو <code>no</code>، أو حُذفت المعلمة، فلن تُرسل. ويعدّ المزوّد عدم إرسالها مساويًا للقيمة false.',
			linkParamDescDonate:
				'أرسل donate=1 لتمييز التدفق كتدفق تبرع عندما يدعم المزوّد ذلك.',
			linkParamDescRc:
				'نمط تكرار اختياري (مثل d أو m أو 3d أو 2w) تتحقق منه البوابة.',
			linkParamDescFiat:
				'رمز تسعير fiat اختياري (ويُحوَّل إلى أحرف صغيرة عند الإرسال).',
			linkParamDescDl:
				'موعد نهائي اختياري: القيم ≤400 تُعامل كعدد دقائق من الآن، والقيم الأكبر كوقت Unix (بالثواني إذا كان &lt;1e12، وإلا فبالملي ثانية). وتُرفض المواعيد الماضية.',
			linkParamDescSwap:
				'تلميح اختياري لعملة التسليم لتطبيق الدفع.',
			linkParamDescOrg:
				'وسم اختياري للمؤسسة، بحد أقصى 25 حرف Unicode.',
			linkParamDescItem:
				'وسم اختياري للعنصر أو الغرض، بحد أقصى 40 حرف Unicode.',
			linkParamDescPhoto:
				'رابط اختياري لصورة التاجر (https أو ipfs أو http على localhost). إذا كان تطبيق الدفع يقبل https فقط، فاستبدل <code>ipfs://</code> بالبوابة <code>https://ipf.sk/</code> مع الحفاظ على المسار نفسه (مثلاً <code>ipfs://bafy…/file</code> ← <code>https://ipf.sk/ipfs/bafy…/file</code>).',
			linkParamDescItemPhoto:
				'رابط اختياري لصورة العنصر (بنفس قواعد photo)، بما في ذلك إعادة كتابة <code>ipfs://</code> إلى <code>https://ipf.sk/</code> عندما تحتاج إلى https.',
			linkParamDescWh:
				'رابط webhook اختياري (موقع https آمن فقط؛ من دون localhost أو عناوين IP مباشرة). عند ضبطه، يتحقق CorePay منه، ويحفظه في D1 مع payment-id المُنشأ، ولا يضيفه إلى تحويل المزوّد. ويحدث الإرسال لاحقاً عندما يرسل خادمك الخلفي تفاصيل الدفع إلى /api/v1/data.',
			linkParamDescData:
				'كائن JSON اختياري (مرمّز في الرابط)؛ ولا يُسمح به إلا عند وجود wh. يُحوَّل إلى شكل قانوني (ترتيب المفاتيح وتصغير المسافات) قبل التخزين. ولا يُرسل على رابط دفع المزوّد. وعند وجوده يصبح <code>customData</code> في webhook الصادر.',
			linkParamsOutboundTitle: 'ما الذي يستقبله رابط الدفع لدى المزوّد النهائي',
			linkParamsOutboundIntro:
				'يتبع المتصفح التحويل إلى نقطة الدفع الفعلية لدى المزوّد، وهي البيئة التي يكمل فيها الدافع التحويل. يرسل CorePay المعلمات address= (معرف المستلم المحلول) وcurrency= (بحروف صغيرة) وpayment-id (جديد لكل تحويل). وتُضمَّن ref-code عندما يضبط providers.ts قيمة refCode. كما تُضمَّن lang= عندما لا تكون لغة الواجهة المحلولة هي الإنجليزية؛ وتُحذف للإنجليزية. ويُرسل كل صف اختياري أدناه فقط عندما يكون موجوداً وصالحاً في GET /link. ولا تُرسل معلمتا data وwh مطلقاً إلى المزوّد. كما لا تظهر معلمات الدفتر المضغوط وportal وprovider على هذا الرابط.',
			linkParamsOutboundRemapNote:
				'تسمح remapKeys الاختيارية لكل مزوّد في providers.ts بإعادة تسمية أي مفتاح استعلام افتراضي (مثل ref-code ← affiliate وpayment-id ← txn وamount ← amt) لتطبيق الدفع لدى ذلك المزوّد. المفاتيح في الخريطة هي الأسماء القانونية لـ CorePay، والمفاتيح غير المذكورة تبقى على اسمها الافتراضي. وينطبق الأمر نفسه على كل معلمة اختيارية مُمرَّرة في الجدول.',
			linkOutDescAddress:
				'معرف مستلم واحد: المستلم من دفترك للمزوّد المحدد (القيمة التي تأتي بعد providerId: في ذلك الصف). يطابق الاسم address ما في GET /link، لكنه هنا معرّف واحد وليس الدفتر المفصول بفواصل. ويقرأ تطبيق الدفع هذه القيمة من معلمة الاستعلام address.',
			linkOutDescCurrency: 'العملة المكتوبة بأحرف صغيرة من الطلب.',
			linkOutDescLang:
				'تُحذف عندما تكون لغة الدفع هي الإنجليزية (الافتراضية). وتظهر كـ lang= عندما يُحل الطلب إلى لغة غير إنجليزية مفعّلة في هذا الموقع.',
			linkOutDescRefCode:
				'اختيارية عندما يكون refCode مضبوطاً في providers.ts لهذا المزوّد؛ وتُرسل كـ ref-code إلا إذا أعادت remapKeys تسميتها.',
			linkOutDescPaymentId:
				'مطلوب. يُنشئه CorePay لهذا التحويل: UUID v4 بعد حذف الشرطات وبأحرف سداسية عشرية صغيرة (مثلاً a1b2c3d4e5f6789012345678abcdef). استخدمه في webhooks والتسويات؛ وقد تعيد remapKeys تسمية مفتاح الاستعلام.',
			linkOutDescAmount:
				'اختيارية. تُدرج عندما تُرسل في GET /link وتكون صالحة: مقدار عشري موجب. وقد تعيد remapKeys تسمية مفتاح الاستعلام.',
			linkOutDescDigitize:
				'اختيارية. تُدرج فقط عندما يرسل GET /link قيمة truthy للمعلمة <code>digitize</code> (<code>true</code> أو <code>1</code> أو <code>yes</code>)؛ والقيمة تكون <code>true</code>. وتُحذف إذا كانت false أو غائبة في طلب البوابة. وقد تعيد remapKeys تسمية مفتاح الاستعلام.',
			linkOutDescDl:
				'اختيارية. تُدرج عندما تُرسل في GET /link وتكون صالحة: موعد نهائي (≤400 = دقائق من الآن؛ الأكبر = وقت Unix بالثواني إذا كان &lt;1e12، وإلا فبالملي ثانية). تُرفض المواعيد الماضية عند البوابة.',
			linkOutDescFiat:
				'اختيارية. تُدرج عندما تُرسل في GET /link؛ وتكون القيمة بأحرف صغيرة على الرابط الصادر.',
			linkOutDescDonate:
				'اختيارية. تُدرج عندما تكون donate=1 أو true في GET /link.',
			linkOutDescRc:
				'اختيارية. تُدرج عندما تُرسل في GET /link مع نمط تكرار صالح (مثل d أو m أو 3d أو 2w)، وتحوَّل إلى أحرف صغيرة.',
			linkOutDescSwap:
				'اختيارية. تُدرج عندما تُرسل في GET /link (كتلميح لعملة التسليم في تطبيق الدفع).',
			linkOutDescOrg:
				'اختيارية. تُدرج عندما تُرسل في GET /link وتكون صالحة: وسم مؤسسة بحد أقصى 25 حرف Unicode.',
			linkOutDescItem:
				'اختيارية. تُدرج عندما تُرسل في GET /link وتكون صالحة: وسم عنصر أو غرض بحد أقصى 40 حرف Unicode.',
			linkOutDescPhoto:
				'اختيارية. تُدرج عندما تُرسل في GET /link وتكون صالحة: رابط صورة التاجر (https أو ipfs أو http على localhost). وللواجهات التي تقبل https فقط، أعد كتابة <code>ipfs://</code> إلى <code>https://ipf.sk/</code> مع الاحتفاظ بالمسار المكافئ (مثلاً عبر <code>/ipfs/…</code>).',
			linkOutDescItemPhoto:
				'اختيارية. تُدرج عندما تُرسل في GET /link وتكون صالحة: رابط صورة العنصر (بنفس قواعد photo)، بما في ذلك <code>ipfs://</code> ← <code>https://ipf.sk/</code> عند الحاجة.',
			linkExampleInboundTitle: 'مثال GET /link (بوابة CorePay)',
			linkExampleInboundNote:
				'يضرب هذا أولاً نشر CorePay الخاص بك، ثم يُعاد توجيه الدافع إلى المضيف والمسار الخاصين بالمزوّد.',
			linkExampleOutboundTitle: 'مثال على رابط لدى المزوّد (للتوضيح)',
			linkParamsProviderCustomizationNote:
				'يقوم متصفح الدافع بتحميل هذا الرابط لدى المزوّد النهائي. إذا كنت تعتمد مسبقاً على تخطيط مختلف لرابط الدفع أو إذا كان المزوّد لا يوثّق إلا صيغة ثابتة للرابط، فاتصل بنا من أجل التخصيص.',
			apiTitle: 'REST API — /api/v1/…',
			apiP1:
				'الاستجابات بصيغة JSON. يتم دعم OPTIONS، وتتضمن الاستجابات ترويسات CORS (مثل Access-Control-Allow-Origin: *) و X-APP-Version. استبدل جزء الإصدار إذا كان نشرُك يستخدم مجلد إصدار API مختلفاً.',
			apiLiProviders:
				'GET /api/v1/providers — كائن JSON يحتوي على مصفوفة providers من السجلات (id وtitle وurl وicon) لكل مزوّد نشط (غير معلق ولم يتجاوز تاريخ الانتهاء).',
			apiLiData:
				'POST /api/v1/data — يبلّغ الخادم الخلفي للمزوّد عن دفعة: JSON صارم يتضمن الحقول المطلوبة paymentId وamount وcurrency وstatus (sent أو completed) وaddressTo وaddressFrom، بالإضافة إلى الحقل المنطقي الاختياري <code>swap</code>. يبحث CorePay عن payment-id في D1؛ وإذا لم يجده يعيد HTTP 200 مع الجسم {{ "status": "ok", "wh": "notFound" }}. وإذا وجده، يبني JSON قانونياً (مع customData الاختيارية من الرابط)، ويوقّعه، ثم يرسله POST إلى wh المخزن مع X-Signature، ويعيد المحاولة حتى ثلاث مرات، ثم يعيد HTTP 200 مع {{ "status": "ok", "wh": "found", "delivered": &lt;boolean&gt; }}. الحد الأقصى للجسم 64 KiB.',
			apiLiHealth:
				'GET /api/v1/health — JSON يحتوي على الحقول status وtimestamp وenvironment وversion لفحوص التوافر.',
			apiLiPing:
				'GET /api/v1/ping — JSON بسيط يحتوي على status وmessage وtimestamp.',
			webhooksTitle: 'Webhooks و X-Signature',
			webhooksP1:
				'عندما يفتح الدافع GET /link مع وجود wh، يقوم CorePay بتخزين رابط webhook والبيانات الاختيارية في D1 تحت payment-id المُنشأ، ثم يعيد توجيه المتصفح إلى المزوّد. لا يحدث أي POST إلى خادمك وقت التحويل.',
			webhooksP2:
				'يستدعي الخادم الخلفي للمزوّد <code>POST /api/v1/data</code> مع المفاتيح المطلوبة في الجدول أدناه، ويمكنه إضافة <code>swap</code> اختيارية (منطقية) — وتُرفض المفاتيح غير المعروفة بخطأ 400. يدمج CorePay هذه القيم مع <code>customData</code> الاختيارية من الرابط، ويحوّل الكائن الكامل إلى صيغة قانونية (ترتيب المفاتيح وتصغيره)، ثم يوقّعه ويرسله <code>POST</code> إلى <code>wh</code> المسجّل مع <code>Content-Type: application/json</code>.',
			webhooksTableTitle: 'جسم JSON المرسَل إلى رابط webhook الخاص بك',
			webhooksTableColKey: 'مفتاح JSON',
			webhooksBodyDescPaymentId:
				'نفس قيمة <code>payment-id</code> الموجودة على رابط الدفع: UUID v4 من دون شرطات، مكوّن من 32 حرفاً سداسياً عشرياً صغيراً. استخدمه للمطابقة والتسوية.',
			webhooksBodyDescAmount:
				'المقدار العشري كسلسلة نصية (مثل <code>"100"</code> أو <code>"3.14"</code>) أو رقم JSON؛ ويُطبَّع إلى سلسلة عشرية في الجسم الصادر. وعندما تكون <code>swap</code> = <code>true</code>، فهذا هو المقدار بالعملة المُسلَّمة بعد المبادلة.',
			webhooksBodyDescCurrency:
				'رمز الأصل؛ ويحوّله CorePay إلى أحرف صغيرة. يُسمح فقط بالحروف والأرقام و "." و "_" و "-". وعندما تكون <code>swap</code> = <code>true</code>، فهذه هي العملة المُسلَّمة بعد مبادلة المزوّد.',
			webhooksBodyDescSwap:
				'قيمة منطقية اختيارية من <code>POST /api/v1/data</code> الخاص بالمزوّد. تعني <code>true</code> أن المزوّد بدّل الأصل إلى أصل مختلف عن الذي طلبه الدافع أصلاً؛ وعندها تكون <code>amount</code> و <code>currency</code> هما قيمتا ما تم تسليمه فعلياً بعد المبادلة. احذفها أو استخدم <code>false</code> عندما لا تحدث مبادلة.',
			webhooksBodyDescStatus:
				'<code>sent</code> — أرسل المستخدم التحويل أو قدّمه في المنصة (قيد التنفيذ). <code>completed</code> — يبلّغ المزوّد بأن الأموال أُضيفت إلى حساب التاجر.',
			webhooksBodyDescAddressTo:
				'المعرّف في جهة الاستلام (مثل حساب التاجر أو معرف الإيداع) كما يبلّغ عنه المزوّد.',
			webhooksBodyDescAddressFrom:
				'المعرّف في جهة الإرسال (مثل محفظة المستخدم أو معرف حساب المنصة) كما يبلّغ عنه المزوّد.',
			webhooksBodyDescCustomData:
				'يظهر فقط إذا تضمّن GET /link من الدافع قيمة <code>data</code> صالحة. وهو كائن JSON القانوني من الرابط (مع ترتيب المفاتيح وتصغيره عند التخزين)؛ ثم يُحوَّل حمل webhook الكامل إلى صيغة قانونية مرة أخرى وقت الإرسال.',
			webhooksP3:
				'الترويسة <code>X-Signature</code>: JWS مدمج منفصل (JOSE، EdDSA / Ed25519، RFC 7797 مع <code>b64:false</code>) على بايتات UTF-8 الدقيقة لجسم JSON — بالشكل <code>protected..signature</code> (نقطتان).',
			webhooksP4:
				'يستخدم التسليم حتى ثلاث محاولات (فوراً، ثم بعد 10 ثوانٍ، ثم بعد 60 ثانية). تحقّق من التواقيع باستخدام المفاتيح في <code>/.well-known/jwks.json</code>.',
			webhooksExampleTitle:
				'مثال على جسم JSON الذي يستقبله webhook لديك (ولا يظهر customData إلا إذا تضمّن رابط الدافع data):',
			dataApiTitle: 'ترحيل بيانات المزوّد — POST /api/v1/data',
			dataApiP1:
				'يُستدعى من خوادم المزوّد (وليس من متصفح الدافع). يجب أن يكون الجسم كائن JSON يحتوي فقط على مفاتيح webhook المطلوبة الموجودة في الجدول أعلاه، مع <code>swap</code> اختيارية (منطقية)، ومن دون <code>customData</code> أو <code>wh</code> — لأن الرابط الهدف ضُبط في GET /link الأصلي. وعندما يكون لدى المزوّد JWKS مهيأ، وقّع جسم UTF-8 الدقيق وأرسل JWS المدمج المنفصل في <code>X-Signature</code>.',
			dataApiP2:
				'إذا لم يوجد صف مطابق لـ paymentId فستكون الاستجابة مع ذلك HTTP 200 مع <code>{{ "status": "ok", "wh": "notFound" }}</code>. وإذا وُجد صف، يتحقق CorePay أولاً من <code>X-Signature</code> مقابل JWKS الخاص بالمزوّد والمحلول من رابط الدفع المخزن، ثم يوقّع ويرسل POST إلى wh المسجّل؛ وتكون الاستجابة <code>{{ "status": "ok", "wh": "found", "delivered": &lt;boolean&gt; }}</code> بعد انتهاء المحاولات. تعيد التواقيع المفقودة أو غير الصالحة 401. وإذا لم يكن التوقيع مهيأً، أو كان env DB_BINDING_NAME غير مضبوط، أو كانت D1 غير متاحة، أو كانت هجرة بيانات المزوّد غير موجودة، فقد تستقبل 503.',
			providerRequirementsTitle: 'متطلبات المزوّد',
			providerRequirementsIntro:
				'توقعات مزوّدي الدفع الذين يدمجون CorePay: قدّموا رابط دفع يملأ تفاصيل التحويل مسبقاً في بوابتكم، واقبلوا معرّف الدفع الخاص بنا، وأكدوا التسويات لنا، وامنحونا رمز إحالة للمستخدمين الذين نرسلهم إليكم.',
			providerRequirementsReqPaymentLink: 'رابط الدفع',
			providerRequirementsDescPaymentLink:
				'أنشئ رابط دفع تكون مهمته تعبئة معلومات التحويل مسبقاً عندما يفتح الدافع بوابتك.',
			providerRequirementsReqPaymentId: 'متغير معرّف الدفع',
			providerRequirementsDescPaymentId:
				'ادمج متغير معرّف الدفع الذي نرسله لك — استخدمه داخل تدفقك وحافظ على اتساقه من البداية إلى النهاية.',
			providerRequirementsReqWebhook: 'Webhook بعد التحويل الناجح',
			providerRequirementsDescWebhook:
				'بعد أن تعرف حالة الدفع، أرسل JSON إلى /api/v1/data لدينا مع paymentId وamount وcurrency وstatus (sent أو completed) وaddressTo وaddressFrom (ومع swap منطقية اختيارية إذا غيّرت الأصل). وإذا كان مزوّدك يوقّع الاستدعاءات الراجعة، فانشر JWKS ووقّع الجسم الدقيق في <code>X-Signature</code> لكي يتمكن CorePay من التحقق منه قبل تسليم webhook الخاص بالتاجر.',
			providerRequirementsReqReferral: 'رمز الإحالة',
			providerRequirementsDescReferral:
				'أنشئ لنا رمز إحالة حتى تُنسب المستخدمون الذين نرسلهم بشكل صحيح.',
			providerSignatureTitle: 'استدعاء راجع موقّع من المزوّد',
			providerSignatureBody:
				'عندما يكون لدى المزوّد المحدد رابط JWKS مهيأ في <code>src/data/providers.ts</code>، يجب أن يتضمن <code>POST /api/v1/data</code> قيمة JWS مدمجة منفصلة في <code>X-Signature</code> على جسم الطلب الدقيق بترميز UTF-8. يحل CorePay المزوّد من <code>paymentId</code> المخزن، ويجلب <code>jwks.json</code> الخاص بذلك المزوّد، ويعيد <code>401</code> عندما يكون التوقيع مفقوداً أو مشوهاً أو موقّعاً بمفتاح خاطئ.',
			jwksTitle: 'إنشاء مفاتيح Ed25519 و JWKS',
			jwksStep1:
				'أنشئ زوج مفاتيح Ed25519 واحتفظ بـ JWK الخاص على خادمك فقط.',
			jwksStep2:
				'عيّن قيمة <code>kid</code> ثابتة مثل <code>signing-key-01</code>.',
			jwksStep3:
				'انشر الجزء العام فقط على نقطة HTTPS مثل <code>https://your-domain/.well-known/jwks.json</code>.',
			jwksStep4:
				'وقّع جسم JSON الدقيق لـ <code>POST /api/v1/data</code> بترميز UTF-8 على شكل JWS مدمج منفصل باستخدام <code>alg=EdDSA</code> و <code>b64=false</code>، ثم أرسله في <code>X-Signature</code>.',
			jwksStep5:
				'اضبط <code>keyFile</code> على رابط JWKS الخاص بك، واضبط اختيارياً <code>keyId</code> في <code>src/data/providers.ts</code> حتى يتمكن CorePay من التحقق من الاستدعاء الراجع.',
			jwksPrivateLabel: 'JWK خاص محفوظ على الخادم الخلفي للمزوّد',
			jwksPublicLabel: 'JWKS عام منشور على <code>/.well-known/jwks.json</code>',
			versionNote:
				'قد تتضمن استجابات API الترويسة X-APP-Version (المأخوذة من VITE_APP_VERSION وقت البناء).'
		}
	}
};

const ar: Translation = deepMergeDict(en as any, arPartial as DeepPartial<Translation>);
export default ar;
