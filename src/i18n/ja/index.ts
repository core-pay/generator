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
