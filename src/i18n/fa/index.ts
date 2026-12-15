import type { Translation } from '../i18n-types';
import type { DeepPartial } from '#lib/helpers/i18n.js';
import { deepMergeDict } from '#lib/helpers/i18n.js';
import en from '../en/index';

const faPartial: DeepPartial<Translation> = {
	language: {
		name: 'فارسی',
		fullName: 'فارسی',
		descriptiveName: 'فارسی',
		code: 'fa',
		icon: '🇮🇷',
		rtl: true
	},

	navbar: {
		home: 'خانه',
		generator: 'سازنده',
		info: 'اطلاعات',
		providers: 'ارائه‌دهندگان',
		support: 'پشتیبانی'
	},
	common: {
		online: 'آنلاین',
		offline: 'آفلاین'
	},

	footer: {
		home: 'خانه',
		ecosystem: 'اکوسیستم',
		developers: 'توسعه‌دهندگان',
		contact: 'تماس',
		generator: 'سازنده',
		info: 'اطلاعات',
		github: 'گیت‌هاب',
		payto: 'پی تو',
		providers: 'ارائه‌دهندگان',
		support: 'پشتیبانی',
		coretalk: 'کور تاک',
		termsOfService: 'شرایط استفاده',
		privacyPolicy: 'حریم خصوصی',
		keyRegistry: 'ثبت کلیدها',
		poweredBy: 'قدرت‌گرفته از MOTA'
	},

	modules: {
		support: {
			title: 'پشتیبانی',
			supportType: 'نوع پشتیبانی',
			askAI: 'از هوش مصنوعی بپرسید',
			createTicket: 'ایجاد تیکت',
			subject: 'موضوع',
			question: 'پرسش',
			coreId: 'شناسه Core',
			followUpQuestion: 'سؤال پیگیری',
			askYourQuestion: 'سؤال خود را بپرسید…',
			send: 'ارسال',
			processing: 'در حال پردازش…',
			sendTicketByEmail: 'ارسال تیکت با ایمیل',
			aiResponse: 'پاسخ هوش مصنوعی',
			errors: {
				pleaseEnterYourQuestion: 'لطفاً پرسش خود را وارد کنید',
				aiServiceNotAvailable: 'سرویس هوش مصنوعی در دسترس نیست',
				supportEmailNotConfigured: 'ایمیل پشتیبانی پیکربندی نشده است',
				anErrorOccurredWhileAskingAI: 'هنگام پرسش از هوش مصنوعی خطایی رخ داد',
				failedToGetAIResponse: 'دریافت پاسخ از هوش مصنوعی ناموفق بود',
				supportIsNotAvailable: 'پشتیبانی در دسترس نیست',
				coreIdError: 'لطفاً یک شناسه Core معتبر وارد کنید'
			},
			subjects: {
				general: 'درخواست عمومی',
				account: 'درخواست حساب',
				technical: 'پرسش فنی',
				providerListing: 'فهرست ارائه‌دهنده',
				other: 'سایر'
			}
		},
		keyRegistry: {
			keyRegistry: 'ثبت کلیدها',
			welcome: 'به ثبت کلیدها خوش آمدید. در اینجا می‌توانید همه نوع کلیدهای مورد استفاده در خدمات ما را پیدا کنید.',
			keyTypes: 'انواع کلید',
			keyTypeRegistry: 'ثبت کلیدهای {key}',
			welcomeTypeRegistry: 'ثبت کلیدهای {key}. در اینجا می‌توانید همه کلیدهای مورد استفاده در خدمات ما را پیدا کنید.',
			keyTypeInfo: 'انواع کلید',
			publicKeyFor: 'کلید عمومی برای {keyName}',
			keyId: 'شناسه کلید: {keyId}',
			copyKey: 'کپی کلید',
			downloadKey: 'دانلود {keyName}',
			viewOnKeyServer: 'نمایش در سرور کلید',
			copiedToClipboard: 'کلید در کلیپ‌بورد کپی شد',
			failedToCopy: 'کپی کلید انجام نشد',
			backToList: 'بازگشت به فهرست'
		}
	},

	content: {
		homePage: {
			metaTitle: 'CorePay — لینک‌های پرداخت جهانی غیرمتمرکز',
			metaDescription:
				'لینک‌های پرداخت و فرم‌های HTML ایستا برای پرداخت‌های جهانی غیرمتمرکز با یک کلیک بسازید.',
			heroTagline: 'لینک‌های پرداخت جهانی غیرمتمرکز و فرم‌های HTML ایستا برای هر وب‌سایت.',
			heroLead:
							'لینک‌های پرداخت یک‌کلیکی بسازید، یک فرم HTML بدون JavaScript کپی کنید و اجازه دهید مشتریان در سراسر جهان از طریق ارائه‌دهندگان پشتیبانی‌شده پرداخت کنند.',
			ctaBuildEmbed: 'ساخت فرم پرداخت',
			ctaSystemInfo: 'اطلاعات سیستم',
			ctaProviders: 'ارائه‌دهندگان',
			ctaSupport: 'پشتیبانی',
			ctaKeyRegistry: 'ثبت کلیدها',
			topicsTitle: 'کارهایی که اینجا می‌توانید انجام دهید',
			topicGatewayTitle: 'درگاه لینک پرداخت',
			topicGatewayBody:
				'GET /link دفترچه آدرس را به صورت جفت‌های providerId:receiver پردازش می‌کند. اگر فقط یک جفت وجود داشته باشد، portal یا provider اختیاری است؛ اگر چند جفت باشد، portal یا provider ارائه‌دهنده را انتخاب می‌کند. در بازهدایت، پارامتر address= فقط همان شناسه گیرنده را به همراه currency و فیلدهای دیگر می‌فرستد، نه کل رشته دفترچه آدرس. portal و provider هرگز ارسال نمی‌شوند.',
			topicGeneratorTitle: 'سازنده فرم پرداخت',
			topicGeneratorBody:
				'یک فرم ساده HTML+CSS (بدون JavaScript) تولید می‌کند که با همان فیلدهای درگاه به /link این سایت ارسال می‌شود. اگر چند ردیف آدرس داشته باشید انتخاب‌گر ارائه‌دهنده اضافه می‌شود؛ با یک ردیف چنین انتخاب‌گری وجود ندارد.',
			topicApiTitle: 'APIهای REST',
			topicApiBody:
				'از GET /api/v1/providers برای فهرست یکپارچه‌سازی‌های فعال، از GET health و ping برای عملیات، و از POST /api/v1/data از سمت بک‌اند ارائه‌دهنده برای تحویل امضاشده به webhook ذخیره‌شده با payment-id استفاده کنید.',
			topicWebhooksTitle: 'Webhookهای امضاشده',
			topicWebhooksBody:
				'فروشندگان می‌توانند با GET /link مقدار wh را ثبت کنند؛ پس از POST کردن داده‌های پرداخت به /api/v1/data، CorePay یک JSON مینیمال و canonical به همراه X-Signature (JWS فشرده جداشده، EdDSA) ارسال می‌کند. با /.well-known/jwks.json آن را بررسی کنید.',
			topicKeysTitle: 'کلیدهای امضای webhook',
			topicKeysBody:
				'کلیدهای عمومی Ed25519 در قالب JWKS در /.well-known/jwks.json برای حسابرسان و یکپارچه‌سازانی که امضای webhookهای خروجی این نمونه CorePay را بررسی می‌کنند.',
			topicProvidersTitle: 'فهرست ارائه‌دهندگان',
			topicProvidersBody:
				'صرافی‌ها و برنامه‌های پشتیبانی‌شده، URLهای خروجی و وضعیت را مرور کنید. فهرست JSON برای رابط کاربری شما از API ارائه‌دهندگان می‌آید.',
			multiProviderTitle: 'پشتیبانی از چند ارائه‌دهنده',
			multiProviderBody:
				'چند ارائه‌دهنده پرداخت به‌صورت بومی پشتیبانی می‌شوند. کاربران نهایی می‌توانند از طریق لینک‌های اشتراکی /link، فرم‌های HTML ایستا از سازنده، یا صفحه پرداخت شما با استفاده از API ارائه‌دهندگان، محل پرداخت را از منوی کشویی انتخاب کنند. هر ورودی یک ارائه‌دهنده را به کیف پول گیرنده یا شناسه مشتری متصل می‌کند تا بازهدایت، ارجاع و webhookها سازگار بمانند.',
			ctaProviderList: 'فهرست ارائه‌دهندگان',
			ctaBecomeProvider: 'ارائه‌دهنده جدید شوید',
			integrationCtaTitle: 'پرداخت دریافت کنید',
			integrationCtaBody:
				'آماده‌اید در سایت خود پرداخت بپذیرید؟ سازنده فرم را باز کنید، آدرس‌های دریافت را برای هر ارائه‌دهنده اضافه کنید، ارز را تنظیم کنید، سپس فرم HTML ایستا را کپی کنید و یکپارچه‌سازی خود را شروع کنید.',
			integrationCtaGenerateNow: 'اکنون بسازید'
		},
		providersPage: {
			metaTitle: 'ارائه‌دهندگان — CorePay',
			title: 'ارائه‌دهندگان',
			lead: 'همه ارائه‌دهندگان و یکپارچه‌سازی‌های پشتیبانی‌شده توسط CorePay.',
			listAriaLabel: 'فهرست ارائه‌دهندگان',
			ctaTitle: 'ارائه‌دهنده CorePay شوید',
			ctaText: 'هنوز فهرست نشده‌اید؟ ما دائماً در حال گسترش اکوسیستم هستیم. با ما تماس بگیرید تا درخواست شما را بررسی کنیم.',
			ctaButton: 'درخواست',
			badgeSuspended: 'معلق',
			badgeExpired: 'منقضی',
			providers: {
				ping: {
					description: '🇨🇭 پلتفرم هیبریدی سوئیسی برای ارزهای دیجیتال و دارایی‌های دیجیتالی‌شده.'
				}
			}
		},
		supportPage: {
			metaTitle: 'پشتیبانی — CorePay',
			metaDescription: 'برای CorePay کمک بگیرید — از هوش مصنوعی بپرسید یا درخواست پشتیبانی را با ایمیل ارسال کنید.'
		},
		keysPage: {
			metaTitle: 'ثبت کلیدها — CorePay',
			metaDescription: 'کلیدهای امضای سبک JWKS برای بررسی امضای webhookهای CorePay.',
			lead: 'از /.well-known/jwks.json برای بررسی JWS جداشده در درخواست‌های webhook استفاده کنید.'
		},
		generatorPage: {
			metaTitle: 'فرم پرداخت — CorePay',
			title: 'سازنده فرم پرداخت',
			lead: 'همان پارامترهای درگاه /link را پر کنید، حداقل یک آدرس دریافت برای هر ارائه‌دهنده اضافه کنید و کد HTML+CSS ایستا بسازید.',
			sectionEmbed: 'تنظیمات فرم',
			fieldLanguage: 'زبان',
			sectionForm: 'پارامترها',
			sectionPreview: 'پیش‌نمایش',
			sectionSnippet: 'کد فرم',
			generate: 'تولید HTML',
			copy: 'کپی HTML',
			copied: 'کپی شد',
			copyFailed: 'کپی در کلیپ‌بورد انجام نشد.',
			paymentVia: 'پرداخت از طریق',
			buttonPayment: 'پرداخت',
			buttonDonation: 'اهدا',
			buttonPayWithReceiving: 'با {currency}',
			fieldAddress: 'آدرس‌های دریافت',
			fieldAddressHint:
				'هر ردیف یک ارائه‌دهنده فعال را به یک کیف پول دریافت یا شناسه مشتری متصل می‌کند. اگر چند ارائه‌دهنده دارید، با جابه‌جایی ردیف‌ها ترتیب فهرست کشویی را مشخص کنید؛ یک ردیف تکی در فرم به portal نیاز ندارد.',
			addressBookPickProvider: 'ارائه‌دهنده',
			addressBookReceiverPlaceholder: 'CB…',
			addressBookReceiverColumn: 'شناسه Core / شناسه',
			addressBookProviderColumn: 'ارائه‌دهنده',
			addressBookAdd: 'افزودن',
			addressBookMoveUp: 'انتقال به بالا',
			addressBookMoveDown: 'انتقال به پایین',
			addressBookDelete: 'حذف',
			addressBookEmpty: 'هنوز آدرسی وجود ندارد — یک ارائه‌دهنده انتخاب کنید، گیرنده را وارد کنید، سپس اضافه کنید.',
			fieldCurrency: 'دارایی',
			fieldAmount: 'مقدار',
			fieldDigitize: 'دیجیتالی‌سازی دارایی‌ها',
			fieldDigitizeHint:
				'اگر ارائه‌دهنده ارز رایج درخواستی را نداشته باشد، یک جایگزین دیجیتال مجاز است. ارائه‌دهنده یا تنظیمات کاربر گزینه ترجیحی را تعیین می‌کند.',
			fieldDl: 'مهلت',
			fieldDlHint: '≤400 = دقیقه از زمان پرداخت؛ مقدار بالاتر = زمان Unix (ثانیه اگر <1e12، وگرنه ms).',
			fieldFiat: 'نرخ فیات',
			fieldDonate: 'اهدا',
			fieldRc: 'تکرارشونده',
			fieldRcHint: 'برای تکرار در هر بازه (مثلاً هر روز)، عدد را خالی بگذارید.',
			rcPeriodNone: 'هیچ‌کدام',
			rcPeriodDay: 'روز',
			rcPeriodMonth: 'ماه',
			rcPeriodWeek: 'هفته',
			rcPeriodYear: 'سال',
			fieldSwap: 'تعویض (ارز تحویل‌شده)',
			fieldOrg: 'سازمان (حداکثر ۲۵ کاراکتر)',
			fieldItem: 'مورد / هدف (حداکثر ۴۰ کاراکتر)',
			fieldDataJson: 'داده اضافی (شیء JSON، حداکثر ۲۵۰ کاراکتر canonical)',
			fieldPhoto: 'آدرس عکس پذیرنده',
			fieldItemPhoto: 'آدرس عکس مورد',
			fieldWh: 'آدرس webhook',
			fieldWhHintBefore:
				'هر ارسال با JOSE EdDSA امضا می‌شود (هدر HTTP X-Signature: ‏JWS compact جداشده روی بدنه خام JSON). برای بررسی از ',
			fieldWhSigningKeysLink: 'jwks.json',
			fieldWhHintAfter: ' استفاده کنید (issuer و کلیدهای Ed25519 در قالب JWKS).',
			optionalLegend: 'فیلدهای اختیاری',
			sectionAdvancedSettings: 'تنظیمات پیشرفته',
			requiredNote: 'حداقل یک آدرس ارائه‌دهنده اضافه کنید. دارایی الزامی است.',
			snippetEmpty: 'برای تولید کد فرم، «تولید HTML» را اجرا کنید.'
		},
		infoPage: {
			metaTitle: 'اطلاعات سیستم — CorePay',
			metaDescription:
				'مرجع توسعه‌دهندگان برای CorePay: الزامات ارائه‌دهنده، انتقال داده ارائه‌دهنده، سازنده پرداخت تعبیه‌شده، webhookهای امضاشده، راستی‌آزمایی JOSE (EdDSA) و REST API.',
			title: 'اطلاعات سیستم',
			lead: 'نمای فنی این استقرار: الزامات ارائه‌دهنده، انتقال داده سرور به سرور، سازنده فرم، امضای webhook و APIهای JSON.',
			toc: 'در این صفحه',
			navOverview: 'نمای کلی',
			navStack: 'پشته',
			navGenerator: 'سازنده',
			navLinkParams: 'پارامترهای لینک پرداخت',
			navApi: 'API REST',
			navWebhooks: 'Webhookها و امضاها',
			navDataApi: 'انتقال داده ارائه‌دهنده',
			navProviderRequirements: 'الزامات ارائه‌دهنده',
			overviewTitle: 'نمای کلی',
			overviewP1:
				'CorePay یک سایت مبتنی بر SvelteKit است که پرداخت‌کنندگان را به ارائه‌دهندگان پیکربندی‌شده (صرافی‌ها و یکپارچه‌سازی‌های مشابه) هدایت می‌کند، می‌تواند برای هر لینک پرداخت یک webhook امضاشده ثبت کند (تا زمان تأیید ارائه‌دهنده ذخیره می‌شود) و APIهای JSON کوچکی برای فهرست‌ها و ارتباط سرور به سرور ارائه می‌دهد.',
			overviewP2:
				'یکپارچه‌سازها معمولاً لینک یا فرم‌هایی می‌سازند که GET /link را فراخوانی می‌کند، برای فهرست‌های رابط کاربری از GET /api/v1/providers استفاده می‌کنند و بدنه webhook را با /.well-known/jwks.json راستی‌آزمایی می‌کنند.',
			stackTitle: 'پشته و پیکربندی',
			stackP1:
				'این برنامه از پشته MOTA ĐApp (SvelteKit) استفاده می‌کند. زبان‌ها و ناوبری از پیکربندی سایت می‌آیند (مثلاً vite-plugin-config)؛ ارائه‌دهندگان پرداخت در src/data/providers.ts تعریف می‌شوند (ids، URLs، dataUrl اختیاری، refCode اختیاری، remapKeys اختیاری، تعلیق و انقضا).',
			stackP2:
				'پردازشگر لینک پرداخت در src/lib/server/link قرار دارد؛ مقادیر اختیاری wh + data در GET /link با استفاده از Workers binding با نام env DB_BINDING_NAME در Cloudflare D1 ذخیره می‌شوند. SQL موجود در _migrations/ را روی آن پایگاه داده اعمال کنید. درخواست POST /api/v1/data از سمت ارائه‌دهنده، بدنه webhook امضاشده را می‌سازد و آن را به URL ذخیره‌شده ارسال می‌کند.',
			tableColRequirement: 'الزام',
			tableColDesc: 'توضیح',
			generatorTitle: 'سازنده فرم پرداخت',
			generatorP1:
				'صفحه /generator می‌تواند یک embed بومی HTML (فرم ایستا بدون JavaScript) یا یک embed از نوع Widget بسازد که از /widget با ویژگی‌های data-* بارگذاری می‌شود. هر دو حالت از همان قواعد درگاه /link پیروی می‌کنند (currency الزامی است) و Widget HTML رندرشده را از API نسخه‌دار دریافت می‌کند.',
			linkParamsTitle: 'ترکیب لینک پرداخت (GET /link)',
			linkParamsIntro1:
				'این فرایند یک لینک پرداخت تمیزشده است: CorePay پارامترهای شما را نرمال‌سازی می‌کند و کاربر پرداخت‌کننده را مستقیم به برنامه پرداخت ارائه‌دهنده می‌فرستد. این با لینک بازاریابی یا merchant اختصاصی خود ارائه‌دهنده یکسان نیست؛ آن‌ها محصولات جداگانه هستند.',
			linkParamsIntro2:
				'شما GET /link را روی origin مربوط به CorePay خود فراخوانی می‌کنید. درگاه query را اعتبارسنجی می‌کند، ارائه‌دهنده و گیرنده را حل می‌کند و سپس با HTTP 302 به آدرس پرداخت پیکربندی‌شده ارائه‌دهنده (paymentUrl یا url در providers.ts) پاسخ می‌دهد. وقتی wh تنظیم شده باشد، CorePay آن و data اختیاری را اعتبارسنجی و با payment-id جدید در D1 ذخیره می‌کند و هرگز wh یا data را روی آدرس redirect قرار نمی‌دهد.',
			linkParamsIntro3:
				'سازنده فرم از نام پارامترهای جدول اول استفاده می‌کند. پیش‌نمایش نارنجی، مقادیر فعلی را در تب جدید باز می‌کند. دفترچه آدرس فشرده (و هر انتخاب‌گر portal داخلی در فرم‌های چندارائه‌دهنده) فقط در درخواست CorePay وجود دارد. در GET /link می‌توانید از پارامتر provider به‌عنوان هم‌معنی portal استفاده کنید؛ هیچ‌کدام به برنامه پرداخت ارسال نمی‌شوند. در URL ارائه‌دهنده، همان نام address به معنی یک شناسه گیرنده واحد است، نه کل دفترچه جداشده با ویرگول.',
			linkParamsInboundTitle: 'پارامترهای درخواست CorePay /link',
			linkTableColParameter: 'پارامتر',
			linkTableColReq: 'الزامی / اختیاری',
			linkTableColDesc: 'توضیح',
			linkReqBadgeRequired: 'الزامی',
			linkReqBadgeOptional: 'اختیاری',
			linkParamDescAddress:
				'فقط در GET /link الزامی است: دفترچه فشرده providerId:receiver که با ویرگول جدا شده. CorePay آن را به یک ارائه‌دهنده و یک شناسه گیرنده واحد تبدیل می‌کند. در redirect، این شناسه به‌عنوان یک مقدار query با نام address= ارسال می‌شود (نه کل رشته دفترچه). هر provider id باید اینجا ثبت و فعال باشد.',
			linkParamDescCurrency:
				'کد دارایی دریافتی (که توسط سرور به حروف کوچک تبدیل می‌شود). فقط حروف، رقم‌ها، "."، "_" و "-".',
			linkParamDescPortal:
				'اگر <code>address</code> شامل چند جفت <code>providerId:receiver</code> باشد، این فیلد الزامی است: همان provider id سطر گیرنده را انتخاب می‌کند. با یک جفت واحد، اختیاری است (و اگر وجود داشته باشد باید با همان id برابر باشد). فقط برای CorePay است و در redirect ارسال نمی‌شود.',
			linkParamDescProvider:
				'هم‌معنی <code>portal</code> است (با همان قواعد). در هر درخواست فقط یکی از <code>portal</code> یا <code>provider</code> را بفرستید. فقط مخصوص CorePay است و هرگز به برنامه پرداخت منتقل نمی‌شود.',
			linkParamDescLang:
				'زبان رابط / برنامه پرداخت؛ باید یکی از localeهای فعال همین سایت باشد. برای استفاده از en پیش‌فرض آن را حذف کنید.',
			linkParamDescAmount:
				'مقدار دهدهی مثبت اختیاری که به برنامه پرداخت ارسال می‌شود.',
			linkParamDescDigitize:
				'اختیاری. اگر مقدار <code>true</code>، <code>1</code> یا <code>yes</code> باشد، پارامتر به‌صورت <code>digitize=true</code> ارسال می‌شود. در این صورت، اگر ارز رایج درخواستی موجود نباشد، ارائه‌دهنده می‌تواند یک جایگزین دیجیتال پیشنهاد کند. ارائه‌دهنده یا تنظیمات کاربر گزینه ترجیحی را تعیین می‌کند. اگر مقدار <code>false</code>، <code>0</code> یا <code>no</code> باشد یا پارامتر حذف شود، ارسال نمی‌شود. ارائه‌دهندگان نبود پارامتر را معادل false در نظر می‌گیرند.',
			linkParamDescDonate:
				'برای علامت‌گذاری فرایند اهدا، وقتی ارائه‌دهنده پشتیبانی می‌کند donate=1 بفرستید.',
			linkParamDescRc:
				'الگوی تکرارشونده اختیاری (مثل d، m، 3d، 2w) که توسط درگاه اعتبارسنجی می‌شود.',
			linkParamDescFiat:
				'نماد اختیاری برای نرخ fiat که هنگام ارسال به حروف کوچک تبدیل می‌شود.',
			linkParamDescDl:
				'مهلت اختیاری: مقادیر ≤400 به‌عنوان دقیقه از اکنون در نظر گرفته می‌شوند؛ مقادیر بزرگ‌تر به‌عنوان زمان Unix (ثانیه اگر &lt;1e12، وگرنه میلی‌ثانیه). مهلت‌های گذشته رد می‌شوند.',
			linkParamDescSwap:
				'راهنمای اختیاری برای ارز تحویل‌شده در برنامه پرداخت.',
			linkParamDescOrg:
				'برچسب اختیاری سازمان، حداکثر 25 کاراکتر Unicode.',
			linkParamDescItem:
				'برچسب اختیاری کالا یا هدف، حداکثر 40 کاراکتر Unicode.',
			linkParamDescPhoto:
				'URL اختیاری تصویر فروشنده (https، ipfs یا http روی localhost). اگر برنامه پرداخت فقط https بپذیرد، <code>ipfs://</code> را با درگاه <code>https://ipf.sk/</code> و همان ساختار مسیر جایگزین کنید.',
			linkParamDescItemPhoto:
				'URL اختیاری تصویر کالا (با همان قواعد photo)، شامل بازنویسی <code>ipfs://</code> به <code>https://ipf.sk/</code> در صورت نیاز.',
			linkParamDescWh:
				'URL اختیاری webhook (فقط وب‌سایت امن https؛ بدون localhost یا IP مستقیم). اگر تنظیم شود، CorePay آن را اعتبارسنجی و همراه payment-id تولیدشده در D1 ذخیره می‌کند و آن را به redirect ارائه‌دهنده اضافه نمی‌کند. تحویل بعداً زمانی انجام می‌شود که backend شما جزئیات پرداخت را به /api/v1/data بفرستد.',
			linkParamDescData:
				'شیء JSON اختیاری (URL-encoded)؛ فقط زمانی مجاز است که wh تنظیم شده باشد. پیش از ذخیره canonical می‌شود (مرتب‌سازی کلیدها و فشرده‌سازی). به URL پرداخت ارائه‌دهنده ارسال نمی‌شود و در صورت وجود، در webhook خروجی به صورت <code>customData</code> قرار می‌گیرد.',
			linkParamsOutboundTitle: 'آنچه URL پرداخت ارائه‌دهنده نهایی دریافت می‌کند',
			linkParamsOutboundIntro:
				'مرورگر redirect را تا درگاه واقعی پرداخت ارائه‌دهنده دنبال می‌کند؛ همان محیطی که کاربر در آن انتقال را کامل می‌کند. CorePay مقدارهای address= (شناسه گیرنده حل‌شده)، currency= (حروف کوچک) و payment-id (جدید برای هر redirect) را می‌فرستد. اگر refCode در providers.ts تنظیم شده باشد، ref-code هم اضافه می‌شود. اگر زبان رابط حل‌شده انگلیسی نباشد lang= فرستاده می‌شود؛ برای انگلیسی حذف می‌شود. هر ردیف اختیاری زیر فقط وقتی در GET /link موجود و معتبر باشد ارسال می‌شود. پارامترهای data و wh هرگز به ارائه‌دهنده فرستاده نمی‌شوند. دفترچه فشرده، portal و provider هم روی این URL ظاهر نمی‌شوند.',
			linkParamsOutboundRemapNote:
				'remapKeys اختیاری در providers.ts می‌تواند هر کلید query پیش‌فرض را برای برنامه پرداخت همان ارائه‌دهنده تغییرنام دهد (مثلاً ref-code → affiliate، payment-id → txn، amount → amt). کلیدهای map همان نام‌های canonical در CorePay هستند و کلیدهای حذف‌شده نام پیش‌فرض را نگه می‌دارند. این موضوع برای همه پارامترهای اختیاری جدول نیز برقرار است.',
			linkOutDescAddress:
				'یک شناسه گیرنده واحد: همان receiver از دفترچه شما برای ارائه‌دهنده انتخاب‌شده (مقدار بعد از providerId: در آن سطر). نام address با GET /link یکسان است، اما اینجا فقط یک شناسه است نه دفترچه جداشده با ویرگول.',
			linkOutDescCurrency: 'currency همان درخواست، به حروف کوچک.',
			linkOutDescLang:
				'وقتی زبان پرداخت انگلیسی باشد (پیش‌فرض)، حذف می‌شود. اگر درخواست به locale غیرا‌نگلیسی فعال در سایت حل شود، به صورت lang= وجود دارد.',
			linkOutDescRefCode:
				'وقتی refCode برای این ارائه‌دهنده در providers.ts تنظیم شده باشد اختیاری است؛ مگر اینکه remapKeys نام آن را عوض کند، به‌صورت ref-code ارسال می‌شود.',
			linkOutDescPaymentId:
				'الزامی. توسط CorePay برای همین redirect ساخته می‌شود: UUID v4 بدون خط تیره و با hexadecimal کوچک. آن را برای webhookها و تطبیق حساب استفاده کنید؛ remapKeys می‌تواند نام query key را عوض کند.',
			linkOutDescAmount:
				'اختیاری. وقتی در GET /link فرستاده شده و معتبر باشد، به‌عنوان مقدار دهدهی مثبت اضافه می‌شود. remapKeys می‌تواند نام query key را تغییر دهد.',
			linkOutDescDigitize:
				'اختیاری. فقط وقتی GET /link مقدار truthy برای <code>digitize</code> بفرستد (<code>true</code>، <code>1</code> یا <code>yes</code>) اضافه می‌شود؛ مقدار آن <code>true</code> است. اگر false باشد یا در درخواست درگاه وجود نداشته باشد، حذف می‌شود. remapKeys می‌تواند نام query key را تغییر دهد.',
			linkOutDescDl:
				'اختیاری. وقتی در GET /link فرستاده شده و معتبر باشد اضافه می‌شود: مهلت (≤400 = دقیقه از الان؛ بزرگ‌تر = زمان Unix به ثانیه اگر &lt;1e12، وگرنه ms). مهلت‌های گذشته در درگاه رد می‌شوند.',
			linkOutDescFiat:
				'اختیاری. وقتی در GET /link فرستاده شود اضافه می‌شود و روی URL خروجی به حروف کوچک است.',
			linkOutDescDonate:
				'اختیاری. وقتی donate=1 یا true در GET /link باشد اضافه می‌شود.',
			linkOutDescRc:
				'اختیاری. وقتی در GET /link با الگوی معتبر تکرارشونده (مثل d، m، 3d، 2w) فرستاده شود، با حروف کوچک اضافه می‌شود.',
			linkOutDescSwap:
				'اختیاری. وقتی در GET /link فرستاده شود اضافه می‌شود (راهنمای ارز تحویل‌شده برای برنامه پرداخت).',
			linkOutDescOrg:
				'اختیاری. وقتی در GET /link فرستاده شده و معتبر باشد اضافه می‌شود: برچسب سازمان، حداکثر 25 کاراکتر Unicode.',
			linkOutDescItem:
				'اختیاری. وقتی در GET /link فرستاده شده و معتبر باشد اضافه می‌شود: برچسب کالا یا هدف، حداکثر 40 کاراکتر Unicode.',
			linkOutDescPhoto:
				'اختیاری. وقتی در GET /link فرستاده شده و معتبر باشد اضافه می‌شود: URL تصویر فروشنده (https، ipfs یا http روی localhost). برای رابط‌هایی که فقط https می‌پذیرند، <code>ipfs://</code> را با حفظ مسیر معادل به <code>https://ipf.sk/</code> بازنویسی کنید.',
			linkOutDescItemPhoto:
				'اختیاری. وقتی در GET /link فرستاده شده و معتبر باشد اضافه می‌شود: URL تصویر کالا (با همان قواعد photo)، شامل <code>ipfs://</code> → <code>https://ipf.sk/</code> در صورت نیاز.',
			linkExampleInboundTitle: 'نمونه GET /link (درگاه CorePay)',
			linkExampleInboundNote:
				'این آدرس ابتدا به استقرار CorePay شما می‌رسد. سپس کاربر به host و path خود ارائه‌دهنده redirect می‌شود.',
			linkExampleOutboundTitle: 'نمونه URL در ارائه‌دهنده (نمونه نمایشی)',
			linkParamsProviderCustomizationNote:
				'مرورگر پرداخت‌کننده این URL را در ارائه‌دهنده نهایی بارگذاری می‌کند. اگر همین حالا به قالب متفاوتی از لینک پرداخت وابسته‌اید یا ارائه‌دهنده فقط یک فرمت ثابت را مستند کرده است، برای سفارشی‌سازی با ما تماس بگیرید.',
			apiTitle: 'REST API — /api/v1/…',
			apiP1:
				'پاسخ‌ها JSON هستند. OPTIONS پشتیبانی می‌شود؛ پاسخ‌ها شامل CORS headers (مثل Access-Control-Allow-Origin: *) و X-APP-Version هستند. اگر استقرار شما از پوشه نسخه دیگری برای API استفاده می‌کند، بخش نسخه را جایگزین کنید.',
			apiLiProviders:
				'GET /api/v1/providers — شیء JSON با آرایه providers از ورودی‌ها (id، title، url، icon) برای هر ارائه‌دهنده فعال (نه suspended و نه expired).',
			apiLiData:
				'POST /api/v1/data — backend ارائه‌دهنده یک پرداخت را گزارش می‌کند: JSON سخت‌گیرانه با paymentId، amount، currency، status (sent یا completed)، addressTo و addressFrom الزامی، به‌علاوه boolean اختیاری <code>swap</code>. CorePay به دنبال payment-id در D1 می‌گردد؛ اگر وجود نداشته باشد، HTTP 200 با بدنه {{ "status": "ok", "wh": "notFound" }} برمی‌گرداند. اگر پیدا شود، JSON canonical می‌سازد (به‌همراه customData اختیاری از لینک)، آن را امضا می‌کند، با X-Signature به wh ذخیره‌شده POST می‌فرستد، تا سه بار retry می‌کند و سپس HTTP 200 با {{ "status": "ok", "wh": "found", "delivered": &lt;boolean&gt; }} برمی‌گرداند. حداکثر بدنه 64 KiB است.',
			apiLiHealth:
				'GET /api/v1/health — JSON با فیلدهای status، timestamp، environment و version برای بررسی سلامت سرویس.',
			apiLiPing:
				'GET /api/v1/ping — JSON ساده با status، message و timestamp.',
			webhooksTitle: 'Webhookها و X-Signature',
			webhooksP1:
				'وقتی پرداخت‌کننده GET /link را با wh باز می‌کند، CorePay آدرس webhook و data اختیاری را در D1 زیر payment-id تولیدشده ذخیره می‌کند و سپس مرورگر را به ارائه‌دهنده redirect می‌کند. در زمان redirect هیچ POSTی به سرور شما انجام نمی‌شود.',
			webhooksP2:
				'backend ارائه‌دهنده، <code>POST /api/v1/data</code> را با کلیدهای الزامی جدول زیر فراخوانی می‌کند و می‌تواند <code>swap</code> اختیاری (boolean) را اضافه کند — کلیدهای ناشناخته با 400 رد می‌شوند. CorePay آن‌ها را با <code>customData</code> اختیاری از لینک ادغام می‌کند، کل شیء را canonical می‌کند (کلیدها مرتب، فشرده)، آن را امضا کرده و با <code>Content-Type: application/json</code> به <code>wh</code> ثبت‌شده <code>POST</code> می‌کند.',
			webhooksTableTitle: 'بدنه JSON که به URL webhook شما POST می‌شود',
			webhooksTableColKey: 'کلید JSON',
			webhooksBodyDescPaymentId:
				'همان مقدار <code>payment-id</code> در لینک پرداخت: UUID v4 بدون خط تیره با 32 نویسه هگزادسیمال کوچک. برای تطبیق حساب از آن استفاده کنید.',
			webhooksBodyDescAmount:
				'مقدار دهدهی به صورت رشته (مثل <code>"100"</code> یا <code>"3.14"</code>) یا عدد JSON؛ در بدنه خروجی به رشته دهدهی نرمال می‌شود. اگر <code>swap</code> برابر <code>true</code> باشد، این مقدار در ارز تحویل‌شده پس از swap است.',
			webhooksBodyDescCurrency:
				'کد دارایی؛ توسط CorePay به حروف کوچک تبدیل می‌شود. فقط حروف، عددها، ".", "_" و "-". اگر <code>swap</code> برابر <code>true</code> باشد، این همان دارایی تحویل‌شده پس از swap ارائه‌دهنده است.',
			webhooksBodyDescSwap:
				'boolean اختیاری از <code>POST /api/v1/data</code> ارائه‌دهنده. <code>true</code> یعنی ارائه‌دهنده دارایی را به چیزی غیر از آنچه کاربر در ابتدا خواسته بود تبدیل کرده است؛ در این حالت <code>amount</code> و <code>currency</code> مقادیر واقعی تحویل‌شده پس از swap هستند. اگر swap رخ نداده، این فیلد را حذف کنید یا <code>false</code> بفرستید.',
			webhooksBodyDescStatus:
				'<code>sent</code> — کاربر انتقال را در صرافی ارسال یا ثبت کرده است (در حال انجام). <code>completed</code> — ارائه‌دهنده گزارش می‌دهد که وجوه به حساب merchant واریز شده است.',
			webhooksBodyDescAddressTo:
				'شناسه سمت دریافت (مثل حساب merchant یا شناسه واریز) طبق گزارش ارائه‌دهنده.',
			webhooksBodyDescAddressFrom:
				'شناسه سمت ارسال (مثل کیف کاربر یا شناسه حساب صرافی) طبق گزارش ارائه‌دهنده.',
			webhooksBodyDescCustomData:
				'فقط زمانی وجود دارد که GET /link پرداخت‌کننده شامل <code>data</code> معتبر بوده باشد. این همان شیء JSON canonical از لینک است (کلیدها مرتب و در زمان ذخیره فشرده می‌شوند) و کل payload webhook هنگام ارسال دوباره canonical می‌شود.',
			webhooksP3:
				'هدر <code>X-Signature</code>: یک JWS فشرده جداشده (JOSE، EdDSA / Ed25519، RFC 7797 با <code>b64:false</code>) روی دقیق‌ترین بایت‌های UTF-8 بدنه JSON — به شکل <code>protected..signature</code>.',
			webhooksP4:
				'تحویل تا سه تلاش دارد (فوری، سپس بعد از 10 ثانیه و بعد از 60 ثانیه). امضاها را با کلیدهای <code>/.well-known/jwks.json</code> راستی‌آزمایی کنید.',
			webhooksExampleTitle:
				'نمونه بدنه JSON که webhook شما دریافت می‌کند (customData فقط اگر لینک پرداخت‌کننده data داشته باشد):',
			dataApiTitle: 'انتقال داده ارائه‌دهنده — POST /api/v1/data',
			dataApiP1:
				'این endpoint توسط سرورهای ارائه‌دهنده فراخوانی می‌شود (نه مرورگر پرداخت‌کننده). بدنه باید یک شیء JSON باشد که فقط کلیدهای الزامی webhook در جدول بالا، <code>swap</code> اختیاری (boolean) و بدون <code>customData</code> یا <code>wh</code> را شامل شود — URL مقصد در GET /link اصلی تنظیم شده است. اگر ارائه‌دهنده JWKS پیکربندی‌شده دارد، بدنه دقیق UTF-8 را امضا کرده و detached compact JWS را در <code>X-Signature</code> بفرستید.',
			dataApiP2:
				'اگر هیچ ردیفی برای paymentId وجود نداشته باشد، پاسخ همچنان HTTP 200 با <code>{{ "status": "ok", "wh": "notFound" }}</code> است. اگر ردیف وجود داشته باشد، CorePay ابتدا <code>X-Signature</code> را با JWKS ارائه‌دهنده که از لینک پرداخت ذخیره‌شده حل شده است، راستی‌آزمایی می‌کند، سپس به wh ثبت‌شده امضا و POST می‌کند؛ پاسخ پس از پایان تلاش‌ها <code>{{ "status": "ok", "wh": "found", "delivered": &lt;boolean&gt; }}</code> خواهد بود. امضای مفقود یا نامعتبر 401 برمی‌گرداند. اگر signing پیکربندی نشده باشد، env DB_BINDING_NAME تنظیم نشده باشد، D1 در دسترس نباشد یا migration متادیتای ارائه‌دهنده وجود نداشته باشد، ممکن است 503 بگیرید.',
			providerRequirementsTitle: 'الزامات ارائه‌دهنده',
			providerRequirementsIntro:
				'انتظارات از ارائه‌دهندگان پرداختی که با CorePay یکپارچه می‌شوند: یک لینک پرداخت ارائه دهید که جزئیات انتقال را در پورتال شما از پیش پر کند، payment ID ما را بپذیرید، تسویه‌ها را به ما تأیید کنید و برای کاربرانی که می‌فرستیم یک referral code در اختیار ما قرار دهید.',
			providerRequirementsReqPaymentLink: 'لینک پرداخت',
			providerRequirementsDescPaymentLink:
				'یک لینک پرداخت ایجاد کنید که نقش آن پر کردن اطلاعات انتقال هنگام باز شدن پورتال شما توسط پرداخت‌کننده باشد.',
			providerRequirementsReqPaymentId: 'متغیر شناسه پرداخت',
			providerRequirementsDescPaymentId:
				'متغیر شناسه پرداختی را که برای شما می‌فرستیم یکپارچه کنید — آن را در فرایند خود به‌کار ببرید و از ابتدا تا انتها یکسان نگه دارید.',
			providerRequirementsReqWebhook: 'Webhook پس از انتقال موفق',
			providerRequirementsDescWebhook:
				'وقتی وضعیت پرداخت را دانستید، یک JSON به /api/v1/data ما POST کنید که شامل paymentId، amount، currency، status (sent یا completed)، addressTo و addressFrom باشد (و اگر دارایی را تغییر داده‌اید، boolean اختیاری swap). اگر ارائه‌دهنده شما callbackها را امضا می‌کند، یک JWKS منتشر کنید و بدنه دقیق را در <code>X-Signature</code> امضا کنید تا CorePay پیش از تحویل webhook merchant آن را راستی‌آزمایی کند.',
			providerRequirementsReqReferral: 'کد ارجاع',
			providerRequirementsDescReferral:
				'برای ما یک referral code ایجاد کنید تا کاربرانی که می‌فرستیم به‌درستی به شما نسبت داده شوند.',
			providerSignatureTitle: 'callback امضاشده ارائه‌دهنده',
			providerSignatureBody:
				'وقتی ارائه‌دهنده انتخاب‌شده در <code>src/data/providers.ts</code> یک URL برای JWKS پیکربندی کرده باشد، <code>POST /api/v1/data</code> باید یک detached compact JWS را در <code>X-Signature</code> روی بدنه دقیق UTF-8 درخواست شامل کند. CorePay ارائه‌دهنده را از روی <code>paymentId</code> ذخیره‌شده حل می‌کند، <code>jwks.json</code> آن ارائه‌دهنده را می‌گیرد و اگر امضا موجود نباشد، malformed باشد یا با کلید اشتباه امضا شده باشد، <code>401</code> برمی‌گرداند.',
			jwksTitle: 'تولید کلیدهای Ed25519 و JWKS',
			jwksStep1:
				'یک جفت‌کلید Ed25519 بسازید و JWK خصوصی را فقط روی سرور خود نگه دارید.',
			jwksStep2:
				'یک <code>kid</code> پایدار مانند <code>signing-key-01</code> اختصاص دهید.',
			jwksStep3:
				'فقط بخش عمومی را روی یک endpoint امن HTTPS مانند <code>https://your-domain/.well-known/jwks.json</code> منتشر کنید.',
			jwksStep4:
				'بدنه دقیق JSON مربوط به <code>POST /api/v1/data</code> را با UTF-8 و به‌صورت detached compact JWS با <code>alg=EdDSA</code> و <code>b64=false</code> امضا کنید و در <code>X-Signature</code> بفرستید.',
			jwksStep5:
				'در <code>src/data/providers.ts</code> مقدار <code>keyFile</code> را روی URL مربوط به JWKS خود بگذارید و در صورت نیاز <code>keyId</code> را هم تنظیم کنید تا CorePay بتواند callback را راستی‌آزمایی کند.',
			jwksPrivateLabel: 'JWK خصوصی که در backend ارائه‌دهنده نگه‌داری می‌شود',
			jwksPublicLabel: 'JWKS عمومی منتشرشده در <code>/.well-known/jwks.json</code>',
			versionNote:
				'پاسخ‌های API ممکن است هدر X-APP-Version را شامل شوند (که هنگام build از VITE_APP_VERSION می‌آید).'
		}
	}
};

const fa: Translation = deepMergeDict(en as any, faPartial as DeepPartial<Translation>);
export default fa;
