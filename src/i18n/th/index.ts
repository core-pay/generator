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
			metaTitle: 'ข้อมูลระบบ — CorePay',
			metaDescription:
				'เอกสารอ้างอิงสำหรับนักพัฒนา CorePay: ข้อกำหนดผู้ให้บริการ การส่งต่อข้อมูล ตัวสร้างการฝัง เว็บฮุกที่ลงชื่อ การตรวจสอบ OpenPGP และ REST API',
			title: 'ข้อมูลระบบ',
			lead: 'ภาพรวมทางเทคนิคของการใช้งานนี้—ข้อกำหนดผู้ให้บริการ การส่งต่อข้อมูลระหว่างเซิร์ฟเวอร์ ตัวสร้างการฝัง การลงชื่อเว็บฮุก และ API แบบ JSON',
			toc: 'ในหน้านี้',
			navOverview: 'ภาพรวม',
			navStack: 'สแต็ก',
			navGenerator: 'ตัวสร้างการฝัง',
			navLinkParams: 'พารามิเตอร์ลิงก์ชำระเงิน',
			navApi: 'REST API',
			navWebhooks: 'เว็บฮุกและลายเซ็น',
			navDataApi: 'การส่งต่อข้อมูลผู้ให้บริการ',
			navProviderRequirements: 'ข้อกำหนดสำหรับผู้ให้บริการ',
			overviewTitle: 'ภาพรวม',
			overviewP1:
				'CorePay เป็นไซต์ SvelteKit ที่ส่งผู้ชำระไปยังผู้ให้บริการที่ตั้งค่า (ตลาดแลกเปลี่ยนและการเชื่อมต่อที่คล้ายกัน) แจ้งเซิร์ฟเวอร์ของคุณด้วยเว็บฮุกที่ลงชื่อได้ตามต้องการ และเปิด API JSON เล็กๆ สำหรับรายการและการส่งต่อเซิร์ฟเวอร์ถึงเซิร์ฟเวอร์',
			overviewP2:
				'ผู้ผสานมักสร้างลิงก์หรือแบบฟอร์มไปที่ GET /link ใช้ GET /api/v1/providers สำหรับรายการใน UI และตรวจสอบเนื้อเว็บฮุกด้วยคีย์สาธารณะ OpenPGP ที่เผยแพร่',
			stackTitle: 'สแต็กและการตั้งค่า',
			stackP1:
				'แอปใช้สแต็ก MOTA ĐApp (SvelteKit) ภาษาและการนำทางมาจากการตั้งค่าไซต์ (เช่น vite-plugin-config) ผู้ให้บริการชำระเงินกำหนดใน src/data/providers.ts (id URL dataUrl ตัวเลือก refCode remapKeys ตัวเลือก การระงับ การหมดอายุ)',
			stackP2:
				'ตัวจัดการลิงก์ชำระเงินอยู่ที่ src/lib/server/link การลงชื่อและส่งเว็บฮุกใช้ร่วมกันระหว่าง /link และ POST /api/v1/data',
			tableColRequirement: 'ข้อกำหนด',
			tableColDesc: 'คำอธิบาย',
			generatorTitle: 'ตัวสร้างการฝังชำระเงิน',
			generatorP1:
				'หน้า /generator สร้างแบบฟอร์ม HTML แบบ static (ไม่มี JavaScript) โดย action เป็น URL /link ของไซต์นี้ ฟิลด์เป็นไปตามกฎเดียวกับลิงก์ชำระเงิน (สกุลเงินจำเป็น) ใช้ origin โปรดักชันในสนิปเป็ตเมื่อเปิดใช้งานจริง',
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
				'การตอบกลับ JSON รองรับ OPTIONS การตอบกลับมีหัวข้อ CORS (เช่น Access-Control-Allow-Origin: *) และ X-APP-Version ปรับเซกเมนต์เวอร์ชันหากการใช้งานใช้พาธ API อื่น',
			apiLiProviders:
				'GET /api/v1/providers — อ็อบเจ็กต์ JSON พร้อมอาร์เรย์ providers (id, title, url, icon) ต่อผู้ให้บริการที่ใช้งาน (ไม่ถูกระงับ ไม่หมดอายุ)',
			apiLiData:
				'POST /api/v1/data — อ็อบเจ็กต์ JSON ในเนื้อ wh (URL HTTPS จำเป็น) ต้องมีโฮสต์เนมเดียวกับ dataUrl ของผู้ให้บริการที่ใช้งาน wh ถูกลบออก ที่เหลือเป็น JSON แบบ canonical ลงชื่อแล้ว POST ไปที่ wh พร้อม X-Signature เนื้อสูงสุด 64 KiB การตอบกลับ: JSON ที่ ok เป็นจริงหลังวางแผนส่ง (ลองใหม่: ทันที +10 วินาที +60 วินาที)',
			apiLiHealth:
				'GET /api/v1/health — JSON พร้อม status timestamp environment และ version สำหรับตรวจสอบ uptime',
			apiLiPing:
				'GET /api/v1/ping — JSON ง่ายๆ พร้อม status message และ timestamp',
			webhooksTitle: 'เว็บฮุกและ X-Signature',
			webhooksP1:
				'เมื่อเรียก /link พร้อม wh เซิร์ฟเวอร์จะ POST หลังเปลี่ยนเส้นทางสำเร็จด้วย JSON แบบ canonical ไปที่ URL นั้นพร้อม Content-Type application/json เนื้อมี paymentId provider status ok และประทับเวลา ISO (ดูตัวอย่างด้านล่าง)',
			webhooksP2:
				'หัวข้อ X-Signature เป็นลายเซ็น OpenPGP แยกแบบ Base64 ครอบคลุมไบต์ UTF-8 ของเนื้อตรงๆ (กฎ JSON canonical เดียวกัน: เรียงคีย์ในแต่ละระดับ ไม่มี undefined) ข้อมูลลงชื่อแบบส่วนตัวอยู่ที่เซิร์ฟเวอร์เท่านั้น ตรวจสอบเพย์โหลดด้วยคีย์สาธารณะที่เผยแพร่',
			webhooksP3:
				'ส่งสูงสุดสามครั้ง (ทันที หลัง 10 วินาที หลัง 60 วินาที) ตรวจสอบลายเซ็นด้วยคีย์สาธารณะที่ระบุภายใต้ /keys (GPG)',
			dataApiTitle: 'การส่งต่อข้อมูลผู้ให้บริการ — POST /api/v1/data',
			dataApiP1:
				'ให้แบ็กเอนด์ส่ง JSON ใดๆ (เป็นอ็อบเจ็กต์) ไปยังปลายทาง HTTPS บนโฮสต์ผู้ให้บริการที่ตรงกับ dataUrl ฟิลด์ wh ถูกลบก่อนลงชื่อ เพย์โหลดที่ลงชื่อไม่มี wh โฮสต์เนมต้องตรงกันทุกประการ (ไม่หลบผ่านซับโดเมน)',
			dataApiP2:
				'หากไม่มี wh ไม่ถูกต้อง หรือไม่ใช่ HTTPS ตัวจัดการตอบ 400 ก่อนลงชื่อและบันทึกข้อผิดพลาด หากไม่มีการตั้งค่าลายเซ็น: 503 โดยไม่ส่ง',
			providerRequirementsTitle: 'ข้อกำหนดสำหรับผู้ให้บริการ',
			providerRequirementsIntro:
				'สิ่งที่คาดหวังจากผู้ให้บริการชำระเงินที่เชื่อมกับลิงก์ชำระเงินของ CorePay: มีลิงก์ชำระเงินที่กรอกข้อมูลการโอนล่วงหน้าในพอร์ทัลของคุณ รับรหัสการชำระเงินที่เราส่ง แจ้งการชำระเงินสำเร็จถึงเรา และให้รหัสแนะนำสำหรับผู้ใช้ที่เราส่งไป',
			providerRequirementsReqPaymentLink: 'ลิงก์ชำระเงิน',
			providerRequirementsDescPaymentLink:
				'สร้างลิงก์ชำระเงินที่ทำหน้าที่กรอกข้อมูลการโอนล่วงหน้าเมื่อผู้ชำระเงินเปิดพอร์ทัลของคุณ',
			providerRequirementsReqPaymentId: 'ตัวแปรรหัสการชำระเงิน',
			providerRequirementsDescPaymentId:
				'รวมตัวแปรรหัสการชำระเงินที่เราจะส่งให้คุณ—ใช้ในเวิร์กโฟลว์และรักษาความสอดคล้องตลอดสาย',
			providerRequirementsReqWebhook: 'Webhook หลังโอนสำเร็จ',
			providerRequirementsDescWebhook:
				'หลังโอนสำเร็จ ส่ง webhook ถึงเราพร้อม: จำนวนเงิน สกุลเงิน เวลา และรหัสการชำระเงินเดียวกัน',
			providerRequirementsReqReferral: 'รหัสแนะนำ',
			providerRequirementsDescReferral:
				'สร้างรหัสแนะนำสำหรับเรา เพื่อให้ผู้ใช้ที่เราส่งไปถูกระบุแหล่งที่มาอย่างถูกต้อง',
			versionNote:
				'การตอบกลับ API อาจมีหัวข้อ X-APP-Version (จาก VITE_APP_VERSION ตอนบิลด์)'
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
			fieldDigitize: 'แปลงสินทรัพย์เป็นดิจิทัล',
			fieldDigitizeHint:
				'หากผู้ให้บริการไม่มี fiat ที่สอดคล้องกัน อนุญาตทางเลือกดิจิทัล (เช่น USD→USDC, RUB→RUBX) การตั้งค่าขึ้นกับตลาดแลกเปลี่ยนหรือการตั้งค่าของคุณ',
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
