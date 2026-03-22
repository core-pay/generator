import type { Translation } from '../i18n-types';
import type { DeepPartial } from '$lib/helpers/i18n';
import { deepMergeDict } from '$lib/helpers/i18n';
import en from '../en/index';

const esPartial: DeepPartial<Translation> = {
	language: {
		name: "Español",
		fullName: "Español - Internacional",
		descriptiveName: "Español (Int)",
		code: "es",
		icon: "🇪🇸"
	},

	common: {
		account: "Cuenta",
		loading: "Cargando…",
		error: "Error",
		success: "Éxito",
		cancel: "Cancelar",
		confirm: "Confirmar",
		close: "Cerrar",
		back: "Atrás",
		menu: "Menú",
		next: "Siguiente",
		submit: "Enviar",
		save: "Guardar",
		edit: "Editar",
		delete: "Eliminar",
		logout: "Cerrar sesión",
		online: "En línea",
		offline: "Desconectado",
		theme: {
			light: "Claro",
			dark: "Oscuro",
			system: "Sistema"
		}
	},

	helpers: {
		coreIdValidation: {
			error: "Por favor introduce un Core ID válido",
			enterpriseError: "Las direcciones de red empresarial no pueden usarse para pagos",
			requiredError: "Core ID es obligatorio"
		},
		wallet: {
			walletNotConfigured: "La billetera no está configurada.",
			walletNotInstalled: "La billetera no está instalada o habilitada.",
			walletCannotConnect: "No se puede conectar a la billetera.",
			walletConnected: "Billetera conectada.",
			walletDisconnected: "Billetera desconectada."
		}
	},

	navbar: {
		home: "Inicio",
		generator: "Generador",
		info: "Información",
		providers: "Proveedores",
		support: "Soporte",
		register: "Registrarse",
		login: "Iniciar sesión",
		logout: "Cerrar sesión",
		connect: "Conectar",
		disconnect: "Desconectar",
		profile: "Perfil",
		settings: "Configuración"
	},

	footer: {
		home: "Inicio",
		ecosystem: "Ecosistema",
		applications: "Aplicaciones",
		developers: "Desarrolladores",
		contact: "Contacto",
		generator: "Generador",
		info: "Información",
		providers: "Proveedores",
		github: "GitHub",
		payto: "PayTo",
		support: "Soporte",
		coretalk: "CoreTalk",
		x: "X",
		termsOfService: "Términos de servicio",
		privacyPolicy: "Política de privacidad",
		keyRegistry: "Registro de claves",
		copyright: "© Copyright 2025–{year} CorePay",
		poweredBy: "Impulsado por MOTA"
	},

	modules: {
		support: {
			title: "Soporte",
			supportType: "Tipo de soporte",
			askAI: "Preguntar a la IA",
			createTicket: "Crear ticket",
			subject: "Asunto",
			question: "Pregunta",
			coreId: "Core ID",
			followUpQuestion: "Pregunta de seguimiento",
			askYourQuestion: "Escribe tu pregunta…",
			send: "Enviar",
			processing: "Procesando…",
			sendTicketByEmail: "Enviar ticket por correo",
			aiResponse: "Respuesta de la IA",
			errors: {
				pleaseEnterYourQuestion: "Introduce tu pregunta",
				aiServiceNotAvailable: "El servicio de IA no está disponible",
				supportEmailNotConfigured: "El correo de soporte no está configurado",
				anErrorOccurredWhileAskingAI: "Se produjo un error al consultar la IA",
				failedToGetAIResponse: "No se pudo obtener la respuesta de la IA",
				supportIsNotAvailable: "El soporte no está disponible",
				coreIdError: "Introduce un Core ID válido"
			},
			subjects: {
				general: "Consulta general",
				account: "Consulta de cuenta",
				technical: "Pregunta técnica",
				providerListing: "Listado de proveedores",
				other: "Otro"
			}
		},
		keyRegistry: {
			keyRegistry: "Registro de claves",
			welcome: "Bienvenido al Registro de claves. Aquí encontrará todos los tipos de claves para nuestros servicios.",
			keyTypes: "Tipos de clave",
			keyTypeRegistry: "Registro de claves {key}",
			welcomeTypeRegistry: "Registro de claves {key}. Aquí encontrará todas las claves usadas en nuestros servicios.",
			keyTypeInfo: "Tipos de clave",
			publicKeyFor: "Clave pública para {keyName}",
			keyId: "ID de clave: {keyId}",
			copyKey: "Copiar clave",
			downloadKey: "Descargar {keyName}",
			viewOnKeyServer: "Ver en el servidor de claves",
			copiedToClipboard: "Clave copiada al portapapeles",
			failedToCopy: "No se pudo copiar la clave"
		}
	},

	content: {
		homePage: {
			metaTitle: 'CorePay — Enlaces de pago, incrustaciones y APIs',
			metaDescription:
				'Cree URLs de pago /link e incrustaciones HTML estáticas, explore proveedores, verifique firmas de webhooks y consulte la referencia del sistema CorePay: integraciones ₡ore y de socios.',
			heroTitle: 'CorePay',
			heroTagline: 'Enlaces de pago, incrustaciones estáticas y APIs para ₡ore y proveedores asociados.',
			heroLead:
				'Dirija a los pagadores a las apps configuradas con GET /link, copie un formulario HTML sin JavaScript desde el generador y verifique webhooks firmados con OpenPGP. Un solo sitio para integraciones, claves y documentación.',
			ctaBuildEmbed: 'Crear incrustación de pago',
			ctaSystemInfo: 'Información del sistema',
			ctaProviders: 'Proveedores',
			ctaSupport: 'Soporte',
			ctaKeyRegistry: 'Registro de claves',
			topicsTitle: 'Qué puede hacer aquí',
			topicGatewayTitle: 'Pasarela de enlaces de pago',
			topicGatewayBody:
				'GET /link analiza la libreta de direcciones (pares providerId:receptor). Con un solo par, portal es opcional; con varios, portal elige el proveedor. La redirección usa wallet= solo con ese receptor más divisa y demás campos—no la libreta completa.',
			topicGeneratorTitle: 'Generador de incrustación de pago',
			topicGeneratorBody:
				'Genera un formulario HTML+CSS estático (sin JavaScript) que envía por GET al /link de este sitio—los mismos campos que la pasarela. Varias filas de direcciones añaden un selector de proveedor; una sola fila no.',
			topicApiTitle: 'APIs REST',
			topicApiBody:
				'GET /api/v1/providers para integraciones activas; GET health y ping para operaciones; POST /api/v1/data para reenviar JSON firmado a puntos finales HTTPS en los hosts dataUrl del proveedor cuando esté habilitado.',
			topicWebhooksTitle: 'Webhooks firmados',
			topicWebhooksBody:
				'Las cargas son JSON minificado con claves ordenadas. Verifique la firma OpenPGP separada en X-Signature con las claves públicas publicadas en Registro de claves—igual que en despliegues tipo coreport.',
			topicKeysTitle: 'Registro de claves',
			topicKeysBody:
				'Claves públicas OpenPGP y material relacionado para auditores e integradores que verifican las firmas salientes de webhooks de esta instancia CorePay.',
			topicProvidersTitle: 'Directorio de proveedores',
			topicProvidersBody:
				'Explore exchanges y apps admitidos, URLs salientes y estado. El listado JSON para su propia interfaz proviene de la API de proveedores.',
			multiProviderTitle: 'Varios proveedores',
			multiProviderBody:
				'Varios proveedores de pago están soportados de forma nativa. Los usuarios eligen con un desplegable dónde pagan—en URLs /link compartibles, en incrustaciones HTML estáticas del generador o en su propio checkout con la API de proveedores. Cada fila asocia un proveedor con una cartera o id de cliente para mantener coherentes redirecciones, referidos y webhooks.',
			ctaProviderList: 'Lista de proveedores',
			ctaBecomeProvider: 'Ser proveedor',
			integrationCtaTitle: 'Empezar a aceptar pagos',
			integrationCtaBody:
				'¿Listo para aceptar pagos en su sitio? Abra el generador de incrustaciones, añada direcciones de recepción por proveedor, configure divisa y opciones, copie el formulario HTML estático e inicie su integración.',
			integrationCtaGenerateNow: 'Generar ahora'
		},
		infoPage: {
			metaTitle: 'Información del sistema — CorePay',
			metaDescription:
				'Referencia para desarrolladores de CorePay: requisitos para proveedores, reenvío de datos, generador de incrustación, webhooks firmados, verificación OpenPGP y API REST.',
			title: 'Información del sistema',
			lead: 'Visión técnica de este despliegue: requisitos para proveedores, reenvío de datos entre servidores, generador de incrustación, firma de webhooks y APIs JSON.',
			toc: 'En esta página',
			navOverview: 'Resumen',
			navStack: 'Stack',
			navGenerator: 'Generador de incrustación',
			navApi: 'API REST',
			navWebhooks: 'Webhooks y firmas',
			navDataApi: 'Reenvío de datos del proveedor',
			navProviderRequirements: 'Requisitos para proveedores',
			overviewTitle: 'Resumen',
			overviewP1:
				'CorePay es un sitio SvelteKit que envía pagadores a proveedores configurados (exchanges e integraciones similares), notifica opcionalmente a su servidor mediante webhooks firmados y expone pequeñas APIs JSON para listados y reenvío servidor a servidor.',
			overviewP2:
				'Los integradores suelen crear enlaces o formularios que llaman a GET /link, usan GET /api/v1/providers para listas en la interfaz y verifican los cuerpos de webhook con las claves públicas OpenPGP publicadas.',
			stackTitle: 'Stack y configuración',
			stackP1:
				'La aplicación usa el stack MOTA ĐApp (SvelteKit). Idiomas y navegación provienen de la configuración del sitio (p. ej. vite-plugin-config); los proveedores de pago están definidos en src/data/providers.ts (ids, URLs, dataUrl opcional, refId, suspensión, caducidad).',
			stackP2:
				'El manejador del enlace de pago está en src/lib/server/link; la firma y entrega de webhooks se comparten entre /link y POST /api/v1/data.',
			tableColRequirement: 'Requisito',
			tableColDesc: 'Descripción',
			generatorTitle: 'Generador de incrustación de pago',
			generatorP1:
				'La página /generator genera un formulario HTML estático (sin JavaScript) cuya acción es la URL /link de este sitio. Los campos siguen las mismas reglas que el enlace de pago (divisa obligatoria). Use el origen de producción en el fragmento al publicar.',
			apiTitle: 'API REST — /api/v1/…',
			apiP1:
				'Respuestas JSON. Se admite OPTIONS; las respuestas incluyen cabeceras CORS (p. ej. Access-Control-Allow-Origin: *) y X-APP-Version. Ajuste el segmento de versión si su despliegue usa otra ruta de API.',
			apiLiProviders:
				'GET /api/v1/providers — objeto JSON con array providers (id, title, url, icon) por cada proveedor activo (no suspendido, no caducado).',
			apiLiData:
				'POST /api/v1/data — objeto JSON en el cuerpo; wh (URL HTTPS, obligatoria) debe tener el mismo hostname que dataUrl de un proveedor activo. wh se elimina; el resto es JSON canónico, firmado y enviado por POST a wh con X-Signature. Cuerpo máx. 64 KiB. Respuesta: JSON con ok true tras planificar la entrega (reintentos: inmediato, +10s, +60s).',
			apiLiHealth:
				'GET /api/v1/health — JSON con status, timestamp, environment y version para comprobaciones de disponibilidad.',
			apiLiPing:
				'GET /api/v1/ping — JSON simple con status, message y timestamp.',
			webhooksTitle: 'Webhooks y X-Signature',
			webhooksP1:
				'Si se llama a /link con wh, el servidor hace POST tras la redirección exitosa con JSON canónico a esa URL con Content-Type application/json. El cuerpo incluye paymentId, provider, status ok y una marca de tiempo ISO (véase el ejemplo más abajo).',
			webhooksP2:
				'La cabecera X-Signature es una firma OpenPGP separada en Base64 sobre los bytes UTF-8 exactos del cuerpo (mismas reglas de JSON canónico: claves ordenadas en cada nivel, undefined omitido). Las credenciales de firma privadas permanecen en el servidor; verifique las cargas útiles con las claves públicas publicadas.',
			webhooksP3:
				'Hasta tres intentos de entrega (inmediato, a los 10s, a los 60s). Verifique las firmas con las claves públicas listadas bajo /keys (GPG).',
			dataApiTitle: 'Reenvío de datos del proveedor — POST /api/v1/data',
			dataApiP1:
				'Permite que un backend envíe JSON arbitrario (como un objeto) a un punto final HTTPS en un host de proveedor que coincida con dataUrl. El campo wh se elimina antes de firmar; la carga firmada nunca incluye wh. El hostname debe coincidir exactamente (sin saltar subdominios).',
			dataApiP2:
				'Si falta wh, es inválida o no es HTTPS, el manejador responde 400 antes de firmar y registra un error. Sin configuración de firma: 503 sin envío.',
			providerRequirementsTitle: 'Requisitos para proveedores',
			providerRequirementsIntro:
				'Expectativas para proveedores de pago que se integran con CorePay: ofrecer un enlace de pago que rellene los datos de la transferencia en vuestro portal, aceptar nuestro ID de pago, confirmarnos la liquidación y darnos un código de referido para los usuarios que os enviamos.',
			providerRequirementsReqPaymentLink: 'Enlace de pago',
			providerRequirementsDescPaymentLink:
				'Crear un enlace de pago cuya función sea rellenar por adelantado la información de la transferencia cuando el pagador abre vuestro portal.',
			providerRequirementsReqPaymentId: 'Variable de ID de pago',
			providerRequirementsDescPaymentId:
				'Integrar la variable de ID de pago que les enviaremos—úsala en vuestro flujo y mantenedla coherente de extremo a extremo.',
			providerRequirementsReqWebhook: 'Webhook tras transferencia correcta',
			providerRequirementsDescWebhook:
				'Tras una transferencia correcta, enviarnos un webhook con: importe, divisa, hora y el mismo ID de pago.',
			providerRequirementsReqReferral: 'Código de referido',
			providerRequirementsDescReferral:
				'Crear un código de referido para nosotros para que los usuarios que enviamos queden correctamente atribuidos.',
			versionNote:
				'Las respuestas de API pueden incluir la cabecera X-APP-Version (desde VITE_APP_VERSION en compilación).'
		},
		providersPage: {
			metaTitle: 'Proveedores — CorePay',
			metaDescription: 'Todos los proveedores e integraciones admitidos para CorePay.',
			title: 'Proveedores',
			lead: 'Todos los proveedores e integraciones admitidos para CorePay: pagos e integración de CorePay en sus servicios.',
			listAriaLabel: 'Lista de proveedores',
			ctaTitle: 'Conviértase en proveedor de CorePay',
			ctaText:
				'¿Aún no aparece? Ampliamos el ecosistema continuamente. Escríbanos y revisaremos su solicitud como proveedor.',
			ctaButton: 'Solicitar ser proveedor',
			badgeSuspended: 'Suspendido',
			badgeExpired: 'Caducado',
			providers: {
				ping: {
					description:
						'🇨🇭 Exchange híbrido suizo para criptomonedas y métodos de pago tradicionales.'
				}
			}
		},
		supportPage: {
			metaTitle: 'Soporte — CorePay',
			metaDescription:
				'Obtenga ayuda con CorePay: pregunte a la IA o envíe una solicitud de soporte por correo.'
		},
		keysPage: {
			metaTitle: 'Registro de claves — CorePay',
			metaDescription:
				'Claves públicas OpenPGP para verificar firmas de webhooks de CorePay (X-Signature) y otras cargas firmadas.',
			lead: 'Use estas claves para verificar firmas OpenPGP separadas en solicitudes HTTP de webhook (cabecera X-Signature). Corresponden a la identidad de firma de este despliegue CorePay.'
		},
		generatorPage: {
			metaTitle: 'Incrustación de pago — CorePay',
			metaDescription:
				'Cree un formulario de pago HTML estático que envíe a CorePay /link con direcciones de recepción por proveedor y un selector de proveedor opcional si hay más de uno.',
			title: 'Generador de incrustación de pago',
			lead: 'Los mismos parámetros que la pasarela /link. Añada al menos una dirección de recepción por proveedor y genere un fragmento HTML+CSS estático (sin JavaScript). Con varias filas obtiene un desplegable de proveedores en el orden de la lista; con una fila, sin campo portal. Cópielo en su sitio.',
			noProviders: 'No hay proveedores activos en este momento. Se excluyen entradas suspendidas o caducadas.',
			sectionEmbed: 'Ajustes de incrustación',
			fieldLanguage: 'Idioma',
			sectionForm: 'Parámetros',
			sectionPreview: 'Vista previa',
			sectionSnippet: 'Código de incrustación',
			generate: 'Generar HTML',
			copy: 'Copiar HTML',
			copied: 'Copiado',
			copyFailed: 'No se pudo copiar al portapapeles.',
			brandName: 'CorePay',
			paymentVia: 'Pago mediante',
			buttonPayment: 'Pagar',
			buttonDonation: 'Donar',
			buttonPayWithReceiving: 'con {currency}',
			fieldAddress: 'Direcciones de recepción',
			fieldAddressHint:
				'Cada fila enlaza un proveedor activo con una cartera receptora o id de cliente. Reordene las filas para el orden del desplegable con varios proveedores; una sola fila no necesita portal en la incrustación.',
			addressBookPickProvider: 'Proveedor',
			addressBookReceiverPlaceholder: 'Cartera o id de cliente',
			addressBookReceiverColumn: 'Core ID / Cartera del receptor / ID',
			addressBookProviderColumn: 'Proveedor',
			addressBookAdd: 'Añadir',
			addressBookMoveUp: 'Subir',
			addressBookMoveDown: 'Bajar',
			addressBookDelete: 'Quitar',
			addressBookEmpty: 'Aún no hay direcciones—elija proveedor, introduzca receptor y añada.',
			fieldCurrency: 'Divisa',
			fieldNetwork: 'Red',
			fieldNetworkOtherOption: 'Otra…',
			fieldNetworkCustomPlaceholder: 'Introduzca el ticker, p. ej. btc',
			networkBackToPresets: 'Volver a la lista de redes',
			sectionChain: 'Cadena',
			fieldChainId: 'ID de cadena',
			fieldChainIdHint: 'Id. de cadena opcional solo con dígitos decimales.',
			fieldAmount: 'Importe',
			fieldDl: 'Plazo',
			fieldDlHint:
				'≤400 = minutos desde el pago; mayor = marca de tiempo Unix (segundos si <1e12, si no ms).',
			fieldFiat: 'Cotización en fiat',
			fieldDonate: 'Donación',
			fieldRc: 'Recurrente',
			fieldRcHint: 'Deje el número vacío para repetir cada periodo (p. ej. cada día).',
			rcPeriodNone: 'Ninguno',
			rcPeriodDay: 'Día',
			rcPeriodMonth: 'Mes',
			rcPeriodWeek: 'Semana',
			rcPeriodYear: 'Año',
			fieldSwap: 'Swap (divisa entregada)',
			fieldOrg: 'Organización (≤25 caracteres)',
			fieldItem: 'Artículo / finalidad (≤40 caracteres)',
			fieldDataJson: 'Datos adicionales (objeto JSON, ≤250 caracteres canónicos)',
			fieldPhoto: 'URL de foto del comerciante',
			fieldItemPhoto: 'URL de foto del artículo',
			fieldWh: 'URL de webhook',
			fieldWhHintBefore:
				'Cada entrega está firmada con OpenPGP (cabecera HTTP X-Signature). Verifique las cargas con las claves públicas del ',
			fieldWhHintAfter: '.',
			optionalLegend: 'Campos opcionales',
			sectionAdvancedSettings: 'Ajustes avanzados',
			requiredNote: 'Al menos una dirección de proveedor. La divisa es obligatoria.',
			snippetEmpty: 'Ejecute «Generar HTML» para obtener el código de incrustación.',
			embedNote:
				'El formulario envía a la URL /link de este sitio (URL absoluta desde la página donde genera). Sustituya el origen por su dominio de producción al publicar.',
			validation: {
				addressBookMin: 'Añada al menos un proveedor y una dirección de recepción.',
				providerRequired: 'El proveedor es obligatorio.',
				providerIdNoColon: 'El id de proveedor no puede contener «:».',
				receiverRequired: 'La cartera o id de cliente del receptor no puede estar vacío.',
				receiverNoComma:
					'El receptor no puede contener una coma (una fila por proveedor).',
				currencyRequired: 'La divisa es obligatoria.',
				currencyInvalid: 'Código de divisa no válido.',
				networkRequired: 'La red es obligatoria.',
				amountInvalid: 'El importe debe ser un número decimal (p. ej. 3,14).',
				chainInvalid: 'El id de cadena solo puede tener dígitos.',
				rcInvalid: 'Patrón recurrente no válido (p. ej. y, m, 3d, 2w).',
				orgTooLong: 'El nombre de la organización debe tener como máximo 25 caracteres.',
				itemTooLong: 'El artículo debe tener como máximo 40 caracteres.',
				dlInvalid: 'Valor dl (plazo) no válido.',
				dlPast: 'Este plazo (dl) ya está en el pasado.',
				dataJsonInvalid: 'Los datos adicionales deben ser JSON válido.',
				dataJsonNotObject: 'Los datos adicionales deben ser un objeto JSON (no un array).',
				dataJsonTooLong:
					'Los datos adicionales superan {max} caracteres tras JSON canónico.',
				photoUrlScheme:
					'La URL de la foto debe ser https, ipfs o http en localhost.',
				photoUrlInvalid: 'URL de foto no válida.',
				itemPhotoUrlScheme:
					'La URL de la foto del artículo debe ser https, ipfs o http en localhost.',
				itemPhotoUrlInvalid: 'URL de foto del artículo no válida.',
				webhookUrlScheme:
					'La URL del webhook debe ser https, ipfs o http en localhost.',
				webhookUrlInvalid: 'URL de webhook no válida.',
				addressBookTooLong:
					'La cadena de direcciones de recepción supera {max} caracteres.',
				providerUnknown: 'Proveedor desconocido o inactivo.',
				providerDuplicate: 'Cada proveedor solo puede aparecer una vez.'
			}
		}
	}
};

const es: Translation = deepMergeDict(en as any, esPartial as DeepPartial<Translation>);
export default es;
