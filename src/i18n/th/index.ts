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
				'GET /link แปลงสมุดที่อยู่ (คู่ providerId:ผู้รับ) หากมีคู่เดียว portal ไม่บังคับ หากมีหลายคู่ portal เลือกผู้ให้บริการ การเปลี่ยนเส้นทางใช้ wallet= เฉพาะผู้รับนั้น พร้อมสกุลเงินและฟิลด์อื่น—ไม่ส่งสมุดดิบทั้งเล่ม',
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
				'เอกสารอ้างอิงสำหรับนักพัฒนา CorePay: เกตเวย์ลิงก์ชำระเงิน REST API เว็บฮุก ลายเซ็น OpenPGP การส่งต่อข้อมูลผู้ให้บริการ ทะเบียนคีย์ ผู้ให้บริการ และการสนับสนุน',
			title: 'ข้อมูลระบบ',
			lead: 'ภาพรวมทางเทคนิคของการใช้งานนี้—เส้นทางสาธารณะ API HTTP วิธีลงชื่อเว็บฮุก และจะหาคีย์กับการสนับสนุนได้ที่ไหน',
			toc: 'ในหน้านี้',
			navOverview: 'ภาพรวม',
			navStack: 'สแต็ก',
			navPublicPages: 'หน้าสาธารณะ',
			navLink: 'ลิงก์ชำระเงิน (/link)',
			navGenerator: 'ตัวสร้างการฝัง',
			navApi: 'REST API',
			navWebhooks: 'เว็บฮุกและลายเซ็น',
			navDataApi: 'การส่งต่อข้อมูลผู้ให้บริการ',
			navKeys: 'ทะเบียนคีย์',
			navProviders: 'ผู้ให้บริการ',
			navSupport: 'การสนับสนุน',
			navEnv: 'ตัวแปรสภาพแวดล้อม',
			overviewTitle: 'ภาพรวม',
			overviewP1:
				'CorePay เป็นไซต์ SvelteKit ที่ส่งผู้ชำระไปยังผู้ให้บริการที่ตั้งค่า (ตลาดแลกเปลี่ยนและการเชื่อมต่อที่คล้ายกัน) แจ้งเซิร์ฟเวอร์ของคุณด้วยเว็บฮุกที่ลงชื่อได้ตามต้องการ และเปิด API JSON เล็กๆ สำหรับรายการและการส่งต่อเซิร์ฟเวอร์ถึงเซิร์ฟเวอร์',
			overviewP2:
				'ผู้ผสานมักสร้างลิงก์หรือแบบฟอร์มไปที่ GET /link ใช้ GET /api/v1/providers สำหรับรายการใน UI และตรวจสอบเนื้อเว็บฮุกด้วยคีย์สาธารณะ OpenPGP ที่เผยแพร่',
			stackTitle: 'สแต็กและการตั้งค่า',
			stackP1:
				'แอปใช้สแต็ก MOTA ĐApp (SvelteKit) ภาษาและการนำทางมาจากการตั้งค่าไซต์ (เช่น vite-plugin-config) ผู้ให้บริการชำระเงินกำหนดใน src/data/providers.ts (id URL dataUrl ตัวเลือก refId การระงับ การหมดอายุ)',
			stackP2:
				'ตัวจัดการลิงก์ชำระเงินอยู่ที่ src/lib/server/link การลงชื่อและส่งเว็บฮุกใช้ร่วมกันระหว่าง /link และ POST /api/v1/data',
			publicPagesTitle: 'หน้าสาธารณะ',
			publicPagesIntro:
				'เส้นทางสำหรับผู้ใช้ใช้คำนำหน้า [[lang]] แบบเลือกได้สำหรับภาษาที่ไม่ใช่ค่าเริ่มต้น (ภาษาเริ่มต้นไม่มีคำนำหน้า) ปลายทางเทคนิคเช่น /link และ /api/v1/… ไม่อยู่ภายใต้เซกเมนต์ภาษา',
			tableColPath: 'พาธ',
			tableColDesc: 'คำอธิบาย',
			descPathHome: 'หน้าแรกและทางเข้าไซต์',
			descPathGenerator: 'ตัวสร้างแบบฟอร์มชำระเงิน HTML แบบ static สำหรับ GET /link',
			descPathInfo: 'หน้าเอกสารทางเทคนิคนี้',
			descPathProviders: 'ไดเรกทอรีผู้ให้บริการและการเชื่อมต่อที่อ่านได้',
			descPathSupport: 'คำขอสนับสนุนและผู้ช่วย AI แบบเลือกได้',
			descPathKeys: 'ดัชนีคีย์การตรวจสอบที่เผยแพร่',
			descPathKeysGpg: 'คีย์สาธารณะ OpenPGP สำหรับตรวจสอบลายเซ็นเว็บฮุก',
			descPathKeysOric: 'รายการประเภทคีย์เพิ่มเติม (เมื่อตั้งค่า)',
			descPathLink:
				'เกตเวย์ลิงก์ชำระเงินฝั่งเซิร์ฟเวอร์ (API query string การเปลี่ยนเส้นทาง 302) ไม่มีคำนำหน้าภาษา',
			gatewayTitle: 'เกตเวย์ลิงก์ชำระเงิน — GET /link',
			gatewayP1:
				'ตรวจพารามิเตอร์ query แยกวิเคราะห์ address เป็นคู่ providerId:ผู้รับ แก้กระเป๋าสำหรับผู้ให้บริการที่เลือก (ต้องมี portal เมื่อมีมากกว่าหนึ่งคู่) ผสาน refId ของผู้ให้บริการเมื่อตั้งค่า เติม payment-id แล้วตอบ HTTP 302 ไปยัง URL ชำระเงินพร้อม wallet= ของผู้รับนั้น—ไม่ใช่ address=',
			gatewayP2:
				'จำเป็น: address (สมุดแบบกระชับ), network (รหัสเครือข่ายเป็นตัวพิมพ์เล็ก) portal (รหัสผู้ให้บริการ) จำเป็นเมื่อ address มีหลายผู้ให้บริการ ไม่บังคับเมื่อมีคู่เดียว (ถ้าส่งต้องตรงกัน) ทางเลือก: lang, currency (ตัวพิมพ์เล็ก ไม่ใส่ = สินทรัพย์ดั้งเดิมของเครือข่ายในแอปชำระเงิน), amount, dl, chain (รหัสเชนเป็นทศนิยม), fiat, donate, rc, swap, org (≤25 ตัวอักษร), item (≤40 ตัวอักษร), wh, data, photo, item-photo portal, address และ wh ไม่ถูกส่งต่อไปยังแอปชำระเงิน',
			gatewayDl:
				'dl: ค่า ≤400 ถือเป็นนาทีจากตอนนี้ ค่าที่มากกว่าเป็นกำหนดเวลา Unix (วินาทีถ้า <1e12 ไม่เช่นนั้นมิลลิวินาที) กำหนดเวลาหมดอายุจะถูกปฏิเสธ',
			generatorTitle: 'ตัวสร้างการฝังชำระเงิน',
			generatorP1:
				'หน้า /generator สร้างแบบฟอร์ม HTML แบบ static (ไม่มี JavaScript) โดย action เป็น URL /link ของไซต์นี้ พารามิเตอร์ตรงกับเกตเวย์: network จำเป็น; currency และ chain ทางเลือก (ไม่ใส่ currency = สินทรัพย์ดั้งเดิมของเครือข่าย) ใช้ origin โปรดักชันในสนิปเป็ตเมื่อเปิดใช้งานจริง',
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
			apiLiSupportAi:
				'POST /api/v1/support/ai — แชทสนับสนุนจากไซต์เท่านั้น: same-origin กับ URL ไซต์ที่ตั้งค่า ต้องมีโมดูล support.ai และ AI_API_KEY / AI_API_URL บนเซิร์ฟเวอร์ เนื้อ JSON: subject question coreId ตัวเลือก (ตรวจสอบเมื่อจำเป็น)',
			webhooksTitle: 'เว็บฮุกและ X-Signature',
			webhooksP1:
				'เมื่อเรียก /link พร้อม wh เซิร์ฟเวอร์จะ POST หลังเปลี่ยนเส้นทางสำเร็จด้วย JSON แบบ canonical ไปที่ URL นั้นพร้อม Content-Type application/json เนื้อมี paymentId provider status ok และประทับเวลา ISO (ดูตัวอย่างด้านล่าง)',
			webhooksP2:
				'หัวข้อ X-Signature เป็นลายเซ็น OpenPGP แยกแบบ Base64 ครอบคลุมไบต์ UTF-8 ของเนื้อตรงๆ (กฎ JSON canonical เดียวกัน: เรียงคีย์ในแต่ละระดับ ไม่มี undefined) คีย์ลงชื่อ: PRIVATE_WEBHOOK_GPG_PRIVATE_KEY และตัวเลือก PRIVATE_WEBHOOK_GPG_PRIVATE_KEY_PASSPHRASE (เหมือน coreport)',
			webhooksP3:
				'ส่งสูงสุดสามครั้ง (ทันที หลัง 10 วินาที หลัง 60 วินาที) ตรวจสอบลายเซ็นด้วยคีย์สาธารณะที่ระบุภายใต้ /keys (GPG)',
			dataApiTitle: 'การส่งต่อข้อมูลผู้ให้บริการ — POST /api/v1/data',
			dataApiP1:
				'ให้แบ็กเอนด์ส่ง JSON ใดๆ (เป็นอ็อบเจ็กต์) ไปยังปลายทาง HTTPS บนโฮสต์ผู้ให้บริการที่ตรงกับ dataUrl ฟิลด์ wh ถูกลบก่อนลงชื่อ เพย์โหลดที่ลงชื่อไม่มี wh โฮสต์เนมต้องตรงกันทุกประการ (ไม่หลบผ่านซับโดเมน)',
			dataApiP2:
				'หากไม่มี wh ไม่ถูกต้อง หรือไม่ใช่ HTTPS ตัวจัดการตอบ 400 ก่อนลงชื่อและบันทึกข้อผิดพลาด หากไม่มีการตั้งค่าลายเซ็น: 503 โดยไม่ส่ง',
			keyRegistryTitle: 'ทะเบียนคีย์ — /keys',
			keyRegistryP1:
				'หน้าคีย์แสดงวัสดุสาธารณะสำหรับการตรวจสอบ—คีย์ OpenPGP สำหรับลายเซ็นเว็บฮุก (GPG) และประเภทอื่น ใช้ตรวจสอบ X-Signature บนคำขอ HTTP เว็บฮุกขาเข้าของการใช้งานนี้',
			providersTitle: 'ผู้ให้บริการ — /providers',
			providersP1:
				'หน้าผู้ให้บริการแสดงการเชื่อมต่อจาก src/data/providers.ts พร้อมป้ายสถานะสำหรับรายการที่ระงับหรือหมดอายุ GET /api/v1/providers คืนชุดย่อยที่ใช้งานเดียวกันเป็น JSON สำหรับแอป',
			supportTitle: 'การสนับสนุน — /support',
			supportP1:
				'หน้าสนับสนุนอาจมีคำตอบจาก AI และ/หรือตั๋วอีเมลตามการตั้งค่าโมดูล (ดู modules.support ในการตั้งค่าไซต์) API AI สนับสนุนจำกัดการใช้จากเบราว์เซอร์ same-origin ตามที่ตั้งค่า',
			envTitle: 'สภาพแวดล้อมเซิร์ฟเวอร์ (อ้างอิง)',
			envP1:
				'ตัวแปรสภาพแวดล้อมส่วนตัวทั่วไปของโปรเจ็กต์นี้:',
			envLiWebhookKey:
				'PRIVATE_WEBHOOK_GPG_PRIVATE_KEY — คีย์ส่วนตัว OpenPGP (armored) สำหรับลงชื่อเนื้อเว็บฮุก',
			envLiWebhookPass:
				'PRIVATE_WEBHOOK_GPG_PRIVATE_KEY_PASSPHRASE — รหัสผ่านตัวเลือกสำหรับคีย์นั้น',
			envLiAiKey: 'AI_API_KEY, AI_API_URL — เมื่อเปิดใช้และตั้งค่า POST /api/v1/support/ai',
			envP2:
				'ตัวแปรสาธารณะ PUBLIC_* สามารถตั้งสำหรับการตั้งค่าตอนบิลด์ (เช่น PUBLIC_SITE_URL) การตั้งค่าที่แน่นอนขึ้นกับโฮสติงและฟีเจอร์ที่เปิด',
			versionNote:
				'การตอบกลับ API อาจมีหัวข้อ X-APP-Version (จาก VITE_APP_VERSION ตอนบิลด์)',
			deployNote:
				'เมื่อผสานให้แทนที่ต้นทางและพาธตัวอย่างด้วย URL โปรดักชันของคุณ'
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
			lead: 'ใช้คีย์เหล่านี้ตรวจสอบลายเซ็น OpenPGP แยกบนคำขอ HTTP เว็บฮุก (หัวข้อ X-Signature) สอดคล้องกับวัสดุลงชื่อที่ตั้งค่าบนการใช้งาน CorePay นี้ (ดู README: PRIVATE_WEBHOOK_GPG_PRIVATE_KEY)'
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
			requiredNote:
				'อย่างน้อยหนึ่งที่อยู่ผู้ให้บริการ เครือข่ายจำเป็น สกุลเงินทางเลือก (ไม่ใส่ = สินทรัพย์ดั้งเดิมของเครือข่ายในแอปชำระเงิน)',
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
