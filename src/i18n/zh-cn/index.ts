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
				'GET /link 会解析地址簿（providerId:收款方 成对出现）。只有一对时 portal 可选；多对时由 portal 选择提供商。重定向通过 address= 带上解析后的单一收款方 ID 及货币等字段，不会带上整段紧凑地址簿字符串。',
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
			lead: '使用这些密钥验证 Webhook HTTP 请求（X-Signature 头）上的分离 OpenPGP 签名。它们与该 CorePay 部署的签名身份一致。'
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
			previewOpenLinkAria: '在新标签页打开支付链接',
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
			requiredNote: '至少一行提供商地址。货币必填。',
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
				dataRequiresWh: 'Additional data (data) requires a webhook URL (wh).',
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
