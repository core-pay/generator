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
			metaTitle: 'CorePay — 決済リンク、埋め込み、API',
			metaDescription:
				'/link 決済 URL と静的 HTML 埋め込みの作成、プロバイダー閲覧、Webhook 署名の検証、CorePay システムリファレンス（₡ore とパートナー連携）。',
			heroTitle: 'CorePay',
			heroTagline: '₡ore とパートナー向けの決済リンク、静的埋め込み、API。',
			heroLead:
				'GET /link で支払者を設定済みアプリへ誘導し、ジェネレーターから JavaScript なしの HTML フォームをコピーし、OpenPGP 署名付き Webhook を検証。連携・鍵・ドキュメントをこのサイトで。',
			ctaBuildEmbed: '決済埋め込みを作成',
			ctaSystemInfo: 'システム情報',
			ctaProviders: 'プロバイダー',
			ctaSupport: 'サポート',
			ctaKeyRegistry: 'キー登録',
			topicsTitle: 'ここでできること',
			topicGatewayTitle: '決済リンクゲートウェイ',
			topicGatewayBody:
				'GET /link はアドレス帳（providerId:受取人のペア）を解釈します。ペアが1つなら portal は任意、複数なら portal でプロバイダーを選びます。リダイレクトでは wallet= にその受取人と通貨などだけを付け、生のアドレス帳全体は送りません。',
			topicGeneratorTitle: '決済埋め込みジェネレーター',
			topicGeneratorBody:
				'当サイトの /link へ GET するプレーンな HTML+CSS フォーム（JavaScript なし）を生成します。ゲートウェイと同じフィールドです。受取アドレス行が複数あるとプロバイダー選択が付き、1行だけなら付きません。',
			topicApiTitle: 'REST API',
			topicApiBody:
				'GET /api/v1/providers で有効な連携一覧、GET health / ping で運用監視、有効時は POST /api/v1/data で署名済み JSON をプロバイダー dataUrl ホスト上の HTTPS エンドポイントへ中継。',
			topicWebhooksTitle: '署名付き Webhook',
			topicWebhooksBody:
				'ペイロードはキー順を整えたミニファイ JSON。X-Signature の分離 OpenPGP 署名を、キー登録に公開された公開鍵で検証—coreport 型デプロイと同様。',
			topicKeysTitle: 'キー登録',
			topicKeysBody:
				'この CorePay インスタンスからの外向き Webhook 署名を監査・連携側が検証するための OpenPGP 公開鍵と関連資料。',
			topicProvidersTitle: 'プロバイダー一覧',
			topicProvidersBody:
				'対応取引所・アプリ、外向き URL、ステータスを閲覧。独自 UI 用の JSON 一覧はプロバイダー API から取得。',
			multiProviderTitle: 'マルチプロバイダー',
			multiProviderBody:
				'複数の決済プロバイダーをネイティブにサポートします。ユーザーはドロップダウンで支払い先を選べます—共有可能な /link URL、ジェネレーターの静的 HTML 埋め込み、またはプロバイダー API を使った独自チェックアウトで。各行がプロバイダーと受取ウォレットまたはクライアント ID を結び付け、リダイレクト・紹介・ウェブフックの一貫性を保ちます。',
			ctaProviderList: 'プロバイダー一覧',
			ctaBecomeProvider: 'プロバイダーになる',
			integrationCtaTitle: '決済の受け付けを始める',
			integrationCtaBody:
				'サイトで決済を受け付けますか？埋め込みジェネレーターを開き、プロバイダーごとの受取アドレスと通貨・オプションを設定し、静的 HTML フォームをコピーして連携を始められます。',
			integrationCtaGenerateNow: '今すぐ生成'
		},
		infoPage: {
			metaTitle: 'システム情報 — CorePay',
			metaDescription:
				'CorePay 開発者向けリファレンス：決済リンクゲートウェイ、REST API、Webhook、OpenPGP 署名、プロバイダーデータ中継、キー登録、プロバイダー、サポート。',
			title: 'システム情報',
			lead: '本デプロイの技術概要—公開ルート、HTTP API、Webhook の署名方法、鍵とサポートの場所。',
			toc: 'このページの内容',
			navOverview: '概要',
			navStack: 'スタック',
			navPublicPages: '公開ページ',
			navLink: '決済リンク (/link)',
			navGenerator: '埋め込みジェネレーター',
			navApi: 'REST API',
			navWebhooks: 'Webhook と署名',
			navDataApi: 'プロバイダーデータ中継',
			navKeys: 'キー登録',
			navProviders: 'プロバイダー',
			navSupport: 'サポート',
			navEnv: '環境変数',
			overviewTitle: '概要',
			overviewP1:
				'CorePay は SvelteKit サイトで、支払者を設定済みプロバイダー（取引所など）へ送り、必要に応じ署名付き Webhook でサーバーへ通知し、一覧用とサーバー間中継用の小さな JSON API を提供します。',
			overviewP2:
				'連携側は通常 GET /link へのリンクやフォーム、UI 一覧用に GET /api/v1/providers、公開 OpenPGP 公開鍵での Webhook 本文検証を行います。',
			stackTitle: 'スタックと設定',
			stackP1:
				'MOTA ĐApp スタック（SvelteKit）を使用。ロケールとナビはサイト設定（例：vite-plugin-config）由来。決済プロバイダーは src/data/providers.ts（id、URL、任意の dataUrl、refId、停止、期限）。',
			stackP2:
				'決済リンク処理は src/lib/server/link。Webhook の署名と配信は /link と POST /api/v1/data で共有。',
			publicPagesTitle: '公開ページ',
			publicPagesIntro:
				'ユーザー向けルートはデフォルト以外の言語で任意の [[lang]] プレフィックスを使用（デフォルトロケールは省略）。/link や /api/v1/… などの技術エンドポイントは言語セグメント下にありません。',
			tableColPath: 'パス',
			tableColDesc: '説明',
			descPathHome: 'ランディングとサイト入口。',
			descPathGenerator: 'GET /link 向け静的 HTML 決済フォームビルダー。',
			descPathInfo: '本技術ドキュメントページ。',
			descPathProviders: '人が読めるプロバイダー・連携ディレクトリ。',
			descPathSupport: 'サポート依頼と任意の AI アシスタント。',
			descPathKeys: '公開検証鍵の索引。',
			descPathKeysGpg: 'Webhook 署名検証用 OpenPGP 公開鍵。',
			descPathKeysOric: 'その他の鍵タイプ（設定時）。',
			descPathLink:
				'サーバー側決済リンクゲートウェイ（クエリ文字列 API、302 リダイレクト）。ロケールプレフィックスなし。',
			gatewayTitle: '決済リンクゲートウェイ — GET /link',
			gatewayP1:
				'クエリパラメータを検証し、address を providerId:受取人のペアとして解析し、選択したプロバイダーのウォレットを解決します（ペアが複数あるときだけ portal が必須）。設定時はプロバイダー refId をマージし payment-id を付け、HTTP 302 で決済 URL に wallet=（その受取人）を付けて応答します—address= ではありません。',
			gatewayP2:
				'必須: address（コンパクトな帳）、network（小文字のネットワーク ID）。portal（プロバイダー ID）は address に複数プロバイダーがあるとき必須、1ペアだけのときは任意（送る場合は一致必須）。任意: lang, currency（小文字；省略時は決済アプリがそのネットワークのネイティブ資産）, amount, dl, chain（10 進チェーン ID）, fiat, donate, rc, swap, org（25文字以下）, item（40文字以下）, wh, data, photo, item-photo。portal・address・wh は決済アプリへ転送されません。',
			gatewayDl:
				'dl: 値 ≤400 は「今からの分数」、それより大きい値は Unix 期限（<1e12 なら秒、それ以外はミリ秒）。期限切れは拒否。',
			generatorTitle: '決済埋め込みジェネレーター',
			generatorP1:
				'/generator は action が当サイト /link の静的 HTML フォーム（JavaScript なし）を生成。パラメータはゲートウェイと同じ：network は必須、currency と chain は任意（currency 省略時はそのネットワークのネイティブ資産）。本番ではスニペットのオリジンを本番 URL に。',
			apiTitle: 'REST API — /api/v1/…',
			apiP1:
				'JSON 応答。OPTIONS 対応。CORS ヘッダー（例 Access-Control-Allow-Origin: *）と X-APP-Version。デプロイで API パスが異なる場合はバージョンセグメントを合わせてください。',
			apiLiProviders:
				'GET /api/v1/providers — 有効プロバイダー（停止・期限切れ除く）ごとに id, title, url, icon を含む providers 配列の JSON。',
			apiLiData:
				'POST /api/v1/data — 本文に JSON オブジェクト。wh（HTTPS URL、必須）は有効プロバイダーの dataUrl と同一ホスト名であること。wh は除去され、残りは正規化 JSON に署名し X-Signature 付きで wh へ POST。本文最大 64 KiB。応答は配信スケジュール後 ok true（再試行：即時、+10 秒、+60 秒）。',
			apiLiHealth:
				'GET /api/v1/health — status, timestamp, environment, version を含む JSON（死活監視用）。',
			apiLiPing:
				'GET /api/v1/ping — status, message, timestamp を含む簡易 JSON。',
			apiLiSupportAi:
				'POST /api/v1/support/ai — サイトからのみ：設定サイト URL への同一オリジン。support.ai モジュールとサーバーの AI_API_KEY / AI_API_URL が必要。JSON 本文：subject, question、任意 coreId（必要時検証）。',
			webhooksTitle: 'Webhook と X-Signature',
			webhooksP1:
				'/link に wh 付きで呼ぶと、リダイレクト成功後に正規化 JSON を Content-Type application/json で POST。本文に paymentId, provider, status ok、ISO タイムスタンプ（下記例参照）。',
			webhooksP2:
				'X-Signature ヘッダーは本文の UTF-8 バイト列に対する Base64 分離 OpenPGP 署名（正規 JSON：各レベルでキー順、undefined 省略）。署名鍵：PRIVATE_WEBHOOK_GPG_PRIVATE_KEY、任意で PRIVATE_WEBHOOK_GPG_PRIVATE_KEY_PASSPHRASE（coreport と同様）。',
			webhooksP3:
				'最大 3 回配信（即時、10 秒後、60 秒後）。/keys（GPG）に掲載の公開鍵で署名を検証。',
			dataApiTitle: 'プロバイダーデータ中継 — POST /api/v1/data',
			dataApiP1:
				'バックエンドが dataUrl に合致するプロバイダーホスト上の HTTPS エンドポイントへ任意 JSON（オブジェクト）を送れます。wh は署名前に除去され、署名ペイロードに wh は含まれません。ホスト名は完全一致（サブドメイン迂回なし）。',
			dataApiP2:
				'wh が欠落・無効・非 HTTPS の場合、署名前に 400 でエラーログ。署名未設定なら 503 で送信なし。',
			keyRegistryTitle: 'キー登録 — /keys',
			keyRegistryP1:
				'鍵ページは検証用公開資料（Webhook 用 OpenPGP / GPG など）を一覧。このデプロイへの受信 Webhook HTTP リクエストの X-Signature 検証に使用。',
			providersTitle: 'プロバイダー — /providers',
			providersP1:
				'プロバイダーページは src/data/providers.ts の連携を一覧し、停止・期限切れにバッジ。GET /api/v1/providers は同じ有効部分集合をアプリ向け JSON で返します。',
			supportTitle: 'サポート — /support',
			supportP1:
				'サポートページはモジュール設定により AI 回答やメールチケットを提供（サイト設定の modules.support 参照）。サポート AI API は設定どおり同一オリジンのブラウザ利用に限定。',
			envTitle: 'サーバー環境（参考）',
			envP1:
				'本プロジェクトでよく使うプライベート環境変数：',
			envLiWebhookKey:
				'PRIVATE_WEBHOOK_GPG_PRIVATE_KEY — Webhook 本文署名用 OpenPGP 秘密鍵（armored）。',
			envLiWebhookPass:
				'PRIVATE_WEBHOOK_GPG_PRIVATE_KEY_PASSPHRASE — 上記鍵の任意パスフレーズ。',
			envLiAiKey: 'AI_API_KEY, AI_API_URL — POST /api/v1/support/ai を有効化・設定時。',
			envP2:
				'PUBLIC_* はビルド時設定に使用可能（例 PUBLIC_SITE_URL）。詳細はホスティングと有効機能に依存。',
			versionNote:
				'API 応答に X-APP-Version ヘッダーが付く場合があります（ビルド時 VITE_APP_VERSION）。',
			deployNote:
				'連携時は例示のオリジンとパスを本番 URL に置き換えてください。'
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
		keysPage: {
			metaTitle: 'キー登録 — CorePay',
			metaDescription:
				'CorePay Webhook 署名（X-Signature）やその他署名ペイロード検証用の公開 OpenPGP 鍵。',
			lead: 'Webhook HTTP リクエスト（ヘッダー X-Signature）の分離 OpenPGP 署名検証に使用。本 CorePay デプロイに設定された署名素材に対応（README: PRIVATE_WEBHOOK_GPG_PRIVATE_KEY 参照）。'
		},
		generatorPage: {
			metaTitle: '決済埋め込み — CorePay',
			metaDescription:
				'プロバイダー別の受取アドレスと、複数登録時のみのプロバイダー選択付きで、CorePay /link に送る静的 HTML 決済フォームを作成します。',
			title: '決済埋め込みジェネレーター',
			lead: '/link ゲートウェイと同じパラメータです。プロバイダーごとの受取を1行以上追加し、プレーンな HTML+CSS スニペット（JavaScript なし）を生成します。複数行では一覧順のプロバイダードロップダウンが付き、1行では portal フィールドは出ません。サイトに貼り付けてください。',
			noProviders: '現在有効なプロバイダーはありません。停止・期限切れは除外されます。',
			sectionEmbed: '埋め込み設定',
			fieldLanguage: '言語',
			sectionForm: 'パラメータ',
			sectionPreview: 'プレビュー',
			sectionSnippet: '埋め込みコード',
			generate: 'HTML を生成',
			copy: 'HTML をコピー',
			copied: 'コピーしました',
			copyFailed: 'クリップボードにコピーできませんでした。',
			brandName: 'CorePay',
			paymentVia: '支払い先',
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
			fieldCurrency: '通貨',
			fieldNetwork: 'ネットワーク',
			fieldNetworkOtherOption: 'その他…',
			fieldNetworkCustomPlaceholder: 'ティッカーを入力（例: btc）',
			networkBackToPresets: 'ネットワーク一覧に戻る',
			sectionChain: 'チェーン',
			fieldChainId: 'チェーン ID',
			fieldChainIdHint: '任意の 10 進チェーン ID。',
			fieldAmount: '金額',
			fieldDl: '期限',
			fieldDlHint:
				'≤400 は支払いからの分数、それ以上は Unix 時刻（<1e12 なら秒、それ以外はミリ秒）。',
			fieldFiat: '法定通貨レート',
			fieldDonate: '寄付',
			fieldRc: '定期',
			fieldRcHint: '数値を空にすると各期間ごとに繰り返し（例：毎日）。',
			rcPeriodNone: 'なし',
			rcPeriodDay: '日',
			rcPeriodMonth: '月',
			rcPeriodWeek: '週',
			rcPeriodYear: '年',
			fieldSwap: 'スワップ（受け取る通貨）',
			fieldOrg: '組織（25文字以下）',
			fieldItem: '品目・目的（40文字以下）',
			fieldDataJson: '追加データ（JSON オブジェクト、正規化 250 文字以下）',
			fieldPhoto: '加盟店写真 URL',
			fieldItemPhoto: '品目写真 URL',
			fieldWh: 'Webhook URL',
			fieldWhHintBefore:
				'各配信は OpenPGP で署名されます（HTTP ヘッダー X-Signature）。公開鍵でペイロードを検証するには、',
			fieldWhHintAfter: 'を参照してください。',
			optionalLegend: '任意フィールド',
			sectionAdvancedSettings: '詳細設定',
			requiredNote:
				'プロバイダーアドレスは1つ以上。ネットワークは必須。通貨は任意（省略時は決済アプリがそのネットワークのネイティブ資産を使います）。',
			snippetEmpty: '「HTML を生成」で埋め込みコードを出力します。',
			embedNote:
				'フォームは当サイトの /link（生成したページからの絶対 URL）へ送信します。本番ではオリジンを本番ドメインに置き換えてください。',
			buttonPayment: '支払う',
			buttonDonation: '寄付する',
			buttonPayWithReceiving: '{currency}で受け取り',
			validation: {
				addressBookMin: 'プロバイダーと受取アドレスを1件以上追加してください。',
				providerRequired: 'プロバイダーは必須です。',
				providerIdNoColon: 'プロバイダー ID に「:」を含められません。',
				receiverRequired: '受取ウォレットまたはクライアント ID を入力してください。',
				receiverNoComma:
					'受取にカンマは使えません（プロバイダーごとに1行）。',
				currencyRequired: '通貨は必須です。',
				currencyInvalid: '通貨コードが無効です。',
				networkRequired: 'ネットワークは必須です。',
				amountInvalid: '金額は小数である必要があります（例 3.14）。',
				chainInvalid: 'チェーン ID は10進数字のみ。',
				rcInvalid: '定期の形式が無効です（例 y, m, 3d, 2w）。',
				orgTooLong: '組織名は25文字以下にしてください。',
				itemTooLong: '品目は40文字以下にしてください。',
				dlInvalid: 'dl（期限）の値が無効です。',
				dlPast: 'この dl の期限はすでに過去です。',
				dataJsonInvalid: '追加データは有効な JSON である必要があります。',
				dataJsonNotObject: '追加データは JSON オブジェクトである必要があります（配列不可）。',
				dataJsonTooLong:
					'正規化後の追加データが {max} 文字を超えています。',
				photoUrlScheme:
					'写真 URL は https、ipfs、または localhost 上の http である必要があります。',
				photoUrlInvalid: '写真 URL が無効です。',
				itemPhotoUrlScheme:
					'品目写真 URL は https、ipfs、または localhost 上の http である必要があります。',
				itemPhotoUrlInvalid: '品目写真 URL が無効です。',
				webhookUrlScheme:
					'Webhook URL は https、ipfs、または localhost 上の http である必要があります。',
				webhookUrlInvalid: 'Webhook URL が無効です。',
				addressBookTooLong:
					'受取アドレス文字列が {max} 文字を超えています。',
				providerUnknown: '不明または非アクティブなプロバイダーです。',
				providerDuplicate: '各プロバイダーは1回だけ登録できます。'
			}
		}
	}
};

const ja: Translation = deepMergeDict(en as any, jaPartial as DeepPartial<Translation>);
export default ja;
