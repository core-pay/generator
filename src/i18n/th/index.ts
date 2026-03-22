import type { Translation } from '../i18n-types';
import type { DeepPartial } from '$lib/helpers/i18n';
import { deepMergeDict } from '$lib/helpers/i18n';
import en from '../en/index';

const thPartial: DeepPartial<Translation> = {
	language: {
		name: "ไทย",
		fullName: "ภาษาไทย",
		descriptiveName: "ไทย",
		code: "th",
		icon: "🇹🇭"
	},

	common: {
		account: "บัญชี",
		loading: "กำลังโหลด…",
		error: "ข้อผิดพลาด",
		success: "สำเร็จ",
		cancel: "ยกเลิก",
		confirm: "ยืนยัน",
		close: "ปิด",
		back: "ย้อนกลับ",
		menu: "เมนู",
		next: "ถัดไป",
		submit: "ส่ง",
		save: "บันทึก",
		edit: "แก้ไข",
		delete: "ลบ",
		logout: "ออกจากระบบ",
		online: "ออนไลน์",
		offline: "ออฟไลน์",
		theme: {
			light: "สว่าง",
			dark: "มืด",
			system: "ระบบ"
		}
	},

	helpers: {
		coreIdValidation: {
			error: "กรุณากรอก Core ID ที่ถูกต้อง",
			enterpriseError: "ที่อยู่เครือข่ายองค์กรไม่สามารถใช้สำหรับการชำระเงินได้",
			requiredError: "จำเป็นต้องระบุ Core ID"
		},
		wallet: {
			walletNotConfigured: "ยังไม่ได้ตั้งค่ากระเป๋าเงิน",
			walletNotInstalled: "ไม่ได้ติดตั้งหรือเปิดใช้งานกระเป๋าเงิน",
			walletCannotConnect: "ไม่สามารถเชื่อมต่อกระเป๋าเงินได้",
			walletConnected: "เชื่อมต่อกระเป๋าเงินแล้ว",
			walletDisconnected: "ยกเลิกการเชื่อมต่อกระเป๋าเงินแล้ว"
		}
	},

	navbar: {
		home: "หน้าแรก",
		generator: "ตัวสร้าง",
		info: "ข้อมูล",
		providers: "ผู้ให้บริการ",
		support: "ช่วยเหลือ",
		register: "สมัครสมาชิก",
		login: "เข้าสู่ระบบ",
		logout: "ออกจากระบบ",
		connect: "เชื่อมต่อ",
		disconnect: "ตัดการเชื่อมต่อ",
		profile: "โปรไฟล์",
		settings: "การตั้งค่า"
	},

	footer: {
		home: "หน้าแรก",
		ecosystem: "ระบบนิเวศ",
		applications: "แอปพลิเคชัน",
		developers: "นักพัฒนา",
		contact: "ติดต่อ",
		generator: "ตัวสร้าง",
		info: "ข้อมูล",
		providers: "ผู้ให้บริการ",
		github: "GitHub",
		payto: "PayTo",
		support: "ช่วยเหลือ",
		coretalk: "CoreTalk",
		x: "X",
		termsOfService: "เงื่อนไขการให้บริการ",
		privacyPolicy: "นโยบายความเป็นส่วนตัว",
		keyRegistry: "ทะเบียนคีย์",
		copyright: "© Copyright 2025–{year} CorePay",
		poweredBy: "ขับเคลื่อนโดย MOTA"
	},

	modules: {
		support: {
			title: "การสนับสนุน",
			supportType: "ประเภทการสนับสนุน",
			askAI: "ถาม AI",
			createTicket: "สร้างตั๋ว",
			subject: "หัวข้อ",
			question: "คำถาม",
			coreId: "Core ID",
			followUpQuestion: "คำถามติดตาม",
			askYourQuestion: "พิมพ์คำถามของคุณ…",
			send: "ส่ง",
			processing: "กำลังดำเนินการ…",
			sendTicketByEmail: "ส่งตั๋วทางอีเมล",
			aiResponse: "คำตอบจาก AI",
			errors: {
				pleaseEnterYourQuestion: "กรุณากรอกคำถามของคุณ",
				aiServiceNotAvailable: "บริการ AI ไม่พร้อมใช้งาน",
				supportEmailNotConfigured: "ยังไม่ได้ตั้งค่าอีเมลฝ่ายสนับสนุน",
				anErrorOccurredWhileAskingAI: "เกิดข้อผิดพลาดขณะสอบถาม AI",
				failedToGetAIResponse: "ไม่สามารถรับคำตอบจาก AI ได้",
				supportIsNotAvailable: "การสนับสนุนไม่พร้อมใช้งาน",
				coreIdError: "กรุณากรอก Core ID ที่ถูกต้อง"
			},
			subjects: {
				general: "สอบถามทั่วไป",
				account: "สอบถามบัญชี",
				technical: "คำถามด้านเทคนิค",
				providerListing: "รายชื่อผู้ให้บริการ",
				other: "อื่นๆ"
			}
		},
		keyRegistry: {
			keyRegistry: "ทะเบียนคีย์",
			welcome: "ยินดีต้อนรับสู่ทะเบียนคีย์ ที่นี่คุณจะพบประเภทคีย์ทั้งหมดสำหรับบริการของเรา",
			keyTypes: "ประเภทคีย์",
			keyTypeRegistry: "ทะเบียนคีย์ {key}",
			welcomeTypeRegistry: "ทะเบียนสำหรับคีย์ {key} ที่นี่มีคีย์ทั้งหมดที่ใช้ในบริการของเรา",
			keyTypeInfo: "ประเภทคีย์",
			publicKeyFor: "คีย์สาธารณะสำหรับ {keyName}",
			keyId: "รหัสคีย์: {keyId}",
			copyKey: "คัดลอกคีย์",
			downloadKey: "ดาวน์โหลด {keyName}",
			viewOnKeyServer: "ดูบนเซิร์ฟเวอร์คีย์",
			copiedToClipboard: "คัดลอกคีย์ไปยังคลิปบอร์ดแล้ว",
			failedToCopy: "คัดลอกคีย์ไม่สำเร็จ"
		}
	},

	content: {
		homePage: {
			metaTitle: 'CorePay — ลิงก์ชำระเงิน การฝัง และ API',
			metaDescription:
				'สร้าง URL ชำระเงิน /link และ HTML ฝังแบบ static เรียกดูผู้ให้บริการ ตรวจสอบลายเซ็นเว็บฮุก และอ่านเอกสารอ้างอิงระบบ CorePay — การผสาน ₡ore และพาร์ทเนอร์',
			heroTitle: 'CorePay',
			heroTagline: 'ลิงก์ชำระเงิน การฝังแบบ static และ API สำหรับ ₡ore และผู้ให้บริการพันธมิตร',
			heroLead:
				'ส่งผู้ชำระไปยังแอปที่ตั้งค่าด้วย GET /link คัดลอกแบบฟอร์ม HTML ไม่ใช้ JS จากตัวสร้าง และตรวจสอบเว็บฮุกที่ลงชื่อ OpenPGP เว็บเดียวสำหรับการผสาน คีย์ และเอกสาร',
			ctaBuildEmbed: 'สร้างการฝังชำระเงิน',
			ctaSystemInfo: 'ข้อมูลระบบ',
			ctaProviders: 'ผู้ให้บริการ',
			ctaSupport: 'การสนับสนุน',
			ctaKeyRegistry: 'ทะเบียนคีย์',
			topicsTitle: 'คุณทำอะไรที่นี่ได้บ้าง',
			topicGatewayTitle: 'เกตเวย์ลิงก์ชำระเงิน',
			topicGatewayBody:
				'GET /link แปลงสมุดที่อยู่ (คู่ providerId:ผู้รับ) หากมีคู่เดียว portal ไม่บังคับ หากมีหลายคู่ portal เลือกผู้ให้บริการ การเปลี่ยนเส้นทางใช้ address= กับรหัสผู้รับเดียว พร้อมสกุลเงินและฟิลด์อื่น—ไม่ส่งสตริงสมุดแบบคอมแพกต์ทั้งก้อน',
			topicGeneratorTitle: 'ตัวสร้างการฝังชำระเงิน',
			topicGeneratorBody:
				'สร้างแบบฟอร์ม HTML+CSS แบบ static (ไม่มี JavaScript) ส่ง GET ไปที่ /link ของไซต์นี้—ฟิลด์เดียวกับเกตเวย์ หลายแถวที่อยู่จะมีตัวเลือกผู้ให้บริการ แถวเดียวไม่มี',
			topicApiTitle: 'REST API',
			topicApiBody:
				'GET /api/v1/providers สำหรับการเชื่อมต่อที่ใช้งาน GET health และ ping สำหรับปฏิบัติการ POST /api/v1/data เพื่อส่งต่อ JSON ที่ลงชื่อไปยังปลายทาง HTTPS บนโฮสต์ dataUrl ของผู้ให้บริการเมื่อเปิดใช้',
			topicWebhooksTitle: 'เว็บฮุกที่ลงชื่อ',
			topicWebhooksBody:
				'เพย์โหลดเป็น JSON ที่บีบอัดและเรียงคีย์ ตรวจสอบลายเซ็น OpenPGP แยกใน X-Signature ด้วยคีย์สาธารณะที่เผยแพร่ในทะเบียนคีย์—เหมือนการใช้งานแบบ coreport',
			topicKeysTitle: 'ทะเบียนคีย์',
			topicKeysBody:
				'คีย์สาธารณะ OpenPGP และเอกสารที่เกี่ยวข้องสำหรับผู้ตรวจสอบและผู้ผสานเพื่อยืนยันลายเซ็นเว็บฮุกขาออกจากอินสแตนซ์ CorePay นี้',
			topicProvidersTitle: 'ไดเรกทอรีผู้ให้บริการ',
			topicProvidersBody:
				'เรียกดูตลาดแลกเปลี่ยนและแอปที่รองรับ URL ขาออก และสถานะ รายการ JSON สำหรับ UI ของคุณมาจาก API ผู้ให้บริการ',
			multiProviderTitle: 'หลายผู้ให้บริการ',
			multiProviderBody:
				'รองรับหลายผู้ให้บริการชำระเงินโดยตรง ผู้ใช้เลือกผ่านดรอปดาวน์ว่าจะจ่ายที่ไหน—บน URL /link ที่แชร์ได้ ใน HTML embed แบบ static จากเจนเนอเรเตอร์ หรือในชำระเงินของคุณผ่าน API ผู้ให้บริการ แต่ละรายการผูกผู้ให้บริการกับกระเป๋าหรือรหัสลูกค้าเพื่อให้การเปลี่ยนเส้นทาง การอ้างอิง และเว็บฮุกสอดคล้องกัน',
			ctaProviderList: 'รายชื่อผู้ให้บริการ',
			ctaBecomeProvider: 'เป็นผู้ให้บริการ',
			integrationCtaTitle: 'เริ่มรับชำระเงิน',
			integrationCtaBody:
				'พร้อมรับชำระเงินบนไซต์ของคุณหรือไม่? เปิดตัวสร้างการฝัง เพิ่มที่อยู่รับตามผู้ให้บริการ ตั้งสกุลเงินและตัวเลือก แล้วคัดลอกแบบฟอร์ม HTML แบบ static เพื่อเริ่มการผสาน',
			integrationCtaGenerateNow: 'สร้างตอนนี้'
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
			metaTitle: 'ผู้ให้บริการ — CorePay',
			metaDescription: 'ผู้ให้บริการและการเชื่อมต่อทั้งหมดที่ CorePay รองรับ',
			title: 'ผู้ให้บริการ',
			lead: 'ผู้ให้บริการและการเชื่อมต่อทั้งหมดที่ CorePay รองรับ—การชำระเงินและการผสาน CorePay เข้ากับบริการของคุณ',
			listAriaLabel: 'รายชื่อผู้ให้บริการ',
			ctaTitle: 'เป็นผู้ให้บริการ CorePay',
			ctaText:
				'ยังไม่อยู่ในรายการ? เราขยายระบบนิเวศอยู่เสมอ ติดต่อเราเพื่อให้เราพิจารณาคำขอเป็นผู้ให้บริการ',
			ctaButton: 'สมัครเป็นผู้ให้บริการ',
			badgeSuspended: 'ระงับชั่วคราว',
			badgeExpired: 'หมดอายุ',
			providers: {
				ping: {
					description:
						'🇨🇭 ตลาดแลกเปลี่ยนแบบไฮบริดในสวิตเซอร์แลนด์สำหรับสินทรัพย์ดิจิทัลและวิธีชำระเงินแบบดั้งเดิม'
				}
			}
		},
		supportPage: {
			metaTitle: 'การสนับสนุน — CorePay',
			metaDescription:
				'ขอความช่วยเหลือเกี่ยวกับ CorePay—ถาม AI หรือส่งคำขอสนับสนุนทางอีเมล'
		},
		keysPage: {
			metaTitle: 'ทะเบียนคีย์ — CorePay',
			metaDescription:
				'คีย์สาธารณะ OpenPGP สำหรับตรวจสอบลายเซ็นเว็บฮุก CorePay (X-Signature) และเพย์โหลดที่ลงชื่ออื่น',
			lead: 'ใช้คีย์เหล่านี้ตรวจสอบลายเซ็น OpenPGP แยกบนคำขอ HTTP เว็บฮุก (หัวข้อ X-Signature) ตรงกับตัวตนการลงชื่อของการใช้งาน CorePay นี้'
		},
		generatorPage: {
			metaTitle: 'การฝังชำระเงิน — CorePay',
			metaDescription:
				'สร้างแบบฟอร์มชำระเงิน HTML แบบ static ที่ส่งไปยัง CorePay /link พร้อมที่อยู่รับเงินตามผู้ให้บริการ และตัวเลือกผู้ให้บริการเมื่อมีมากกว่าหนึ่งราย',
			title: 'ตัวสร้างการฝังชำระเงิน',
			lead: 'พารามิเตอร์เดียวกับเกตเวย์ /link เพิ่มอย่างน้อยหนึ่งที่อยู่รับต่อผู้ให้บริการ แล้วสร้าง snippet HTML+CSS แบบ static (ไม่มี JavaScript) หลายแถวจะได้ดรอปดาวน์ผู้ให้บริการตามลำดับรายการ แถวเดียวไม่มีฟิลด์ portal คัดลอกไปใส่ไซต์ของคุณ',
			noProviders: 'ขณะนี้ไม่มีผู้ให้บริการที่ใช้งาน รายการที่ระงับหรือหมดอายุถูกยกเว้น',
			sectionEmbed: 'การตั้งค่าการฝัง',
			fieldLanguage: 'ภาษา',
			sectionForm: 'พารามิเตอร์',
			sectionPreview: 'ตัวอย่าง',
			sectionSnippet: 'โค้ดฝัง',
			generate: 'สร้าง HTML',
			previewOpenLinkAria: 'เปิดลิงก์ชำระเงินในแท็บใหม่',
			copy: 'คัดลอก HTML',
			copied: 'คัดลอกแล้ว',
			copyFailed: 'คัดลอกไปยังคลิปบอร์ดไม่สำเร็จ',
			brandName: 'CorePay',
			paymentVia: 'ชำระผ่าน',
			buttonPayment: 'จ่าย',
			buttonDonation: 'บริจาค',
			buttonPayWithReceiving: 'ด้วย {currency}',
			fieldAddress: 'ที่อยู่รับเงิน',
			fieldAddressHint:
				'แต่ละแถวเชื่อมผู้ให้บริการที่ใช้งานกับกระเป๋าผู้รับหรือรหัสลูกค้า เรียงแถวใหม่เพื่อกำหนดลำดับดรอปดาวน์เมื่อมีหลายผู้ให้บริการ แถวเดียวไม่ต้องมี portal ในการฝัง',
			addressBookPickProvider: 'ผู้ให้บริการ',
			addressBookReceiverPlaceholder: 'กระเป๋าหรือรหัสลูกค้า',
			addressBookReceiverColumn: 'Core ID / กระเป๋าผู้รับ / ID',
			addressBookProviderColumn: 'ผู้ให้บริการ',
			addressBookAdd: 'เพิ่ม',
			addressBookMoveUp: 'ขึ้น',
			addressBookMoveDown: 'ลง',
			addressBookDelete: 'ลบ',
			addressBookEmpty: 'ยังไม่มีที่อยู่—เลือกผู้ให้บริการ กรอกผู้รับ แล้วเพิ่ม',
			fieldCurrency: 'สกุลเงิน',
			fieldNetwork: 'เครือข่าย',
			fieldNetworkOtherOption: 'อื่น…',
			fieldNetworkCustomPlaceholder: 'ใส่ตัวย่อ เช่น btc',
			networkBackToPresets: 'กลับไปที่รายการเครือข่าย',
			sectionChain: 'เชน',
			fieldChainId: 'รหัสเชน',
			fieldChainIdHint: 'รหัสเชนทางเลือกเป็นทศนิยม (ถ้ามี)',
			fieldAmount: 'จำนวนเงิน',
			fieldDl: 'กำหนดเวลา',
			fieldDlHint:
				'≤400 = นาทีนับจากการชำระ มากกว่านั้น = Unix timestamp (วินาทีถ้า <1e12 ไม่เช่นนั้น ms)',
			fieldFiat: 'ราคาเทียบ fiat',
			fieldDonate: 'การบริจาค',
			fieldRc: 'เกิดซ้ำ',
			fieldRcHint: 'เว้นตัวเลขว่างเพื่อทำซ้ำทุกรอบ (เช่น ทุกวัน)',
			rcPeriodNone: 'ไม่มี',
			rcPeriodDay: 'วัน',
			rcPeriodMonth: 'เดือน',
			rcPeriodWeek: 'สัปดาห์',
			rcPeriodYear: 'ปี',
			fieldSwap: 'สวอป (สกุลเงินที่ส่งมอบ)',
			fieldOrg: 'องค์กร (≤25 ตัวอักษร)',
			fieldItem: 'รายการ / วัตถุประสงค์ (≤40 ตัวอักษร)',
			fieldDataJson: 'ข้อมูลเพิ่มเติม (อ็อบเจ็กต์ JSON ≤250 ตัวอักษรแบบ canonical)',
			fieldPhoto: 'URL รูปร้านค้า',
			fieldItemPhoto: 'URL รูปสินค้า',
			fieldWh: 'URL เว็บฮุก',
			fieldWhHintBefore:
				'แต่ละการส่งถูกลงชื่อด้วย OpenPGP (หัวข้อ HTTP X-Signature) ตรวจสอบเพย์โหลดด้วยคีย์สาธารณะจาก ',
			fieldWhHintAfter: '.',
			optionalLegend: 'ฟิลด์ทางเลือก',
			sectionAdvancedSettings: 'การตั้งค่าขั้นสูง',
			requiredNote: 'อย่างน้อยหนึ่งที่อยู่ผู้ให้บริการ สกุลเงินจำเป็น',
			snippetEmpty: 'รัน «สร้าง HTML» เพื่อสร้างโค้ดฝัง',
			embedNote:
				'แบบฟอร์มส่งไปที่ URL /link ของไซต์นี้ (URL แบบสัมบูรณ์จากหน้าที่คุณสร้าง) เมื่อเปิดใช้งานจริงให้แทนที่ต้นทางด้วยโดเมนโปรดักชัน',
			validation: {
				addressBookMin: 'เพิ่มอย่างน้อยหนึ่งผู้ให้บริการและหนึ่งที่อยู่รับเงิน',
				providerRequired: 'ต้องระบุผู้ให้บริการ',
				providerIdNoColon: 'รหัสผู้ให้บริการห้ามมีเครื่องหมาย «:»',
				receiverRequired: 'กระเป๋าหรือรหัสลูกค้าของผู้รับต้องไม่ว่าง',
				receiverNoComma:
					'ผู้รับห้ามมีเครื่องหมายจุลภาค (หนึ่งแถวต่อผู้ให้บริการ)',
				currencyRequired: 'ต้องระบุสกุลเงิน',
				currencyInvalid: 'รหัสสกุลเงินไม่ถูกต้อง',
				networkRequired: 'ต้องระบุเครือข่าย',
				amountInvalid: 'จำนวนเงินต้องเป็นทศนิยม (เช่น 3.14)',
				chainInvalid: 'รหัสเชนต้องเป็นตัวเลขฐานสิบเท่านั้น',
				rcInvalid: 'รูปแบบการเกิดซ้ำไม่ถูกต้อง (เช่น y, m, 3d, 2w)',
				orgTooLong: 'ชื่อองค์กรต้องไม่เกิน 25 ตัวอักษร',
				itemTooLong: 'รายการต้องไม่เกิน 40 ตัวอักษร',
				dlInvalid: 'ค่า dl (กำหนดเวลา) ไม่ถูกต้อง',
				dlPast: 'กำหนดเวลา (dl) นี้อยู่ในอดีตแล้ว',
				dataJsonInvalid: 'ข้อมูลเพิ่มเติมต้องเป็น JSON ที่ถูกต้อง',
				dataJsonNotObject: 'ข้อมูลเพิ่มเติมต้องเป็นอ็อบเจ็กต์ JSON (ไม่ใช่ array)',
				dataJsonTooLong:
					'ข้อมูลเพิ่มเติมเกิน {max} ตัวอักษรหลัง JSON แบบ canonical',
				dataRequiresWh: 'Additional data (data) requires a webhook URL (wh).',
				photoUrlScheme:
					'URL รูปต้องเป็น https, ipfs หรือ http บน localhost เท่านั้น',
				photoUrlInvalid: 'URL รูปไม่ถูกต้อง',
				itemPhotoUrlScheme:
					'URL รูปสินค้าต้องเป็น https, ipfs หรือ http บน localhost เท่านั้น',
				itemPhotoUrlInvalid: 'URL รูปสินค้าไม่ถูกต้อง',
				webhookUrlScheme:
					'URL เว็บฮุกต้องเป็น https, ipfs หรือ http บน localhost เท่านั้น',
				webhookUrlInvalid: 'URL เว็บฮุกไม่ถูกต้อง',
				addressBookTooLong:
					'สตริงที่อยู่รับเงินเกิน {max} ตัวอักษร',
				providerUnknown: 'ผู้ให้บริการไม่รู้จักหรือไม่ใช้งาน',
				providerDuplicate: 'แต่ละผู้ให้บริการใช้ได้เพียงครั้งเดียว'
			}
		}
	}
};

const th: Translation = deepMergeDict(en as any, thPartial as DeepPartial<Translation>);
export default th;
