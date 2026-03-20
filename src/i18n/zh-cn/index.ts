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
			paymentVia: '支付渠道',
			buttonPayment: '支付',
			buttonDonation: '捐赠',
			buttonPayWithReceiving: '以{currency}收款'
		}
	}
};

const zhCN: Translation = deepMergeDict(en as any, zhCNPartial as DeepPartial<Translation>);
export default zhCN;
