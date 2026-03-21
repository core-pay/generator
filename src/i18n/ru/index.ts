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
				'GET /link разбирает адресную книгу (пары providerId:получатель). При одной паре portal необязателен; при нескольких portal выбирает провайдера. Перенаправление ставит wallet= только этого получателя плюс валюту и прочие поля—не всю книгу.',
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
				'Справка для разработчиков CorePay: шлюз платёжных ссылок, REST API, вебхуки, подписи OpenPGP, пересылка данных провайдеров, реестр ключей, провайдеры и поддержка.',
			title: 'Системная информация',
			lead: 'Технический обзор этого развёртывания—публичные маршруты, HTTP API, как подписываются вебхуки и где найти ключи и поддержку.',
			toc: 'На этой странице',
			navOverview: 'Обзор',
			navStack: 'Стек',
			navPublicPages: 'Публичные страницы',
			navLink: 'Платёжная ссылка (/link)',
			navGenerator: 'Генератор встраивания',
			navApi: 'REST API',
			navWebhooks: 'Вебхуки и подписи',
			navDataApi: 'Пересылка данных провайдера',
			navKeys: 'Реестр ключей',
			navProviders: 'Провайдеры',
			navSupport: 'Поддержка',
			navEnv: 'Переменные окружения',
			overviewTitle: 'Обзор',
			overviewP1:
				'CorePay — сайт на SvelteKit, который направляет плательщиков к настроенным провайдерам (биржи и подобные интеграции), при необходимости уведомляет ваш сервер подписанными вебхуками и предоставляет небольшие JSON API для списков и пересылки сервер—сервер.',
			overviewP2:
				'Интеграторы обычно создают ссылки или формы на GET /link, используют GET /api/v1/providers для списков в UI и проверяют тела вебхуков по опубликованным публичным ключам OpenPGP.',
			stackTitle: 'Стек и конфигурация',
			stackP1:
				'Приложение использует стек MOTA ĐApp (SvelteKit). Локали и навигация задаются конфигурацией сайта (например vite-plugin-config); платёжные провайдеры описаны в src/data/providers.ts (id, URL, опциональный dataUrl, refId, блокировка, срок действия).',
			stackP2:
				'Обработчик платёжной ссылки находится в src/lib/server/link; подпись и доставка вебхуков общие для /link и POST /api/v1/data.',
			publicPagesTitle: 'Публичные страницы',
			publicPagesIntro:
				'Пользовательские маршруты используют необязательный префикс [[lang]] для языков, отличных от умолчания (для языка по умолчанию префикс опускается). Технические эндпоинты вроде /link и /api/v1/… не находятся под языковым сегментом.',
			tableColPath: 'Путь',
			tableColDesc: 'Описание',
			descPathHome: 'Главная и вход на сайт.',
			descPathGenerator: 'Конструктор статической HTML-формы оплаты для GET /link.',
			descPathInfo: 'Эта техническая документация.',
			descPathProviders: 'Человекочитаемый каталог провайдеров и интеграций.',
			descPathSupport: 'Запросы в поддержку и опциональный ИИ-ассистент.',
			descPathKeys: 'Индекс опубликованных ключей проверки.',
			descPathKeysGpg: 'Публичные ключи OpenPGP для проверки подписей вебхуков.',
			descPathKeysOric: 'Дополнительные типы ключей (если настроены).',
			descPathLink:
				'Серверный шлюз платёжных ссылок (query-string API, редирект 302). Без языкового префикса.',
			gatewayTitle: 'Шлюз платёжных ссылок — GET /link',
			gatewayP1:
				'Проверяет query-параметры, парсит address как пары providerId:получатель, определяет кошелёк выбранного провайдера (portal обязателен только если пар больше одного), подмешивает refId провайдера при настройке, добавляет payment-id и отвечает HTTP 302 на платёжный URL с wallet= для этого получателя—не address=.',
			gatewayP2:
				'Обязательно: address (компактная книга), network (id сети в нижнем регистре). portal (id провайдера) обязателен, если в address несколько провайдеров; необязателен при одной паре (если передан, должен совпадать). Опционально: lang, currency (в нижнем регистре; без параметра — нативный актив сети в платёжном приложении), amount, dl, chain (id цепи в десятичном виде), fiat, donate, rc, swap, org (≤25 символов), item (≤40 символов), wh, data, photo, item-photo. portal, address и wh не пересылаются в платёжное приложение.',
			gatewayDl:
				'dl: значения ≤400 трактуются как минуты от текущего момента; большие значения — Unix-дедлайн (секунды если <1e12, иначе миллисекунды). Просроченные дедлайны отклоняются.',
			generatorTitle: 'Генератор платёжного встраивания',
			generatorP1:
				'Страница /generator создаёт статическую HTML-форму (без JavaScript), action указывает на /link этого сайта. Параметры как у шлюза: network обязателен; currency и chain необязательны (без currency — нативный актив сети); в продакшене подставьте свой origin в сниппет.',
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
			apiLiSupportAi:
				'POST /api/v1/support/ai — поддержка только с сайта: same-origin к настроенному URL сайта; нужны модуль support.ai и AI_API_KEY / AI_API_URL на сервере. Тело JSON: subject, question, опционально coreId (с валидацией при необходимости).',
			webhooksTitle: 'Вебхуки и X-Signature',
			webhooksP1:
				'При вызове /link с wh сервер после успешного редиректа отправляет канонический JSON на этот URL с Content-Type application/json. Тело содержит paymentId, provider, status ok и метку времени ISO (см. пример ниже).',
			webhooksP2:
				'Заголовок X-Signature — отсоединённая подпись OpenPGP в Base64 по точным UTF-8 байтам тела (те же правила канонического JSON: отсортированные ключи на каждом уровне, без undefined). Ключ подписи: PRIVATE_WEBHOOK_GPG_PRIVATE_KEY и опционально PRIVATE_WEBHOOK_GPG_PRIVATE_KEY_PASSPHRASE (как в coreport).',
			webhooksP3:
				'До трёх попыток доставки (сразу, через 10 с, через 60 с). Проверяйте подписи по публичным ключам из /keys (GPG).',
			dataApiTitle: 'Пересылка данных провайдера — POST /api/v1/data',
			dataApiP1:
				'Позволяет бэкенду отправить произвольный JSON (как объект) на HTTPS-эндпоинт на хосте провайдера, совпадающем с dataUrl. Поле wh удаляется до подписи; в подписанной нагрузке wh никогда нет. Hostname должен совпадать точно (без обхода через поддомены).',
			dataApiP2:
				'Если wh отсутствует, невалиден или не HTTPS, обработчик отвечает 400 до подписи и пишет ошибку. Без настройки подписи: 503 без отправки.',
			keyRegistryTitle: 'Реестр ключей — /keys',
			keyRegistryP1:
				'Страницы ключей перечисляют публичный материал для проверки — ключи OpenPGP для подписей вебхуков (GPG) и другие типы. Используйте для проверки X-Signature во входящих HTTP-запросах вебхуков этого развёртывания.',
			providersTitle: 'Провайдеры — /providers',
			providersP1:
				'Страница провайдеров перечисляет интеграции из src/data/providers.ts со значками статуса для заблокированных или истёкших записей. GET /api/v1/providers возвращает ту же активную подмножину в JSON для приложений.',
			supportTitle: 'Поддержка — /support',
			supportP1:
				'Страница поддержки может предлагать ответы с ИИ и/или тикеты по почте в зависимости от конфигурации модуля (см. modules.support в конфигурации сайта). API ИИ поддержки ограничено использованием из браузера с тем же origin, что настроен.',
			envTitle: 'Серверное окружение (справка)',
			envP1:
				'Типичные приватные переменные окружения для этого проекта:',
			envLiWebhookKey:
				'PRIVATE_WEBHOOK_GPG_PRIVATE_KEY — приватный ключ OpenPGP (armored) для подписи тел вебхуков.',
			envLiWebhookPass:
				'PRIVATE_WEBHOOK_GPG_PRIVATE_KEY_PASSPHRASE — опциональная парольная фраза для этого ключа.',
			envLiAiKey: 'AI_API_KEY, AI_API_URL — когда включён и настроен POST /api/v1/support/ai.',
			envP2:
				'Публичные переменные PUBLIC_* можно задать для конфигурации на этапе сборки (например PUBLIC_SITE_URL). Точная настройка зависит от хостинга и включённых функций.',
			versionNote:
				'Ответы API могут содержать заголовок X-APP-Version (из VITE_APP_VERSION при сборке).',
			deployNote:
				'При интеграции замените примеры origin и путей на ваш продакшен-URL.'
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
			lead: 'Эти ключи нужны для проверки отсоединённых подписей OpenPGP во входящих HTTP-запросах вебхуков (заголовок X-Signature). Они соответствуют материалу подписи этого развёртывания CorePay (см. README: PRIVATE_WEBHOOK_GPG_PRIVATE_KEY).'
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
			requiredNote:
				'Хотя бы один адрес провайдера. Сеть обязательна; валюта необязательна (без неё платёжное приложение использует нативный актив сети).',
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
