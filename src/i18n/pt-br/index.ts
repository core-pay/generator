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
			subjects: {
				providerListing: "Listagem de provedores"
			}
		}
	},

	content: {
		homePage: {
			metaTitle: 'CorePay — Links de pagamento, incorporações e APIs',
			metaDescription:
				'Crie URLs de pagamento /link e incorporações HTML estáticas, explore provedores, verifique assinaturas de webhooks e consulte a referência do sistema CorePay — integrações ₡ore e de parceiros.',
			heroTitle: 'CorePay',
			heroTagline: 'Links de pagamento, incorporações estáticas e APIs para ₡ore e provedores parceiros.',
			heroLead:
				'Direcione pagadores para apps configurados com GET /link, copie um formulário HTML sem JavaScript do gerador e verifique webhooks assinados com OpenPGP. Um único site para integrações, chaves e documentação.',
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
				'Os payloads são JSON minificado com chaves ordenadas. Verifique a assinatura OpenPGP destacada em X-Signature com as chaves públicas publicadas no Registro de chaves — como em implantações estilo coreport.',
			topicKeysTitle: 'Registro de chaves',
			topicKeysBody:
				'Chaves públicas OpenPGP e material relacionado para auditores e integradores que verificam assinaturas de webhooks de saída desta instância CorePay.',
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
				'Referência para desenvolvedores CorePay: requisitos para provedores, reencaminhamento de dados, gerador de incorporação, webhooks assinados, verificação OpenPGP e API REST.',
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
				'Integradores costumam criar links ou formulários que chamam GET /link, usam GET /api/v1/providers para listas na interface e verificam corpos de webhook com as chaves públicas OpenPGP publicadas.',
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
			apiTitle: 'API REST — /api/v1/…',
			apiP1:
				'Respostas JSON. OPTIONS suportado; respostas incluem cabeçalhos CORS (ex. Access-Control-Allow-Origin: *) e X-APP-Version. Ajuste o segmento de versão se sua implantação usar outro caminho de API.',
			apiLiProviders:
				'GET /api/v1/providers — objeto JSON com array providers (id, title, url, icon) por provedor ativo (não suspenso, não expirado).',
			apiLiData:
				'POST /api/v1/data — objeto JSON no corpo; wh (URL HTTPS, obrigatória) deve ter o mesmo hostname que dataUrl de um provedor ativo. wh é removido; o restante é JSON canônico, assinado e enviado por POST a wh com X-Signature. Corpo máx. 64 KiB. Resposta: JSON com ok true após agendar entrega (retentativas: imediato, +10s, +60s).',
			apiLiHealth:
				'GET /api/v1/health — JSON com status, timestamp, environment e version para verificações de disponibilidade.',
			apiLiPing:
				'GET /api/v1/ping — JSON simples com status, message e timestamp.',
			webhooksTitle: 'Webhooks e X-Signature',
			webhooksP1:
				'Quando /link é chamado com wh, o servidor faz POST após redirecionamento bem-sucedido com JSON canônico nessa URL com Content-Type application/json. O corpo inclui paymentId, provider, status ok e carimbo de tempo ISO (veja exemplo abaixo).',
			webhooksP2:
				'O cabeçalho X-Signature é uma assinatura OpenPGP destacada em Base64 sobre os bytes UTF-8 exatos do corpo (mesmas regras de JSON canônico: chaves ordenadas em cada nível, undefined omitido). Credenciais de assinatura privada ficam apenas no servidor; verifique os payloads com as chaves públicas publicadas.',
			webhooksP3:
				'Até três tentativas de entrega (imediato, após 10s, após 60s). Verifique assinaturas com as chaves públicas listadas em /keys (GPG).',
			dataApiTitle: 'Reencaminhamento de dados do provedor — POST /api/v1/data',
			dataApiP1:
				'Permite que um backend envie JSON arbitrário (como um objeto) a um endpoint HTTPS em um host de provedor que corresponda a dataUrl. O campo wh é removido antes da assinatura; a carga assinada nunca inclui wh. O hostname deve coincidir exatamente (sem contornar subdomínios).',
			dataApiP2:
				'Se wh estiver ausente, for inválida ou não for HTTPS, o manipulador responde 400 antes de assinar e registra erro. Sem configuração de assinatura: 503 sem envio.',
			providerRequirementsTitle: 'Requisitos para provedores',
			providerRequirementsIntro:
				'Expectativas para provedores de pagamento que integram com CorePay: disponibilizar um link de pagamento que pré-preencha os dados da transferência no vosso portal, aceitar o nosso ID de pagamento, confirmar liquidações connosco e fornecer um código de indicação para os utilizadores que vos enviamos.',
			providerRequirementsReqPaymentLink: 'Link de pagamento',
			providerRequirementsDescPaymentLink:
				'Criar um link de pagamento cuja função seja pré-preencher a informação da transferência quando o pagador abre o vosso portal.',
			providerRequirementsReqPaymentId: 'Variável de ID de pagamento',
			providerRequirementsDescPaymentId:
				'Integrar a variável de ID de pagamento que enviaremos—usem-na no vosso fluxo e mantenham-na consistente de ponta a ponta.',
			providerRequirementsReqWebhook: 'Webhook após transferência bem-sucedida',
			providerRequirementsDescWebhook:
				'Após transferência bem-sucedida, enviar-nos um webhook com: valor, moeda, horário e o mesmo ID de pagamento.',
			providerRequirementsReqReferral: 'Código de indicação',
			providerRequirementsDescReferral:
				'Criar um código de indicação para nós, para que os utilizadores que enviamos sejam corretamente atribuídos.',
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
						'🇨🇭 Exchange híbrida suíça para criptomoedas e métodos de pagamento tradicionais.'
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
				'Chaves públicas OpenPGP para verificar assinaturas de webhooks do CorePay (X-Signature) e outras cargas assinadas.',
			lead: 'Use estas chaves para verificar assinaturas OpenPGP destacadas em solicitações HTTP de webhook (cabeçalho X-Signature). Correspondem à identidade de assinatura desta implantação CorePay.'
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
			addressBookReceiverPlaceholder: 'Carteira ou ID do cliente',
			addressBookReceiverColumn: 'Core ID / Carteira / ID do recebedor',
			addressBookProviderColumn: 'Provedor',
			addressBookAdd: 'Adicionar',
			addressBookMoveUp: 'Subir',
			addressBookMoveDown: 'Descer',
			addressBookDelete: 'Remover',
			addressBookEmpty: 'Nenhum endereço ainda—escolha o provedor, informe o recebedor e adicione.',
			fieldCurrency: 'Moeda',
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
				'Se o provedor não oferecer o fiat correspondente, permitir alternativa digitalizada (ex.: USD→USDC, RUB→RUBX). A preferência é definida pela exchange ou pelas suas definições.',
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
				'Cada entrega é assinada com OpenPGP (cabeçalho HTTP X-Signature). Verifique as cargas com as chaves públicas do ',
			fieldWhHintAfter: '.',
			optionalLegend: 'Campos opcionais',
			sectionAdvancedSettings: 'Configurações avançadas',
			requiredNote: 'Pelo menos um endereço de provedor. Moeda é obrigatória.',
			snippetEmpty: 'Execute «Gerar HTML» para produzir o código de incorporação.',
			embedNote:
				'O formulário envia para a URL /link deste site (URL absoluta da página onde você gera). Substitua a origem pelo domínio de produção ao publicar.',
			validation: {
				addressBookMin: 'Adicione pelo menos um provedor e um endereço de recebimento.',
				providerRequired: 'O provedor é obrigatório.',
				providerIdNoColon: 'O id do provedor não pode conter «:».',
				receiverRequired: 'A carteira ou id do cliente do recebedor não pode ficar vazio.',
				receiverNoComma:
					'O recebedor não pode conter vírgula (uma linha por provedor).',
				currencyRequired: 'A moeda é obrigatória.',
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
				webhookUrlScheme:
					'A URL do webhook deve ser https, ipfs ou http em localhost.',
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
