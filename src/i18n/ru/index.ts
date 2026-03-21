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
			topicGatewayBody:
				'GET /link разбирает адресную книгу (пары providerId:получатель). При одной паре portal необязателен; при нескольких portal выбирает провайдера. Перенаправление ставит wallet= только этого получателя плюс валюту и прочие поля—не всю книгу.',
			topicGeneratorBody:
				'Создаёт статическую форму HTML+CSS (без JavaScript), отправляющую GET на /link этого сайта—те же поля, что у шлюза. Несколько строк адресов добавляют выбор провайдера; одна строка — нет.',
			multiProviderBody:
				'Несколько платёжных провайдеров поддерживаются нативно. Пользователи выбирают выпадающим списком, где платить—в общих /link URL, в статических HTML-врезках из генератора или в вашей кассе через API провайдеров. Каждая строка связывает провайдера с кошельком или id клиента, чтобы перенаправления, рефералы и вебхуки оставались согласованными.'
		},
		infoPage: {
			gatewayP1:
				'Проверяет query-параметры, парсит address как пары providerId:получатель, определяет кошелёк выбранного провайдера (portal обязателен только если пар больше одного), подмешивает refId провайдера, добавляет payment-id и отвечает HTTP 302 на платёжный URL с wallet= для этого получателя—не address=.',
			gatewayP2:
				'Обязательно: address (компактная книга), currency (в нижнем регистре). portal (id провайдера) обязателен, если в address несколько провайдеров; необязателен при одной паре (если передан, должен совпадать). Опционально: lang, amount, dl, network (id сети, только десятичные цифры), fiat, donate, rc, swap, org (≤25 символов), item (≤40 символов), wh, data, photo, item-photo. portal, address и wh не пересылаются в платёжное приложение.'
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
		generatorPage: {
			metaDescription:
				'Соберите статическую HTML-форму оплаты для CorePay /link с адресами получателя по провайдерам и необязательным выбором провайдера, если их несколько.',
			lead: 'Те же параметры, что у шлюза /link. Добавьте хотя бы один адрес получателя по провайдеру и сгенерируйте фрагмент HTML+CSS (без JavaScript). Несколько строк дают выпадающий список провайдеров в порядке таблицы; одна строка — без поля portal. Вставьте на сайт.',
			fieldAddressHint:
				'Каждая строка связывает активного провайдера с кошельком получателя или id клиента. Порядок строк задаёт порядок в списке и значение по умолчанию при нескольких провайдерах; одна строка не требует portal во врезке.',
			sectionNetwork: 'Сеть',
			fieldNetworkId: 'ID сети',
			fieldNetworkIdHint:
				'Необязательный id сети только цифрами (напр. 137 для Polygon).',
			paymentVia: 'Оплата через',
			buttonPayment: 'Оплатить',
			buttonDonation: 'Пожертвовать',
			buttonPayWithReceiving: 'в {currency}',
			addressBookReceiverColumn: 'Core ID / Кошелёк получателя / ID'
		}
	}
};

const ru: Translation = deepMergeDict(en as any, ruPartial as DeepPartial<Translation>);
export default ru;
