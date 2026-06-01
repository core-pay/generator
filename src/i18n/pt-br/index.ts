import type { Translation } from '../i18n-types';
import type { DeepPartial } from '$lib/helpers/i18n';
import { deepMergeDict } from '$lib/helpers/i18n';
import en from '../en/index';

const ptBRPartial: DeepPartial<Translation> = {
	language: {
		name: "Português (Brasil)",
		fullName: "Português do Brasil",
		descriptiveName: "Português (BR)",
		code: "pt-br",
		icon: "🇧🇷"
	},

	site: {
		description: "MOTA",
		keywords: "mota, sveltekit, dapp, blockchain, moneyx, paypass, ican, payto, oric, corepass, txms"
	},

	common: {
		account: "Conta",
		loading: "Carregando…",
		error: "Erro",
		success: "Sucesso",
		cancel: "Cancelar",
		confirm: "Confirmar",
		close: "Fechar",
		back: "Voltar",
		menu: "Menu",
		next: "Próximo",
		submit: "Enviar",
		save: "Salvar",
		edit: "Editar",
		delete: "Excluir",
		logout: "Sair",
		online: "Online",
		offline: "Offline",
		theme: {
			light: "Claro",
			dark: "Escuro",
			system: "Sistema"
		}
	},

	helpers: {
		coreIdValidation: {
			error: "Por favor, insira um Core ID válido",
			enterpriseError: "Endereços de rede corporativa não podem ser usados para pagamentos",
			requiredError: "Core ID é obrigatório"
		},
		wallet: {
			walletNotConfigured: "Carteira não configurada.",
			walletNotInstalled: "Carteira não instalada ou não habilitada.",
			walletCannotConnect: "Não foi possível conectar à carteira.",
			walletConnected: "Carteira conectada.",
			walletDisconnected: "Carteira desconectada."
		}
	},

	navbar: {
		home: "Início",
		generator: "Gerador",
		info: "Informação",
		providers: "Provedores",
		support: "Suporte",
		register: "Registrar",
		login: "Entrar",
		logout: "Sair",
		connect: "Conectar",
		disconnect: "Desconectar",
		profile: "Perfil",
		settings: "Configurações"
	},

	footer: {
		home: "Início",
		ecosystem: "Ecossistema",
		applications: "Aplicações",
		developers: "Desenvolvedores",
		contact: "Contato",
		generator: "Gerador",
		info: "Informação",
		providers: "Provedores",
		github: "GitHub",
		payto: "PayTo",
		support: "Suporte",
		coretalk: "CoreTalk",
		x: "X",
		termsOfService: "Termos de Serviço",
		privacyPolicy: "Política de Privacidade",
		keyRegistry: "Registro de Chaves",
		copyright: "© Copyright 2025–{year} CorePay",
		poweredBy: "Desenvolvido com MOTA"
	},

	modules: {
		support: {
			title: 'Suporte',
			supportType: 'Tipo de suporte',
			askAI: 'Perguntar à IA',
			createTicket: 'Criar ticket',
			subject: 'Assunto',
			question: 'Pergunta',
			coreId: 'Core ID',
			followUpQuestion: 'Pergunta de acompanhamento',
			askYourQuestion: 'Faça sua pergunta…',
			send: 'Enviar',
			processing: 'Processando…',
			sendTicketByEmail: 'Enviar ticket por e-mail',
			aiResponse: 'Resposta da IA',
			errors: {
				pleaseEnterYourQuestion: 'Digite sua pergunta',
				aiServiceNotAvailable: 'O serviço de IA não está disponível',
				supportEmailNotConfigured: 'O e-mail de suporte não está configurado',
				anErrorOccurredWhileAskingAI: 'Ocorreu um erro ao perguntar à IA',
				failedToGetAIResponse: 'Não foi possível obter a resposta da IA',
				supportIsNotAvailable: 'O suporte não está disponível',
				coreIdError: 'Digite um Core ID válido'
			},
			subjects: {
				general: 'Consulta geral',
				account: 'Consulta sobre conta',
				technical: 'Pergunta técnica',
				providerListing: 'Listagem de provedores',
				other: 'Outro'
			}
		},
		keyRegistry: {
			keyRegistry: 'Registro de chaves',
			welcome: 'Boas-vindas ao Registro de chaves. Aqui você encontra todos os tipos de chaves dos nossos serviços.',
			keyTypes: 'Tipos de chave',
			keyTypeRegistry: 'Registro de chaves {key}',
			welcomeTypeRegistry: 'Registro das chaves {key}. Aqui você encontra todas as chaves usadas em nossos serviços.',
			keyTypeInfo: 'Tipos de chave',
			publicKeyFor: 'Chave pública de {keyName}',
			keyId: 'ID da chave: {keyId}',
			copyKey: 'Copiar chave',
			downloadKey: 'Baixar {keyName}',
			viewOnKeyServer: 'Ver no servidor de chaves',
			copiedToClipboard: 'Chave copiada para a área de transferência',
			failedToCopy: 'Não foi possível copiar a chave',
			backToList: 'Voltar para a lista'
		}},

	content: {
		homePage: {
			metaTitle: 'CorePay — Links de pagamento globais descentralizados',
			metaDescription:
				'Crie links de pagamento e incorporações HTML estáticas para pagamentos globais descentralizados com um clique.',
			heroTitle: 'CorePay',
			heroTagline: 'Links de pagamento globais descentralizados e incorporações HTML estáticas para qualquer site.',
			heroLead:
							'Crie links de pagamento com um clique, copie uma incorporação HTML sem JavaScript e permita que clientes paguem no mundo todo por provedores compatíveis.',
			ctaBuildEmbed: 'Criar incorporação de pagamento',
			ctaSystemInfo: 'Informações do sistema',
			ctaProviders: 'Provedores',
			ctaSupport: 'Suporte',
			ctaKeyRegistry: 'Registro de chaves',
			topicsTitle: 'O que você pode fazer aqui',
			topicGatewayTitle: 'Gateway de links de pagamento',
			topicGatewayBody:
				'O GET /link interpreta o livro de endereços (pares providerId:recebedor). Com um par, portal é opcional; com vários, portal escolhe o provedor. O redirecionamento usa address= com esse único id de recebedor mais moeda e outros campos—não a string compacta do livro.',
			topicGeneratorTitle: 'Gerador de incorporação de pagamento',
			topicGeneratorBody:
				'Gera um formulário HTML+CSS estático (sem JavaScript) que envia GET para o /link deste site—mesmos campos do gateway. Várias linhas de endereço incluem um seletor de provedor; uma linha, não.',
			topicApiTitle: 'APIs REST',
			topicApiBody:
				'GET /api/v1/providers para integrações ativas; GET health e ping para operações; POST /api/v1/data para reencaminhar JSON assinado a endpoints HTTPS nos hosts dataUrl do provedor quando habilitado.',
			topicWebhooksTitle: 'Webhooks assinados',
			topicWebhooksBody:
				'Os comerciantes podem registrar wh no GET /link; após POST dos campos de pagamento em /api/v1/data, o CorePay envia JSON canônico com X-Signature (JWS compacto destacado, EdDSA). Verifique com /.well-known/jwks.json.',
			topicKeysTitle: 'Chaves de assinatura de webhooks',
			topicKeysBody:
				'Chaves públicas Ed25519 em formato JWKS em /.well-known/jwks.json para auditores e integradores que verificam assinaturas de webhooks de saída desta instância CorePay.',
			topicProvidersTitle: 'Diretório de provedores',
			topicProvidersBody:
				'Explore exchanges e apps suportados, URLs de saída e status. A listagem JSON para sua própria interface vem da API de provedores.',
			multiProviderTitle: 'Vários provedores',
			multiProviderBody:
				'Vários provedores de pagamento são suportados nativamente. Os usuários escolhem em um menu onde pagar—em URLs /link compartilháveis, em incorporações HTML estáticas do gerador ou no seu checkout com a API de provedores. Cada linha liga um provedor a uma carteira ou id de cliente para manter redirecionamentos, referências e webhooks consistentes.',
			ctaProviderList: 'Lista de provedores',
			ctaBecomeProvider: 'Ser provedor',
			integrationCtaTitle: 'Começar a aceitar pagamentos',
			integrationCtaBody:
				'Pronto para aceitar pagamentos no seu site? Abra o gerador de incorporações, adicione endereços de recebimento por provedor, defina moeda e opções, copie o formulário HTML estático e inicie sua integração.',
			integrationCtaGenerateNow: 'Gerar agora'
		},

		infoPage: {
			metaTitle: 'Informações do sistema — CorePay',
			metaDescription:
				'Referência para desenvolvedores CorePay: requisitos para provedores, retransmissão de dados de provedores, gerador de incorporação de pagamento, webhooks assinados, verificação JOSE (EdDSA) e API REST.',
			title: 'Informações do sistema',
			lead: 'Visão técnica desta implantação — requisitos para provedores, reencaminhamento servidor a servidor, gerador de incorporação, assinatura de webhooks e APIs JSON.',
			toc: 'Nesta página',
			navOverview: 'Visão geral',
			navStack: 'Stack',
			navGenerator: 'Gerador de incorporação',
			navLinkParams: 'Parâmetros do link de pagamento',
			navApi: 'API REST',
			navWebhooks: 'Webhooks e assinaturas',
			navDataApi: 'Reencaminhamento de dados do provedor',
			navProviderRequirements: 'Requisitos para provedores',
			overviewTitle: 'Visão geral',
			overviewP1:
				'CorePay é um site SvelteKit que envia pagadores a provedores configurados (exchanges e integrações semelhantes), notifica opcionalmente seu servidor via webhooks assinados e expõe pequenas APIs JSON para listagens e reencaminhamento servidor a servidor.',
			overviewP2:
				'Integradores costumam criar links ou formulários que chamam GET /link, usam GET /api/v1/providers para listas na interface e verificam corpos de webhook com /.well-known/jwks.json.',
			stackTitle: 'Stack e configuração',
			stackP1:
				'O app usa o stack MOTA ĐApp (SvelteKit). Locales e navegação vêm da configuração do site (ex.: vite-plugin-config); provedores de pagamento estão em src/data/providers.ts (ids, URLs, dataUrl opcional, refCode, remapKeys opcional, suspensão, expiração).',
			stackP2:
				'O manipulador do link de pagamento fica em src/lib/server/link; assinatura e entrega de webhooks são compartilhadas entre /link e POST /api/v1/data.',
			tableColRequirement: 'Requisito',
			tableColDesc: 'Descrição',
			generatorTitle: 'Gerador de incorporação de pagamento',
			generatorP1:
				'A página /generator produz um formulário HTML estático (sem JavaScript) cuja action é a URL /link deste site. Os campos seguem as mesmas regras que o link de pagamento (moeda obrigatória). Use a origem de produção no trecho ao publicar.',
			linkParamsTitle: 'Composição do link de pagamento (GET /link)',
			linkParamsIntro1:
				'Este fluxo é um link de pagamento padronizado: CorePay normaliza seus parâmetros e encaminha o pagador diretamente ao app de pagamento do provedor. Não é o mesmo que o link comercial ou de lojista próprio do provedor—são produtos diferentes.',
			linkParamsIntro2:
				'Chame GET /link na sua origem CorePay. O gateway valida a consulta, resolve provedor e beneficiário e responde com HTTP 302 para a URL de pagamento configurada do provedor (paymentUrl ou url em providers.ts). Se wh estiver definido, o CorePay valida wh e data opcional, armazena em D1 sob o novo payment-id e nunca coloca wh nem data na URL de redirecionamento.',
			linkParamsIntro3:
				'O gerador de incorporação usa os nomes de parâmetro da primeira tabela. A pré-visualização laranja abre os valores atuais numa nova aba. O catálogo compacto de endereços (e qualquer seletor interno de portal em incorporações multi-provedor) existe apenas no pedido ao CorePay. Em GET /link você pode usar provider como sinônimo de portal; nenhum é enviado ao app de pagamento. Na URL do provedor, address significa um único id de beneficiário (o receptor resolvido)—não o catálogo separado por vírgulas.',
			linkParamsInboundTitle: 'Parâmetros no pedido GET /link ao CorePay',
			linkTableColParameter: 'Parâmetro',
			linkTableColReq: 'Obrigatório / opcional',
			linkTableColDesc: 'Descrição',
			linkReqBadgeRequired: 'Obrigatório',
			linkReqBadgeOptional: 'Opcional',
			linkParamDescAddress:
				'Obrigatório apenas em GET /link: catálogo compacto separado por vírgulas providerId:receptor. O CorePay resolve para um provedor e um id de beneficiário. No redirecionamento, esse id é enviado como um único address= (não a cadeia inteira do catálogo). Cada id de provedor deve estar registado e ativo aqui.',
			linkParamDescCurrency:
				'Código do ativo de recebimento (em minúsculas pelo servidor). Apenas letras, dígitos, «.», «_» e «-».',
			linkParamDescPortal:
				'Quando <code>address</code> lista vários pares <code>providerId:receptor</code>, obrigatório: esse id de provedor seleciona a linha do beneficiário. Com um único par, opcional (se estiver presente deve coincidir). Apenas CorePay; não é enviado no redirecionamento.',
			linkParamDescProvider:
				'Sinônimo de <code>portal</code> (mesmas regras). Envie apenas um de <code>portal</code> ou <code>provider</code> por pedido. Apenas CorePay; nunca é encaminhado ao app de pagamento.',
			linkParamDescLang:
				'Idioma da UI / app de pagamento; deve ser um locale habilitado neste site. Omitir para usar en por padrão.',
			linkParamDescAmount:
				'Valor decimal positivo opcional encaminhado ao app de pagamento.',
			linkParamDescDigitize:
				'Opcional. Com <code>true</code>, <code>1</code> ou <code>yes</code>, é encaminhado como <code>digitize=true</code> para que o provedor possa oferecer alternativas digitalizadas (USDX, USDC, RUBX, …) quando o fiat correspondente não estiver disponível. A preferência é definida pelo provedor ou pelas configurações do usuário. Com <code>false</code>, <code>0</code>, <code>no</code> ou omitido, o parâmetro não é enviado—os provedores interpretam a ausência como false.',
			linkParamDescDonate:
				'Envie donate=1 para marcar um fluxo de doação se o provedor suportar.',
			linkParamDescRc:
				'Padrão recorrente opcional (p. ex. d, m, 3d, 2w) validado pelo gateway.',
			linkParamDescFiat:
				'Ticker de cotação fiat opcional (em minúsculas ao encaminhar).',
			linkParamDescDl:
				'Prazo opcional: valores ≤400 = minutos a partir de agora; maiores = tempo Unix (segundos se &lt;1e12, senão ms). Prazos passados são rejeitados.',
			linkParamDescSwap:
				'Dica opcional de moeda entregue para o app de pagamento.',
			linkParamDescOrg:
				'Rótulo de organização opcional, como máximo 25 caracteres Unicode.',
			linkParamDescItem:
				'Rótulo de item ou finalidade opcional, como máximo 40 caracteres Unicode.',
			linkParamDescPhoto:
				'URL de imagem do comerciante opcional (https, ipfs ou http em localhost). Se o app aceitar apenas https, substitua <code>ipfs://</code> pelo gateway <code>https://ipf.sk/</code> com o mesmo esquema de caminhos (p. ex. <code>ipfs://bafy…/file</code> → <code>https://ipf.sk/ipfs/bafy…/file</code>).',
			linkParamDescItemPhoto:
				'URL de imagem do item opcional (mesmas regras que photo), incluindo a reescrita de <code>ipfs://</code> para <code>https://ipf.sk/</code> se precisar de https.',
			linkParamDescWh:
				'URL de webhook opcional (apenas https). Se estiver definida, o CorePay valida, armazena em D1 com o payment-id gerado e não a anexa ao redirecionamento ao provedor. A entrega ocorre depois quando o seu backend envia os dados de pagamento com POST para /api/v1/data.',
			linkParamDescData:
				'Objeto JSON opcional (codificado em URL); permitido apenas se wh estiver definido. É canonizado (chaves ordenadas, minificado) antes de armazenar. Não é enviado na URL de pagamento do provedor. Se estiver presente, torna-se <code>customData</code> no webhook de saída.',
			linkParamsOutboundTitle: 'O que a URL de pagamento do provedor final recebe',
			linkParamsOutboundIntro:
				'O navegador segue o redirecionamento para o ponto de entrada real de pagamento do provedor—onde o pagador conclui a transferência. O CorePay envia address= (id de beneficiário resolvido), currency= (minúsculas) e payment-id (novo a cada redirecionamento). ref-code é incluído quando providers.ts define refCode. lang= é incluído quando o idioma de UI resolvido não é inglês; omitido para inglês. Cada linha opcional abaixo só é enviada se estiver presente e válida em GET /link. Os parâmetros data e wh nunca vão ao provedor. O catálogo compacto, portal e provider não aparecem nesta URL.',
			linkParamsOutboundRemapNote:
				'remapKeys opcional por provedor em providers.ts renomeia chaves de consulta padrão (p. ex. ref-code → affiliate, payment-id → txn, amount → amt) para o app de pagamento desse provedor. As chaves do mapa são os nomes canónicos do CorePay; as omitidas mantêm o valor padrão. O mesmo vale para cada parâmetro opcional encaminhado na tabela.',
			linkOutDescAddress:
				'Um único id de beneficiário: o receptor do seu catálogo para o provedor escolhido (o valor após providerId: nessa linha). O nome address coincide com GET /link, mas aqui é um id, não o catálogo separado por vírgulas. O app de pagamento lê do parâmetro de consulta address.',
			linkOutDescCurrency: 'Moeda do pedido em minúsculas.',
			linkOutDescLang:
				'Omitido quando o idioma de pagamento é inglês (padrão). Enviado como lang= quando o pedido resolve para um locale não inglês habilitado neste site.',
			linkOutDescRefCode:
				'Opcional quando refCode está definido em providers.ts para este provedor; é enviado como ref-code salvo se remapKeys o renomear.',
			linkOutDescPaymentId:
				'Obrigatório. Gerado pelo CorePay para este redirecionamento: UUID v4 sem hífens, hexadecimal em minúsculas (p. ex. a1b2c3d4e5f6789012345678abcdef). Use-o em webhooks e reconciliação; remapKeys pode renomear a chave de consulta.',
			linkOutDescAmount:
				'Opcional. Incluído quando enviado em GET /link e válido: valor decimal positivo. remapKeys pode renomear a chave de consulta.',
			linkOutDescDigitize:
				'Opcional. Apenas se GET /link enviar <code>digitize</code> verdadeiro (<code>true</code>, <code>1</code> ou <code>yes</code>); o valor é <code>true</code>. Omitido quando é false ou falta no pedido ao gateway. remapKeys pode renomear a chave de consulta.',
			linkOutDescDl:
				'Opcional. Incluído quando enviado em GET /link e válido: prazo (≤400 = minutos a partir de agora; maior = tempo Unix em segundos se &lt;1e12, senão ms). Prazos passados são rejeitados pelo gateway.',
			linkOutDescFiat:
				'Opcional. Incluído quando enviado em GET /link; o valor vai em minúsculas na URL de saída.',
			linkOutDescDonate:
				'Opcional. Incluído quando donate=1 ou true em GET /link.',
			linkOutDescRc:
				'Opcional. Incluído quando enviado em GET /link e o padrão recorrente é válido (p. ex. d, m, 3d, 2w), em minúsculas.',
			linkOutDescSwap:
				'Opcional. Incluído quando enviado em GET /link (dica de moeda entregue para o app de pagamento).',
			linkOutDescOrg:
				'Opcional. Incluído quando enviado em GET /link e válido: rótulo de organização, no máximo 25 caracteres Unicode.',
			linkOutDescItem:
				'Opcional. Incluído quando enviado em GET /link e válido: rótulo de item ou finalidade, no máximo 40 caracteres Unicode.',
			linkOutDescPhoto:
				'Opcional. Incluído quando enviado em GET /link e válido: URL de imagem do comerciante (https, ipfs ou http em localhost). Para UIs apenas https, reescreva <code>ipfs://</code> para <code>https://ipf.sk/</code> mantendo o caminho equivalente (p. ex. via <code>/ipfs/…</code>).',
			linkOutDescItemPhoto:
				'Opcional. Incluído quando enviado em GET /link e válido: URL de imagem do item (mesmas regras que photo), incluindo <code>ipfs://</code> → <code>https://ipf.sk/</code> se necessário.',
			linkExampleInboundTitle: 'Exemplo GET /link (gateway CorePay)',
			linkExampleInboundNote:
				'Isto chega primeiro ao seu deploy CorePay. Depois o pagador é redirecionado para o host e caminho próprios do provedor.',
			linkExampleOutboundTitle: 'URL de exemplo no provedor (ilustrativo)',
			linkParamsProviderCustomizationNote:
				'O navegador do pagador carrega esta URL no provedor final. Se já depende de outro esquema de link de pagamento ou o provedor só documenta um formato fixo, contacte-nos para personalização.',
			apiTitle: 'API REST — /api/v1/…',
			apiP1:
				'Respostas JSON. OPTIONS é suportado; as respostas incluem cabeçalhos CORS (p. ex. Access-Control-Allow-Origin: *) e X-APP-Version. Ajuste o segmento de versão se o seu deploy usar outro caminho de API.',
			apiLiProviders:
				'GET /api/v1/providers — objeto JSON com array providers (id, title, url, icon) por cada provedor ativo (não suspenso, não expirado).',
			apiLiData:
				'POST /api/v1/data — o backend do provedor informa um pagamento: JSON estrito com paymentId, amount, currency, status (sent ou completed), addressTo, addressFrom obrigatórios, mais booleano opcional <code>swap</code>. O CorePay procura o payment-id em D1; se faltar, HTTP 200 com corpo JSON {{ "status": "ok", "wh": "notFound" }}. Se existir, constrói JSON canônico (mais <code>customData</code> opcional do link), assina, faz POST para wh armazenada com X-Signature, até três novas tentativas, depois HTTP 200 com {{ "status": "ok", "wh": "found", "delivered": &lt;boolean&gt; }}. Corpo máx. 64 KiB.',
			apiLiHealth:
				'GET /api/v1/health — JSON com status, timestamp, environment e version para verificações de disponibilidade.',
			apiLiPing:
				'GET /api/v1/ping — JSON simples com status, message e timestamp.',
			webhooksTitle: 'Webhooks e X-Signature',
			webhooksP1:
				'Quando um pagador abre GET /link com wh, o CorePay armazena a URL do webhook e os dados opcionais em D1 sob o payment-id gerado e redireciona o navegador ao provedor. Não há POST para o seu servidor no momento do redirecionamento.',
			webhooksP2:
				'O backend do provedor chama <code>POST /api/v1/data</code> com as chaves obrigatórias da tabela seguinte e pode acrescentar <code>swap</code> opcional (booleano)—chaves desconhecidas retornam 400. O CorePay funde-as com <code>customData</code> opcional do link, canoniza o objeto completo (chaves ordenadas, minificado), assina e faz <code>POST</code> para a <code>wh</code> registada com <code>Content-Type: application/json</code>.',
			webhooksTableTitle: 'Corpo JSON enviado por POST para a sua URL de webhook',
			webhooksTableColKey: 'Chave JSON',
			webhooksBodyDescPaymentId:
				'Mesmo valor que <code>payment-id</code> no link de pagamento: UUID v4 sem hífens, 32 caracteres hexadecimais em minúsculas. Para reconciliação.',
			webhooksBodyDescAmount:
				'Valor decimal como string (p. ex. <code>\"100\"</code> ou <code>\"3.14\"</code>) ou número JSON; normalizado para string decimal no corpo de saída. Quando <code>swap</code> é <code>true</code>, é o valor na moeda entregue (pós-swap).',
			webhooksBodyDescCurrency:
				'Código de ativo; o CorePay converte para minúsculas. Apenas letras, dígitos, «.», «_» e «-». Quando <code>swap</code> é <code>true</code>, é o ativo entregue após o swap do provedor.',
			webhooksBodyDescSwap:
				'Booleano opcional do <code>POST /api/v1/data</code> do provedor. <code>true</code> indica que o provedor trocou para um ativo diferente do solicitado pelo pagador; <code>amount</code> e <code>currency</code> são então os valores pós-swap realmente entregues. Omitir ou <code>false</code> se não houve swap.',
			webhooksBodyDescStatus:
				'<code>sent</code> — o utilizador enviou ou submeteu a transferência na exchange (em curso). <code>completed</code> — o provedor confirma fundos creditados na conta do comerciante.',
			webhooksBodyDescAddressTo:
				'Identificador do lado receptor (p. ex. conta do comerciante ou id de depósito) conforme informado pelo provedor.',
			webhooksBodyDescAddressFrom:
				'Identificador do lado emissor (p. ex. carteira do utilizador ou id de conta na exchange) conforme informado pelo provedor.',
			webhooksBodyDescCustomData:
				'Presente apenas se o GET /link do pagador incluiu <code>data</code> válido. Objeto JSON canônico do link (chaves ordenadas, minificado ao armazenar); a carga completa do webhook é canonizada novamente ao enviar.',
			webhooksP3:
				'Cabeçalho <code>X-Signature</code>: JWS compacto destacado (JOSE, EdDSA / Ed25519, RFC 7797 <code>b64:false</code>) sobre os bytes UTF-8 exatos do corpo JSON—formato <code>protected..signature</code> (dois pontos).',
			webhooksP4:
				'A entrega usa até três tentativas (imediato, depois aos 10 s, depois aos 60 s). Verifique as assinaturas com as chaves em <code>/.well-known/jwks.json</code>.',
			webhooksExampleTitle:
				'Exemplo de corpo JSON POST que o seu webhook recebe (customData apenas se o link do pagador incluiu data):',
			dataApiTitle: 'Reencaminhamento de dados do provedor — POST /api/v1/data',
			dataApiP1:
				'É invocado pelos servidores do provedor (não o navegador do pagador). O corpo deve ser um objeto JSON apenas com as chaves de webhook exigidas da tabela acima, <code>swap</code> opcional (booleano) e sem <code>customData</code> nem <code>wh</code>—a URL de destino foi definida no GET /link original.',
			dataApiP2:
				'Se não existir linha para paymentId, a resposta continua a ser HTTP 200 com <code>{{ "status": "ok", "wh": "notFound" }}</code>. Se existir, o CorePay assina e faz POST para a wh registada; a resposta é <code>{{ "status": "ok", "wh": "found", "delivered": &lt;boolean&gt; }}</code> após as tentativas. Se a assinatura não estiver configurada, faltar env DB_BINDING_NAME ou D1 não estiver disponível, pode receber 503.',
			providerRequirementsTitle: 'Requisitos para provedores',
			providerRequirementsIntro:
				'Expectativas para provedores de pagamento que integram com o CorePay: oferecer um link de pagamento que preencha os dados da transferência no vosso portal, aceitar o nosso ID de pagamento, confirmar-nos a liquidação e dar-nos um código de indicação para os utilizadores que vos enviamos.',
			providerRequirementsReqPaymentLink: 'Link de pagamento',
			providerRequirementsDescPaymentLink:
				'Criar um link de pagamento cuja função seja preencher antecipadamente a informação da transferência quando o pagador abre o vosso portal.',
			providerRequirementsReqPaymentId: 'Variável de ID de pagamento',
			providerRequirementsDescPaymentId:
				'Integrar a variável de ID de pagamento que vos enviaremos—usem-na no vosso fluxo e mantenham-na coerente de ponta a ponta.',
			providerRequirementsReqWebhook: 'Webhook após transferência bem-sucedida',
			providerRequirementsDescWebhook:
				'Quando souber o estado do pagamento, envie JSON para o nosso /api/v1/data com paymentId, amount, currency, status (sent ou completed), addressTo e addressFrom (e booleano opcional swap se tiver trocado o ativo) para podermos entregar o webhook assinado à URL registada do comerciante.',
			providerRequirementsReqReferral: 'Código de indicação',
			providerRequirementsDescReferral:
				'Criar um código de indicação para nós, para que os utilizadores que enviamos sejam corretamente atribuídos.',
			providerSignatureTitle: 'Callback assinado do provedor',
			providerSignatureBody:
				'Quando o provedor selecionado tiver uma URL JWKS configurada em <code>src/data/providers.ts</code>, <code>POST /api/v1/data</code> deve incluir um JWS compacto destacado em <code>X-Signature</code> sobre o corpo exato da requisição em UTF-8. O CorePay resolve o provedor a partir da <code>paymentId</code> armazenada, obtém o respetivo <code>jwks.json</code> e devolve <code>401</code> se a assinatura estiver ausente, malformada ou assinada com a chave errada.',
			jwksTitle: 'Gerar chaves Ed25519 e JWKS',
			jwksStep1:
				'Gere um par de chaves Ed25519 e mantenha a JWK privada apenas no seu servidor.',
			jwksStep2:
				'Atribua um <code>kid</code> estável, como <code>signing-key-01</code>.',
			jwksStep3:
				'Publique apenas a parte pública num endpoint HTTPS como <code>https://seu-dominio/.well-known/jwks.json</code>.',
			jwksStep4:
				'Assine o corpo JSON UTF-8 exato de <code>POST /api/v1/data</code> como um JWS compacto destacado com <code>alg=EdDSA</code> e <code>b64=false</code>, e envie-o em <code>X-Signature</code>.',
			jwksStep5:
				'Defina <code>keyFile</code> com a URL do seu JWKS e, opcionalmente, <code>keyId</code> em <code>src/data/providers.ts</code> para que o CorePay possa verificar o callback.',
			jwksPrivateLabel: 'JWK privada mantida no backend do provedor',
			jwksPublicLabel:
				'JWKS pública publicada em <code>/.well-known/jwks.json</code>',
			versionNote:
				'Respostas de API podem incluir o cabeçalho X-APP-Version (de VITE_APP_VERSION no build).'
		},

		providersPage: {
			metaTitle: 'Provedores — CorePay',
			metaDescription: 'Todos os provedores e integrações compatíveis com o CorePay.',
			title: 'Provedores',
			lead: 'Todos os provedores e integrações compatíveis com o CorePay—pagamentos e integração do CorePay aos seus serviços.',
			listAriaLabel: 'Lista de provedores',
			ctaTitle: 'Torne-se um provedor CorePay',
			ctaText:
				'Ainda não está na lista? Estamos sempre ampliando o ecossistema. Entre em contato para analisarmos seu cadastro como provedor.',
			ctaButton: 'Candidatar-se como provedor',
			badgeSuspended: 'Suspenso',
			badgeExpired: 'Expirado',
			providers: {
				ping: {
					description:
						'🇨🇭 Exchange híbrida suíça para criptomoedas e ativos digitalizados.'
				}
			}
		},
		supportPage: {
			metaTitle: 'Suporte — CorePay',
			metaDescription:
				'Obtenha ajuda com o CorePay—pergunte à IA ou envie uma solicitação de suporte por e-mail.'
		},
		keysPage: {
			metaTitle: 'Registro de chaves — CorePay',
			metaDescription:
				'Chaves de assinatura estilo JWKS para verificar assinaturas de webhooks do CorePay (X-Signature, JOSE EdDSA) e outras cargas assinadas.',
			lead: 'Use /.well-known/jwks.json para verificar JWS compactos destacados em solicitações HTTP de webhook (cabeçalho X-Signature). Correspondem à identidade de assinatura desta implantação CorePay.'
		},
		generatorPage: {
			metaTitle: 'Incorporação de pagamento — CorePay',
			metaDescription:
				'Crie um formulário de pagamento HTML estático que envia ao CorePay /link com endereços de recebimento por provedor e seletor de provedor opcional quando há mais de um.',
			title: 'Gerador de incorporação de pagamento',
			lead: 'Os mesmos parâmetros do gateway /link. Adicione pelo menos um endereço de recebimento por provedor e gere um trecho HTML+CSS estático (sem JavaScript). Com várias linhas há menu suspenso de provedores na ordem da lista; com uma linha, sem campo portal. Copie para o seu site.',
			noProviders: 'Não há provedores ativos no momento. Entradas suspensas ou expiradas são excluídas.',
			sectionEmbed: 'Configurações de incorporação',
			fieldLanguage: 'Idioma',
			sectionForm: 'Parâmetros',
			sectionPreview: 'Pré-visualização',
			sectionSnippet: 'Código de incorporação',
			generate: 'Gerar HTML',
			previewOpenLinkAria: 'Abrir link de pagamento em uma nova aba',
			copy: 'Copiar HTML',
			copied: 'Copiado',
			copyFailed: 'Não foi possível copiar para a área de transferência.',
			brandName: 'CorePay',
			paymentVia: 'Pagamento via',
			buttonPayment: 'Pagar',
			buttonDonation: 'Doar',
			buttonPayWithReceiving: 'com {currency}',
			fieldAddress: 'Endereços de recebimento',
			fieldAddressHint:
				'Cada linha associa um provedor ativo a uma carteira ou ID de cliente. Reordene as linhas para a ordem do menu com vários provedores; uma única linha não precisa de portal na incorporação.',
			addressBookPickProvider: 'Provedor',
			addressBookReceiverPlaceholder: 'CB…',
			addressBookReceiverColumn: 'Core ID / ID',
			addressBookProviderColumn: 'Provedor',
			addressBookAdd: 'Adicionar',
			addressBookMoveUp: 'Subir',
			addressBookMoveDown: 'Descer',
			addressBookDelete: 'Remover',
			addressBookEmpty: 'Nenhum endereço ainda—escolha o provedor, informe o recebedor e adicione.',
			fieldCurrency: 'Ativo',
			fieldNetwork: 'Rede',
			fieldNetworkOtherOption: 'Outra…',
			fieldNetworkCustomPlaceholder: 'Digite o ticker, ex.: btc',
			networkBackToPresets: 'Voltar à lista de redes',
			sectionChain: 'Cadeia',
			fieldChainId: 'ID da cadeia',
			fieldChainIdHint: 'ID de cadeia opcional apenas com dígitos decimais.',
			fieldAmount: 'Valor',
			fieldDigitize: 'Digitalizar ativos',
			fieldDigitizeHint:
				'Se o provedor não oferecer o fiat correspondente, permitir alternativa digitalizada (ex.: USD→USDC, RUB→RUBX). A preferência é definida pelo provedor ou pelas configurações do usuário.',
			fieldDl: 'Prazo',
			fieldDlHint:
				'≤400 = minutos a partir do pagamento; maior = carimbo de tempo Unix (segundos se <1e12, senão ms).',
			fieldFiat: 'Cotação em fiat',
			fieldDonate: 'Doação',
			fieldRc: 'Recorrente',
			fieldRcHint: 'Deixe o número vazio para repetir a cada período (ex. diariamente).',
			rcPeriodNone: 'Nenhum',
			rcPeriodDay: 'Dia',
			rcPeriodMonth: 'Mês',
			rcPeriodWeek: 'Semana',
			rcPeriodYear: 'Ano',
			fieldSwap: 'Swap (moeda entregue)',
			fieldOrg: 'Organização (≤25 caracteres)',
			fieldItem: 'Item / finalidade (≤40 caracteres)',
			fieldDataJson: 'Dados adicionais (objeto JSON, ≤250 caracteres canônicos)',
			fieldPhoto: 'URL da foto do comerciante',
			fieldItemPhoto: 'URL da foto do item',
			fieldWh: 'URL do webhook',
			fieldWhHintBefore:
				'Cada entrega é assinada com JOSE EdDSA (cabeçalho HTTP X-Signature: JWS compacto destacado sobre o corpo JSON bruto). Verifique com ',
			fieldWhSigningKeysLink: 'jwks.json',
			fieldWhHintAfter: ' (issuer e chaves Ed25519 em formato JWKS).',
			optionalLegend: 'Campos opcionais',
			sectionAdvancedSettings: 'Configurações avançadas',
			requiredNote: 'Pelo menos um endereço de provedor. O ativo é obrigatório.',
			snippetEmpty: 'Execute «Gerar HTML» para produzir o código de incorporação.',
			embedNote:
				'O formulário envia para a URL /link deste site (URL absoluta da página onde você gera). Substitua a origem pelo domínio de produção ao publicar.',
			validation: {
				addressBookMin: 'Adicione pelo menos um provedor e um endereço de recebimento.',
				providerRequired: 'O provedor é obrigatório.',
				providerIdNoColon: 'O id do provedor não pode conter «:».',
				receiverRequired: 'O Core ID ou ID não pode ficar vazio.',
				receiverNoComma:
					'O recebedor não pode conter vírgula (uma linha por provedor).',
				currencyRequired: 'O ativo é obrigatório.',
				currencyInvalid: 'Código de moeda inválido.',
				networkRequired: 'A rede é obrigatória.',
				amountInvalid: 'O valor deve ser um número decimal (ex.: 3,14).',
				chainInvalid: 'O id da cadeia deve conter apenas dígitos.',
				rcInvalid: 'Padrão de recorrência inválido (ex.: y, m, 3d, 2w).',
				orgTooLong: 'O nome da organização deve ter no máximo 25 caracteres.',
				itemTooLong: 'O item deve ter no máximo 40 caracteres.',
				dlInvalid: 'Valor dl (prazo) inválido.',
				dlPast: 'Este prazo (dl) já passou.',
				dataJsonInvalid: 'Os dados adicionais devem ser JSON válido.',
				dataJsonNotObject: 'Os dados adicionais devem ser um objeto JSON (não um array).',
				dataJsonTooLong:
					'Os dados adicionais excedem {max} caracteres após JSON canônico.',
				dataRequiresWh: 'Additional data (data) requires a webhook URL (wh).',
				photoUrlScheme:
					'A URL da foto deve ser https, ipfs ou http em localhost.',
				photoUrlInvalid: 'URL da foto inválida.',
				itemPhotoUrlScheme:
					'A URL da foto do item deve ser https, ipfs ou http em localhost.',
				itemPhotoUrlInvalid: 'URL da foto do item inválida.',
				webhookUrlScheme: 'A URL do webhook deve usar apenas https.',
				webhookUrlInvalid: 'URL do webhook inválida.',
				addressBookTooLong:
					'A cadeia de endereços de recebimento excede {max} caracteres.',
				providerUnknown: 'Provedor desconhecido ou inativo.',
				providerDuplicate: 'Cada provedor só pode aparecer uma vez.'
			}
		}
	}
};

const ptBR: Translation = deepMergeDict(en as any, ptBRPartial as DeepPartial<Translation>);
export default ptBR;
