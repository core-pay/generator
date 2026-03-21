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
			topicGatewayBody:
				'GET /link 会解析地址簿（providerId:收款方 成对出现）。只有一对时 portal 可选；多对时由 portal 选择提供商。重定向仅通过 wallet= 带上该收款方及货币等字段，不会带上整本原始地址簿。',
			topicGeneratorBody:
				'生成向本站 /link 发起 GET 的纯 HTML+CSS 表单（无 JavaScript），字段与网关一致。多行收款地址会带提供商选择器；单行则不带。',
			multiProviderBody:
				'原生支持多个支付提供商。用户通过下拉选择支付渠道——在可分享的 /link 链接、生成器输出的静态 HTML 嵌入，或通过提供商 API 在您自己的结账流程中。每一行将提供商与收款钱包或客户 ID 绑定，以保持重定向、引荐与 Webhook 一致。'
		},
		infoPage: {
			gatewayP1:
				'校验查询参数，将 address 解析为 providerId:收款方 对，解析所选提供商对应的钱包（仅当有多对时才必须提供 portal），合并提供商 refId，追加 payment-id，并以 HTTP 302 跳转到支付 URL，且带上 wallet=（该收款方）—而非 address=。',
			gatewayP2:
				'必填：address（紧凑地址簿）、currency（小写）。portal（提供商 ID）在 address 列出多个提供商时必填；仅一对时可选（若传入则必须匹配）。可选：lang、amount、dl、network（十进制链 ID）、fiat、donate、rc、swap、org（≤25 字符）、item（≤40 字符）、wh、data、photo、item-photo。portal、address、wh 不会转发给支付应用。'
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
		generatorPage: {
			metaDescription:
				'构建提交到 CorePay /link 的静态 HTML 支付表单，支持按提供商填写收款地址；列出多个提供商时可带提供商选择器。',
			lead: '参数与 /link 网关相同。至少添加一行提供商收款地址，然后生成纯 HTML+CSS 片段（无 JavaScript）。多行时按列表顺序出现提供商下拉框；单行则不含 portal 字段。复制到您的站点即可。',
			fieldAddressHint:
				'每一行将活跃提供商与收款钱包或客户 ID 关联。多提供商时行顺序决定下拉顺序与默认值；单行嵌入无需 portal。',
			sectionNetwork: '网络',
			fieldNetworkId: '网络 ID',
			fieldNetworkIdHint:
				'可选十进制链 ID（如 Polygon 的 137）。',
			paymentVia: '支付渠道',
			buttonPayment: '支付',
			buttonDonation: '捐赠',
			buttonPayWithReceiving: '以{currency}收款',
			addressBookReceiverColumn: 'Core ID / 收款钱包 / ID'
		}
	}
};

const zhCN: Translation = deepMergeDict(en as any, zhCNPartial as DeepPartial<Translation>);
export default zhCN;
