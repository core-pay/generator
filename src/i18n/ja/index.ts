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
				'GET /link はアドレス帳（providerId:受取人のペア）を解釈します。ペアが1つなら portal は任意、複数なら portal でプロバイダーを選びます。リダイレクトでは address= に解決後の1件の受取人IDと通貨などを付け、コンパクト帳の文字列全体は送りません。',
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
				'CorePay 開発者向けリファレンス：プロバイダー要件、データ中継、埋め込みジェネレーター、署名付き Webhook、OpenPGP 検証、REST API。',
			title: 'システム情報',
			lead: '本デプロイの技術概要—プロバイダー要件、サーバー間データ中継、埋め込みジェネレーター、Webhook の署名、JSON API。',
			toc: 'このページの内容',
			navOverview: '概要',
			navStack: 'スタック',
			navGenerator: '埋め込みジェネレーター',
			navLinkParams: '決済リンクのパラメーター',
			navApi: 'REST API',
			navWebhooks: 'Webhook と署名',
			navDataApi: 'プロバイダーデータ中継',
			navProviderRequirements: 'プロバイダー要件',
			overviewTitle: '概要',
			overviewP1:
				'CorePay は SvelteKit サイトで、支払者を設定済みプロバイダー（取引所など）へ送り、必要に応じ署名付き Webhook でサーバーへ通知し、一覧用とサーバー間中継用の小さな JSON API を提供します。',
			overviewP2:
				'連携側は通常 GET /link へのリンクやフォーム、UI 一覧用に GET /api/v1/providers、公開 OpenPGP 公開鍵での Webhook 本文検証を行います。',
			stackTitle: 'スタックと設定',
			stackP1:
				'MOTA ĐApp スタック（SvelteKit）を使用。ロケールとナビはサイト設定（例：vite-plugin-config）由来。決済プロバイダーは src/data/providers.ts（id、URL、任意の dataUrl、refCode、任意の remapKeys、停止、期限）。',
			stackP2:
				'決済リンク処理は src/lib/server/link。Webhook の署名と配信は /link と POST /api/v1/data で共有。',
			tableColRequirement: '要件',
			tableColDesc: '説明',
			generatorTitle: '決済埋め込みジェネレーター',
			generatorP1:
				'/generator は action が当サイト /link の静的 HTML フォーム（JavaScript なし）を生成。フィールドは決済リンクと同じルールに従います（通貨は必須）。本番ではスニペットのオリジンを本番 URL に。',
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
			webhooksTitle: 'Webhook と X-Signature',
			webhooksP1:
				'/link に wh 付きで呼ぶと、リダイレクト成功後に正規化 JSON を Content-Type application/json で POST。本文に paymentId, provider, status ok、ISO タイムスタンプ（下記例参照）。',
			webhooksP2:
				'X-Signature ヘッダーは本文の UTF-8 バイト列に対する Base64 分離 OpenPGP 署名（正規 JSON：各レベルでキー順、undefined 省略）。秘密の署名用資格情報はサーバー側のみ；公開鍵でペイロードを検証してください。',
			webhooksP3:
				'最大 3 回配信（即時、10 秒後、60 秒後）。/keys（GPG）に掲載の公開鍵で署名を検証。',
			dataApiTitle: 'プロバイダーデータ中継 — POST /api/v1/data',
			dataApiP1:
				'バックエンドが dataUrl に合致するプロバイダーホスト上の HTTPS エンドポイントへ任意 JSON（オブジェクト）を送れます。wh は署名前に除去され、署名ペイロードに wh は含まれません。ホスト名は完全一致（サブドメイン迂回なし）。',
			dataApiP2:
				'wh が欠落・無効・非 HTTPS の場合、署名前に 400 でエラーログ。署名未設定なら 503 で送信なし。',
			providerRequirementsTitle: 'プロバイダー要件',
			providerRequirementsIntro:
				'CorePay の決済リンクと連携する決済プロバイダーへの期待：ポータルで送金情報を事前入力する決済リンクを用意し、当方の決済 ID を受け入れ、決済完了を当方へ通知し、当方から送る利用者向けの紹介コードを提供する。',
			providerRequirementsReqPaymentLink: '決済リンク',
			providerRequirementsDescPaymentLink:
				'支払者がポータルを開いたときに送金情報を事前入力する役割の決済リンクを作成する。',
			providerRequirementsReqPaymentId: '決済 ID 変数',
			providerRequirementsDescPaymentId:
				'当方から送る決済 ID 変数を組み込み、フロー内で一貫して扱う。',
			providerRequirementsReqWebhook: '送金成功後の Webhook',
			providerRequirementsDescWebhook:
				'送金成功後、金額・通貨・時刻および同じ決済 ID を含む Webhook を当方へ送る。',
			providerRequirementsReqReferral: '紹介コード',
			providerRequirementsDescReferral:
				'当方から送る利用者が正しく紐づくよう、当社向けの紹介コードを作成する。',
			versionNote:
				'API 応答に X-APP-Version ヘッダーが付く場合があります（ビルド時 VITE_APP_VERSION）。'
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
			lead: 'Webhook HTTP リクエスト（ヘッダー X-Signature）の分離 OpenPGP 署名検証に使用。本 CorePay デプロイの署名アイデンティティと一致します。'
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
			previewOpenLinkAria: '決済リンクを新しいタブで開く',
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
			fieldDigitize: 'アセットのデジタル化',
			fieldDigitizeHint:
				'プロバイダーが該当する法定通貨を扱わない場合、デジタル化された代替（例：USD→USDC、RUB→RUBX）を許可します。優先度は取引所または設定によります。',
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
			requiredNote: 'プロバイダーアドレスは1つ以上。通貨は必須。',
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
				dataRequiresWh: 'Additional data (data) requires a webhook URL (wh).',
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
