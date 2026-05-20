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
			failedToCopy: "キーのコピーに失敗しました",
			backToList: "一覧に戻る"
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
			linkParamsTitle: '決済リンクの構成（GET /link）',
			linkParamsIntro1:
				'このフローは整理された決済リンクです。CorePay がパラメーターを正規化し、支払者をプロバイダーの決済アプリへ直接送ります。プロバイダー独自のマーチャント／マーケティング用リンクとは別製品です。',
			linkParamsIntro2:
				'CorePay のオリジンで GET /link を呼び出します。ゲートウェイがクエリを検証し、プロバイダーと受取人を解決し、HTTP 302 でプロバイダーに設定された決済 URL（providers.ts の paymentUrl または url）へ応答します。wh がある場合、CorePay は wh と任意の data を検証し、新しい payment-id をキーに D1 に保存し、リダイレクト URL には wh と data を付けません。',
			linkParamsIntro3:
				'埋め込みジェネレーターは最初の表のパラメーター名を使います。オレンジのプレビューは現在の値を新しいタブで開きます。コンパクトなアドレス帳（複数プロバイダー埋め込みの内部ポータル選択など）は CorePay 側のリクエストにのみ存在します。GET /link では provider を portal の同義として使えます。いずれも決済アプリには送られません。プロバイダー URL の address は単一の受取人 ID（解決済みの受取人）を指し、カンマ区切りの帳簿文字列ではありません。',
			linkParamsInboundTitle: 'CorePay の GET /link リクエストのパラメーター',
			linkTableColParameter: 'パラメーター',
			linkTableColReq: '必須 / 任意',
			linkTableColDesc: '説明',
			linkReqBadgeRequired: '必須',
			linkReqBadgeOptional: '任意',
			linkParamDescAddress:
				'GET /link のみ必須：カンマ区切りの providerId:receiver 形式のコンパクト帳簿。CorePay はこれを 1 つのプロバイダーと 1 つの受取人 ID に解決します。リダイレクトではその ID が単一の address= として送られます（帳簿文字列全体ではありません）。プロバイダー ID はすべてここで登録・有効である必要があります。',
			linkParamDescCurrency:
				'受取アセットコード（サーバーが小文字化）。英字・数字・「.」「_」「-」のみ。',
			linkParamDescPortal:
				'<code>address</code> に複数の <code>providerId:receiver</code> がある場合必須：そのプロバイダー ID が受取人行を選びます。ペアが 1 つだけなら任意（指定する場合は一致が必要）。CorePay のみ；リダイレクトには含まれません。',
			linkParamDescProvider:
				'<code>portal</code> の同義（同じルール）。リクエストごとに <code>portal</code> と <code>provider</code> のどちらか一方のみ。CorePay のみ；決済アプリには転送されません。',
			linkParamDescLang:
				'UI／決済アプリの言語。このサイトで有効なロケールである必要があります。省略時は en が既定です。',
			linkParamDescAmount:
				'任意の正の小数金額。決済アプリへ転送されます。',
			linkParamDescDigitize:
				'任意。<code>true</code>、<code>1</code>、<code>yes</code> のとき <code>digitize=true</code> として転送され、対応するフィアットが使えない場合にプロバイダーがデジタル代替（USDX、USDC、RUBX など）を提示できます。優先度は取引所または設定で決まります。<code>false</code>、<code>0</code>、<code>no</code>、または省略時はパラメーターを送らず—プロバイダーは未送信を false とみなします。',
			linkParamDescDonate:
				'プロバイダーが対応している場合、寄付フローを示すために donate=1 を送ります。',
			linkParamDescRc:
				'任意の繰り返しパターン（例：d、m、3d、2w）。ゲートウェイが検証します。',
			linkParamDescFiat:
				'任意のフィアット見積ティッカー（転送時に小文字化）。',
			linkParamDescDl:
				'任意の期限：値 ≤400 は現時点からの分、それより大きい値は Unix 時刻（&lt;1e12 なら秒、それ以外はミリ秒）。期限切れは拒否されます。',
			linkParamDescSwap:
				'任意の受取通貨ヒント（決済アプリ向け）。',
			linkParamDescOrg:
				'任意の組織ラベル。Unicode で最大 25 文字。',
			linkParamDescItem:
				'任意の品目／目的ラベル。Unicode で最大 40 文字。',
			linkParamDescPhoto:
				'任意の加盟店画像 URL（https、ipfs、または localhost の http）。決済アプリが https のみの場合、<code>ipfs://</code> をゲートウェイ <code>https://ipf.sk/</code> に同じパスレイアウトで置換（例：<code>ipfs://bafy…/file</code> → <code>https://ipf.sk/ipfs/bafy…/file</code>）。',
			linkParamDescItemPhoto:
				'任意の品目画像 URL（photo と同じ URL ルール）。https が必要なら <code>ipfs://</code> を <code>https://ipf.sk/</code> に書き換え。',
			linkParamDescWh:
				'任意の Webhook URL（https のみ）。指定時、CorePay は検証し生成された payment-id とともに D1 に保存し、プロバイダーへのリダイレクトには付けません。配信はバックエンドが /api/v1/data に POST したときに行われます。',
			linkParamDescData:
				'任意の JSON オブジェクト（URL エンコード）。wh がある場合のみ許可。保存前に正規化（キー順序付け・最小化）。プロバイダーの決済 URL には送られません。ある場合は送信 Webhook 上で <code>customData</code> になります。',
			linkParamsOutboundTitle: '最終プロバイダーの決済 URL が受け取るもの',
			linkParamsOutboundIntro:
				'ブラウザはリダイレクトに従い、プロバイダーの実際の決済入口—支払者が送金を完了する環境—へ進みます。CorePay は address=（解決済み受取人 ID）、currency=（小文字）、payment-id（リダイレクトごとに新規）を送ります。providers.ts で refCode があると ref-code を含みます。解決された UI 言語が英語でないとき lang= を含み、英語のときは省略します。下の任意行は GET /link で存在し有効な場合のみ送られます。data と wh はプロバイダーに送られません。コンパクト帳簿、portal、provider はこの URL に現れません。',
			linkParamsOutboundRemapNote:
				'providers.ts のプロバイダーごとの任意 remapKeys は、デフォルトのクエリキー（例：ref-code → affiliate、payment-id → txn、amount → amt）をそのプロバイダーの決済アプリ用にリネームします。マップのキーは CorePay の正規名です。省略されたキーはデフォルトのままです。表内の任意転送パラメーターにも同様です。',
			linkOutDescAddress:
				'単一の受取人 ID：選択したプロバイダーについて帳簿の受取人（その行の providerId: の後の値）。名前 address は GET /link と一致しますが、ここでは 1 つの ID であり、カンマ区切り帳簿ではありません。決済アプリは address クエリから読み取ります。',
			linkOutDescCurrency: 'リクエストの通貨を小文字化したもの。',
			linkOutDescLang:
				'決済言語が英語（既定）のときは省略。非英語の有効ロケールに解決されたとき lang= として付与。',
			linkOutDescRefCode:
				'providers.ts でこのプロバイダーに refCode がある場合に任意。remapKeys がリネームしない限り ref-code として送られます。',
			linkOutDescPaymentId:
				'必須。このリダイレクト用に CorePay が生成：ハイフンなし UUID v4、小文字 16 進（例 a1b2c3d4e5f6789012345678abcdef）。Webhook と照合に使用；remapKeys がクエリキーを変えられる場合があります。',
			linkOutDescAmount:
				'任意。GET /link で送られ有効なとき：正の小数金額。remapKeys がクエリキーを変えられる場合があります。',
			linkOutDescDigitize:
				'任意。GET /link が真の <code>digitize</code>（<code>true</code>、<code>1</code>、<code>yes</code>）のときのみ；値は <code>true</code>。false またはゲートウェイで欠落時は省略。remapKeys がクエリキーを変えられる場合があります。',
			linkOutDescDl:
				'任意。GET /link で送られ有効なとき：期限（≤400＝現時点からの分、それより大＝&lt;1e12 なら秒の Unix 時刻、それ以外はミリ秒）。期限切れはゲートウェイで拒否。',
			linkOutDescFiat:
				'任意。GET /link で送られたとき；外向き URL では小文字化。',
			linkOutDescDonate:
				'任意。GET /link で donate=1 または true のとき。',
			linkOutDescRc:
				'任意。GET /link で送られ有効な繰り返しパターン（例 d、m、3d、2w）のとき、小文字化。',
			linkOutDescSwap:
				'任意。GET /link で送られたとき（決済アプリ向けの受取通貨ヒント）。',
			linkOutDescOrg:
				'任意。GET /link で送られ有効なとき：組織ラベル、Unicode 最大 25 文字。',
			linkOutDescItem:
				'任意。GET /link で送られ有効なとき：品目／目的ラベル、Unicode 最大 40 文字。',
			linkOutDescPhoto:
				'任意。GET /link で送られ有効なとき：加盟店画像 URL（https、ipfs、または localhost の http）。https のみの UI では <code>ipfs://</code> を同等パスで <code>https://ipf.sk/</code> に（例：<code>/ipfs/…</code>）。',
			linkOutDescItemPhoto:
				'任意。GET /link で送られ有効なとき：品目画像 URL（photo と同じルール）。必要なら <code>ipfs://</code> → <code>https://ipf.sk/</code>。',
			linkExampleInboundTitle: 'GET /link の例（CorePay ゲートウェイ）',
			linkExampleInboundNote:
				'まず CorePay デプロイに到達します。その後支払者はプロバイダー自身のホストとパスへリダイレクトされます。',
			linkExampleOutboundTitle: 'プロバイダー側 URL の例（説明用）',
			linkParamsProviderCustomizationNote:
				'支払者のブラウザは最終プロバイダーでこの URL を読み込みます。別の決済リンクレイアウトに依存している、またはプロバイダーが固定形式のみを文書化している場合はカスタマイズについてお問い合わせください。',
			apiTitle: 'REST API — /api/v1/…',
			apiP1:
				'JSON 応答。OPTIONS 対応。CORS ヘッダー（例 Access-Control-Allow-Origin: *）と X-APP-Version。デプロイで API パスが異なる場合はバージョンセグメントを合わせてください。',
			apiLiProviders:
				'GET /api/v1/providers — 有効プロバイダー（停止・期限切れ除く）ごとに id, title, url, icon を含む providers 配列の JSON。',
			apiLiData:
				'POST /api/v1/data — プロバイダーのバックエンドが決済を報告：paymentId、amount、currency、status（sent または completed）、addressTo、addressFrom を必須とする厳密な JSON、任意の真偽値 <code>swap</code>。CorePay は D1 で payment-id を検索；行がなければ HTTP 200 と JSON 本文 {{ "status": "ok", "wh": "notFound" }}。あれば正規化 JSON（リンク由来の任意の <code>customData</code> を加算）を構築・署名し、保存済み wh へ X-Signature 付きで POST、最大 3 回再試行ののち HTTP 200 と {{ "status": "ok", "wh": "found", "delivered": &lt;boolean&gt; }}。本文最大 64 KiB。',
			apiLiHealth:
				'GET /api/v1/health — status, timestamp, environment, version を含む JSON（死活監視用）。',
			apiLiPing:
				'GET /api/v1/ping — status, message, timestamp を含む簡易 JSON。',
			webhooksTitle: 'Webhook と X-Signature',
			webhooksP1:
				'支払者が wh 付きで GET /link を開くと、CorePay は生成された payment-id をキーに Webhook URL と任意の data を D1 に保存し、ブラウザをプロバイダーへリダイレクトします。リダイレクト時点ではお客様のサーバーへ POST は発生しません。',
			webhooksP2:
				'プロバイダーのバックエンドは下表の必須キーを含めて <code>POST /api/v1/data</code> を呼び出し、任意で <code>swap</code>（真偽値）を追加できます—未知のキーは 400 です。CorePay はリンクの任意の <code>customData</code> とマージし、オブジェクト全体を正規化（キー順序付け・最小化）して署名し、登録済み <code>wh</code> へ <code>Content-Type: application/json</code> で <code>POST</code> します。',
			webhooksTableTitle: 'Webhook URL へ POST される JSON 本文',
			webhooksTableColKey: 'JSON キー',
			webhooksBodyDescPaymentId:
				'決済リンクの <code>payment-id</code> と同じ値：ハイフンなし UUID v4、小文字 16 進 32 文字。照合用。',
			webhooksBodyDescAmount:
				'小数を文字列（例 <code>\"100\"</code> または <code>\"3.14\"</code>）または JSON 数値；送信本文では小数文字列に正規化。<code>swap</code> が <code>true</code> のときはスワップ後の受取通貨での金額。',
			webhooksBodyDescCurrency:
				'アセットコード；CorePay が小文字化。英字・数字・「.」「_」「-」のみ。<code>swap</code> が <code>true</code> のときはプロバイダーのスワップ後に実際に渡されたアセット。',
			webhooksBodyDescSwap:
				'プロバイダーの <code>POST /api/v1/data</code> からの任意の真偽値。<code>true</code> は支払者が最初に求めたものと異なるアセットにスワップしたことを意味し、そのとき <code>amount</code> と <code>currency</code> は実際に渡されたスワップ後の値です。スワップがなければ省略または <code>false</code>。',
			webhooksBodyDescStatus:
				'<code>sent</code> — ユーザーが取引所で送金を送信／提出済み（処理中）。<code>completed</code> — プロバイダーが加盟店口座への着金を報告。',
			webhooksBodyDescAddressTo:
				'受取側の識別子（例：加盟店口座または入金 ID）。プロバイダーが報告した値。',
			webhooksBodyDescAddressFrom:
				'送金側の識別子（例：ユーザーウォレットまたは取引所アカウント ID）。プロバイダーが報告した値。',
			webhooksBodyDescCustomData:
				'支払者の GET /link に有効な <code>data</code> があった場合のみ。リンク由来の正規化 JSON オブジェクト（キー順序付け、保存時に最小化）；Webhook 全体のペイロードは送信時に再度正規化されます。',
			webhooksP3:
				'ヘッダー <code>X-Signature</code>：JSON 本文の正確な UTF-8 バイト列に対する Base64 分離 OpenPGP 署名。',
			webhooksP4:
				'配信は最大 3 回（即時、その 10 秒後、その 60 秒後）。/keys（GPG）の公開鍵で署名を検証してください。',
			webhooksExampleTitle:
				'Webhook が受け取る JSON POST 本文の例（支払者のリンクに data があった場合のみ customData）：',
			dataApiTitle: 'プロバイダーデータ中継 — POST /api/v1/data',
			dataApiP1:
				'プロバイダーのサーバー（支払者のブラウザではない）が呼び出します。本文は上表の必須 Webhook キーのみの JSON オブジェクト、任意の <code>swap</code>（真偽値）、<code>customData</code> および <code>wh</code> は含めません—宛先 URL は元の GET /link で設定済みです。',
			dataApiP2:
				'paymentId の行がなければ、応答は引き続き HTTP 200 と <code>{{ "status": "ok", "wh": "notFound" }}</code> です。行があれば CorePay は署名して登録 wh へ POST；試行完了後は <code>{{ "status": "ok", "wh": "found", "delivered": &lt;boolean&gt; }}</code>。署名が未設定、env DB_BINDING_NAME が未設定、または D1 が利用不可の場合は 503 になることがあります。',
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
				'決済状態が分かったら、paymentId、amount、currency、status（sent または completed）、addressTo、addressFrom（アセットを変更した場合は任意の真偽値 swap）を含む JSON を当方の /api/v1/data へ POST し、加盟店の登録 URL へ署名付き Webhook を配信できるようにしてください。',
			providerRequirementsReqReferral: '紹介コード',
			providerRequirementsDescReferral:
				'当方から送る利用者が正しく紐づくよう、当社向けの紹介コードを作成する。',
			providerSignatureTitle: '署名付きプロバイダーコールバック',
			providerSignatureBody:
				'選択されたプロバイダーに <code>src/data/providers.ts</code> で JWKS URL が設定されている場合、<code>POST /api/v1/data</code> にはリクエスト本文の正確な UTF-8 バイト列に対する detached compact JWS を <code>X-Signature</code> に含める必要があります。CorePay は保存済みの <code>paymentId</code> からプロバイダーを特定し、その <code>jwks.json</code> を取得して、署名がない・壊れている・誤った鍵で署名されている場合は <code>401</code> を返します。',
			jwksTitle: 'Ed25519 鍵と JWKS を生成する',
			jwksStep1:
				'Ed25519 の鍵ペアを生成し、秘密 JWK はプロバイダー側サーバーにのみ保管してください。',
			jwksStep2:
				'<code>signing-key-01</code> のような安定した <code>kid</code> を割り当ててください。',
			jwksStep3:
				'公開部分のみを <code>https://your-domain/.well-known/jwks.json</code> のような HTTPS エンドポイントで公開してください。',
			jwksStep4:
				'<code>POST /api/v1/data</code> の正確な UTF-8 JSON 本文を、<code>alg=EdDSA</code> と <code>b64=false</code> を使う detached compact JWS として署名し、<code>X-Signature</code> で送信してください。',
			jwksStep5:
				'CorePay がコールバックを検証できるように、<code>src/data/providers.ts</code> で <code>keyFile</code> に JWKS URL を設定し、必要に応じて <code>keyId</code> も設定してください。',
			jwksPrivateLabel: 'プロバイダーのバックエンドに保持する秘密 JWK',
			jwksPublicLabel:
				'<code>/.well-known/jwks.json</code> で公開する公開 JWKS',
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
				webhookUrlScheme: 'Webhook URL は https のみ使用できます。',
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
