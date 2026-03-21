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
				'O GET /link interpreta o livro de endereços (pares providerId:recebedor). Com um par, portal é opcional; com vários, portal escolhe o provedor. O redirecionamento usa wallet= só com esse recebedor mais moeda e outros campos—não o livro bruto.',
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
				'Referência para desenvolvedores CorePay: gateway de links de pagamento, API REST, webhooks, assinaturas OpenPGP, reencaminhamento de dados de provedores, registro de chaves, provedores e suporte.',
			title: 'Informações do sistema',
			lead: 'Visão técnica desta implantação — rotas públicas, APIs HTTP, como os webhooks são assinados e onde encontrar chaves e suporte.',
			toc: 'Nesta página',
			navOverview: 'Visão geral',
			navStack: 'Stack',
			navPublicPages: 'Páginas públicas',
			navLink: 'Link de pagamento (/link)',
			navGenerator: 'Gerador de incorporação',
			navApi: 'API REST',
			navWebhooks: 'Webhooks e assinaturas',
			navDataApi: 'Reencaminhamento de dados do provedor',
			navKeys: 'Registro de chaves',
			navProviders: 'Provedores',
			navSupport: 'Suporte',
			navEnv: 'Variáveis de ambiente',
			overviewTitle: 'Visão geral',
			overviewP1:
				'CorePay é um site SvelteKit que envia pagadores a provedores configurados (exchanges e integrações semelhantes), notifica opcionalmente seu servidor via webhooks assinados e expõe pequenas APIs JSON para listagens e reencaminhamento servidor a servidor.',
			overviewP2:
				'Integradores costumam criar links ou formulários que chamam GET /link, usam GET /api/v1/providers para listas na interface e verificam corpos de webhook com as chaves públicas OpenPGP publicadas.',
			stackTitle: 'Stack e configuração',
			stackP1:
				'O app usa o stack MOTA ĐApp (SvelteKit). Locales e navegação vêm da configuração do site (ex.: vite-plugin-config); provedores de pagamento estão em src/data/providers.ts (ids, URLs, dataUrl opcional, refId, suspensão, expiração).',
			stackP2:
				'O manipulador do link de pagamento fica em src/lib/server/link; assinatura e entrega de webhooks são compartilhadas entre /link e POST /api/v1/data.',
			publicPagesTitle: 'Páginas públicas',
			publicPagesIntro:
				'Rotas voltadas ao usuário usam o prefixo opcional [[lang]] para idiomas não padrão (o locale padrão omite o prefixo). Endpoints técnicos como /link e /api/v1/… não ficam sob segmento de idioma.',
			tableColPath: 'Caminho',
			tableColDesc: 'Descrição',
			descPathHome: 'Página inicial e entrada no site.',
			descPathGenerator: 'Construtor de formulário de pagamento HTML estático para GET /link.',
			descPathInfo: 'Esta página de documentação técnica.',
			descPathProviders: 'Diretório legível de provedores e integrações.',
			descPathSupport: 'Solicitações de suporte e assistente de IA opcional.',
			descPathKeys: 'Índice de chaves de verificação publicadas.',
			descPathKeysGpg: 'Chaves públicas OpenPGP para verificação de assinaturas de webhooks.',
			descPathKeysOric: 'Listagens de outros tipos de chave (quando configurados).',
			descPathLink:
				'Gateway de links de pagamento no servidor (API de query string, redirecionamento 302). Sem prefixo de idioma.',
			gatewayTitle: 'Gateway de links de pagamento — GET /link',
			gatewayP1:
				'Valida parâmetros de consulta, analisa address como pares providerId:recebedor, resolve a carteira do provedor escolhido (portal obrigatório só se houver mais de um par), mescla o refId do provedor quando configurado, acrescenta payment-id e responde com HTTP 302 para a URL de pagamento com wallet= desse recebedor—não address=.',
			gatewayP2:
				'Obrigatórios: address (livro compacto), network (id da rede em minúsculas). portal (id do provedor) é obrigatório quando address lista vários provedores; opcional com um único par (se enviado, deve coincidir). Opcionais: lang, currency (minúsculas; omitir = ativo nativo dessa rede no app de pagamento), amount, dl, chain (id da cadeia em decimal), fiat, donate, rc, swap, org (≤25 caracteres), item (≤40 caracteres), wh, data, photo, item-photo. portal, address e wh não são repassados ao app de pagamento.',
			gatewayDl:
				'dl: valores ≤400 são interpretados como minutos a partir de agora; valores maiores são prazos Unix (segundos se <1e12, senão milissegundos). Prazos expirados são rejeitados.',
			generatorTitle: 'Gerador de incorporação de pagamento',
			generatorP1:
				'A página /generator produz um formulário HTML estático (sem JavaScript) cuja action é a URL /link deste site. Os parâmetros coincidem com o gateway: network obrigatória; currency e chain opcionais (sem currency = ativo nativo da rede); use a origem de produção no trecho ao publicar.',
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
			apiLiSupportAi:
				'POST /api/v1/support/ai — suporte apenas do site: mesma origem em relação à URL do site configurada; exige módulo support.ai e AI_API_KEY / AI_API_URL no servidor. Corpo JSON: subject, question, coreId opcional (validado se aplicável).',
			webhooksTitle: 'Webhooks e X-Signature',
			webhooksP1:
				'Quando /link é chamado com wh, o servidor faz POST após redirecionamento bem-sucedido com JSON canônico nessa URL com Content-Type application/json. O corpo inclui paymentId, provider, status ok e carimbo de tempo ISO (veja exemplo abaixo).',
			webhooksP2:
				'O cabeçalho X-Signature é uma assinatura OpenPGP destacada em Base64 sobre os bytes UTF-8 exatos do corpo (mesmas regras de JSON canônico: chaves ordenadas em cada nível, undefined omitido). Chave de assinatura: PRIVATE_WEBHOOK_GPG_PRIVATE_KEY e opcionalmente PRIVATE_WEBHOOK_GPG_PRIVATE_KEY_PASSPHRASE (como em coreport).',
			webhooksP3:
				'Até três tentativas de entrega (imediato, após 10s, após 60s). Verifique assinaturas com as chaves públicas listadas em /keys (GPG).',
			dataApiTitle: 'Reencaminhamento de dados do provedor — POST /api/v1/data',
			dataApiP1:
				'Permite que um backend envie JSON arbitrário (como um objeto) a um endpoint HTTPS em um host de provedor que corresponda a dataUrl. O campo wh é removido antes da assinatura; a carga assinada nunca inclui wh. O hostname deve coincidir exatamente (sem contornar subdomínios).',
			dataApiP2:
				'Se wh estiver ausente, for inválida ou não for HTTPS, o manipulador responde 400 antes de assinar e registra erro. Sem configuração de assinatura: 503 sem envio.',
			keyRegistryTitle: 'Registro de chaves — /keys',
			keyRegistryP1:
				'As páginas de chaves listam material público de verificação — chaves OpenPGP para assinaturas de webhooks (GPG) e outros tipos. Use para verificar X-Signature em solicitações HTTP de webhook recebidas nesta implantação.',
			providersTitle: 'Provedores — /providers',
			providersP1:
				'A página de provedores lista integrações de src/data/providers.ts com selos de status para entradas suspensas ou expiradas. GET /api/v1/providers devolve o mesmo subconjunto ativo em JSON para aplicativos.',
			supportTitle: 'Suporte — /support',
			supportP1:
				'A página de suporte pode oferecer respostas com IA e/ou tickets por e-mail conforme a configuração do módulo (veja modules.support na configuração do site). A API de IA de suporte limita-se ao uso no navegador com a origem configurada.',
			envTitle: 'Ambiente do servidor (referência)',
			envP1:
				'Variáveis de ambiente privadas típicas deste projeto:',
			envLiWebhookKey:
				'PRIVATE_WEBHOOK_GPG_PRIVATE_KEY — chave privada OpenPGP (armored) para assinar corpos de webhook.',
			envLiWebhookPass:
				'PRIVATE_WEBHOOK_GPG_PRIVATE_KEY_PASSPHRASE — frase secreta opcional para essa chave.',
			envLiAiKey: 'AI_API_KEY, AI_API_URL — quando POST /api/v1/support/ai está ativado e configurado.',
			envP2:
				'Variáveis públicas PUBLIC_* podem ser definidas para configuração em tempo de build (ex. PUBLIC_SITE_URL). A configuração exata depende da hospedagem e dos recursos ativados.',
			versionNote:
				'Respostas de API podem incluir o cabeçalho X-APP-Version (de VITE_APP_VERSION no build).',
			deployNote:
				'Substitua origens e caminhos de exemplo pela sua URL de produção ao integrar.'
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
			lead: 'Use estas chaves para verificar assinaturas OpenPGP destacadas em solicitações HTTP de webhook (cabeçalho X-Signature). Correspondem ao material de assinatura configurado nesta implantação CorePay (veja README: PRIVATE_WEBHOOK_GPG_PRIVATE_KEY).'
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
			requiredNote:
				'Pelo menos um endereço de provedor. Rede é obrigatória; moeda é opcional (omitir = ativo nativo dessa rede no app de pagamento).',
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
