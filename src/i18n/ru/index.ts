import type { Translation } from '../i18n-types';
import type { DeepPartial } from '$lib/helpers/i18n';
import { deepMergeDict } from '$lib/helpers/i18n';
import en from '../en/index';

const ruPartial: DeepPartial<Translation> = {
	language: {
		name: "Русский",
		fullName: "Русский язык",
		descriptiveName: "Русский",
		code: "ru",
		icon: "🇷🇺"
	},

	site: {
		description: "MOTA",
		keywords: "mota, sveltekit, dapp, blockchain, moneyx, paypass, ican, payto, oric, corepass, txms"
	},

	common: {
		account: "Аккаунт",
		loading: "Загрузка…",
		error: "Ошибка",
		success: "Успешно",
		cancel: "Отмена",
		confirm: "Подтвердить",
		close: "Закрыть",
		back: "Назад",
		menu: "Меню",
		next: "Далее",
		submit: "Отправить",
		save: "Сохранить",
		edit: "Редактировать",
		delete: "Удалить",
		logout: "Выйти",
		online: "В сети",
		offline: "Не в сети",
		theme: {
			light: "Светлая",
			dark: "Тёмная",
			system: "Системная"
		}
	},

	helpers: {
		coreIdValidation: {
			error: "Пожалуйста, введите корректный Core ID",
			enterpriseError: "Адреса корпоративной сети не могут использоваться для платежей",
			requiredError: "Core ID обязателен для заполнения"
		},
		wallet: {
			walletNotConfigured: "Кошелёк не настроен.",
			walletNotInstalled: "Кошелёк не установлен или не включён.",
			walletCannotConnect: "Не удаётся подключить кошелёк.",
			walletConnected: "Кошелёк подключён.",
			walletDisconnected: "Кошелёк отключён."
		}
	},

	navbar: {
		home: "Главная",
		generator: "Генератор",
		info: "Информация",
		providers: "Провайдеры",
		support: "Поддержка",
		register: "Регистрация",
		login: "Войти",
		logout: "Выйти",
		connect: "Подключить",
		disconnect: "Отключить",
		profile: "Профиль",
		settings: "Настройки"
	},

	footer: {
		home: "Главная",
		ecosystem: "Экосистема",
		applications: "Приложения",
		developers: "Разработчикам",
		contact: "Контакты",
		generator: "Генератор",
		info: "Информация",
		providers: "Провайдеры",
		github: "GitHub",
		payto: "PayTo",
		support: "Поддержка",
		coretalk: "CoreTalk",
		x: "X",
		termsOfService: "Условия обслуживания",
		privacyPolicy: "Политика конфиденциальности",
		keyRegistry: "Реестр ключей",
		copyright: "© Copyright 2025–{year} CorePay",
		poweredBy: "На базе MOTA"
	},

	modules: {
		support: {
			title: "Поддержка",
			supportType: "Тип поддержки",
			askAI: "Спросить ИИ",
			createTicket: "Создать тикет",
			subject: "Тема",
			question: "Вопрос",
			coreId: "Core ID",
			followUpQuestion: "Дополнительный вопрос",
			askYourQuestion: "Задайте свой вопрос…",
			send: "Отправить",
			processing: "Обработка…",
			sendTicketByEmail: "Отправить тикет по электронной почте",
			aiResponse: "Ответ ИИ",
			errors: {
				pleaseEnterYourQuestion: "Пожалуйста, введите ваш вопрос",
				aiServiceNotAvailable: "Сервис ИИ недоступен",
				supportEmailNotConfigured: "Электронная почта поддержки не настроена",
				anErrorOccurredWhileAskingAI: "Произошла ошибка при обращении к ИИ",
				failedToGetAIResponse: "Не удалось получить ответ от ИИ",
				supportIsNotAvailable: "Поддержка недоступна",
				coreIdError: "Пожалуйста, введите корректный Core ID"
			},
			subjects: {
				general: "Общий запрос",
				account: "Вопрос по аккаунту",
				technical: "Технический вопрос",
				providerListing: "Размещение в списке провайдеров",
				other: "Другое"
			}
		},
		keyRegistry: {
			keyRegistry: "Реестр ключей",
			welcome: "Добро пожаловать в Реестр ключей. Здесь вы можете найти все виды ключей для наших сервисов.",
			keyTypes: "Типы ключей",
			keyTypeRegistry: "Реестр ключей {key}",
			welcomeTypeRegistry: "Реестр для ключей {key}. Здесь вы можете найти все ключи, используемые в наших сервисах.",
			keyTypeInfo: "Типы ключей",
			publicKeyFor: "Публичный ключ для {keyName}",
			keyId: "ID ключа: {keyId}",
			copyKey: "Копировать ключ",
			downloadKey: "Скачать {keyName}",
			viewOnKeyServer: "Посмотреть на сервере ключей",
			copiedToClipboard: "Ключ скопирован в буфер обмена",
			failedToCopy: "Не удалось скопировать ключ",
			backToList: "Назад к списку"
		}
	},

	content: {
		homePage: {
			metaTitle: 'CorePay — платёжные ссылки, встраивания и API',
			metaDescription:
				'Собирайте платёжные URL /link и статичные HTML-встраивания, просматривайте провайдеров, проверяйте подписи вебхуков и читайте справку по CorePay — интеграции ₡ore и партнёров.',
			heroTitle: 'CorePay',
			heroTagline: 'Платёжные ссылки, статичные встраивания и API для ₡ore и партнёрских провайдеров.',
			heroLead:
				'Направляйте плательщиков в настроенные приложения через GET /link, копируйте HTML-форму без JavaScript из генератора и проверяйте вебхуки с подписью OpenPGP. Один сайт для интеграций, ключей и документации.',
			ctaBuildEmbed: 'Создать платёжное встраивание',
			ctaSystemInfo: 'Системная информация',
			ctaProviders: 'Провайдеры',
			ctaSupport: 'Поддержка',
			ctaKeyRegistry: 'Реестр ключей',
			topicsTitle: 'Что вы можете сделать здесь',
			topicGatewayTitle: 'Шлюз платёжных ссылок',
			topicGatewayBody:
				'GET /link разбирает адресную книгу (пары providerId:получатель). При одной паре portal необязателен; при нескольких portal выбирает провайдера. Перенаправление задаёт address= с одним id получателя плюс валюта и прочие поля—не компактную строку книги.',
			topicGeneratorTitle: 'Генератор платёжного встраивания',
			topicGeneratorBody:
				'Создаёт статическую форму HTML+CSS (без JavaScript), отправляющую GET на /link этого сайта—те же поля, что у шлюза. Несколько строк адресов добавляют выбор провайдера; одна строка — нет.',
			topicApiTitle: 'REST API',
			topicApiBody:
				'GET /api/v1/providers — активные интеграции; GET health и ping — для эксплуатации; POST /api/v1/data — пересылка подписанного JSON на HTTPS-эндпоинты по dataUrl провайдера, если включено.',
			topicWebhooksTitle: 'Подписанные вебхуки',
			topicWebhooksBody:
				'Тело запроса — минифицированный JSON с отсортированными ключами. Проверяйте отсоединённую подпись OpenPGP в заголовке X-Signature по публичным ключам из раздела «Реестр ключей» — как в развёртываниях в стиле coreport.',
			topicKeysTitle: 'Реестр ключей',
			topicKeysBody:
				'Публичные ключи OpenPGP и связанные материалы для аудиторов и интеграторов, проверяющих исходящие подписи вебхуков этого экземпляра CorePay.',
			topicProvidersTitle: 'Каталог провайдеров',
			topicProvidersBody:
				'Поддерживаемые биржи и приложения, исходящие URL и статус. JSON-список для вашего интерфейса — через API провайдеров.',
			multiProviderTitle: 'Несколько провайдеров',
			multiProviderBody:
				'Несколько платёжных провайдеров поддерживаются нативно. Пользователи выбирают выпадающим списком, где платить—в общих /link URL, в статических HTML-врезках из генератора или в вашей кассе через API провайдеров. Каждая строка связывает провайдера с кошельком или id клиента, чтобы перенаправления, рефералы и вебхуки оставались согласованными.',
			ctaProviderList: 'Список провайдеров',
			ctaBecomeProvider: 'Стать провайдером',
			integrationCtaTitle: 'Начать принимать платежи',
			integrationCtaBody:
				'Готовы принимать платежи на сайте? Откройте генератор встраиваний, добавьте адреса получателей по провайдерам, укажите валюту и параметры, затем скопируйте статичную HTML-форму и подключите интеграцию.',
			integrationCtaGenerateNow: 'Сгенерировать сейчас'
		},

		infoPage: {
			metaTitle: 'Системная информация — CorePay',
			metaDescription:
				'Справка для разработчиков CorePay: требования к провайдерам, пересылка данных, генератор встраивания, подписанные вебхуки, проверка OpenPGP и REST API.',
			title: 'Системная информация',
			lead: 'Технический обзор этого развёртывания—требования к провайдерам, пересылка данных между серверами, генератор встраивания, подпись вебхуков и JSON API.',
			toc: 'На этой странице',
			navOverview: 'Обзор',
			navStack: 'Стек',
			navGenerator: 'Генератор встраивания',
			navLinkParams: 'Параметры платёжной ссылки',
			navApi: 'REST API',
			navWebhooks: 'Вебхуки и подписи',
			navDataApi: 'Пересылка данных провайдера',
			navProviderRequirements: 'Требования к провайдерам',
			overviewTitle: 'Обзор',
			overviewP1:
				'CorePay — сайт на SvelteKit, который направляет плательщиков к настроенным провайдерам (биржи и подобные интеграции), при необходимости уведомляет ваш сервер подписанными вебхуками и предоставляет небольшие JSON API для списков и пересылки сервер—сервер.',
			overviewP2:
				'Интеграторы обычно создают ссылки или формы на GET /link, используют GET /api/v1/providers для списков в UI и проверяют тела вебхуков по опубликованным публичным ключам OpenPGP.',
			stackTitle: 'Стек и конфигурация',
			stackP1:
				'Приложение использует стек MOTA ĐApp (SvelteKit). Локали и навигация задаются конфигурацией сайта (например vite-plugin-config); платёжные провайдеры описаны в src/data/providers.ts (id, URL, опциональный dataUrl, refCode, опциональный remapKeys, блокировка, срок действия).',
			stackP2:
				'Обработчик платёжной ссылки находится в src/lib/server/link; подпись и доставка вебхуков общие для /link и POST /api/v1/data.',
			tableColRequirement: 'Требование',
			tableColDesc: 'Описание',
			generatorTitle: 'Генератор платёжного встраивания',
			generatorP1:
				'Страница /generator создаёт статическую HTML-форму (без JavaScript), action указывает на /link этого сайта. Поля следуют тем же правилам, что и платёжная ссылка (валюта обязательна). В продакшене подставьте свой origin в сниппет.',
			linkParamsTitle: "Состав платёжной ссылки (GET /link)",
			linkParamsIntro1:
				"Это упорядоченный платёжный поток: CorePay нормализует ваши параметры и отправляет плательщика прямо в платёжное приложение провайдера. Это не то же самое, что собственная торговая или маркетинговая ссылка провайдера — это разные продукты.",
			linkParamsIntro2:
				"Вызывайте GET /link на своём origin CorePay. Шлюз проверяет запрос, определяет провайдера и получателя платежа и отвечает HTTP 302 на настроенный URL оплаты провайдера (paymentUrl или url в providers.ts). Если задан wh, CorePay проверяет wh и необязательные data, сохраняет их в D1 под новым payment-id и никогда не добавляет wh или data в URL редиректа.",
			linkParamsIntro3:
				"Генератор встраивания использует имена параметров из первой таблицы. Оранжевый предпросмотр открывает текущие значения в новой вкладке. Компактная адресная книга (и внутренний выбор portal при встраивании нескольких провайдеров) существует только в запросе к CorePay. В GET /link параметр provider можно использовать как синоним portal; оба не отправляются в платёжное приложение. На URL провайдера address означает один id получателя (разрешённого) — не всю строку книги через запятую.",
			linkParamsInboundTitle: "Параметры запроса GET /link к CorePay",
			linkTableColParameter: "Параметр",
			linkTableColReq: "Обязательно / необязательно",
			linkTableColDesc: "Описание",
			linkReqBadgeRequired: "Обязательно",
			linkReqBadgeOptional: "Необязательно",
			linkParamDescAddress:
				"Обязательно только в GET /link: компактная книга через запятую в формате providerId:получатель. CorePay сводит её к одному провайдеру и одному id получателя. При редиректе этот id передаётся одним значением address= (не всей строкой книги). Каждый id провайдера должен быть зарегистрирован и активен здесь.",
			linkParamDescCurrency:
				"Код принимаемого актива (в нижнем регистре на сервере). Только буквы, цифры, «.», «_» и «-».",
			linkParamDescPortal:
				"Когда в <code>address</code> несколько пар <code>providerId:получатель</code>, обязательно: этот id провайдера выбирает строку получателя. При одной паре — необязательно (если указан, должен совпадать). Только CorePay; не уходит в редирект.",
			linkParamDescProvider:
				"Синоним <code>portal</code> (те же правила). За один запрос отправляйте только один из <code>portal</code> или <code>provider</code>. Только CorePay; никогда не пересылается в платёжное приложение.",
			linkParamDescLang:
				"Язык интерфейса / платёжного приложения; должен быть включённой локалью на этом сайте. Пропуск — по умолчанию en.",
			linkParamDescAmount:
				"Необязательная положительная десятичная сумма, пересылаемая в платёжное приложение.",
			linkParamDescDigitize:
				"Необязательно. При <code>true</code>, <code>1</code> или <code>yes</code> передаётся как <code>digitize=true</code>, чтобы провайдер мог предложить оцифрованные альтернативы (USDX, USDC, RUBX и т. д.), если нужный фиат недоступен. Приоритет задаёт биржа или ваши настройки. При <code>false</code>, <code>0</code>, <code>no</code> или если параметр опущен — не отправляется; провайдеры считают отсутствие значением false.",
			linkParamDescDonate:
				"Отправьте donate=1 для потока пожертвований, если провайдер это поддерживает.",
			linkParamDescRc:
				"Необязательный шаблон периодичности (например d, m, 3d, 2w), проверяемый шлюзом.",
			linkParamDescFiat:
				"Необязательный тикер фиатной котировки (в нижнем регистре при пересылке).",
			linkParamDescDl:
				"Необязательный дедлайн: значения ≤400 — минуты от текущего момента; больше — Unix-время (секунды, если &lt;1e12, иначе мс). Просроченные отклоняются.",
			linkParamDescSwap:
				"Необязательная подсказка по валюте фактической выдачи для платёжного приложения.",
			linkParamDescOrg:
				"Необязательная метка организации, не более 25 символов Unicode.",
			linkParamDescItem:
				"Необязательная метка товара или назначения, не более 40 символов Unicode.",
			linkParamDescPhoto:
				"Необязательный URL изображения мерчанта (https, ipfs или http на localhost). Если приложение принимает только https, замените <code>ipfs://</code> на шлюз <code>https://ipf.sk/</code> с тем же расположением путей (например <code>ipfs://bafy…/file</code> → <code>https://ipf.sk/ipfs/bafy…/file</code>).",
			linkParamDescItemPhoto:
				"Необязательный URL изображения товара (те же правила, что у photo), включая перепись <code>ipfs://</code> в <code>https://ipf.sk/</code> при необходимости https.",
			linkParamDescWh:
				"Необязательный URL вебхука (только https). Если задан, CorePay проверяет его, сохраняет в D1 с сгенерированным payment-id и не добавляет к редиректу провайдера. Доставка позже, когда ваш бэкенд POSTит детали платежа на /api/v1/data.",
			linkParamDescData:
				"Необязательный JSON-объект (URL-кодирование); разрешён только при заданном wh. Перед сохранением канонизируется (сортировка ключей, minify). Не отправляется на URL оплаты провайдера. При наличии становится <code>customData</code> в исходящем вебхуке.",
			linkParamsOutboundTitle: "Что получает URL оплаты конечного провайдера",
			linkParamsOutboundIntro:
				"Браузер следует редиректу на реальную точку входа оплаты провайдера — где плательщик завершает перевод. CorePay отправляет address= (разрешённый id получателя), currency= (нижний регистр) и payment-id (новый при каждом редиректе). ref-code включается, если в providers.ts задан refCode. lang= включается, если разрешённый язык интерфейса не английский; для английского опускается. Каждая необязательная строка ниже отправляется только если присутствует и валидна в GET /link. Параметры data и wh никогда не отправляются провайдеру. Компактная книга, portal и provider на этом URL не появляются.",
			linkParamsOutboundRemapNote:
				"Необязательный remapKeys на провайдера в providers.ts переименовывает ключи запроса по умолчанию (например ref-code → affiliate, payment-id → txn, amount → amt) для платёжного приложения этого провайдера. Ключи в карте — канонические имена CorePay; опущенные сохраняют значение по умолчанию. То же для каждого необязательного пересылаемого параметра в таблице.",
			linkOutDescAddress:
				"Один id получателя: получатель из вашей книги для выбранного провайдера (значение после providerId: в этой строке). Имя address совпадает с GET /link, но здесь это один id, а не книга через запятую. Платёжное приложение читает из query-параметра address.",
			linkOutDescCurrency: "Валюта запроса в нижнем регистре.",
			linkOutDescLang:
				"Опускается, когда язык оплаты английский (по умолчанию). Передаётся как lang=, когда запрос разрешён в ненглийскую включённую локаль этого сайта.",
			linkOutDescRefCode:
				"Необязательно, если для этого провайдера в providers.ts задан refCode; отправляется как ref-code, пока remapKeys не переименует.",
			linkOutDescPaymentId:
				"Обязательно. Генерируется CorePay для этого редиректа: UUID v4 без дефисов, hex в нижнем регистре (например a1b2c3d4e5f6789012345678abcdef). Используйте во вебхуках и сверке; remapKeys может переименовать ключ запроса.",
			linkOutDescAmount:
				"Необязательно. Включается при отправке в GET /link и валидности: положительная десятичная сумма. remapKeys может переименовать ключ запроса.",
			linkOutDescDigitize:
				"Необязательно. Только если GET /link передаёт истинный <code>digitize</code> (<code>true</code>, <code>1</code> или <code>yes</code>); значение <code>true</code>. Опускается при false или отсутствии на шлюзе. remapKeys может переименовать ключ запроса.",
			linkOutDescDl:
				"Необязательно. Включается при отправке в GET /link и валидности: дедлайн (≤400 = минуты от сейчас; больше = Unix в секундах, если &lt;1e12, иначе мс). Просроченные отклоняет шлюз.",
			linkOutDescFiat:
				"Необязательно. Включается при отправке в GET /link; значение в нижнем регистре на исходящем URL.",
			linkOutDescDonate:
				"Необязательно. Включается при donate=1 или true в GET /link.",
			linkOutDescRc:
				"Необязательно. Включается при отправке в GET /link и валидном шаблоне периодичности (например d, m, 3d, 2w), в нижнем регистре.",
			linkOutDescSwap:
				"Необязательно. Включается при отправке в GET /link (подсказка валюты выдачи для платёжного приложения).",
			linkOutDescOrg:
				"Необязательно. Включается при отправке в GET /link и валидности: метка организации, не более 25 символов Unicode.",
			linkOutDescItem:
				"Необязательно. Включается при отправке в GET /link и валидности: метка товара или назначения, не более 40 символов Unicode.",
			linkOutDescPhoto:
				"Необязательно. Включается при отправке в GET /link и валидности: URL изображения мерчанта (https, ipfs или http на localhost). Для интерфейсов только https перепишите <code>ipfs://</code> в <code>https://ipf.sk/</code> с эквивалентным путём (например через <code>/ipfs/…</code>).",
			linkOutDescItemPhoto:
				"Необязательно. Включается при отправке в GET /link и валидности: URL изображения товара (те же правила, что у photo), включая <code>ipfs://</code> → <code>https://ipf.sk/</code> при необходимости.",
			linkExampleInboundTitle: "Пример GET /link (шлюз CorePay)",
			linkExampleInboundNote:
				"Сначала запрос попадает на ваше развёртывание CorePay. Затем плательщика перенаправляют на хост и путь провайдера.",
			linkExampleOutboundTitle: "Пример URL у провайдера (иллюстрация)",
			linkParamsProviderCustomizationNote:
				"Браузер плательщика загружает этот URL у конечного провайдера. Если вы зависите от другой схемы платёжных ссылок или провайдер документирует только фиксированный формат, свяжитесь с нами для настройки.",
			apiTitle: 'REST API — /api/v1/…',
			apiP1:
				'Ответы JSON. Поддерживается OPTIONS; ответы содержат CORS-заголовки (например Access-Control-Allow-Origin: *) и X-APP-Version. Скорректируйте сегмент версии, если у развёртывания другой путь API.',
			apiLiProviders:
				'GET /api/v1/providers — JSON-объект с массивом providers (id, title, url, icon) по каждому активному провайдеру (не заблокирован, не истёк).',
			apiLiData:
				'POST /api/v1/data — бэкенд провайдера сообщает о платеже: строгий JSON с обязательными paymentId, amount, currency, status (sent или completed), addressTo, addressFrom и необязательным булевым <code>swap</code>. CorePay ищет payment-id в D1; если записи нет, HTTP 200 с телом JSON {{ "status": "ok", "wh": "notFound" }}. Если есть — строит канонический JSON (плюс необязательный <code>customData</code> из ссылки), подписывает, POSTит на сохранённый wh с X-Signature, до трёх повторов, затем HTTP 200 с {{ "status": "ok", "wh": "found", "delivered": &lt;boolean&gt; }}. Макс. тело 64 KiB.',
			apiLiHealth:
				'GET /api/v1/health — JSON со status, timestamp, environment и version для проверок доступности.',
			apiLiPing:
				'GET /api/v1/ping — простой JSON со status, message и timestamp.',
			webhooksTitle: 'Вебхуки и X-Signature',
			webhooksP1:
				'Когда плательщик открывает GET /link с wh, CorePay сохраняет URL вебхука и необязательные data в D1 под сгенерированным payment-id и перенаправляет браузер к провайдеру. В момент редиректа POST на ваш сервер не выполняется.',
			webhooksP2:
				'Бэкенд провайдера вызывает <code>POST /api/v1/data</code> с обязательными ключами из таблицы ниже и может добавить необязательный <code>swap</code> (boolean)—неизвестные ключи дают 400. CorePay объединяет их с необязательным <code>customData</code> из ссылки, канонизирует весь объект (сортировка ключей, minify), подписывает и <code>POST</code>ит на зарегистрированный <code>wh</code> с <code>Content-Type: application/json</code>.',
			webhooksTableTitle: 'JSON-тело, POST на URL вашего вебхука',
			webhooksTableColKey: 'Ключ JSON',
			webhooksBodyDescPaymentId:
				'То же значение, что <code>payment-id</code> в платёжной ссылке: UUID v4 без дефисов, 32 шестнадцатеричных символа в нижнем регистре. Для сверки.',
			webhooksBodyDescAmount:
				'Десятичная сумма строкой (например <code>\"100\"</code> или <code>\"3.14\"</code>) или JSON-число; в исходящем теле нормализуется в десятичную строку. Если <code>swap</code> — <code>true</code>, это сумма в валюте фактической выдачи (после обмена).',
			webhooksBodyDescCurrency:
				'Код актива; CorePay приводит к нижнему регистру. Только буквы, цифры, «.», «_» и «-». Если <code>swap</code> — <code>true</code>, это актив после обмена провайдера.',
			webhooksBodyDescSwap:
				'Необязательный boolean из <code>POST /api/v1/data</code> провайдера. <code>true</code> означает обмен на другой актив, чем изначально запросил плательщик; тогда <code>amount</code> и <code>currency</code> — фактические значения после обмена. Пропустите или <code>false</code>, если обмена не было.',
			webhooksBodyDescStatus:
				'<code>sent</code> — пользователь отправил или подал перевод на бирже (в процессе). <code>completed</code> — провайдер сообщает о зачислении средств на счёт мерчанта.',
			webhooksBodyDescAddressTo:
				'Идентификатор стороны получения (например счёт мерчанта или id депозита), как сообщает провайдер.',
			webhooksBodyDescAddressFrom:
				'Идентификатор стороны отправки (например кошелёк пользователя или id счёта на бирже), как сообщает провайдер.',
			webhooksBodyDescCustomData:
				'Присутствует только если GET /link плательщика содержал валидные <code>data</code>. Канонический JSON-объект из ссылки (ключи отсортированы, при сохранении minify); полное тело вебхука канонизируется снова при отправке.',
			webhooksP3:
				'Заголовок <code>X-Signature</code>: отсоединённая подпись OpenPGP в Base64 по точным UTF-8 байтам JSON-тела.',
			webhooksP4:
				'Доставка до трёх попыток (сразу, затем через 10 с, затем через 60 с). Проверяйте подписи публичными ключами в /keys (GPG).',
			webhooksExampleTitle:
				'Пример JSON POST-тела, которое получит ваш вебхук (customData только если в ссылке плательщика были data):',
			dataApiTitle: 'Пересылка данных провайдера — POST /api/v1/data',
			dataApiP1:
				'Вызывается серверами провайдера (не браузером плательщика). Тело должно быть JSON-объектом только с обязательными ключами вебхука из таблицы выше, необязательным <code>swap</code> (boolean) и без <code>customData</code> или <code>wh</code>—целевой URL был задан в исходном GET /link.',
			dataApiP2:
				'Если записи для paymentId нет, ответ всё равно HTTP 200 с <code>{{ "status": "ok", "wh": "notFound" }}</code>. Если запись есть, CorePay подписывает и POSTит на зарегистрированный wh; ответ <code>{{ "status": "ok", "wh": "found", "delivered": &lt;boolean&gt; }}</code> после завершения попыток. Если подпись не настроена, не задан env DB_BINDING_NAME или D1 недоступен, возможен 503.',
			providerRequirementsTitle: 'Требования к провайдерам',
			providerRequirementsIntro:
				'Ожидания к платёжным провайдерам при интеграции с CorePay: дать платёжную ссылку, которая предзаполняет данные перевода в вашем портале, принимать наш идентификатор платежа, подтверждать нам проведение операции и выдать реферальный код для пользователей, которых мы вам направляем.',
			providerRequirementsReqPaymentLink: 'Платёжная ссылка',
			providerRequirementsDescPaymentLink:
				'Создать платёжную ссылку, которая при открытии плательщиком вашего портала предзаполняет данные перевода.',
			providerRequirementsReqPaymentId: 'Переменная идентификатора платежа',
			providerRequirementsDescPaymentId:
				'Интегрировать переменную идентификатора платежа, которую мы вам передаём—используйте её в своём потоке и сохраняйте сквозную согласованность.',
			providerRequirementsReqWebhook: 'Вебхук после успешного перевода',
			providerRequirementsDescWebhook:
				'Когда известен статус платежа, отправьте JSON на наш /api/v1/data с paymentId, amount, currency, status (sent или completed), addressTo и addressFrom (и необязательным булевым swap, если актив был изменён), чтобы мы доставили подписанный вебхук на зарегистрированный URL мерчанта.',
			providerRequirementsReqReferral: 'Реферальный код',
			providerRequirementsDescReferral:
				'Создать для нас реферальный код, чтобы пользователи, которых мы отправляем, корректно учитывались.',
			providerSignatureTitle: 'Подписанный callback провайдера',
			providerSignatureBody:
				'Если для выбранного провайдера в <code>src/data/providers.ts</code> настроен URL JWKS, то <code>POST /api/v1/data</code> должен включать detached compact JWS в заголовке <code>X-Signature</code> поверх точного UTF-8 тела запроса. CorePay определяет провайдера по сохранённому <code>paymentId</code>, загружает его <code>jwks.json</code> и возвращает <code>401</code>, если подпись отсутствует, повреждена или создана неправильным ключом.',
			jwksTitle: 'Создание ключей Ed25519 и JWKS',
			jwksStep1:
				'Сгенерируйте пару ключей Ed25519 и храните приватный JWK только на своём сервере.',
			jwksStep2:
				'Назначьте стабильный <code>kid</code>, например <code>signing-key-01</code>.',
			jwksStep3:
				'Публикуйте только публичную часть по HTTPS-адресу, например <code>https://your-domain/.well-known/jwks.json</code>.',
			jwksStep4:
				'Подписывайте точное UTF-8 JSON-тело <code>POST /api/v1/data</code> как detached compact JWS с <code>alg=EdDSA</code> и <code>b64=false</code>, затем передавайте его в <code>X-Signature</code>.',
			jwksStep5:
				'Укажите <code>keyFile</code> с URL вашего JWKS и при необходимости <code>keyId</code> в <code>src/data/providers.ts</code>, чтобы CorePay мог проверить callback.',
			jwksPrivateLabel: 'Приватный JWK, хранимый на backend провайдера',
			jwksPublicLabel:
				'Публичный JWKS, опубликованный по адресу <code>/.well-known/jwks.json</code>',
			versionNote:
				'Ответы API могут содержать заголовок X-APP-Version (из VITE_APP_VERSION при сборке).'
		},

		providersPage: {
			metaTitle: 'Провайдеры — CorePay',
			metaDescription: 'Все поддерживаемые провайдеры и интеграции для CorePay.',
			title: 'Провайдеры',
			lead: 'Все поддерживаемые провайдеры и интеграции для CorePay—платежи и внедрение CorePay в ваши сервисы.',
			listAriaLabel: 'Список провайдеров',
			ctaTitle: 'Станьте провайдером CorePay',
			ctaText:
				'Ещё не в списке? Мы постоянно расширяем экосистему. Напишите нам — мы рассмотрим заявку на статус провайдера.',
			ctaButton: 'Подать заявку провайдера',
			badgeSuspended: 'Приостановлено',
			badgeExpired: 'Истекло',
			providers: {
				ping: {
					description:
						'🇨🇭 Швейцарская гибридная биржа для криптовалют и традиционных способов оплаты.'
				}
			}
		},
		supportPage: {
			metaTitle: 'Поддержка — CorePay',
			metaDescription:
				'Помощь по CorePay—спросите ИИ или отправьте запрос в поддержку по электронной почте.'
		},
		keysPage: {
			metaTitle: 'Реестр ключей — CorePay',
			metaDescription:
				'Публичные ключи OpenPGP для проверки подписей вебхуков CorePay (X-Signature) и других подписанных данных.',
			lead: 'Эти ключи нужны для проверки отсоединённых подписей OpenPGP во входящих HTTP-запросах вебхуков (заголовок X-Signature). Они соответствуют идентичности подписи этого развёртывания CorePay.'
		},
		generatorPage: {
			metaTitle: 'Платёжное встраивание — CorePay',
			metaDescription:
				'Соберите статическую HTML-форму оплаты для CorePay /link с адресами получателя по провайдерам и необязательным выбором провайдера, если их несколько.',
			title: 'Генератор платёжного встраивания',
			lead: 'Те же параметры, что у шлюза /link. Добавьте хотя бы один адрес получателя по провайдеру и сгенерируйте фрагмент HTML+CSS (без JavaScript). Несколько строк дают выпадающий список провайдеров в порядке таблицы; одна строка — без поля portal. Вставьте на сайт.',
			noProviders: 'Сейчас нет активных провайдеров. Заблокированные или истёкшие записи исключены.',
			sectionEmbed: 'Настройки встраивания',
			fieldLanguage: 'Язык',
			sectionForm: 'Параметры',
			sectionPreview: 'Предпросмотр',
			sectionSnippet: 'Код встраивания',
			generate: 'Сгенерировать HTML',
			previewOpenLinkAria: 'Открыть платёжную ссылку в новой вкладке',
			copy: 'Копировать HTML',
			copied: 'Скопировано',
			copyFailed: 'Не удалось скопировать в буфер обмена.',
			brandName: 'CorePay',
			fieldAddressHint:
				'Каждая строка связывает активного провайдера с кошельком получателя или id клиента. Меняйте порядок строк для порядка в списке при нескольких провайдерах; одна строка не требует portal во врезке.',
			addressBookPickProvider: 'Провайдер',
			addressBookReceiverPlaceholder: 'Кошелёк или id клиента',
			addressBookProviderColumn: 'Провайдер',
			addressBookAdd: 'Добавить',
			addressBookMoveUp: 'Вверх',
			addressBookMoveDown: 'Вниз',
			addressBookDelete: 'Удалить',
			addressBookEmpty: 'Пока нет адресов—выберите провайдера, введите получателя и добавьте.',
			fieldAddress: 'Адреса получения',
			fieldCurrency: 'Валюта',
			fieldNetwork: 'Сеть',
			fieldNetworkOtherOption: 'Другое…',
			fieldNetworkCustomPlaceholder: 'Введите тикер, напр. btc',
			networkBackToPresets: 'Назад к списку сетей',
			sectionChain: 'Цепь',
			fieldChainId: 'ID цепи',
			fieldChainIdHint: 'Необязательный десятичный id цепи.',
			fieldAmount: 'Сумма',
			fieldDigitize: 'Цифровизация активов',
			fieldDigitizeHint:
				'Если у провайдера нет соответствующего фиата, разрешить цифровую альтернативу (например USD→USDC, RUB→RUBX). Приоритет задаёт биржа или ваши настройки.',
			fieldDl: 'Срок',
			fieldDlHint:
				'≤400 = минуты с момента оплаты; больше = Unix-время (секунды если <1e12, иначе мс).',
			fieldFiat: 'Котировка в фиате',
			fieldDonate: 'Пожертвование',
			fieldRc: 'Повтор',
			fieldRcHint: 'Оставьте число пустым, чтобы повторять каждый период (например каждый день).',
			rcPeriodNone: 'Нет',
			rcPeriodDay: 'День',
			rcPeriodMonth: 'Месяц',
			rcPeriodWeek: 'Неделя',
			rcPeriodYear: 'Год',
			fieldSwap: 'Своп (получаемая валюта)',
			fieldOrg: 'Организация (≤25 символов)',
			fieldItem: 'Товар / назначение (≤40 символов)',
			fieldDataJson: 'Доп. данные (JSON-объект, ≤250 символов канонически)',
			fieldPhoto: 'URL фото продавца',
			fieldItemPhoto: 'URL фото товара',
			fieldWh: 'URL вебхука',
			fieldWhHintBefore:
				'Каждая доставка подписана OpenPGP (HTTP-заголовок X-Signature). Проверяйте нагрузки по публичным ключам из ',
			fieldWhHintAfter: '.',
			optionalLegend: 'Необязательные поля',
			sectionAdvancedSettings: 'Расширенные настройки',
			requiredNote: 'Хотя бы один адрес провайдера. Валюта обязательна.',
			snippetEmpty: 'Нажмите «Сгенерировать HTML», чтобы получить код встраивания.',
			embedNote:
				'Форма отправляет на /link этого сайта (абсолютный URL со страницы генерации). При запуске замените origin на продакшен-домен.',
			paymentVia: 'Оплата через',
			buttonPayment: 'Оплатить',
			buttonDonation: 'Пожертвовать',
			buttonPayWithReceiving: 'в {currency}',
			addressBookReceiverColumn: 'Core ID / Кошелёк получателя / ID',
			validation: {
				addressBookMin: 'Добавьте хотя бы одного провайдера и адрес получателя.',
				providerRequired: 'Укажите провайдера.',
				providerIdNoColon: 'ID провайдера не может содержать «:».',
				receiverRequired: 'Кошелёк или id клиента получателя не может быть пустым.',
				receiverNoComma:
					'В получателе не должно быть запятой (одна строка на провайдера).',
				currencyRequired: 'Укажите валюту.',
				currencyInvalid: 'Неверный код валюты.',
				networkRequired: 'Сеть обязательна.',
				amountInvalid: 'Сумма должна быть десятичным числом (напр. 3.14).',
				chainInvalid: 'ID цепи — только десятичные цифры.',
				rcInvalid: 'Неверный формат периода (напр. y, m, 3d, 2w).',
				orgTooLong: 'Название организации не более 25 символов.',
				itemTooLong: 'Товар / назначение не более 40 символов.',
				dlInvalid: 'Неверное значение dl (срок).',
				dlPast: 'Этот срок (dl) уже в прошлом.',
				dataJsonInvalid: 'Доп. данные должны быть корректным JSON.',
				dataJsonNotObject: 'Доп. данные должны быть JSON-объектом (не массивом).',
				dataJsonTooLong:
					'После канонического JSON доп. данные длиннее {max} символов.',
				dataRequiresWh: 'Additional data (data) requires a webhook URL (wh).',
				photoUrlScheme:
					'URL фото — только https, ipfs или http на localhost.',
				photoUrlInvalid: 'Неверный URL фото.',
				itemPhotoUrlScheme:
					'URL фото товара — только https, ipfs или http на localhost.',
				itemPhotoUrlInvalid: 'Неверный URL фото товара.',
				webhookUrlScheme: 'URL вебхука должен использовать только https.',
				webhookUrlInvalid: 'Неверный URL вебхука.',
				addressBookTooLong:
					'Строка адресов получения длиннее {max} символов.',
				providerUnknown: 'Неизвестный или неактивный провайдер.',
				providerDuplicate: 'Каждый провайдер может быть только один раз.'
			}
		}
	}
};

const ru: Translation = deepMergeDict(en as any, ruPartial as DeepPartial<Translation>);
export default ru;
