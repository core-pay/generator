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
			topicGatewayBody:
				'O GET /link interpreta o livro de endereços (pares providerId:recebedor). Com um par, portal é opcional; com vários, portal escolhe o provedor. O redirecionamento usa wallet= só com esse recebedor mais moeda e outros campos—não o livro bruto.',
			topicGeneratorBody:
				'Gera um formulário HTML+CSS estático (sem JavaScript) que envia GET para o /link deste site—mesmos campos do gateway. Várias linhas de endereço incluem um seletor de provedor; uma linha, não.',
			multiProviderBody:
				'Vários provedores de pagamento são suportados nativamente. Os usuários escolhem em um menu onde pagar—em URLs /link compartilháveis, em incorporações HTML estáticas do gerador ou no seu checkout com a API de provedores. Cada linha liga um provedor a uma carteira ou id de cliente para manter redirecionamentos, referências e webhooks consistentes.'
		},
		infoPage: {
			gatewayP1:
				'Valida parâmetros de consulta, analisa address como pares providerId:recebedor, resolve a carteira do provedor escolhido (portal obrigatório só se houver mais de um par), mescla o refId do provedor, acrescenta payment-id e responde com HTTP 302 para a URL de pagamento com wallet= desse recebedor—não address=.',
			gatewayP2:
				'Obrigatórios: address (livro compacto), currency (minúsculas). portal (id do provedor) é obrigatório quando address lista vários provedores; opcional com um único par (se enviado, deve coincidir). Opcionais: lang, amount, dl, network (id da rede em decimal), fiat, donate, rc, swap, org (≤25 caracteres), item (≤40 caracteres), wh, data, photo, item-photo. portal, address e wh não são repassados ao app de pagamento.'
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
		generatorPage: {
			metaDescription:
				'Crie um formulário de pagamento HTML estático que envia ao CorePay /link com endereços de recebimento por provedor e seletor de provedor opcional quando há mais de um.',
			lead: 'Os mesmos parâmetros do gateway /link. Adicione pelo menos um endereço de recebimento por provedor e gere um trecho HTML+CSS estático (sem JavaScript). Com várias linhas há menu suspenso de provedores na ordem da lista; com uma linha, sem campo portal. Copie para o seu site.',
			paymentVia: 'Pagamento via',
			buttonPayment: 'Pagar',
			buttonDonation: 'Doar',
			buttonPayWithReceiving: 'com {currency}',
			fieldAddress: 'Endereços de recebimento',
			fieldAddressHint:
				'Cada linha associa um provedor ativo a uma carteira ou ID de cliente. A ordem define o menu e o padrão quando há vários provedores; uma única linha não precisa de portal no embed.',
			addressBookPickProvider: 'Provedor',
			addressBookReceiverPlaceholder: 'Carteira ou ID do cliente',
			addressBookReceiverColumn: 'Core ID / Carteira / ID do recebedor',
			addressBookProviderColumn: 'Provedor',
			addressBookAdd: 'Adicionar',
			addressBookMoveUp: 'Subir',
			addressBookMoveDown: 'Descer',
			addressBookDelete: 'Remover',
			addressBookEmpty: 'Nenhum endereço ainda—escolha o provedor, informe o recebedor e adicione.',
			sectionNetwork: 'Rede',
			fieldNetworkId: 'ID da rede',
			fieldNetworkIdHint:
				'ID de cadeia opcional em decimal (ex. 137 para Polygon).'
		}
	}
};

const ptBR: Translation = deepMergeDict(en as any, ptBRPartial as DeepPartial<Translation>);
export default ptBR;
