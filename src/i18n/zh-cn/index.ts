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
		providers: "支付合作商",
		support: "帮助中心",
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
		contact: "联系方式",
		generator: "生成器",
		info: "信息",
		providers: "支付合作商列表",
		github: "GitHub",
		payto: "PayTo",
		support: "帮助中心",
		coretalk: "CoreTalk",
		x: "X",
		termsOfService: "服务条款",
		privacyPolicy: "隐私政策",
		keyRegistry: "注册密钥",
		copyright: "© Copyright 2025–{year} CorePay",
		poweredBy: "由 MOTA 提供技术支持"
	},

	modules: {
		support: {
			title: '帮助中心',
			supportType: '咨询类目',
			askAI: '询问 AI',
			createTicket: '创建咨询',
			subject: '咨询类目',
			question: '问题',
			coreId: 'Core ID',
			followUpQuestion: '追问',
			askYourQuestion: '请输入你的问题…',
			send: '发送',
			processing: '处理中…',
			sendTicketByEmail: '通过邮件发送咨询',
			aiResponse: 'AI 回复',
			errors: {
				pleaseEnterYourQuestion: '请输入你的问题',
				aiServiceNotAvailable: 'AI 服务不可用',
				supportEmailNotConfigured: '帮助中心邮箱未配置',
				anErrorOccurredWhileAskingAI: '询问 AI 时发生错误',
				failedToGetAIResponse: '无法获取 AI 回复',
				supportIsNotAvailable: '帮助中心不可用',
				coreIdError: '请输入有效的 Core ID'
			},
			subjects: {
				general: '通用咨询',
				account: '账户咨询',
				technical: '技术问题',
				providerListing: '支付合作商列表',
				other: '其他类目'
			}
		},
		keyRegistry: {
			keyRegistry: '密钥注册表',
			welcome: '欢迎使用密钥注册表。你可以在这里查看我们服务使用的所有密钥类型。',
			keyTypes: '密钥类型',
			keyTypeRegistry: '{key} 密钥注册表',
			welcomeTypeRegistry: '{key} 密钥注册表。你可以在这里查看我们服务中使用的所有密钥。',
			keyTypeInfo: '密钥类型',
			publicKeyFor: '{keyName} 的公钥',
			keyId: '密钥 ID：{keyId}',
			copyKey: '复制密钥',
			downloadKey: '下载 {keyName}',
			viewOnKeyServer: '在密钥服务器上查看',
			copiedToClipboard: '密钥已复制到剪贴板',
			failedToCopy: '无法复制密钥',
			backToList: '返回列表'
		}},

	content: {
		homePage: {
			metaTitle: 'CorePay — 去中心化全球支付链接',
			metaDescription:
				'一键创建支付链接和静态 HTML 嵌入，支持去中心化全球支付。',
			heroTitle: 'CorePay',
			heroTagline: '打造全球化分布式支付通道，支持任意网站一键嵌入固定支付组件。',
			heroLead:
				'一键制作支付链接，拷贝无 JS 嵌入代码，支持全球多家支付服务商收款。',
			ctaBuildEmbed: '创建支付嵌入',
			ctaSystemInfo: '系统信息',
			ctaProviders: '支付合作商',
			ctaSupport: '帮助中心',
			ctaKeyRegistry: '回调验签密钥',
			topicsTitle: '您可在此完成的事项',
			topicGatewayTitle: '支付链接网关',
			topicGatewayBody:
				'接口 GET /link 会解析地址簿（格式：支付渠道 ID: 收款方 ID）。仅单条记录时，门户 / 支付渠道参数为选填；存在多条记录时，需通过门户或支付渠道指定实际收款渠道。跳转链接将单独携带收款方 ID、币种及其他参数（参数名：address=），不使用地址簿压缩串。门户、支付渠道这两个参数不会随请求转发。',
			topicGeneratorTitle: '支付嵌入生成器',
			topicGeneratorBody:
				'生成纯 HTML+CSS 表单（无 JavaScript），提交目标为当前站点的 /link 接口，字段与支付网关保持一致。配置多个收款地址行将展示支付渠道选择器，仅配置单行地址时不展示。',
			topicApiTitle: 'REST 接口',
			topicApiBody:
				'GET /api/v1/providers：查询当前可用的支付合作渠道；health、ping 接口：服务状态巡检（运维使用）；POST /api/v1/data：由支付渠道后端发起请求，系统会根据创建链接时绑定的支付单号，向预设回调地址推送已签名数据。',
			topicWebhooksTitle: '签名回调通知',
			topicWebhooksBody:
				'商户可在创建支付链接时配置回调地址。当向接口提交支付数据后，平台会推送精简标准 JSON 报文，并携带基于 EdDSA 算法的签名信息。你可通过公开密钥文件 /.well-known/jwks.json 校验签名合法性。',
			topicKeysTitle: '回调验签密钥',
			topicKeysBody:
				'平台对外回调的签名，统一使用 Ed25519 算法公钥，密钥以 JWKS 格式存放于 /.well-known/jwks.json，可供对接、审计使用。',
			topicProvidersTitle: '支付合作商名录',
			topicProvidersBody:
				'在此查看全部合作渠道、对外访问地址与运行状态。若需在自有系统展示渠道列表，可调用渠道接口获取 JSON 格式列表数据。',
			multiProviderTitle: '多渠道接入支付合作服务',
			multiProviderBody:
				'系统原生支持多家支付合作商。用户可通过下拉框选择付款渠道，该选择功能适用于分享型支付链接、生成器输出的静态嵌入页面，以及基于渠道接口搭建的自研收银台。每条配置将支付渠道与收款钱包 / 客户端标识一一绑定，确保页面跳转、引流分发、回调数据全程统一。',
			ctaProviderList: '支付合作商列表',
			ctaBecomeProvider: '入驻我们',
			integrationCtaTitle: '开启收款服务',
			integrationCtaBody:
				'准备好在你的网站上收款了吗？打开嵌入代码生成器，按支付渠道填写收款地址、设置结算币种，复制静态 HTML 表单，即可快速完成对接。',
			integrationCtaGenerateNow: '立即生成'
		},

		infoPage: {
			metaTitle: '系统信息 — CorePay',
			metaDescription:
				'CorePay 开发者参考：支付合作商要求、支付合作商数据转发、支付嵌入生成器、签名回调通知、JOSE（EdDSA）验签与 REST 接口。',
			title: '系统信息',
			lead: '本部署的技术概览——支付合作商要求、服务器间数据转发、嵌入生成器、回调签名与 JSON 接口。',
			toc: '本页目录',
			navOverview: '概览',
			navStack: '技术栈',
			navGenerator: '嵌入生成器',
			navLinkParams: '支付链接参数',
			navApi: 'REST API',
			navWebhooks: '回调与签名',
			navDataApi: '支付合作商数据转发',
			navProviderRequirements: '支付合作商要求',
			overviewTitle: '概览',
			overviewP1:
				'CorePay 是一个 SvelteKit 站点，将付款人导向已配置的支付合作商（交易所及类似集成），可选通过签名回调通知您的服务器，并提供用于列表与服务器间转发的小型 JSON API。',
			overviewP2:
				'集成方通常会构建指向 GET /link 的链接或表单，使用 GET /api/v1/providers 填充 UI 列表，并使用已公布的 OpenPGP 公钥验证回调正文。',
			stackTitle: '技术栈与配置',
			stackP1:
				'应用使用 MOTA ĐApp 技术栈（SvelteKit）。语言与导航来自站点配置（例如 vite-plugin-config）；支付合作商定义在 src/data/providers.ts（id、URL、可选 dataUrl、refCode、可选 remapKeys、暂停、过期）。',
			stackP2:
				'支付链接处理位于 src/lib/server/link；回调签名与投递在 /link 与 POST /api/v1/data 之间共享。',
			tableColRequirement: '要求',
			tableColDesc: '说明',
			generatorTitle: '支付嵌入生成器',
			generatorP1:
				'/generator 页面生成静态 HTML 表单（无 JavaScript），action 为本站 /link URL。字段规则与支付链接网关一致（货币必填）。上线时请在生产片段中使用生产源站。',
			linkParamsTitle: "支付链接构成（GET /link）",
			linkParamsIntro1:
				"这是经过整理的支付链接流程：CorePay 会规范化您的参数，并将付款人直接导向支付合作商的支付应用。它与该支付合作商自有的商户或营销链接不是同一产品。",
			linkParamsIntro2:
				"在您的 CorePay 源站调用 GET /link。网关校验查询串、解析支付合作商与收款人，然后以 HTTP 302 响应到支付合作商配置的支付 URL（providers.ts 中的 paymentUrl 或 url）。若设置了 wh，CorePay 会校验 wh 与可选的 data，将其以新的 payment-id 为键存入 D1，且绝不会把 wh 或 data 放在重定向 URL 上。",
			linkParamsIntro3:
				"嵌入生成器使用第一张表的参数名。橙色预览会在新标签页打开当前值。紧凑地址簿（以及多支付合作商嵌入时的内部 portal 选择器）仅存在于对 CorePay 的请求中。在 GET /link 上可将 provider 作为 portal 的同义词；二者均不会发往支付应用。在支付合作商 URL 上，address 表示单个收款人 ID（已解析的收款人）—而不是逗号分隔的整本地址簿。",
			linkParamsInboundTitle: "CorePay 的 GET /link 请求参数",
			linkTableColParameter: "参数",
			linkTableColReq: "必填 / 可选",
			linkTableColDesc: "说明",
			linkReqBadgeRequired: "必填",
			linkReqBadgeOptional: "可选",
			linkParamDescAddress:
				"仅在 GET /link 上必填：逗号分隔的紧凑地址簿，格式为 providerId:receiver。CorePay 将其解析为单一支付合作商与单一收款人 ID。重定向时该 ID 作为单个 address= 查询值发送（不是整段簿字符串）。每个支付合作商 ID 须在本站注册且为激活状态。",
			linkParamDescCurrency:
				"收款资产代码（由服务器转为小写）。仅允许字母、数字、「.」「_」「-」。",
			linkParamDescPortal:
				"当 <code>address</code> 列出多对 <code>providerId:receiver</code> 时必填：该支付合作商 ID 用于选择收款人行。仅一对时可选（若出现则须与该 ID 一致）。仅 CorePay 使用；不包含在重定向中。",
			linkParamDescProvider:
				"<code>portal</code> 的同义词（规则相同）。每次请求只发送 <code>portal</code> 或 <code>provider</code> 之一。仅 CorePay；绝不会转发到支付应用。",
			linkParamDescLang:
				"界面 / 支付应用语言；须为本站启用的区域设置。省略则默认为 en。",
			linkParamDescAmount:
				"可选的正小数金额，会转发给支付应用。",
			linkParamDescDigitize:
				"可选。为 <code>true</code>、<code>1</code> 或 <code>yes</code> 时，会作为 <code>digitize=true</code> 转发，以便在对应法币不可用时支付合作商可提供数字化替代（USDX、USDC、RUBX 等）。优先级由支付合作商或用户设置决定。为 <code>false</code>、<code>0</code>、<code>no</code> 或省略时不发送该参数—支付合作商将未发送视为 false。",
			linkParamDescDonate:
				"若支付合作商支持，可发送 donate=1 表示捐赠流程。",
			linkParamDescRc:
				"可选的循环模式（如 d、m、3d、2w），由网关校验。",
			linkParamDescFiat:
				"可选的法币报价代码（转发时转为小写）。",
			linkParamDescDl:
				"可选截止时间：值 ≤400 视为从现在起的分钟数；更大值为 Unix 时间（若 &lt;1e12 则为秒，否则为毫秒）。过期会被拒绝。",
			linkParamDescSwap:
				"可选的「实际交付币种」提示，供支付应用使用。",
			linkParamDescOrg:
				"可选机构名称标签，最多 25 个 Unicode 字符。",
			linkParamDescItem:
				"可选商品或用途标签，最多 40 个 Unicode 字符。",
			linkParamDescPhoto:
				"可选商户图片 URL（https、ipfs 或 localhost 上的 http）。若应用仅接受 https，请将 <code>ipfs://</code> 换为网关 <code>https://ipf.sk/</code> 并保持相同路径布局（例如 <code>ipfs://bafy…/file</code> → <code>https://ipf.sk/ipfs/bafy…/file</code>）。",
			linkParamDescItemPhoto:
				"可选商品图片 URL（与 photo 相同 URL 规则），需要 https 时需将 <code>ipfs://</code> 改写为 <code>https://ipf.sk/</code>。",
			linkParamDescWh:
				"可选回调（仅限 https）。若设置，CorePay 会校验它，与生成的 payment-id 一并存入 D1，且不会附加到支付合作商重定向。待您的后端向 /api/v1/data POST 支付详情后再投递。",
			linkParamDescData:
				"可选 JSON 对象（URL 编码）；仅当设置了 wh 时允许。存储前会规范化（键排序、压缩）。不会出现在支付合作商支付 URL 上。若存在，则在发出的回调中成为 <code>customData</code>。",
			linkParamsOutboundTitle: "最终支付合作商支付 URL 会收到什么",
			linkParamsOutboundIntro:
				"浏览器跟随重定向进入支付合作商真实的支付入口—付款人在此完成转账。CorePay 发送 address=（已解析收款人 ID）、currency=（小写）和 payment-id（每次重定向新生成）。providers.ts 若设置 refCode 则包含 ref-code。解析后的界面语言非英语时包含 lang=；英语则省略。下方各可选行仅在 GET /link 上存在且有效时发送。data 与 wh 绝不会发给支付合作商。紧凑地址簿、portal 与 provider 不会出现在此 URL。",
			linkParamsOutboundRemapNote:
				"providers.ts 中可按支付合作商配置可选的 remapKeys，为该支付合作商支付应用重命名默认查询键（如 ref-code → affiliate、payment-id → txn、amount → amt）。映射中的键是 CorePay 的规范名；未列出的键保持默认。表中每个可选转发参数同样适用。",
			linkOutDescAddress:
				"单一收款人 ID：您簿中为所选支付合作商对应的收款人（该行 providerId: 后的值）。名称 address 与 GET /link 一致，但此处为单个 ID，而非逗号分隔整簿。支付应用从 address 查询参数读取。",
			linkOutDescCurrency: "请求中的币种（小写）。",
			linkOutDescLang:
				"支付语言为英语（默认）时省略。解析为非英语且本站启用的区域设置时，以 lang= 形式出现。",
			linkOutDescRefCode:
				"当 providers.ts 为本支付合作商设置了 refCode 时可选；以 ref-code 发送，除非 remapKeys 改名。",
			linkOutDescPaymentId:
				"必填。CorePay 为本重定向生成：无连字符的 UUID v4、小写十六进制（如 a1b2c3d4e5f6789012345678abcdef）。用于回调与对账；remapKeys 可重命名查询键。",
			linkOutDescAmount:
				"可选。在 GET /link 上发送且有效时包含：正小数金额。remapKeys 可重命名查询键。",
			linkOutDescDigitize:
				"可选。仅当 GET /link 发送为真的 <code>digitize</code>（<code>true</code>、<code>1</code> 或 <code>yes</code>）时包含；值为 <code>true</code>。在网关上为 false 或缺省时省略。remapKeys 可重命名查询键。",
			linkOutDescDl:
				"可选。在 GET /link 上发送且有效时包含：截止时间（≤400 = 从现在起的分钟；更大为 Unix 秒若 &lt;1e12，否则毫秒）。过期由网关拒绝。",
			linkOutDescFiat:
				"可选。在 GET /link 上发送时包含；出站 URL 上值为小写。",
			linkOutDescDonate:
				"可选。GET /link 上 donate=1 或 true 时包含。",
			linkOutDescRc:
				"可选。在 GET /link 上发送且循环模式有效时包含（如 d、m、3d、2w），小写。",
			linkOutDescSwap:
				"可选。在 GET /link 上发送时包含（给支付应用的交付币种提示）。",
			linkOutDescOrg:
				"可选。在 GET /link 上发送且有效时包含：机构标签，最多 25 个 Unicode 字符。",
			linkOutDescItem:
				"可选。在 GET /link 上发送且有效时包含：商品或用途标签，最多 40 个 Unicode 字符。",
			linkOutDescPhoto:
				"可选。在 GET /link 上发送且有效时包含：商户图片 URL（https、ipfs 或 localhost 上的 http）。若界面仅 https，请将 <code>ipfs://</code> 写为 <code>https://ipf.sk/</code> 并保持等价路径（例如经 <code>/ipfs/…</code>）。",
			linkOutDescItemPhoto:
				"可选。在 GET /link 上发送且有效时包含：商品图片 URL（与 photo 规则相同），需要时含 <code>ipfs://</code> → <code>https://ipf.sk/</code>。",
			linkExampleInboundTitle: "GET /link 示例（CorePay 网关）",
			linkExampleInboundNote:
				"请求先到达您的 CorePay 部署，随后付款人被重定向到支付合作商自有主机与路径。",
			linkExampleOutboundTitle: "支付合作商侧 URL 示例（说明用）",
			linkParamsProviderCustomizationNote:
				"付款人浏览器在终端支付合作商加载此 URL。若您依赖其他支付链接布局，或支付合作商文档仅为固定格式，请联系我们定制。",
			apiTitle: 'REST API — /api/v1/…',
			apiP1:
				'JSON 响应。支持 OPTIONS；响应含 CORS 头（如 Access-Control-Allow-Origin: *）与 X-APP-Version。若部署使用不同 API 路径，请相应调整版本段。',
			apiLiProviders:
				'GET /api/v1/providers — JSON 对象含 providers 数组（id、title、url、icon），每项对应一个活跃支付合作商（未暂停、未过期）。',
			apiLiData:
				'POST /api/v1/data — 支付合作商后端上报支付：严格 JSON，必填 paymentId、amount、currency、status（sent 或 completed）、addressTo、addressFrom，可选布尔 <code>swap</code>。CorePay 在 D1 查找 payment-id；若无记录，HTTP 200 且 JSON 正文 {{ "status": "ok", "wh": "notFound" }}。若有，构建规范化 JSON（外加链接中的可选 <code>customData</code>）、签名、向已存 wh 带 X-Signature POST，最多重试三次，然后 HTTP 200 且 {{ "status": "ok", "wh": "found", "delivered": &lt;boolean&gt; }}。正文最大 64 KiB。',
			apiLiHealth:
				'GET /api/v1/health — 含 status、timestamp、environment、version 的 JSON，用于可用性检查。',
			apiLiPing:
				'GET /api/v1/ping — 含 status、message、timestamp 的简单 JSON。',
			webhooksTitle: '回调与 X-Signature',
			webhooksP1:
				'付款人使用带 wh 的 GET /link 打开页面时，CorePay 将回调与可选数据以生成的 payment-id 为键存入 D1，然后将浏览器重定向到支付合作商。重定向瞬间不会向您的服务器 POST。',
			webhooksP2:
				'支付合作商后端使用下表必填键调用 <code>POST /api/v1/data</code>，并可附加可选布尔 <code>swap</code>—未知键返回 400。CorePay 将其与链接中的可选 <code>customData</code> 合并，对完整对象规范化（键排序、压缩）、签名，并以 <code>Content-Type: application/json</code> <code>POST</code> 到已登记的 <code>wh</code>。',
			webhooksTableTitle: 'POST 到您回调的 JSON 正文',
			webhooksTableColKey: 'JSON 键',
			webhooksBodyDescPaymentId:
				'与支付链接上 <code>payment-id</code> 相同：无连字符 UUID v4，32 位小写十六进制。用于对账。',
			webhooksBodyDescAmount:
				'小数字符串（如 <code>\"100\"</code> 或 <code>\"3.14\"</code>）或 JSON 数字；发出正文规范为小数字符串。若 <code>swap</code> 为 <code>true</code>，则为交换后实际交付币种下的金额。',
			webhooksBodyDescCurrency:
				'资产代码；由 CorePay 转为小写。仅字母、数字、「.」「_」「-」。若 <code>swap</code> 为 <code>true</code>，则为支付合作商交换后实际交付的资产。',
			webhooksBodyDescSwap:
				'来自支付合作商 <code>POST /api/v1/data</code> 的可选布尔。 <code>true</code> 表示支付合作商换到了与付款人最初请求不同的资产；此时 <code>amount</code> 与 <code>currency</code> 为交换后实际交付值。未发生交换则省略或 <code>false</code>。',
			webhooksBodyDescStatus:
				'<code>sent</code> — 用户已在交易所发送或提交转账（在途）。<code>completed</code> — 支付合作商报告资金已记入商户账户。',
			webhooksBodyDescAddressTo:
				'收款侧标识（如商户账户或入金 ID），由支付合作商上报。',
			webhooksBodyDescAddressFrom:
				'付款侧标识（如用户钱包或交易所账户 ID），由支付合作商上报。',
			webhooksBodyDescCustomData:
				'仅当付款人的 GET /link 包含有效 <code>data</code> 时存在。来自链接的规范化 JSON 对象（键排序，存储时压缩）；完整回调负载在发送时会再次规范化。',
			webhooksP3:
				'头 <code>X-Signature</code>：针对 JSON 正文精确 UTF-8 字节的 Base64 分离 OpenPGP 签名。',
			webhooksP4:
				'投递最多三次（立即、10 秒后、60 秒后）。请使用 /keys（GPG）下列出的公钥验证签名。',
			webhooksExampleTitle:
				'您的回调将收到的 JSON POST 正文示例（仅当付款人链接含 data 时才有 customData）：',
			dataApiTitle: '支付合作商数据转发 — POST /api/v1/data',
			dataApiP1:
				'由支付合作商服务器调用（非付款人浏览器）。正文须为仅含上表必填 回调字段的 JSON 对象、可选布尔 <code>swap</code>，且不得含 <code>customData</code> 或 <code>wh</code>—目标 URL 已在原始 GET /link 上设定。',
			dataApiP2:
				'若无 paymentId 对应行，响应仍为 HTTP 200 且 <code>{{ "status": "ok", "wh": "notFound" }}</code>。若有行，CorePay 签名并向已登记 wh POST；尝试结束后响应为 <code>{{ "status": "ok", "wh": "found", "delivered": &lt;boolean&gt; }}</code>。若未配置签名、缺少 env DB_BINDING_NAME 或 D1 不可用，可能返回 503。',
			providerRequirementsTitle: '支付合作商要求',
			providerRequirementsIntro:
				'与 CorePay 集成的支付合作商应满足：提供可在门户中预填转账信息的支付链接、接受我们提供的支付 ID、向我们确认结算，并为我们导流的用户提供推荐码。',
			providerRequirementsReqPaymentLink: '支付链接',
			providerRequirementsDescPaymentLink:
				'创建支付链接，在付款人打开您的门户时预填转账信息。',
			providerRequirementsReqPaymentId: '支付 ID 变量',
			providerRequirementsDescPaymentId: '接入我们将发送给您的支付 ID 变量——在流程中使用并保持端到端一致。',
			providerRequirementsReqWebhook: '成功转账后的回调',
			providerRequirementsDescWebhook:
				'获知支付状态后，向我们的 /api/v1/data POST JSON，包含 paymentId、amount、currency、status（sent 或 completed）、addressTo、addressFrom（若更换资产则加可选布尔 swap），以便我们将签名回调投递到商户登记的回调。',
			providerRequirementsReqReferral: '推荐码',
			providerRequirementsDescReferral: '为我们创建推荐码，以便正确归因我们发送的用户。',
			providerSignatureTitle: '支付合作商签名回调',
			providerSignatureBody:
				'当所选支付合作商在 <code>src/data/providers.ts</code> 中配置了 JWKS URL 时，<code>POST /api/v1/data</code> 必须在 <code>X-Signature</code> 中携带针对精确 UTF-8 请求正文的 detached compact JWS。CorePay 会根据已存储的 <code>paymentId</code> 解析支付合作商，拉取该支付合作商的 <code>jwks.json</code>，并在签名缺失、格式错误或使用错误密钥签名时返回 <code>401</code>。',
			jwksTitle: '生成 Ed25519 密钥和 JWKS',
			jwksStep1:
				'生成一对 Ed25519 密钥，并仅在您的服务器上保存私有 JWK。',
			jwksStep2:
				'分配一个稳定的 <code>kid</code>，例如 <code>signing-key-01</code>。',
			jwksStep3:
				'仅通过 HTTPS 端点发布公开部分，例如 <code>https://your-domain/.well-known/jwks.json</code>。',
			jwksStep4:
				'将 <code>POST /api/v1/data</code> 的精确 UTF-8 JSON 正文签名为 detached compact JWS，并使用 <code>alg=EdDSA</code> 与 <code>b64=false</code>，然后放入 <code>X-Signature</code> 发送。',
			jwksStep5:
				'在 <code>src/data/providers.ts</code> 中把 <code>keyFile</code> 设为您的 JWKS URL，并可选设置 <code>keyId</code>，这样 CorePay 就能验证 callback。',
			jwksPrivateLabel: '保存在支付合作商后端的私有 JWK',
			jwksPublicLabel:
				'发布在 <code>/.well-known/jwks.json</code> 的公开 JWKS',
			versionNote:
				'API 响应可包含 X-APP-Version 头（来自构建时 VITE_APP_VERSION）。'
		},

		providersPage: {
			metaTitle: '支付合作商列表 — CorePay',
			metaDescription: 'CorePay 支持的全部合规支付合作渠道。',
			title: '支付合作商列表',
			lead: '汇聚平台全部合规支付合作渠道，您既可便捷开通线上收款，也能将 CorePay 无缝对接至自身业务系统。',
			listAriaLabel: '支付合作商列表',
			ctaTitle: '入驻成为CorePay支付合作商',
			ctaText:
				'尚未入驻？我们持续拓展支付生态，欢迎提交入驻申请，我们将尽快完成资质审核。',
			ctaButton: '立即申请入驻',
			badgeSuspended: '已暂停',
			badgeExpired: '已过期',
			providers: {
				ping: {
					description: '🇨🇭 总部位于瑞士的混合交易所，支持加密货币与数字化资产。'
				}
			}
		},
		supportPage: {
			metaTitle: '帮助中心 — CorePay',
			metaDescription: '获取 CorePay 帮助—向 AI 提问或通过邮件发送咨询。'
		},
		keysPage: {
			metaTitle: '回调验签密钥 — CorePay',
			metaDescription:
				'用于验证 CorePay 回调签名（X-Signature）及其他签名负载的公开 OpenPGP 密钥。',
			lead: '使用这些密钥验证回调 HTTP 请求（X-Signature 头）上的分离 OpenPGP 签名。它们与该 CorePay 部署的签名身份一致。'
		},
		generatorPage: {
			metaTitle: '支付嵌入 — CorePay',
			metaDescription:
				'构建提交到 CorePay /link 的静态 HTML 支付表单，支持按支付合作商填写收款地址；列出多个支付合作商时可带支付合作商选择器。',
			title: '支付嵌入生成器',
			lead: '参数与 /link 网关相同。至少添加一行支付合作商收款地址，然后生成纯 HTML+CSS 片段（无 JavaScript）。多行时按列表顺序出现支付合作商下拉框；单行则不含 portal 字段。复制到您的站点即可。',
			noProviders: '当前没有活跃支付合作商。已暂停或已过期的条目已排除。',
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
				'每一行将活跃支付合作商与收款钱包或客户 ID 关联。可调整行序以设置多支付合作商时的下拉顺序；单行嵌入无需 portal。',
			addressBookPickProvider: '支付合作商',
			addressBookReceiverPlaceholder: 'CB…',
			addressBookReceiverColumn: 'Core ID / ID',
			addressBookProviderColumn: '支付合作商',
			addressBookAdd: '添加',
			addressBookMoveUp: '上移',
			addressBookMoveDown: '下移',
			addressBookDelete: '移除',
			addressBookEmpty: '尚无地址—请选择支付合作商、填写收款方后添加。',
			fieldCurrency: '资产',
			fieldNetwork: '网络',
			fieldNetworkOtherOption: '其他…',
			fieldNetworkCustomPlaceholder: '输入币种代码，例如 btc',
			networkBackToPresets: '返回网络列表',
			sectionChain: '链',
			fieldChainId: '链 ID',
			fieldChainIdHint: '可选十进制链 ID。',
			fieldAmount: '金额',
			fieldDigitize: '数字化资产',
			fieldDigitizeHint:
				'若合作渠道不支持对应法币结算，可选用 USDX、USDC、RUBX 等合规数字代币替代，结算优先级由渠道或用户自主配置。',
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
			fieldWh: '回调',
			fieldWhHintBefore:
				'每次投递均使用 OpenPGP 签名（HTTP 头 X-Signature）。请使用',
			fieldWhHintAfter: '中的公钥验证负载。',
			optionalLegend: '可选字段',
			sectionAdvancedSettings: '高级设置',
			requiredNote: '请至少添加一个支付合作商地址。资产必填。',
			snippetEmpty: '运行「生成 HTML」以生成嵌入代码。',
			embedNote:
				'表单提交到本站的 /link 地址（从您生成时所在页面解析的绝对地址）。上线时请用生产域名替换源站。',
			validation: {
				addressBookMin: '请至少添加一个支付合作商和一条收款地址。',
				providerRequired: '必须选择支付合作商。',
				providerIdNoColon: '支付合作商 ID 不能包含「:」。',
				receiverRequired: 'Core ID 或 ID 不能为空。',
				receiverNoComma: '收款方不能包含逗号（每个支付合作商一行）。',
				currencyRequired: '必须填写资产。',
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
				dataRequiresWh: '附加数据（data）需要填写回调地址（wh）。',
				photoUrlScheme: '商户图片 URL 须为 https、ipfs 或 localhost 上的 http。',
				photoUrlInvalid: '商户图片 URL 无效。',
				itemPhotoUrlScheme: '商品图片 URL 须为 https、ipfs 或 localhost 上的 http。',
				itemPhotoUrlInvalid: '商品图片 URL 无效。',
				webhookUrlScheme: '回调必须仅使用 https。',
				webhookUrlInvalid: '回调无效。',
				addressBookTooLong: '收款地址串超过 {max} 个字符。',
				providerUnknown: '未知或未启用的支付合作商。',
				providerDuplicate: '每个支付合作商只能出现一次。'
			}
		}
	}
};

const zhCN: Translation = deepMergeDict(en as any, zhCNPartial as DeepPartial<Translation>);
export default zhCN;
