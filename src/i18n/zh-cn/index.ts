import type { Translation } from '../i18n-types';
import type { DeepPartial } from '$lib/helpers/i18n';
import { deepMergeDict } from '$lib/helpers/i18n';
import en from '../en/index';

const zhCNPartial: DeepPartial<Translation> = {
	language: {
		name: "简体中文",
		fullName: "简体中文",
		descriptiveName: "中文 (简体)",
		code: "zh-cn",
		icon: "🇨🇳"
	},

	common: {
		account: "账户",
		loading: "加载中…",
		error: "错误",
		success: "成功",
		cancel: "取消",
		confirm: "确认",
		close: "关闭",
		back: "返回",
		menu: "菜单",
		next: "下一步",
		submit: "提交",
		save: "保存",
		edit: "编辑",
		delete: "删除",
		logout: "退出",
		online: "在线",
		offline: "离线",
		theme: {
			light: "浅色",
			dark: "深色",
			system: "系统"
		}
	},

	helpers: {
		coreIdValidation: {
			error: "请输入有效的 Core ID",
			enterpriseError: "企业网络地址不能用于支付",
			requiredError: "Core ID 为必填项"
		},
		wallet: {
			walletNotConfigured: "钱包未配置。",
			walletNotInstalled: "钱包未安装或未启用。",
			walletCannotConnect: "无法连接钱包。",
			walletConnected: "钱包已连接。",
			walletDisconnected: "钱包已断开连接。"
		}
	},

	navbar: {
		home: "首页",
		generator: "生成器",
		info: "信息",
		providers: "提供商",
		support: "支持",
		register: "注册",
		login: "登录",
		logout: "退出",
		connect: "连接",
		disconnect: "断开连接",
		profile: "个人资料",
		settings: "设置"
	},

	footer: {
		home: "首页",
		ecosystem: "生态系统",
		applications: "应用",
		developers: "开发者",
		contact: "联系",
		generator: "生成器",
		info: "信息",
		providers: "提供商",
		github: "GitHub",
		payto: "PayTo",
		support: "支持",
		coretalk: "CoreTalk",
		x: "X",
		termsOfService: "服务条款",
		privacyPolicy: "隐私政策",
		keyRegistry: "密钥注册表",
		copyright: "© Copyright 2025–{year} CorePay",
		poweredBy: "由 MOTA 提供技术支持"
	},

	modules: {
		support: {
			subjects: {
				providerListing: "提供商列表"
			}
		}
	},

	content: {
		homePage: {
			metaTitle: 'CorePay — 支付链接、嵌入与 API',
			metaDescription:
				'创建 /link 支付 URL 与静态 HTML 嵌入，浏览提供商，验证 Webhook 签名，阅读 CorePay 系统参考——₡ore 与合作伙伴集成。',
			heroTitle: 'CorePay',
			heroTagline: '面向 ₡ore 与合作支付商的支付链接、静态嵌入与 API。',
			heroLead:
				'通过 GET /link 将付款人导向已配置应用，从生成器复制无 JS 的 HTML 表单，并验证 OpenPGP 签名的 Webhook。集成、密钥与文档尽在一站。',
			ctaBuildEmbed: '创建支付嵌入',
			ctaSystemInfo: '系统信息',
			ctaProviders: '提供商',
			ctaSupport: '支持',
			ctaKeyRegistry: '密钥注册表',
			topicsTitle: '您可在此完成的事项',
			topicGatewayTitle: '支付链接网关',
			topicGatewayBody:
				'GET /link 会解析地址簿（providerId:收款方 成对出现）。只有一对时 portal 可选；多对时由 portal 选择提供商。重定向仅通过 wallet= 带上该收款方及货币等字段，不会带上整本原始地址簿。',
			topicGeneratorTitle: '支付嵌入生成器',
			topicGeneratorBody:
				'生成向本站 /link 发起 GET 的纯 HTML+CSS 表单（无 JavaScript），字段与网关一致。多行收款地址会带提供商选择器；单行则不带。',
			topicApiTitle: 'REST API',
			topicApiBody:
				'GET /api/v1/providers 获取活跃集成；GET health 与 ping 用于运维；启用时 POST /api/v1/data 将签名 JSON 转发至提供商 dataUrl 主机上的 HTTPS 端点。',
			topicWebhooksTitle: '签名 Webhook',
			topicWebhooksBody:
				'负载为键已排序的压缩 JSON。使用密钥注册表中公布的公钥验证 X-Signature 中的分离 OpenPGP 签名——与 coreport 式部署相同。',
			topicKeysTitle: '密钥注册表',
			topicKeysBody:
				'OpenPGP 公钥及相关资料，供审计方与集成方验证本 CorePay 实例发出的 Webhook 签名。',
			topicProvidersTitle: '提供商目录',
			topicProvidersBody:
				'浏览支持的交易所与应用、出站 URL 与状态。您自有 UI 的 JSON 列表来自提供商 API。',
			multiProviderTitle: '多提供商支持',
			multiProviderBody:
				'原生支持多个支付提供商。用户通过下拉选择支付渠道——在可分享的 /link 链接、生成器输出的静态 HTML 嵌入，或通过提供商 API 在您自己的结账流程中。每一行将提供商与收款钱包或客户 ID 绑定，以保持重定向、引荐与 Webhook 一致。',
			ctaProviderList: '提供商列表',
			ctaBecomeProvider: '成为提供商',
			integrationCtaTitle: '开始收款',
			integrationCtaBody:
				'准备在网站上收款？打开嵌入生成器，按提供商添加收款地址，设置货币与选项，然后复制静态 HTML 表单即可开始集成。',
			integrationCtaGenerateNow: '立即生成'
		},
		infoPage: {
			metaTitle: '系统信息 — CorePay',
			metaDescription:
				'CorePay 开发者参考：支付链接网关、REST API、Webhook、OpenPGP 签名、提供商数据转发、密钥注册表、提供商与支持。',
			title: '系统信息',
			lead: '本部署的技术概览——公开路由、HTTP API、Webhook 如何签名，以及密钥与支持的入口。',
			toc: '本页目录',
			navOverview: '概览',
			navStack: '技术栈',
			navPublicPages: '公开页面',
			navLink: '支付链接 (/link)',
			navGenerator: '嵌入生成器',
			navApi: 'REST API',
			navWebhooks: 'Webhook 与签名',
			navDataApi: '提供商数据转发',
			navKeys: '密钥注册表',
			navProviders: '提供商',
			navSupport: '支持',
			navEnv: '环境变量',
			overviewTitle: '概览',
			overviewP1:
				'CorePay 是一个 SvelteKit 站点，将付款人导向已配置的提供商（交易所及类似集成），可选通过签名 Webhook 通知您的服务器，并提供用于列表与服务器间转发的小型 JSON API。',
			overviewP2:
				'集成方通常会构建指向 GET /link 的链接或表单，使用 GET /api/v1/providers 填充 UI 列表，并使用已公布的 OpenPGP 公钥验证 Webhook 正文。',
			stackTitle: '技术栈与配置',
			stackP1:
				'应用使用 MOTA ĐApp 技术栈（SvelteKit）。语言与导航来自站点配置（例如 vite-plugin-config）；支付提供商定义在 src/data/providers.ts（id、URL、可选 dataUrl、refId、暂停、过期）。',
			stackP2:
				'支付链接处理位于 src/lib/server/link；Webhook 签名与投递在 /link 与 POST /api/v1/data 之间共享。',
			publicPagesTitle: '公开页面',
			publicPagesIntro:
				'面向用户的路由对非默认语言使用可选的 [[lang]] 前缀（默认语言省略前缀）。/link 与 /api/v1/… 等技术端点不在语言段之下。',
			tableColPath: '路径',
			tableColDesc: '说明',
			descPathHome: '落地页与站点入口。',
			descPathGenerator: '面向 GET /link 的静态 HTML 支付表单构建器。',
			descPathInfo: '本技术文档页面。',
			descPathProviders: '可读的提供商与集成目录。',
			descPathSupport: '支持请求与可选 AI 助手。',
			descPathKeys: '已发布验证密钥索引。',
			descPathKeysGpg: '用于验证 Webhook 签名的 OpenPGP 公钥。',
			descPathKeysOric: '其他密钥类型列表（若已配置）。',
			descPathLink:
				'服务端支付链接网关（查询字符串 API、302 重定向）。无语言前缀。',
			gatewayTitle: '支付链接网关 — GET /link',
			gatewayP1:
				'校验查询参数，将 address 解析为 providerId:收款方 对，解析所选提供商对应的钱包（仅当有多对时才必须提供 portal），在已配置时合并提供商 refId，追加 payment-id，并以 HTTP 302 跳转到支付 URL，且 wallet= 设为该收款方—而非 address=。',
			gatewayP2:
				'必填：address（紧凑地址簿）、network（小写网络 id）。portal（提供商 ID）在 address 列出多个提供商时必填；仅一对时可选（若传入则必须匹配）。可选：lang、currency（小写；不填则支付应用使用该网络的原生资产）、amount、dl、chain（十进制链 ID）、fiat、donate、rc、swap、org（≤25 字符）、item（≤40 字符）、wh、data、photo、item-photo。portal、address、wh 不会转发给支付应用。',
			gatewayDl:
				'dl：值 ≤400 视为自此刻起的分钟数；更大值为 Unix 截止时间（<1e12 为秒，否则为毫秒）。已过期的截止时间将被拒绝。',
			generatorTitle: '支付嵌入生成器',
			generatorP1:
				'/generator 页面生成静态 HTML 表单（无 JavaScript），action 为本站 /link URL。参数与网关一致：network 必填；currency 与 chain 可选（不填 currency 则使用该网络原生资产）；上线时请在生产片段中使用生产源站。',
			apiTitle: 'REST API — /api/v1/…',
			apiP1:
				'JSON 响应。支持 OPTIONS；响应含 CORS 头（如 Access-Control-Allow-Origin: *）与 X-APP-Version。若部署使用不同 API 路径，请相应调整版本段。',
			apiLiProviders:
				'GET /api/v1/providers — JSON 对象含 providers 数组（id、title、url、icon），每项对应一个活跃提供商（未暂停、未过期）。',
			apiLiData:
				'POST /api/v1/data — 请求体为 JSON 对象；wh（HTTPS URL，必填）的主机名须与某活跃提供商的 dataUrl 一致。wh 会被移除；其余为规范化 JSON，签名后带 X-Signature POST 至 wh。正文最大 64 KiB。响应：安排投递后返回 ok 为 true 的 JSON（重试：立即、+10 秒、+60 秒）。',
			apiLiHealth:
				'GET /api/v1/health — 含 status、timestamp、environment、version 的 JSON，用于可用性检查。',
			apiLiPing:
				'GET /api/v1/ping — 含 status、message、timestamp 的简单 JSON。',
			apiLiSupportAi:
				'POST /api/v1/support/ai — 仅限本站：与配置的站点 URL 同源；需要 support.ai 模块及服务器端 AI_API_KEY / AI_API_URL。JSON 正文：subject、question、可选 coreId（需要时校验）。',
			webhooksTitle: 'Webhook 与 X-Signature',
			webhooksP1:
				'使用 wh 调用 /link 时，服务器在重定向成功后向该 URL POST 规范化 JSON，Content-Type 为 application/json。正文含 paymentId、provider、status ok 与 ISO 时间戳（见下方示例）。',
			webhooksP2:
				'X-Signature 头为针对正文精确 UTF-8 字节的 Base64 分离 OpenPGP 签名（规范化 JSON 规则相同：每层键排序、省略 undefined）。签名密钥：PRIVATE_WEBHOOK_GPG_PRIVATE_KEY 及可选 PRIVATE_WEBHOOK_GPG_PRIVATE_KEY_PASSPHRASE（与 coreport 一致）。',
			webhooksP3:
				'最多三次投递（立即、10 秒后、60 秒后）。使用 /keys（GPG）下列出的公钥验证签名。',
			dataApiTitle: '提供商数据转发 — POST /api/v1/data',
			dataApiP1:
				'允许后端将任意 JSON（对象）发送到与 dataUrl 匹配的提供商主机上的 HTTPS 端点。wh 在签名前移除；签名负载永不包含 wh。主机名须完全匹配（不可通过子域绕过）。',
			dataApiP2:
				'若 wh 缺失、无效或非 HTTPS，处理程序在签名前返回 400 并记录错误。未配置签名时：503 且不发送。',
			keyRegistryTitle: '密钥注册表 — /keys',
			keyRegistryP1:
				'密钥页面列出公开验证材料——用于 Webhook 签名的 OpenPGP 密钥（GPG）及其他类型。用于验证本部署收到的 Webhook HTTP 请求上的 X-Signature。',
			providersTitle: '提供商 — /providers',
			providersP1:
				'提供商页面列出 src/data/providers.ts 中的集成，并对暂停或过期条目显示状态徽标。GET /api/v1/providers 以 JSON 返回相同的活跃子集供应用使用。',
			supportTitle: '支持 — /support',
			supportP1:
				'支持页面可根据模块配置提供 AI 回答与/或邮件工单（见站点配置中的 modules.support）。支持 AI API 限制为按配置的同源浏览器使用。',
			envTitle: '服务器环境（参考）',
			envP1:
				'本项目常见的私有环境变量：',
			envLiWebhookKey:
				'PRIVATE_WEBHOOK_GPG_PRIVATE_KEY — 用于签署 Webhook 正文的 OpenPGP 私钥（armored）。',
			envLiWebhookPass:
				'PRIVATE_WEBHOOK_GPG_PRIVATE_KEY_PASSPHRASE — 该密钥的可选口令。',
			envLiAiKey: 'AI_API_KEY、AI_API_URL — 在启用并配置 POST /api/v1/support/ai 时使用。',
			envP2:
				'可设置 PUBLIC_* 公共变量用于构建时配置（如 PUBLIC_SITE_URL）。具体取决于托管与已启用的功能。',
			versionNote:
				'API 响应可包含 X-APP-Version 头（来自构建时 VITE_APP_VERSION）。',
			deployNote:
				'集成时请用生产 URL 替换示例源站与路径。'
		},
		providersPage: {
			metaTitle: '提供商 — CorePay',
			metaDescription: 'CorePay 支持的全部提供商与集成。',
			title: '提供商',
			lead: 'CorePay 支持的全部提供商与集成——支付以及将 CorePay 接入您的服务。',
			listAriaLabel: '提供商列表',
			ctaTitle: '成为 CorePay 提供商',
			ctaText:
				'尚未收录？我们在持续扩展生态。请联系我们，我们将审核您的提供商申请。',
			ctaButton: '申请成为提供商',
			badgeSuspended: '已暂停',
			badgeExpired: '已过期',
			providers: {
				ping: {
					description: '🇨🇭 总部位于瑞士的混合交易所，支持加密货币与传统支付方式。'
				}
			}
		},
		supportPage: {
			metaTitle: '支持 — CorePay',
			metaDescription: '获取 CorePay 帮助—向 AI 提问或通过邮件提交支持请求。'
		},
		keysPage: {
			metaTitle: '密钥注册表 — CorePay',
			metaDescription:
				'用于验证 CorePay Webhook 签名（X-Signature）及其他签名负载的公开 OpenPGP 密钥。',
			lead: '使用这些密钥验证 Webhook HTTP 请求（X-Signature 头）上的分离 OpenPGP 签名。它们对应该 CorePay 部署上配置的签名材料（见 README：PRIVATE_WEBHOOK_GPG_PRIVATE_KEY）。'
		},
		generatorPage: {
			metaTitle: '支付嵌入 — CorePay',
			metaDescription:
				'构建提交到 CorePay /link 的静态 HTML 支付表单，支持按提供商填写收款地址；列出多个提供商时可带提供商选择器。',
			title: '支付嵌入生成器',
			lead: '参数与 /link 网关相同。至少添加一行提供商收款地址，然后生成纯 HTML+CSS 片段（无 JavaScript）。多行时按列表顺序出现提供商下拉框；单行则不含 portal 字段。复制到您的站点即可。',
			noProviders: '当前没有活跃提供商。已暂停或已过期的条目已排除。',
			sectionEmbed: '嵌入设置',
			fieldLanguage: '语言',
			sectionForm: '参数',
			sectionPreview: '预览',
			sectionSnippet: '嵌入代码',
			generate: '生成 HTML',
			copy: '复制 HTML',
			copied: '已复制',
			copyFailed: '无法复制到剪贴板。',
			brandName: 'CorePay',
			paymentVia: '支付渠道',
			buttonPayment: '支付',
			buttonDonation: '捐赠',
			buttonPayWithReceiving: '以{currency}收款',
			fieldAddress: '收款地址',
			fieldAddressHint:
				'每一行将活跃提供商与收款钱包或客户 ID 关联。可调整行序以设置多提供商时的下拉顺序；单行嵌入无需 portal。',
			addressBookPickProvider: '提供商',
			addressBookReceiverPlaceholder: '钱包或客户 ID',
			addressBookReceiverColumn: 'Core ID / 收款钱包 / ID',
			addressBookProviderColumn: '提供商',
			addressBookAdd: '添加',
			addressBookMoveUp: '上移',
			addressBookMoveDown: '下移',
			addressBookDelete: '移除',
			addressBookEmpty: '尚无地址—请选择提供商、填写收款方后添加。',
			fieldCurrency: '货币',
			fieldNetwork: '网络',
			fieldNetworkOtherOption: '其他…',
			fieldNetworkCustomPlaceholder: '输入币种代码，例如 btc',
			networkBackToPresets: '返回网络列表',
			sectionChain: '链',
			fieldChainId: '链 ID',
			fieldChainIdHint: '可选十进制链 ID。',
			fieldAmount: '金额',
			fieldDl: '截止时间',
			fieldDlHint:
				'≤400 表示自支付起计的分钟数；更大值为 Unix 时间戳（<1e12 为秒，否则为毫秒）。',
			fieldFiat: '法币报价',
			fieldDonate: '捐赠',
			fieldRc: '周期性',
			fieldRcHint: '留空数字表示每个周期重复（例如每日）。',
			rcPeriodNone: '无',
			rcPeriodDay: '日',
			rcPeriodMonth: '月',
			rcPeriodWeek: '周',
			rcPeriodYear: '年',
			fieldSwap: '兑换（交付货币）',
			fieldOrg: '机构（≤25 字符）',
			fieldItem: '商品/用途（≤40 字符）',
			fieldDataJson: '附加数据（JSON 对象，规范化 ≤250 字符）',
			fieldPhoto: '商户图片 URL',
			fieldItemPhoto: '商品图片 URL',
			fieldWh: 'Webhook URL',
			fieldWhHintBefore:
				'每次投递均使用 OpenPGP 签名（HTTP 头 X-Signature）。请使用',
			fieldWhHintAfter: '中的公钥验证负载。',
			optionalLegend: '可选字段',
			sectionAdvancedSettings: '高级设置',
			requiredNote: '至少一行提供商地址。网络必填；货币可选（不填则支付应用使用该网络的原生资产）。',
			snippetEmpty: '运行「生成 HTML」以生成嵌入代码。',
			embedNote:
				'表单提交到本站的 /link URL（从您生成时所在页面解析的绝对 URL）。上线时请用生产域名替换源站。',
			validation: {
				addressBookMin: '请至少添加一个提供商和一条收款地址。',
				providerRequired: '必须选择提供商。',
				providerIdNoColon: '提供商 ID 不能包含「:」。',
				receiverRequired: '收款钱包或客户 ID 不能为空。',
				receiverNoComma: '收款方不能包含逗号（每个提供商一行）。',
				currencyRequired: '必须填写货币。',
				currencyInvalid: '货币代码无效。',
				networkRequired: '必须填写网络。',
				amountInvalid: '金额须为小数（如 3.14）。',
				chainInvalid: '链 ID 只能为十进制数字。',
				rcInvalid: '周期性格式无效（如 y、m、3d、2w）。',
				orgTooLong: '机构名称最多 25 个字符。',
				itemTooLong: '商品/用途最多 40 个字符。',
				dlInvalid: 'dl（截止时间）值无效。',
				dlPast: '该 dl 截止时间已在过去。',
				dataJsonInvalid: '附加数据必须是有效的 JSON。',
				dataJsonNotObject: '附加数据必须是 JSON 对象（不能是数组）。',
				dataJsonTooLong: '规范化 JSON 后附加数据超过 {max} 个字符。',
				photoUrlScheme: '商户图片 URL 须为 https、ipfs 或 localhost 上的 http。',
				photoUrlInvalid: '商户图片 URL 无效。',
				itemPhotoUrlScheme: '商品图片 URL 须为 https、ipfs 或 localhost 上的 http。',
				itemPhotoUrlInvalid: '商品图片 URL 无效。',
				webhookUrlScheme: 'Webhook URL 须为 https、ipfs 或 localhost 上的 http。',
				webhookUrlInvalid: 'Webhook URL 无效。',
				addressBookTooLong: '收款地址串超过 {max} 个字符。',
				providerUnknown: '未知或未启用的提供商。',
				providerDuplicate: '每个提供商只能出现一次。'
			}
		}
	}
};

const zhCN: Translation = deepMergeDict(en as any, zhCNPartial as DeepPartial<Translation>);
export default zhCN;
