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
			metaTitle: "System information — CorePay",
			metaDescription:
				"Developer reference for CorePay: provider requirements, provider data relay, payment embed generator, signed webhooks, OpenPGP verification, and REST API.",
			title: "System information",
			lead: "Technical overview of this deployment—provider requirements, server-to-server data relay, the embed generator, webhook signing, and JSON APIs.",
			toc: "On this page",
			navOverview: "Overview",
			navStack: "Stack",
			navGenerator: "Embed generator",
			navLinkParams: "Payment link parameters",
			navApi: "REST API",
			navWebhooks: "Webhooks & signatures",
			navDataApi: "Provider data relay",
			navProviderRequirements: "Provider requirements",
			overviewTitle: "Overview",
			overviewP1:
				"CorePay is a SvelteKit site that sends payers to configured providers (exchanges and similar integrations), can register a signed webhook per payment link (stored until the provider confirms), and exposes small JSON APIs for listings and server-to-server relay.",
			overviewP2:
				"Integrators typically build links or forms that hit GET /link, use GET /api/v1/providers for UI lists, and verify webhook bodies using the published OpenPGP public keys.",
			stackTitle: "Stack and configuration",
			stackP1:
				"The app uses the MOTA ĐApp stack (SvelteKit). Locales and navigation come from site config (e.g. vite-plugin-config); payment providers are defined in src/data/providers.ts (ids, URLs, optional dataUrl, optional refCode, optional remapKeys, suspension, expiration).",
			stackP2:
				"The payment link handler lives under src/lib/server/link; optional wh + data on GET /link are persisted in Cloudflare D1 using the Workers binding named by env DB_BINDING_NAME. Apply SQL from _migrations/ on that database. POST /api/v1/data from the provider composes the signed webhook body and delivers it to the stored URL.",
			tableColRequirement: "Requirement",
			tableColDesc: "Description",
			generatorTitle: "Payment embed generator",
			generatorP1:
				"The /generator page builds a static HTML form (no JavaScript) whose action is this site’s /link URL. Fields follow the same rules as the payment link gateway (currency required). Use your production origin in the snippet when going live.",
			linkParamsTitle: "Payment link composition (GET /link)",
			linkParamsIntro1:
				"This flow is a cleaned payment link: CorePay normalizes your parameters and forwards the payer straight to the provider’s payment app. It is not the same as that provider’s own merchant or marketing link—those are separate products.",
			linkParamsIntro2:
				"You call GET /link on your CorePay origin. The gateway validates the query, resolves provider and payee, then responds with HTTP 302 to the provider’s configured payment URL (paymentUrl or url in providers.ts). When wh is set, CorePay validates it and optional data, stores them in D1 keyed by the new payment-id, and never puts wh or data on the redirect URL.",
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
			linkParamDescPortal:
				"When <code>address</code> lists multiple <code>providerId:receiver</code> pairs, required: that provider id selects the payee row. With a single pair, optional (if present it must match that id). CorePay-only; not sent on the redirect.",
			linkParamDescProvider:
				"Synonym for <code>portal</code> (same rules). Send only one of <code>portal</code> or <code>provider</code> per request. CorePay-only; never forwarded to the payment app.",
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
				"Optional webhook URL (https, ipfs, or http on localhost — same rules as photo). If set, CorePay validates it, stores it in D1 with the generated payment-id, and does not append it to the provider redirect. Delivery happens later when your backend POSTs payment details to /api/v1/data.",
			linkParamDescData:
				"Optional JSON object (URL-encoded); only allowed when wh is set. Canonicalized (keys sorted, minified) before storage. Not sent on the provider payment URL. Becomes <code>customData</code> on the outgoing webhook when present.",
			linkParamsOutboundTitle: "What the end provider’s payment URL receives",
			linkParamsOutboundIntro:
				"The browser follows the redirect to the provider’s real payment entry—the environment where the payer completes the transfer. CorePay sends address= (resolved payee id), currency= (lowercased), and payment-id (new for each redirect). ref-code is included when providers.ts sets refCode. lang= is included when the resolved UI language is not English; omitted for English. Each optional row below is sent only when present and valid on GET /link. The data and wh parameters are never sent to the provider. The compact book and portal selector never appear on this URL.",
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
			apiTitle: "REST API — /api/v1/…",
			apiP1:
				"JSON responses. OPTIONS is supported; responses include CORS headers (e.g. Access-Control-Allow-Origin: *) and X-APP-Version. Replace the version segment if your deployment uses another API version folder.",
			apiLiProviders:
				"GET /api/v1/providers — JSON object with a providers array of entries (id, title, url, icon) for each active provider (not suspended, not past expiration).",
			apiLiData:
				'POST /api/v1/data — provider backend reports a payment: strict JSON with required paymentId, amount, currency, status (sent or completed), addressTo, addressFrom, plus optional boolean <code>swap</code>. CorePay looks up the payment-id in D1; if missing, returns HTTP 200 with JSON body {{ "status": "ok", "wh": "notFound" }}. If found, builds canonical JSON (plus optional customData from the link), signs it, POSTs to the stored wh with X-Signature, retries up to three times, then returns HTTP 200 with {{ "status": "ok", "wh": "found", "delivered": &lt;boolean&gt; }}. Max body 64 KiB.',
			apiLiHealth:
				"GET /api/v1/health — JSON with status, timestamp, environment, and version fields for uptime checks.",
			apiLiPing:
				"GET /api/v1/ping — simple JSON with status, message, and timestamp.",
			webhooksTitle: "Webhooks and X-Signature",
			webhooksP1:
				"When a payer opens GET /link with wh, CorePay stores the webhook URL and optional data in D1 under the generated payment-id, then redirects the browser to the provider. No POST to your server happens at redirect time.",
			webhooksP2:
				"The provider’s backend calls <code>POST /api/v1/data</code> with the required keys in the table below and may add optional <code>swap</code> (boolean)—unknown keys are rejected with 400. CorePay merges them with optional <code>customData</code> from the link, canonicalizes the full object (sorted keys, minified), signs it, and <code>POST</code>s it to the registered <code>wh</code> with <code>Content-Type: application/json</code>.",
			webhooksTableTitle: "JSON body POSTed to your webhook URL",
			webhooksTableColKey: "JSON key",
			webhooksBodyDescPaymentId:
				"Same value as <code>payment-id</code> on the payment link: UUID v4 without hyphens, 32 lowercase hex characters. Use for reconciliation.",
			webhooksBodyDescAmount:
				"Decimal amount as a string (e.g. <code>\"100\"</code> or <code>\"3.14\"</code>) or JSON number; normalized to a decimal string in the outgoing body. When <code>swap</code> is <code>true</code>, this is the amount in the delivered (post-swap) currency.",
			webhooksBodyDescCurrency:
				"Asset code; lowercased by CorePay. Letters, digits, “.”, “_”, and “-” only. When <code>swap</code> is <code>true</code>, this is the delivered asset after the provider’s swap.",
			webhooksBodyDescSwap:
				"Optional boolean from the provider’s <code>POST /api/v1/data</code>. <code>true</code> means the provider swapped to a different asset than the payer originally requested; <code>amount</code> and <code>currency</code> are then the post-swap values actually delivered. Omit or <code>false</code> when no swap occurred.",
			webhooksBodyDescStatus:
				"<code>sent</code> — user sent or submitted the transfer at the exchange (in-flight). <code>completed</code> — provider reports funds credited to the merchant account.",
			webhooksBodyDescAddressTo:
				"Receiving-side identifier (e.g. merchant account or deposit id) as reported by the provider.",
			webhooksBodyDescAddressFrom:
				"Sending-side identifier (e.g. user wallet or exchange account id) as reported by the provider.",
			webhooksBodyDescCustomData:
				"Present only if the payer’s GET /link included valid <code>data</code>. Canonical JSON object from the link (keys sorted, minified when stored); the full webhook payload is canonicalized again at send time.",
			webhooksP3:
				"Header <code>X-Signature</code>: base64-encoded OpenPGP detached signature over the exact UTF-8 bytes of the JSON body.",
			webhooksP4:
				"Delivery uses up to three attempts (immediate, then after 10s, then after 60s). Verify signatures using the public keys under /keys (GPG).",
			webhooksExampleTitle:
				"Example JSON POST body your webhook receives (customData only if the payer’s link included data):",
			dataApiTitle: "Provider data relay — POST /api/v1/data",
			dataApiP1:
				"Called by the provider’s servers (not the payer’s browser). Body must be a JSON object with only the required webhook keys in the table above, optional <code>swap</code> (boolean), and no <code>customData</code> or <code>wh</code>—the target URL was set on the original GET /link.",
			dataApiP2:
				'If no row exists for paymentId, the response is still HTTP 200 with <code>{{ "status": "ok", "wh": "notFound" }}</code>. If a row exists, CorePay signs and POSTs to the registered wh; the response is <code>{{ "status": "ok", "wh": "found", "delivered": &lt;boolean&gt; }}</code> after attempts complete. If signing or D1 is not configured, you may receive 503.',
			providerRequirementsTitle: "Provider requirements",
			providerRequirementsIntro:
				"Expectations for payment providers integrating with CorePay: provide a payment link that prefills transfer details in your portal, accept our payment ID, confirm settlements to us, and give us a referral code for users we send.",
			providerRequirementsReqPaymentLink: "Payment link",
			providerRequirementsDescPaymentLink:
				"Create a payment link whose role is to prefill transfer information when the payer opens your portal.",
			providerRequirementsReqPaymentId: "Payment ID variable",
			providerRequirementsDescPaymentId: "Integrate the payment ID variable we send you—use it in your flow and keep it consistent end to end.",
			providerRequirementsReqWebhook: "Webhook after successful transfer",
			providerRequirementsDescWebhook:
				"After you know the payment state, POST JSON to our /api/v1/data with paymentId, amount, currency, status (sent or completed), addressTo, and addressFrom (and optional boolean swap if you changed the asset) so we can deliver the signed webhook to the merchant’s registered URL.",
			providerRequirementsReqReferral: "Referral code",
			providerRequirementsDescReferral: "Create a referral code for us so users we send are attributed correctly.",
			versionNote:
				"API responses may include the X-APP-Version header (from VITE_APP_VERSION at build time)."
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
