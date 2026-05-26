import type { Translation } from '../i18n-types';
import type { DeepPartial } from '$lib/helpers/i18n';
import { deepMergeDict } from '$lib/helpers/i18n';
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

	footer: {
		home: 'خانه',
		ecosystem: 'اکوسیستم',
		developers: 'توسعه‌دهندگان',
		contact: 'تماس',
		generator: 'سازنده',
		info: 'اطلاعات',
		providers: 'ارائه‌دهندگان',
		support: 'پشتیبانی',
		termsOfService: 'شرایط استفاده',
		privacyPolicy: 'حریم خصوصی',
		keyRegistry: 'ثبت کلیدها'
	},

	modules: {
		support: {
			title: 'پشتیبانی',
			askAI: 'از هوش مصنوعی بپرسید',
			createTicket: 'ایجاد تیکت',
			subject: 'موضوع',
			question: 'پرسش',
			send: 'ارسال',
			aiResponse: 'پاسخ هوش مصنوعی'
		}
	},

	content: {
		homePage: {
			metaTitle: 'CorePay — لینک‌های پرداخت، فرم‌های تعبیه‌شده و APIها',
			metaDescription:
				'URLهای پرداخت /link و فرم‌های HTML ایستا بسازید، ارائه‌دهندگان را مرور کنید، امضای webhook را بررسی کنید و مرجع سیستم CorePay را بخوانید.',
			heroTagline: 'لینک‌های پرداخت، فرم‌های ایستا و APIها برای ₡ore و ارائه‌دهندگان همکار.',
			heroLead:
				'با GET /link پرداخت‌کنندگان را به برنامه‌های تنظیم‌شده بفرستید، فرم HTML بدون JavaScript را از سازنده کپی کنید و webhookهای امضاشده JOSE را بررسی کنید.',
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
					description: '🇨🇭 پلتفرم هیبریدی سوئیسی برای ارزهای دیجیتال و روش‌های پرداخت سنتی.'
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
			paymentVia: 'پرداخت از طریق',
			buttonPayment: 'پرداخت',
			buttonDonation: 'اهدا',
			fieldAddress: 'آدرس‌های دریافت',
			addressBookPickProvider: 'ارائه‌دهنده',
			addressBookAdd: 'افزودن',
			addressBookDelete: 'حذف',
			fieldCurrency: 'ارز',
			fieldAmount: 'مقدار',
			fieldDigitize: 'دیجیتالی‌سازی دارایی‌ها',
			fieldDl: 'مهلت',
			fieldFiat: 'نرخ فیات',
			fieldDonate: 'اهدا',
			fieldRc: 'تکرارشونده',
			fieldSwap: 'تعویض (ارز تحویل‌شده)',
			fieldOrg: 'سازمان (حداکثر ۲۵ کاراکتر)',
			fieldItem: 'مورد / هدف (حداکثر ۴۰ کاراکتر)',
			fieldWh: 'آدرس webhook',
			optionalLegend: 'فیلدهای اختیاری',
			requiredNote: 'حداقل یک آدرس ارائه‌دهنده اضافه کنید. ارز الزامی است.'
		},
		infoPage: {
			metaTitle: 'اطلاعات سیستم — CorePay',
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
			providerRequirementsTitle: 'الزامات ارائه‌دهنده'
		}
	}
};

const fa: Translation = deepMergeDict(en as any, faPartial as DeepPartial<Translation>);
export default fa;
