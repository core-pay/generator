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
			topicGatewayBody:
				'GET /link analiza la libreta de direcciones (pares providerId:receptor). Con un solo par, portal es opcional; con varios, portal elige el proveedor. La redirección usa wallet= solo con ese receptor más divisa y demás campos—no la libreta completa.',
			topicGeneratorBody:
				'Genera un formulario HTML+CSS estático (sin JavaScript) que envía por GET al /link de este sitio—los mismos campos que la pasarela. Varias filas de direcciones añaden un selector de proveedor; una sola fila no.',
			multiProviderBody:
				'Varios proveedores de pago están soportados de forma nativa. Los usuarios eligen con un desplegable dónde pagan—en URLs /link compartibles, en incrustaciones HTML estáticas del generador o en su propio checkout con la API de proveedores. Cada fila asocia un proveedor con una cartera o id de cliente para mantener coherentes redirecciones, referidos y webhooks.'
		},
		infoPage: {
			gatewayP1:
				'Valida los parámetros de consulta, analiza address como pares providerId:receptor, resuelve la cartera del proveedor elegido (portal solo obligatorio si hay más de un par), fusiona el refId del proveedor, añade payment-id y responde con HTTP 302 a la URL de pago con wallet= para ese receptor—no address=.',
			gatewayP2:
				'Obligatorios: address (libreta compacta), currency (en minúsculas). portal (id de proveedor) es obligatorio si address lista varios proveedores; opcional con un solo par (si se envía, debe coincidir). Opcionales: lang, amount, dl, network (id de cadena en decimal), fiat, donate, rc, swap, org (≤25 caracteres), item (≤40 caracteres), wh, data, photo, item-photo. portal, address y wh no se reenvían a la app de pago.'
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
		generatorPage: {
			metaDescription:
				'Cree un formulario de pago HTML estático que envíe a CorePay /link con direcciones de recepción por proveedor y un selector de proveedor opcional si hay más de uno.',
			lead: 'Los mismos parámetros que la pasarela /link. Añada al menos una dirección de recepción por proveedor y genere un fragmento HTML+CSS estático (sin JavaScript). Con varias filas obtiene un desplegable de proveedores en el orden de la lista; con una fila, sin campo portal. Cópielo en su sitio.',
			fieldAddressHint:
				'Cada fila enlaza un proveedor activo con una cartera receptora o id de cliente. El orden define el desplegable y el valor por defecto si hay varios proveedores; una sola fila no necesita portal en el embed.',
			sectionNetwork: 'Red',
			fieldNetworkId: 'ID de red',
			fieldNetworkIdHint:
				'Id. de cadena opcional en decimal (ej. 137 para Polygon).',
			paymentVia: 'Pago mediante',
			buttonPayment: 'Pagar',
			buttonDonation: 'Donar',
			buttonPayWithReceiving: 'con {currency}',
			addressBookReceiverColumn: 'Core ID / Cartera del receptor / ID'
		}
	}
};

const es: Translation = deepMergeDict(en as any, esPartial as DeepPartial<Translation>);
export default es;
