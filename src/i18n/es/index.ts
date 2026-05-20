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
			failedToCopy: "No se pudo copiar la clave",
			backToList: "Volver a la lista"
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
				'Dirija a los pagadores a las apps configuradas con GET /link, copie un formulario HTML sin JavaScript desde el generador y verifique webhooks firmados con JOSE (EdDSA). Un solo sitio para integraciones, claves y documentación.',
			ctaBuildEmbed: 'Crear incrustación de pago',
			ctaSystemInfo: 'Información del sistema',
			ctaProviders: 'Proveedores',
			ctaSupport: 'Soporte',
			ctaKeyRegistry: 'Registro de claves',
			topicsTitle: 'Qué puede hacer aquí',
			topicGatewayTitle: 'Pasarela de enlaces de pago',
			topicGatewayBody:
				'GET /link analiza la libreta de direcciones (pares providerId:receptor). Con un solo par, portal es opcional; con varios, portal elige el proveedor. La redirección usa address= con ese único id de beneficiario más divisa y demás campos—no la cadena compacta del libro.',
			topicGeneratorTitle: 'Generador de incrustación de pago',
			topicGeneratorBody:
				'Genera un formulario HTML+CSS estático (sin JavaScript) que envía por GET al /link de este sitio—los mismos campos que la pasarela. Varias filas de direcciones añaden un selector de proveedor; una sola fila no.',
			topicApiTitle: 'APIs REST',
			topicApiBody:
				'GET /api/v1/providers para integraciones activas; GET health y ping para operaciones; POST /api/v1/data para reenviar JSON firmado a puntos finales HTTPS en los hosts dataUrl del proveedor cuando esté habilitado.',
			topicWebhooksTitle: 'Webhooks firmados',
			topicWebhooksBody:
				'Los comerciantes pueden registrar wh en GET /link; tras POST de los campos de pago a /api/v1/data, CorePay envía JSON canónico con X-Signature (JWS compacto separado, EdDSA). Verifique con /.well-known/jwks.json.',
			topicKeysTitle: 'Claves de firma de webhooks',
			topicKeysBody:
				'Claves públicas Ed25519 en formato JWKS en /.well-known/jwks.json para auditores e integradores que verifican las firmas salientes de webhooks de esta instancia CorePay.',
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
				'Referencia para desarrolladores de CorePay: requisitos para proveedores, reenvío de datos, generador de incrustación, webhooks firmados, verificación JOSE (EdDSA) y API REST.',
			title: 'Información del sistema',
			lead: 'Visión técnica de este despliegue: requisitos para proveedores, reenvío de datos entre servidores, generador de incrustación, firma de webhooks y APIs JSON.',
			toc: 'En esta página',
			navOverview: 'Resumen',
			navStack: 'Stack',
			navGenerator: 'Generador de incrustación',
			navLinkParams: 'Parámetros del enlace de pago',
			navApi: 'API REST',
			navWebhooks: 'Webhooks y firmas',
			navDataApi: 'Reenvío de datos del proveedor',
			navProviderRequirements: 'Requisitos para proveedores',
			overviewTitle: 'Resumen',
			overviewP1:
				'CorePay es un sitio SvelteKit que envía pagadores a proveedores configurados (exchanges e integraciones similares), notifica opcionalmente a su servidor mediante webhooks firmados y expone pequeñas APIs JSON para listados y reenvío servidor a servidor.',
			overviewP2:
				'Los integradores suelen crear enlaces o formularios que llaman a GET /link, usan GET /api/v1/providers para listas en la interfaz y verifican los cuerpos de webhook con /.well-known/jwks.json.',
			stackTitle: 'Stack y configuración',
			stackP1:
				'La aplicación usa el stack MOTA ĐApp (SvelteKit). Idiomas y navegación provienen de la configuración del sitio (p. ej. vite-plugin-config); los proveedores de pago están definidos en src/data/providers.ts (ids, URLs, dataUrl opcional, refCode, remapKeys opcional, suspensión, caducidad).',
			stackP2:
				'El manejador del enlace de pago está en src/lib/server/link; la firma y entrega de webhooks se comparten entre /link y POST /api/v1/data.',
			tableColRequirement: 'Requisito',
			tableColDesc: 'Descripción',
			generatorTitle: 'Generador de incrustación de pago',
			generatorP1:
				'La página /generator genera un formulario HTML estático (sin JavaScript) cuya acción es la URL /link de este sitio. Los campos siguen las mismas reglas que el enlace de pago (divisa obligatoria). Use el origen de producción en el fragmento al publicar.',
			linkParamsTitle: 'Composición del enlace de pago (GET /link)',
			linkParamsIntro1:
				'Este flujo es un enlace de pago depurado: CorePay normaliza sus parámetros y envía al pagador directamente a la app de pago del proveedor. No es lo mismo que el enlace comercial o de comerciante propio del proveedor—son productos distintos.',
			linkParamsIntro2:
				'Llama a GET /link en su origen CorePay. La pasarela valida la consulta, resuelve proveedor y beneficiario y responde con HTTP 302 a la URL de pago configurada del proveedor (paymentUrl o url en providers.ts). Si wh está definido, CorePay valida wh y data opcional, los guarda en D1 bajo el nuevo payment-id y nunca coloca wh ni data en la URL de redirección.',
			linkParamsIntro3:
				'El generador de incrustación usa los nombres de parámetro de la primera tabla. La vista previa naranja abre los valores actuales en una pestaña nueva. El libro de direcciones compacto (y cualquier selector interno de portal en incrustaciones multi-proveedor) existe solo en la petición a CorePay. En GET /link puede usar provider como sinónimo de portal; ninguno se envía a la app de pago. En la URL del proveedor, address significa un único id de beneficiario (el receptor resuelto)—no el libro separado por comas.',
			linkParamsInboundTitle: 'Parámetros en la petición GET /link a CorePay',
			linkTableColParameter: 'Parámetro',
			linkTableColReq: 'Obligatorio / opcional',
			linkTableColDesc: 'Descripción',
			linkReqBadgeRequired: 'Obligatorio',
			linkReqBadgeOptional: 'Opcional',
			linkParamDescAddress:
				'Obligatorio solo en GET /link: libro compacto separado por comas providerId:receptor. CorePay lo resuelve a un proveedor y un id de beneficiario. En la redirección, ese id se envía como un único address= (no toda la cadena del libro). Cada id de proveedor debe estar registrado y activo aquí.',
			linkParamDescCurrency:
				'Código del activo de recepción (en minúsculas por el servidor). Solo letras, dígitos, «.», «_» y «-».',
			linkParamDescPortal:
				'Cuando <code>address</code> enumera varios pares <code>providerId:receptor</code>, obligatorio: ese id de proveedor selecciona la fila del beneficiario. Con un solo par, opcional (si está presente debe coincidir). Solo CorePay; no se envía en la redirección.',
			linkParamDescProvider:
				'Sinónimo de <code>portal</code> (mismas reglas). Envíe solo uno de <code>portal</code> o <code>provider</code> por petición. Solo CorePay; nunca se reenvía a la app de pago.',
			linkParamDescLang:
				'Idioma de la UI / app de pago; debe ser una locale habilitada en este sitio. Omitir para usar en por defecto.',
			linkParamDescAmount:
				'Importe decimal positivo opcional reenviado a la app de pago.',
			linkParamDescDigitize:
				'Opcional. Con <code>true</code>, <code>1</code> o <code>yes</code>, se reenvía como <code>digitize=true</code> para que el proveedor pueda ofrecer alternativas digitalizadas (USDX, USDC, RUBX, …) cuando el fiat correspondiente no esté disponible. La preferencia la fija el exchange o su configuración. Con <code>false</code>, <code>0</code>, <code>no</code> u omitido, el parámetro no se envía—los proveedores interpretan la ausencia como false.',
			linkParamDescDonate:
				'Envíe donate=1 para marcar un flujo de donación si el proveedor lo admite.',
			linkParamDescRc:
				'Patrón recurrente opcional (p. ej. d, m, 3d, 2w) validado por la pasarela.',
			linkParamDescFiat:
				'Ticker de cotización fiat opcional (en minúsculas al reenviar).',
			linkParamDescDl:
				'Plazo opcional: valores ≤400 = minutos desde ahora; mayores = tiempo Unix (segundos si &lt;1e12, si no ms). Los plazos pasados se rechazan.',
			linkParamDescSwap:
				'Pista opcional de moneda entregada para la app de pago.',
			linkParamDescOrg:
				'Etiqueta de organización opcional, como máximo 25 caracteres Unicode.',
			linkParamDescItem:
				'Etiqueta de artículo o propósito opcional, como máximo 40 caracteres Unicode.',
			linkParamDescPhoto:
				'URL de imagen del comerciante opcional (https, ipfs o http en localhost). Si la app solo acepta https, sustituya <code>ipfs://</code> por la pasarela <code>https://ipf.sk/</code> con el mismo esquema de rutas (p. ej. <code>ipfs://bafy…/file</code> → <code>https://ipf.sk/ipfs/bafy…/file</code>).',
			linkParamDescItemPhoto:
				'URL de imagen del artículo opcional (mismas reglas que photo), incluida la reescritura de <code>ipfs://</code> a <code>https://ipf.sk/</code> si hace falta https.',
			linkParamDescWh:
				'URL de webhook opcional (solo https). Si está definida, CorePay la valida, la guarda en D1 con el payment-id generado y no la añade a la redirección al proveedor. La entrega ocurre después cuando su backend envía los datos de pago con POST a /api/v1/data.',
			linkParamDescData:
				'Objeto JSON opcional (codificado en URL); solo permitido si wh está definido. Se canoniza (claves ordenadas, minificado) antes de guardar. No se envía en la URL de pago del proveedor. Si está presente, pasa a ser <code>customData</code> en el webhook saliente.',
			linkParamsOutboundTitle: 'Qué recibe la URL de pago del proveedor final',
			linkParamsOutboundIntro:
				'El navegador sigue la redirección al punto de entrada real de pago del proveedor—donde el pagador completa la transferencia. CorePay envía address= (id de beneficiario resuelto), currency= (minúsculas) y payment-id (nuevo en cada redirección). ref-code se incluye cuando providers.ts define refCode. lang= se incluye cuando el idioma de UI resuelto no es inglés; se omite para inglés. Cada fila opcional de abajo solo se envía si está presente y es válida en GET /link. Los parámetros data y wh nunca van al proveedor. El libro compacto, portal y provider no aparecen en esta URL.',
			linkParamsOutboundRemapNote:
				'remapKeys opcional por proveedor en providers.ts renombra claves de consulta por defecto (p. ej. ref-code → affiliate, payment-id → txn, amount → amt) para la app de pago de ese proveedor. Las claves del mapa son los nombres canónicos de CorePay; las omitidas mantienen el valor por defecto. Lo mismo aplica a cada parámetro opcional reenviado en la tabla.',
			linkOutDescAddress:
				'Un solo id de beneficiario: el receptor de su libro para el proveedor elegido (el valor tras providerId: en esa fila). El nombre address coincide con GET /link, pero aquí es un id, no el libro separado por comas. La app de pago lo lee del parámetro de consulta address.',
			linkOutDescCurrency: 'Divisa de la petición en minúsculas.',
			linkOutDescLang:
				'Se omite cuando el idioma de pago es inglés (por defecto). Se envía como lang= cuando la petición se resuelve a una locale no inglesa habilitada en este sitio.',
			linkOutDescRefCode:
				'Opcional cuando refCode está definido en providers.ts para este proveedor; se envía como ref-code salvo que remapKeys lo renombre.',
			linkOutDescPaymentId:
				'Obligatorio. Generado por CorePay para esta redirección: UUID v4 sin guiones, hexadecimal en minúsculas (p. ej. a1b2c3d4e5f6789012345678abcdef). Úselo en webhooks y conciliación; remapKeys puede renombrar la clave de consulta.',
			linkOutDescAmount:
				'Opcional. Incluido cuando se envía en GET /link y es válido: importe decimal positivo. remapKeys puede renombrar la clave de consulta.',
			linkOutDescDigitize:
				'Opcional. Solo si GET /link envía <code>digitize</code> verdadero (<code>true</code>, <code>1</code> o <code>yes</code>); el valor es <code>true</code>. Se omite cuando es false o falta en la petición a la pasarela. remapKeys puede renombrar la clave de consulta.',
			linkOutDescDl:
				'Opcional. Incluido cuando se envía en GET /link y es válido: plazo (≤400 = minutos desde ahora; mayor = tiempo Unix en segundos si &lt;1e12, si no ms). Los plazos pasados los rechaza la pasarela.',
			linkOutDescFiat:
				'Opcional. Incluido cuando se envía en GET /link; el valor va en minúsculas en la URL saliente.',
			linkOutDescDonate:
				'Opcional. Incluido cuando donate=1 o true en GET /link.',
			linkOutDescRc:
				'Opcional. Incluido cuando se envía en GET /link y el patrón recurrente es válido (p. ej. d, m, 3d, 2w), en minúsculas.',
			linkOutDescSwap:
				'Opcional. Incluido cuando se envía en GET /link (pista de moneda entregada para la app de pago).',
			linkOutDescOrg:
				'Opcional. Incluido cuando se envía en GET /link y es válido: etiqueta de organización, máximo 25 caracteres Unicode.',
			linkOutDescItem:
				'Opcional. Incluido cuando se envía en GET /link y es válido: etiqueta de artículo o propósito, máximo 40 caracteres Unicode.',
			linkOutDescPhoto:
				'Opcional. Incluido cuando se envía en GET /link y es válido: URL de imagen del comerciante (https, ipfs o http en localhost). Para UIs solo https, reescriba <code>ipfs://</code> a <code>https://ipf.sk/</code> manteniendo la ruta equivalente (p. ej. vía <code>/ipfs/…</code>).',
			linkOutDescItemPhoto:
				'Opcional. Incluido cuando se envía en GET /link y es válido: URL de imagen del artículo (mismas reglas que photo), incluido <code>ipfs://</code> → <code>https://ipf.sk/</code> si hace falta.',
			linkExampleInboundTitle: 'Ejemplo GET /link (pasarela CorePay)',
			linkExampleInboundNote:
				'Esto llega primero a su despliegue CorePay. Luego el pagador es redirigido al host y ruta propios del proveedor.',
			linkExampleOutboundTitle: 'URL de ejemplo en el proveedor (ilustrativo)',
			linkParamsProviderCustomizationNote:
				'El navegador del pagador carga esta URL en el proveedor final. Si ya depende de otro esquema de enlace de pago o el proveedor solo documenta un formato fijo, contáctenos para personalización.',
			apiTitle: 'API REST — /api/v1/…',
			apiP1:
				'Respuestas JSON. Se admite OPTIONS; las respuestas incluyen cabeceras CORS (p. ej. Access-Control-Allow-Origin: *) y X-APP-Version. Ajuste el segmento de versión si su despliegue usa otra ruta de API.',
			apiLiProviders:
				'GET /api/v1/providers — objeto JSON con array providers (id, title, url, icon) por cada proveedor activo (no suspendido, no caducado).',
			apiLiData:
				'POST /api/v1/data — el backend del proveedor informa un pago: JSON estricto con paymentId, amount, currency, status (sent o completed), addressTo, addressFrom obligatorios, más booleano opcional <code>swap</code>. CorePay busca el payment-id en D1; si falta, HTTP 200 con cuerpo JSON {{ "status": "ok", "wh": "notFound" }}. Si existe, construye JSON canónico (más <code>customData</code> opcional del enlace), lo firma, hace POST a wh guardada con X-Signature, hasta tres reintentos, luego HTTP 200 con {{ "status": "ok", "wh": "found", "delivered": &lt;boolean&gt; }}. Cuerpo máx. 64 KiB.',
			apiLiHealth:
				'GET /api/v1/health — JSON con status, timestamp, environment y version para comprobaciones de disponibilidad.',
			apiLiPing:
				'GET /api/v1/ping — JSON simple con status, message y timestamp.',
			webhooksTitle: 'Webhooks y X-Signature',
			webhooksP1:
				'Cuando un pagador abre GET /link con wh, CorePay guarda la URL del webhook y los datos opcionales en D1 bajo el payment-id generado y redirige el navegador al proveedor. No hay POST a su servidor en el momento de la redirección.',
			webhooksP2:
				'El backend del proveedor llama a <code>POST /api/v1/data</code> con las claves obligatorias de la tabla siguiente y puede añadir <code>swap</code> opcional (booleano)—las claves desconocidas devuelven 400. CorePay las fusiona con <code>customData</code> opcional del enlace, canoniza el objeto completo (claves ordenadas, minificado), lo firma y lo <code>POST</code>ea a la <code>wh</code> registrada con <code>Content-Type: application/json</code>.',
			webhooksTableTitle: 'Cuerpo JSON enviado por POST a su URL de webhook',
			webhooksTableColKey: 'Clave JSON',
			webhooksBodyDescPaymentId:
				'Mismo valor que <code>payment-id</code> en el enlace de pago: UUID v4 sin guiones, 32 caracteres hexadecimales en minúsculas. Para conciliación.',
			webhooksBodyDescAmount:
				'Importe decimal como cadena (p. ej. <code>\"100\"</code> o <code>\"3.14\"</code>) o número JSON; normalizado a cadena decimal en el cuerpo saliente. Cuando <code>swap</code> es <code>true</code>, es el importe en la moneda entregada (post-swap).',
			webhooksBodyDescCurrency:
				'Código de activo; CorePay lo pasa a minúsculas. Solo letras, dígitos, «.», «_» y «-». Cuando <code>swap</code> es <code>true</code>, es el activo entregado tras el swap del proveedor.',
			webhooksBodyDescSwap:
				'Booleano opcional del <code>POST /api/v1/data</code> del proveedor. <code>true</code> indica que el proveedor cambió a un activo distinto al solicitado por el pagador; <code>amount</code> y <code>currency</code> son entonces los valores post-swap realmente entregados. Omitir o <code>false</code> si no hubo swap.',
			webhooksBodyDescStatus:
				'<code>sent</code> — el usuario envió o presentó la transferencia en el exchange (en curso). <code>completed</code> — el proveedor confirma fondos acreditados en la cuenta del comerciante.',
			webhooksBodyDescAddressTo:
				'Identificador del lado receptor (p. ej. cuenta comerciante o id de depósito) según informa el proveedor.',
			webhooksBodyDescAddressFrom:
				'Identificador del lado emisor (p. ej. cartera de usuario o id de cuenta en el exchange) según informa el proveedor.',
			webhooksBodyDescCustomData:
				'Presente solo si el GET /link del pagador incluyó <code>data</code> válido. Objeto JSON canónico del enlace (claves ordenadas, minificado al guardar); la carga completa del webhook se vuelve a canonizar al enviar.',
			webhooksP3:
				'Cabecera <code>X-Signature</code>: JWS compacto separado (JOSE, EdDSA / Ed25519, RFC 7797 <code>b64:false</code>) sobre los bytes UTF-8 exactos del cuerpo JSON—forma <code>protected..signature</code> (dos puntos).',
			webhooksP4:
				'La entrega usa hasta tres intentos (inmediato, luego a los 10 s, luego a los 60 s). Verifique las firmas con las claves en <code>/.well-known/jwks.json</code>.',
			webhooksExampleTitle:
				'Ejemplo de cuerpo JSON POST que recibe su webhook (customData solo si el enlace del pagador incluyó data):',
			dataApiTitle: 'Reenvío de datos del proveedor — POST /api/v1/data',
			dataApiP1:
				'Lo invocan los servidores del proveedor (no el navegador del pagador). El cuerpo debe ser un objeto JSON solo con las claves de webhook requeridas de la tabla anterior, <code>swap</code> opcional (booleano) y sin <code>customData</code> ni <code>wh</code>—la URL objetivo se fijó en el GET /link original.',
			dataApiP2:
				'Si no hay fila para paymentId, la respuesta sigue siendo HTTP 200 con <code>{{ "status": "ok", "wh": "notFound" }}</code>. Si existe, CorePay firma y hace POST a wh registrada; la respuesta es <code>{{ "status": "ok", "wh": "found", "delivered": &lt;boolean&gt; }}</code> tras los intentos. Si la firma no está configurada, falta env DB_BINDING_NAME o D1 no está disponible, puede recibir 503.',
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
				'Cuando conozca el estado del pago, envíe JSON a nuestro /api/v1/data con paymentId, amount, currency, status (sent o completed), addressTo y addressFrom (y booleano swap opcional si cambió el activo) para que podamos entregar el webhook firmado a la URL registrada del comerciante.',
			providerRequirementsReqReferral: 'Código de referido',
			providerRequirementsDescReferral:
				'Crear un código de referido para nosotros para que los usuarios que enviamos queden correctamente atribuidos.',
			providerSignatureTitle: 'Callback firmado del proveedor',
			providerSignatureBody:
				'Cuando el proveedor seleccionado tenga una URL JWKS configurada en <code>src/data/providers.ts</code>, <code>POST /api/v1/data</code> debe incluir un JWS compacto separado en <code>X-Signature</code> sobre el cuerpo UTF-8 exacto de la petición. CorePay resuelve el proveedor a partir de la <code>paymentId</code> almacenada, obtiene su <code>jwks.json</code> y devuelve <code>401</code> si la firma falta, está mal formada o fue creada con la clave incorrecta.',
			jwksTitle: 'Generar claves Ed25519 y JWKS',
			jwksStep1:
				'Genere un par de claves Ed25519 y conserve el JWK privado solo en su servidor.',
			jwksStep2:
				'Asigne un <code>kid</code> estable, por ejemplo <code>signing-key-01</code>.',
			jwksStep3:
				'Publique solo la parte pública en un endpoint HTTPS como <code>https://su-dominio/.well-known/jwks.json</code>.',
			jwksStep4:
				'Firme el cuerpo JSON UTF-8 exacto de <code>POST /api/v1/data</code> como JWS compacto separado con <code>alg=EdDSA</code> y <code>b64=false</code>, y envíelo en <code>X-Signature</code>.',
			jwksStep5:
				'Configure <code>keyFile</code> con la URL de su JWKS y opcionalmente <code>keyId</code> en <code>src/data/providers.ts</code> para que CorePay pueda verificar el callback.',
			jwksPrivateLabel: 'JWK privado guardado en el backend del proveedor',
			jwksPublicLabel:
				'JWKS público publicado en <code>/.well-known/jwks.json</code>',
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
				'Claves de firma tipo JWKS para verificar firmas de webhooks de CorePay (X-Signature, JOSE EdDSA) y otras cargas firmadas.',
			lead: 'Use /.well-known/jwks.json para verificar JWS compactos separados en solicitudes HTTP de webhook (cabecera X-Signature). Corresponden a la identidad de firma de este despliegue CorePay.'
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
			previewOpenLinkAria: 'Abrir enlace de pago en una pestaña nueva',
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
			fieldDigitize: 'Digitalizar activos',
			fieldDigitizeHint:
				'Si el proveedor no ofrece el fiat correspondiente, permitir una alternativa digitalizada (p. ej. USD→USDC, RUB→RUBX). La preferencia la fija el exchange o su configuración.',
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
				'Cada entrega está firmada con JOSE EdDSA (cabecera HTTP X-Signature: JWS compacto separado sobre el cuerpo JSON en bruto). Verifique con ',
			fieldWhSigningKeysLink: 'jwks.json',
			fieldWhHintAfter: ' (emisor y claves Ed25519 en forma JWKS).',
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
				dataRequiresWh: 'Additional data (data) requires a webhook URL (wh).',
				photoUrlScheme:
					'La URL de la foto debe ser https, ipfs o http en localhost.',
				photoUrlInvalid: 'URL de foto no válida.',
				itemPhotoUrlScheme:
					'La URL de la foto del artículo debe ser https, ipfs o http en localhost.',
				itemPhotoUrlInvalid: 'URL de foto del artículo no válida.',
				webhookUrlScheme: 'La URL del webhook debe usar solo https.',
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
