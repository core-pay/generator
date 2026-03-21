import type { Translation } from '../i18n-types';
import type { DeepPartial } from '$lib/helpers/i18n';
import { deepMergeDict } from '$lib/helpers/i18n';
import en from '../en/index';

const jaPartial: DeepPartial<Translation> = {
	language: {
		name: "日本語",
		fullName: "日本語",
		descriptiveName: "日本語",
		code: "ja",
		icon: "🇯🇵"
	},

	common: {
		account: "アカウント",
		loading: "読み込み中…",
		error: "エラー",
		success: "成功",
		cancel: "キャンセル",
		confirm: "確認",
		close: "閉じる",
		back: "戻る",
		menu: "メニュー",
		next: "次へ",
		submit: "送信",
		save: "保存",
		edit: "編集",
		delete: "削除",
		logout: "ログアウト",
		online: "オンライン",
		offline: "オフライン",
		theme: {
			light: "ライト",
			dark: "ダーク",
			system: "システム"
		}
	},

	helpers: {
		coreIdValidation: {
			error: "有効な Core ID を入力してください",
			enterpriseError: "企業ネットワークアドレスは支払いに使用できません",
			requiredError: "Core ID は必須です"
		},
		wallet: {
			walletNotConfigured: "ウォレットが設定されていません。",
			walletNotInstalled: "ウォレットがインストールまたは有効化されていません。",
			walletCannotConnect: "ウォレットに接続できません。",
			walletConnected: "ウォレット接続済み。",
			walletDisconnected: "ウォレットが切断されました。"
		}
	},

	navbar: {
		home: "ホーム",
		generator: "ジェネレーター",
		info: "情報",
		providers: "プロバイダー",
		support: "サポート",
		register: "登録",
		login: "ログイン",
		logout: "ログアウト",
		connect: "接続",
		disconnect: "切断",
		profile: "プロフィール",
		settings: "設定"
	},

	footer: {
		home: "ホーム",
		ecosystem: "エコシステム",
		applications: "アプリケーション",
		developers: "開発者",
		contact: "お問い合わせ",
		generator: "ジェネレーター",
		info: "情報",
		providers: "プロバイダー",
		github: "GitHub",
		payto: "PayTo",
		support: "サポート",
		coretalk: "CoreTalk",
		x: "X",
		termsOfService: "利用規約",
		privacyPolicy: "プライバシーポリシー",
		keyRegistry: "キー登録",
		copyright: "© Copyright 2025–{year} CorePay",
		poweredBy: "Powered by MOTA"
	},

	modules: {
		support: {
			title: "サポート",
			supportType: "サポートの種類",
			askAI: "AIに質問",
			createTicket: "チケットを作成",
			subject: "件名",
			question: "質問",
			coreId: "Core ID",
			followUpQuestion: "フォローアップの質問",
			askYourQuestion: "質問を入力してください…",
			send: "送信",
			processing: "処理中…",
			sendTicketByEmail: "メールでチケットを送る",
			aiResponse: "AIの回答",
			errors: {
				pleaseEnterYourQuestion: "質問を入力してください",
				aiServiceNotAvailable: "AIサービスは利用できません",
				supportEmailNotConfigured: "サポート用メールが設定されていません",
				anErrorOccurredWhileAskingAI: "AIへの問い合わせ中にエラーが発生しました",
				failedToGetAIResponse: "AIからの応答を取得できませんでした",
				supportIsNotAvailable: "サポートは利用できません",
				coreIdError: "有効なCore IDを入力してください"
			},
			subjects: {
				general: "一般的なお問い合わせ",
				account: "アカウントに関するお問い合わせ",
				technical: "技術的な質問",
				providerListing: "プロバイダー掲載",
				other: "その他"
			}
		},
		keyRegistry: {
			keyRegistry: "キー登録",
			welcome: "キー登録へようこそ。当社サービスで使用するすべての種類のキーをこちらでご確認いただけます。",
			keyTypes: "キーの種類",
			keyTypeRegistry: "{key} キー登録",
			welcomeTypeRegistry: "{key} キー用の登録です。当社サービスで使用しているすべてのキーを掲載しています。",
			keyTypeInfo: "キーの種類",
			publicKeyFor: "{keyName} の公開鍵",
			keyId: "キー ID: {keyId}",
			copyKey: "キーをコピー",
			downloadKey: "{keyName} をダウンロード",
			viewOnKeyServer: "キーサーバーで表示",
			copiedToClipboard: "キーをクリップボードにコピーしました",
			failedToCopy: "キーのコピーに失敗しました"
		}
	},

	content: {
		homePage: {
			topicGatewayBody:
				'GET /link はアドレス帳（providerId:受取人のペア）を解釈します。ペアが1つなら portal は任意、複数なら portal でプロバイダーを選びます。リダイレクトでは wallet= にその受取人と通貨などだけを付け、生のアドレス帳全体は送りません。',
			topicGeneratorBody:
				'当サイトの /link へ GET するプレーンな HTML+CSS フォーム（JavaScript なし）を生成します。ゲートウェイと同じフィールドです。受取アドレス行が複数あるとプロバイダー選択が付き、1行だけなら付きません。',
			multiProviderBody:
				'複数の決済プロバイダーをネイティブにサポートします。ユーザーはドロップダウンで支払い先を選べます—共有可能な /link URL、ジェネレーターの静的 HTML 埋め込み、またはプロバイダー API を使った独自チェックアウトで。各行がプロバイダーと受取ウォレットまたはクライアント ID を結び付け、リダイレクト・紹介・ウェブフックの一貫性を保ちます。'
		},
		infoPage: {
			gatewayP1:
				'クエリパラメータを検証し、address を providerId:受取人のペアとして解析し、選択したプロバイダーのウォレットを解決します（ペアが複数あるときだけ portal が必須）。プロバイダーの refId をマージし payment-id を付け、HTTP 302 で決済 URL に wallet=（その受取人）を付けて応答します—address= ではありません。',
			gatewayP2:
				'必須: address（コンパクトな帳）、currency（小文字）。portal（プロバイダー ID）は address に複数プロバイダーがあるとき必須、1ペアだけのときは任意（送る場合は一致必須）。任意: lang, amount, dl, network（10 進のチェーン ID）, fiat, donate, rc, swap, org（25文字以下）, item（40文字以下）, wh, data, photo, item-photo。portal・address・wh は決済アプリへ転送されません。'
		},
		providersPage: {
			metaTitle: 'プロバイダー — CorePay',
			metaDescription: 'CorePay がサポートするプロバイダーと連携一覧です。',
			title: 'プロバイダー',
			lead: 'CorePay がサポートするプロバイダーと連携—決済やサービスへの CorePay 組み込み。',
			listAriaLabel: 'プロバイダー一覧',
			ctaTitle: 'CorePayプロバイダーになる',
			ctaText:
				'まだ掲載されていませんか？エコシステムは拡大中です。お問い合わせいただければプロバイダー申請を確認します。',
			ctaButton: 'プロバイダーとして申し込む',
			badgeSuspended: '停止中',
			badgeExpired: '期限切れ',
			providers: {
				ping: {
					description:
						'🇨🇭 暗号資産と従来の決済手段に対応するスイス拠点のハイブリッド取引所。'
				}
			}
		},
		supportPage: {
			metaTitle: 'サポート — CorePay',
			metaDescription:
				'CorePay のサポート—AI に質問するか、メールでお問い合わせください。'
		},
		generatorPage: {
			metaDescription:
				'プロバイダー別の受取アドレスと、複数登録時のみのプロバイダー選択付きで、CorePay /link に送る静的 HTML 決済フォームを作成します。',
			lead: '/link ゲートウェイと同じパラメータです。プロバイダーごとの受取を1行以上追加し、プレーンな HTML+CSS スニペット（JavaScript なし）を生成します。複数行では一覧順のプロバイダードロップダウンが付き、1行では portal フィールドは出ません。サイトに貼り付けてください。',
			paymentVia: '支払い先',
			buttonPayment: '支払う',
			buttonDonation: '寄付する',
			buttonPayWithReceiving: '{currency}で受け取り',
			fieldAddress: '受取アドレス',
			fieldAddressHint:
				'各行で有効なプロバイダーと受取ウォレットまたはクライアント ID を紐づけます。複数プロバイダー時は行の並びがドロップダウン順とデフォルトになります。1行だけのときは埋め込みに portal は不要です。',
			addressBookPickProvider: 'プロバイダー',
			addressBookReceiverPlaceholder: 'ウォレットまたはクライアント ID',
			addressBookReceiverColumn: 'Core ID / 受取ウォレット / ID',
			addressBookProviderColumn: 'プロバイダー',
			addressBookAdd: '追加',
			addressBookMoveUp: '上へ',
			addressBookMoveDown: '下へ',
			addressBookDelete: '削除',
			addressBookEmpty: 'まだありません。プロバイダーと受取を入力して追加してください。',
			sectionNetwork: 'ネットワーク',
			fieldNetworkId: 'ネットワーク ID',
			fieldNetworkIdHint:
				'任意の 10 進チェーン ID（例 Polygon の 137）。'
		}
	}
};

const ja: Translation = deepMergeDict(en as any, jaPartial as DeepPartial<Translation>);
export default ja;
