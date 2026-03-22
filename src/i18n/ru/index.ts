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
			failedToCopy: "Не удалось скопировать ключ"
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
			linkParamsTitle: "Payment link composition (GET /link)",
			linkParamsIntro1:
				"This flow is a cleaned payment link: CorePay normalizes your parameters and forwards the payer straight to the provider’s payment app. It is not the same as that provider’s own merchant or marketing link—those are separate products.",
			linkParamsIntro2:
				"You call GET /link on your CorePay origin. The gateway validates the query, resolves provider and payee, then responds with HTTP 302 to the provider’s configured payment URL (paymentUrl or url in providers.ts). Webhook configuration (wh) is handled only on CorePay and is never forwarded on the redirect.",
			linkParamsIntro3:
				"The embed generator uses the parameter names in the first table. The orange preview opens the current values in a new tab. The compact address book (and any internal portal selector on multi-provider embeds) exists only on the CorePay request. On the provider URL, the same name address means a single payee id (the resolved receiver)—not the comma-separated book.",
			linkParamsInboundTitle: "Parameters on the CorePay /link request",
			linkTableColParameter: "Parameter",
			linkTableColReq: "Required / optional",
			linkTableColDesc: "Description",
			linkReqBadgeRequired: "Required",
			linkReqBadgeOptional: "Optional",
			linkParamDescAddress:
				"Required on GET /link only: comma-separated providerId:receiver compact book. CorePay resolves it to one provider and one payee id. On the redirect, that id is sent as a single address= query value (not the whole book string). Every provider id must be registered and active here.",
			linkParamDescCurrency:
				"Receiving asset code (lowercased by the server). Letters, digits, “.”, “_”, and “-” only.",
			linkParamDescLang:
				"UI / payment-app language; must be a locale enabled on this site. Omit to default to en.",
			linkParamDescAmount:
				"Optional positive decimal amount forwarded to the payment app.",
			linkParamDescDonate:
				"Send donate=1 to mark a donation flow when the provider supports it.",
			linkParamDescRc:
				"Optional recurring pattern (e.g. d, m, 3d, 2w) validated by the gateway.",
			linkParamDescFiat:
				"Optional fiat quote ticker (lowercased when forwarded).",
			linkParamDescDl:
				"Optional deadline: values ≤400 are treated as minutes from now; larger values as Unix time (seconds if &lt;1e12, else ms). Past deadlines are rejected.",
			linkParamDescSwap:
				"Optional delivered-currency hint for the payment app.",
			linkParamDescOrg:
				"Optional organization label, at most 25 Unicode characters.",
			linkParamDescItem:
				"Optional item or purpose label, at most 40 Unicode characters.",
			linkParamDescPhoto:
				"Optional merchant image URL (https, ipfs, or http on localhost). If the payment app only accepts https, replace <code>ipfs://</code> with the gateway <code>https://ipf.sk/</code> in the same path layout (e.g. <code>ipfs://bafy…/file</code> → <code>https://ipf.sk/ipfs/bafy…/file</code>).",
			linkParamDescItemPhoto:
				"Optional item image URL (same URL rules as photo), including rewriting <code>ipfs://</code> to <code>https://ipf.sk/</code> when you need https.",
			linkParamDescWh:
				"Optional HTTPS webhook for a signed JSON callback after redirect (OpenPGP detached signature in X-Signature). Requires signing to be configured on the server.",
			linkParamDescData:
				"Optional JSON object (URL-encoded). Not sent on the provider payment URL. When wh is set, merged into the signed webhook JSON (canonical minified length limit applies).",
			linkParamsOutboundTitle: "What the end provider’s payment URL receives",
			linkParamsOutboundIntro:
				"The browser follows the redirect to the provider’s real payment entry—the environment where the payer completes the transfer. CorePay sends address= (resolved payee id), currency= (lowercased), and payment-id (new for each redirect). ref-code is included when providers.ts sets refCode. lang= is included when the resolved UI language is not English; omitted for English. Each optional row below is sent only when present and valid on GET /link. The data parameter is never sent to the provider; when wh is set it is merged into the signed webhook JSON only. The compact book, portal selector, and wh never appear on this URL.",
			linkParamsOutboundRemapNote:
				"Optional per-provider remapKeys in providers.ts renames any default query key (e.g. ref-code → affiliate, payment-id → txn, amount → amt) for that provider’s payment app. Keys in the map are CorePay’s canonical names; omitted keys keep the default. The same applies to every optional forwarded parameter in the table.",
			linkOutDescAddress:
				"Single payee id: the receiver from your book for the selected provider (the value after providerId: in that row). The name address matches GET /link, but here it is one id, not the comma-separated book. The payment app reads it from the address query parameter.",
			linkOutDescCurrency: "Lowercased currency from the request.",
			linkOutDescLang:
				"Omitted when the payment language is English (the default). Present as lang= when the request resolves to a non-English locale enabled on this site.",
			linkOutDescRefCode:
				"Optional when refCode is set in providers.ts for this provider; sent as ref-code unless remapKeys renames it.",
			linkOutDescPaymentId:
				"Required. Generated by CorePay for this redirect: UUID v4 with hyphens removed, lowercase hexadecimal (e.g. a1b2c3d4e5f6789012345678abcdef). Use it in webhooks and reconciliation; remapKeys may rename the query key.",
			linkOutDescAmount:
				"Optional. Included when sent on GET /link and valid: positive decimal amount. remapKeys may rename the query key.",
			linkOutDescDl:
				"Optional. Included when sent on GET /link and valid: deadline (≤400 = minutes from now; larger = Unix time in seconds if &lt;1e12, else ms). Past deadlines are rejected on the gateway.",
			linkOutDescFiat:
				"Optional. Included when sent on GET /link; value is lowercased on the outbound URL.",
			linkOutDescDonate:
				"Optional. Included when donate=1 or true on GET /link.",
			linkOutDescRc:
				"Optional. Included when sent on GET /link and valid recurring pattern (e.g. d, m, 3d, 2w), lowercased.",
			linkOutDescSwap:
				"Optional. Included when sent on GET /link (delivered-currency hint for the payment app).",
			linkOutDescOrg:
				"Optional. Included when sent on GET /link and valid: organization label, at most 25 Unicode characters.",
			linkOutDescItem:
				"Optional. Included when sent on GET /link and valid: item or purpose label, at most 40 Unicode characters.",
			linkOutDescPhoto:
				"Optional. Included when sent on GET /link and valid: merchant image URL (https, ipfs, or http on localhost). For https-only UIs, rewrite <code>ipfs://</code> to <code>https://ipf.sk/</code> keeping the equivalent path (e.g. via <code>/ipfs/…</code>).",
			linkOutDescItemPhoto:
				"Optional. Included when sent on GET /link and valid: item image URL (same rules as photo), including <code>ipfs://</code> → <code>https://ipf.sk/</code> when required.",
			linkExampleInboundTitle: "Example GET /link (CorePay gateway)",
			linkExampleInboundNote:
				"This hits your CorePay deployment first. The payer is then redirected to the provider’s own host and path.",
			linkExampleOutboundTitle: "Example URL at the provider (illustrative)",
			linkParamsProviderCustomizationNote:
				"The payer’s browser loads this URL at the end provider. If you already depend on a different payment-link layout or the provider only documents a fixed link format, contact us for customization.",
			apiTitle: 'REST API — /api/v1/…',
			apiP1:
				'Ответы JSON. Поддерживается OPTIONS; ответы содержат CORS-заголовки (например Access-Control-Allow-Origin: *) и X-APP-Version. Скорректируйте сегмент версии, если у развёртывания другой путь API.',
			apiLiProviders:
				'GET /api/v1/providers — JSON-объект с массивом providers (id, title, url, icon) по каждому активному провайдеру (не заблокирован, не истёк).',
			apiLiData:
				'POST /api/v1/data — JSON-объект в теле; wh (HTTPS URL, обязательно) должен иметь тот же hostname, что dataUrl активного провайдера. wh удаляется; остальное — канонический JSON, подпись и POST на wh с X-Signature. Макс. тело 64 KiB. Ответ: JSON с ok true после планирования доставки (повторы: сразу, +10 с, +60 с).',
			apiLiHealth:
				'GET /api/v1/health — JSON со status, timestamp, environment и version для проверок доступности.',
			apiLiPing:
				'GET /api/v1/ping — простой JSON со status, message и timestamp.',
			webhooksTitle: 'Вебхуки и X-Signature',
			webhooksP1:
				'При вызове /link с wh сервер после успешного редиректа отправляет канонический JSON на этот URL с Content-Type application/json. Тело содержит paymentId, provider, status ok и метку времени ISO (см. пример ниже).',
			webhooksP2:
				'Заголовок X-Signature — отсоединённая подпись OpenPGP в Base64 по точным UTF-8 байтам тела (те же правила канонического JSON: отсортированные ключи на каждом уровне, без undefined). Секретные данные подписи остаются на сервере; проверяйте полезную нагрузку по опубликованным открытым ключам.',
			webhooksP3:
				'До трёх попыток доставки (сразу, через 10 с, через 60 с). Проверяйте подписи по публичным ключам из /keys (GPG).',
			dataApiTitle: 'Пересылка данных провайдера — POST /api/v1/data',
			dataApiP1:
				'Позволяет бэкенду отправить произвольный JSON (как объект) на HTTPS-эндпоинт на хосте провайдера, совпадающем с dataUrl. Поле wh удаляется до подписи; в подписанной нагрузке wh никогда нет. Hostname должен совпадать точно (без обхода через поддомены).',
			dataApiP2:
				'Если wh отсутствует, невалиден или не HTTPS, обработчик отвечает 400 до подписи и пишет ошибку. Без настройки подписи: 503 без отправки.',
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
				'После успешного перевода отправить нам вебхук с: суммой, валютой, временем и тем же идентификатором платежа.',
			providerRequirementsReqReferral: 'Реферальный код',
			providerRequirementsDescReferral:
				'Создать для нас реферальный код, чтобы пользователи, которых мы отправляем, корректно учитывались.',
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
				webhookUrlScheme:
					'URL вебхука — только https, ipfs или http на localhost.',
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
