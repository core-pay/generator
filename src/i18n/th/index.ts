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
			failedToCopy: "คัดลอกคีย์ไม่สำเร็จ",
			backToList: "กลับไปที่รายการ"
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
			linkParamsTitle: 'การประกอบลิงก์ชำระเงิน (GET /link)',
			linkParamsIntro1:
				'เส้นทางนี้คือลิงก์ชำระเงินที่ CorePay จัดรูปแบบให้: CorePay ทำให้พารามิเตอร์ของคุณเป็นมาตรฐานแล้วส่งผู้ชำระเงินไปยังแอปชำระเงินของผู้ให้บริการโดยตรง ไม่ใช่ลิงก์ค้าปลีกหรือการตลาดของผู้ให้บริการเอง—เป็นคนละผลิตภัณฑ์',
			linkParamsIntro2:
				'เรียก GET /link ที่ origin ของ CorePay เกตเวย์ตรวจสอบ query แก้ provider กับผู้รับเงิน แล้วตอบ HTTP 302 ไปยัง URL ชำระเงินที่ตั้งค่าไว้ (paymentUrl หรือ url ใน providers.ts) หากมี wh CorePay จะตรวจ wh และ data ตัวเลือก เก็บใน D1 ภายใต้ payment-id ใหม่ และไม่ใส่ wh หรือ data บน URL เปลี่ยนเส้นทาง',
			linkParamsIntro3:
				'ตัวสร้างการฝังใช้ชื่อพารามิเตอร์จากตารางแรก ตัวอย่างสีส้มเปิดค่าปัจจุบันในแท็บใหม่ สมุดที่อยู่แบบกะทัดรัด (และตัวเลือก portal ภายในสำหรับการฝังหลายผู้ให้บริการ) มีเฉพาะในคำขอไป CorePay เท่านั้น ใน GET /link ใช้ provider เป็นคำพ้องของ portal ได้ ทั้งคู่ไม่ถูกส่งไปแอปชำระเงิน บน URL ของผู้ให้บริการ address หมายถึง id ผู้รับเดียว (ที่แก้แล้ว)—ไม่ใช่สมุดคั่นด้วยจุลภาค',
			linkParamsInboundTitle: 'พารามิเตอร์ในคำขอ GET /link ของ CorePay',
			linkTableColParameter: 'พารามิเตอร์',
			linkTableColReq: 'จำเป็น / ตัวเลือก',
			linkTableColDesc: 'คำอธิบาย',
			linkReqBadgeRequired: 'จำเป็น',
			linkReqBadgeOptional: 'ตัวเลือก',
			linkParamDescAddress:
				'จำเป็นเฉพาะใน GET /link: สมุดแบบกะทัดรัดคั่นด้วยจุลภาคเป็น providerId:receiver CorePay แก้เป็นหนึ่ง provider และหนึ่ง id ผู้รับ เมื่อเปลี่ยนเส้นทาง id นั้นส่งเป็น address= เดียว (ไม่ใช่ทั้งสตริงสมุด) ทุก id ผู้ให้บริการต้องลงทะเบียนและใช้งานที่นี่',
			linkParamDescCurrency:
				'รหัสสินทรัพย์ที่รับ (เซิร์ฟเวอร์แปลงเป็นตัวพิมพ์เล็ก) ใช้ได้เฉพาะตัวอักษร ตัวเลข «.» «_» และ «-»',
			linkParamDescPortal:
				'เมื่อ <code>address</code> มีหลายคู่ <code>providerId:receiver</code> จำเป็น: id ผู้ให้บริการนั้นเลือกแถวผู้รับ หากมีคู่เดียวเป็นตัวเลือก (ถ้ามีต้องตรงกับ id นั้น) เฉพาะ CorePay ไม่ส่งตอนเปลี่ยนเส้นทาง',
			linkParamDescProvider:
				'คำพ้องของ <code>portal</code> (กฎเดียวกัน) ส่งเพียงอย่างใดอย่างหนึ่งระหว่าง <code>portal</code> กับ <code>provider</code> ต่อคำขอ เฉพาะ CorePay ไม่ส่งต่อไปแอปชำระเงิน',
			linkParamDescLang:
				'ภาษาของ UI / แอปชำระเงิน ต้องเป็น locale ที่เปิดใช้บนไซต์นี้ ละเว้นเพื่อค่าเริ่มต้น en',
			linkParamDescAmount:
				'จำนวนเงินทศนิยมบวกตัวเลือก ส่งต่อไปแอปชำระเงิน',
			linkParamDescDigitize:
				'ตัวเลือก เมื่อ <code>true</code> <code>1</code> หรือ <code>yes</code> ส่งต่อเป็น <code>digitize=true</code> เพื่อให้ผู้ให้บริการเสนอทางเลือกดิจิทัล (USDX USDC RUBX …) เมื่อ fiat ที่ตรงกันไม่มี ลำดับความสำคัญตั้งโดยแลกเปลี่ยนหรือการตั้งค่าของคุณ เมื่อ <code>false</code> <code>0</code> <code>no</code> หรือไม่ส่ง จะไม่ส่งพารามิเตอร์—ผู้ให้บริการถือว่าไม่ส่งคือ false',
			linkParamDescDonate:
				'ส่ง donate=1 เพื่อทำเครื่องหมายโฟลว์บริจาคเมื่อผู้ให้บริการรองรับ',
			linkParamDescRc:
				'รูปแบบเกิดซ้ำตัวเลือก (เช่น d m 3d 2w) เกตเวย์ตรวจสอบ',
			linkParamDescFiat:
				'ตัวบ่งชี้ราคา fiat ตัวเลือก (ส่งต่อเป็นตัวพิมพ์เล็ก)',
			linkParamDescDl:
				'กำหนดเวลาตัวเลือก: ค่า ≤400 นับเป็นนาทีจากตอนนี้ มากกว่าเป็น Unix (วินาทีถ้า &lt;1e12 ไม่เช่นนั้น ms) เกินกำหนดถูกปฏิเสธ',
			linkParamDescSwap:
				'คำใบ้สกุลเงินที่ส่งมอบตัวเลือกสำหรับแอปชำระเงิน',
			linkParamDescOrg:
				'ป้ายองค์กรตัวเลือก สูงสุด 25 ตัวอักษร Unicode',
			linkParamDescItem:
				'ป้ายรายการหรือวัตถุประสงค์ตัวเลือก สูงสุด 40 ตัวอักษร Unicode',
			linkParamDescPhoto:
				'URL รูปร้านค้าตัวเลือก (https ipfs หรือ http บน localhost) หากแอปรับเฉพาะ https ให้แทน <code>ipfs://</code> ด้วยเกตเวย์ <code>https://ipf.sk/</code> ในเลย์เอาต์พาธเดียวกัน (เช่น <code>ipfs://bafy…/file</code> → <code>https://ipf.sk/ipfs/bafy…/file</code>)',
			linkParamDescItemPhoto:
				'URL รูปรายการตัวเลือก (กฎ URL เดียวกับ photo) รวมการเขียน <code>ipfs://</code> เป็น <code>https://ipf.sk/</code> เมื่อต้องการ https',
			linkParamDescWh:
				'URL webhook ตัวเลือก (เฉพาะ https) หากตั้ง CorePay ตรวจ เก็บใน D1 กับ payment-id ที่สร้าง และไม่แนบกับการเปลี่ยนเส้นทางไปผู้ให้บริการ การส่งเกิดเมื่อแบ็กเอนด์ของคุณ POST รายละเอียดการชำระไป /api/v1/data',
			linkParamDescData:
				'อ็อบเจ็กต์ JSON ตัวเลือก (เข้ารหัส URL) อนุญาตเฉพาะเมื่อมี wh ก่อนเก็บจะทำให้เป็นมาตรฐาน (เรียงคีย์ ย่อ) ไม่ส่งบน URL ชำระเงินของผู้ให้บริการ หากมีจะกลายเป็น <code>customData</code> ใน webhook ขาออก',
			linkParamsOutboundTitle: 'สิ่งที่ URL ชำระเงินของผู้ให้บริการปลายทางได้รับ',
			linkParamsOutboundIntro:
				'เบราว์เซอร์ตามการเปลี่ยนเส้นทางไปจุดเข้าชำระเงินจริงของผู้ให้บริการ—ที่ผู้ชำระเงินทำการโอนให้เสร็จ CorePay ส่ง address= (id ผู้รับที่แก้แล้ว) currency= (ตัวพิมพ์เล็ก) และ payment-id (ใหม่ทุกครั้งที่เปลี่ยนเส้นทาง) มี ref-code เมื่อ providers.ts ตั้ง refCode มี lang= เมื่อภาษา UI ที่แก้แล้วไม่ใช่อังกฤษ ข้ามสำหรับอังกฤษ แต่ละแถวตัวเลือกด้านล่างส่งเฉพาะเมื่อมีและถูกต้องบน GET /link พารามิเตอร์ data และ wh ไม่ส่งไปผู้ให้บริการ สมุดแบบกะทัดรัด portal และ provider ไม่ปรากฏบน URL นี้',
			linkParamsOutboundRemapNote:
				'remapKeys ต่อผู้ให้บริการใน providers.ts เปลี่ยนชื่อคีย์ query เริ่มต้น (เช่น ref-code → affiliate payment-id → txn amount → amt) สำหรับแอปชำระเงินของผู้ให้บริการนั้น คีย์ในแผนที่เป็นชื่อมาตรฐานของ CorePay คีย์ที่ไม่ระบุคงค่าเริ่มต้น ใช้กับพารามิเตอร์ตัวเลือกทุกตัวในตาราง',
			linkOutDescAddress:
				'id ผู้รับเดียว: ผู้รับจากสมุดของคุณสำหรับผู้ให้บริการที่เลือก (ค่าหลัง providerId: ในแถวนั้น) ชื่อ address ตรงกับ GET /link แต่ที่นี่เป็น id เดียว ไม่ใช่สมุดคั่นด้วยจุลภาค แอปชำระเงินอ่านจากพารามิเตอร์ query address',
			linkOutDescCurrency: 'สกุลเงินจากคำขอเป็นตัวพิมพ์เล็ก',
			linkOutDescLang:
				'ข้ามเมื่อภาษาการชำระเป็นอังกฤษ (ค่าเริ่มต้น) ส่งเป็น lang= เมื่อคำขอแก้เป็น locale ที่ไม่ใช่อังกฤษและเปิดใช้บนไซต์นี้',
			linkOutDescRefCode:
				'ตัวเลือกเมื่อ providers.ts ตั้ง refCode สำหรับผู้ให้บริการนี้ ส่งเป็น ref-code เว้นแต่ remapKeys เปลี่ยนชื่อ',
			linkOutDescPaymentId:
				'จำเป็น CorePay สร้างสำหรับการเปลี่ยนเส้นทางนี้: UUID v4 ไม่มีขีด เลขฐานสิบหกตัวพิมพ์เล็ก (เช่น a1b2c3d4e5f6789012345678abcdef) ใช้ใน webhook และการกระทบยอด remapKeys อาจเปลี่ยนชื่อคีย์ query',
			linkOutDescAmount:
				'ตัวเลือก รวมเมื่อส่งบน GET /link และถูกต้อง: จำนวนทศนิยมบวก remapKeys อาจเปลี่ยนชื่อคีย์ query',
			linkOutDescDigitize:
				'ตัวเลือก รวมเฉพาะเมื่อ GET /link ส่ง <code>digitize</code> เป็นจริง (<code>true</code> <code>1</code> หรือ <code>yes</code>) ค่าเป็น <code>true</code> ข้ามเมื่อ false หรือไม่มีบนเกตเวย์ remapKeys อาจเปลี่ยนชื่อคีย์ query',
			linkOutDescDl:
				'ตัวเลือก รวมเมื่อส่งบน GET /link และถูกต้อง: กำหนดเวลา (≤400 = นาทีจากตอนนี้ มากกว่า = Unix เป็นวินาทีถ้า &lt;1e12 ไม่เช่นนั้น ms) เกินกำหนดเกตเวย์ปฏิเสธ',
			linkOutDescFiat:
				'ตัวเลือก รวมเมื่อส่งบน GET /link ค่าบน URL ขาออกเป็นตัวพิมพ์เล็ก',
			linkOutDescDonate:
				'ตัวเลือก รวมเมื่อ donate=1 หรือ true บน GET /link',
			linkOutDescRc:
				'ตัวเลือก รวมเมื่อส่งบน GET /link และรูปแบบเกิดซ้ำถูกต้อง (เช่น d m 3d 2w) ตัวพิมพ์เล็ก',
			linkOutDescSwap:
				'ตัวเลือก รวมเมื่อส่งบน GET /link (คำใบ้สกุลเงินที่ส่งมอบ)',
			linkOutDescOrg:
				'ตัวเลือก รวมเมื่อส่งบน GET /link และถูกต้อง: ป้ายองค์กรสูงสุด 25 ตัวอักษร Unicode',
			linkOutDescItem:
				'ตัวเลือก รวมเมื่อส่งบน GET /link และถูกต้อง: ป้ายรายการหรือวัตถุประสงค์สูงสุด 40 ตัวอักษร Unicode',
			linkOutDescPhoto:
				'ตัวเลือก รวมเมื่อส่งบน GET /link และถูกต้อง: URL รูปร้านค้า (https ipfs หรือ http บน localhost) สำหรับ UI เฉพาะ https ให้เขียน <code>ipfs://</code> เป็น <code>https://ipf.sk/</code> คงพาธเทียบเท่า (เช่นผ่าน <code>/ipfs/…</code>)',
			linkOutDescItemPhoto:
				'ตัวเลือก รวมเมื่อส่งบน GET /link และถูกต้อง: URL รูปรายการ (กฎเดียวกับ photo) รวม <code>ipfs://</code> → <code>https://ipf.sk/</code> เมื่อจำเป็น',
			linkExampleInboundTitle: 'ตัวอย่าง GET /link (เกตเวย์ CorePay)',
			linkExampleInboundNote:
				'คำขอไปที่การใช้งาน CorePay ของคุณก่อน จากนั้นผู้ชำระเงินถูกเปลี่ยนเส้นทางไปโฮสต์และพาธของผู้ให้บริการ',
			linkExampleOutboundTitle: 'ตัวอย่าง URL ที่ผู้ให้บริการ (อธิบาย)',
			linkParamsProviderCustomizationNote:
				'เบราว์เซอร์ของผู้ชำระเงินโหลด URL นี้ที่ผู้ให้บริการปลายทาง หากคุณพึ่งพาเลย์เอาต์ลิงก์ชำระเงินแบบอื่น หรือผู้ให้บริการมีเฉพาะรูปแบบคงที่ในเอกสาร ติดต่อเราเพื่อปรับแต่ง',
			apiTitle: 'REST API — /api/v1/…',
			apiP1:
				'การตอบกลับ JSON รองรับ OPTIONS การตอบกลับมีหัวข้อ CORS (เช่น Access-Control-Allow-Origin: *) และ X-APP-Version ปรับเซกเมนต์เวอร์ชันหากการใช้งานใช้พาธ API อื่น',
			apiLiProviders:
				'GET /api/v1/providers — อ็อบเจ็กต์ JSON พร้อมอาร์เรย์ providers (id, title, url, icon) ต่อผู้ให้บริการที่ใช้งาน (ไม่ถูกระงับ ไม่หมดอายุ)',
			apiLiData:
				'POST /api/v1/data — แบ็กเอนด์ผู้ให้บริการรายงานการชำระ: JSON เข้มงวดพร้อม paymentId amount currency status (sent หรือ completed) addressTo addressFrom บังคับ และ boolean ตัวเลือก <code>swap</code> CorePay ค้น payment-id ใน D1 หากไม่มีแถว HTTP 200 พร้อมเนื้อ JSON {{ "status": "ok", "wh": "notFound" }} หากมีสร้าง JSON มาตรฐาน (บวก <code>customData</code> ตัวเลือกจากลิงก์) ลงชื่อ POST ไปยัง wh ที่เก็บพร้อม X-Signature ลองใหม่สูงสุดสามครั้ง แล้ว HTTP 200 พร้อม {{ "status": "ok", "wh": "found", "delivered": &lt;boolean&gt; }} เนื้อสูงสุด 64 KiB',
			apiLiHealth:
				'GET /api/v1/health — JSON พร้อม status timestamp environment และ version สำหรับตรวจสอบ uptime',
			apiLiPing:
				'GET /api/v1/ping — JSON ง่ายๆ พร้อม status message และ timestamp',
			webhooksTitle: 'เว็บฮุกและ X-Signature',
			webhooksP1:
				'เมื่อผู้ชำระเงินเปิด GET /link พร้อม wh CorePay เก็บ URL webhook และข้อมูลตัวเลือกใน D1 ภายใต้ payment-id ที่สร้าง แล้วเปลี่ยนเส้นทางเบราว์เซอร์ไปผู้ให้บริการ ไม่มี POST ไปเซิร์ฟเวอร์ของคุณในจังหวะเปลี่ยนเส้นทาง',
			webhooksP2:
				'แบ็กเอนด์ผู้ให้บริการเรียก <code>POST /api/v1/data</code> พร้อมคีย์บังคับในตารางด้านล่าง และอาจเพิ่ม <code>swap</code> (boolean) ตัวเลือก—คีย์ที่ไม่รู้จักได้ 400 CorePay รวมกับ <code>customData</code> ตัวเลือกจากลิงก์ ทำให้อ็อบเจ็กต์ทั้งก้อนเป็นมาตรฐาน (เรียงคีย์ ย่อ) ลงชื่อ แล้ว <code>POST</code> ไปยัง <code>wh</code> ที่ลงทะเบียนด้วย <code>Content-Type: application/json</code>',
			webhooksTableTitle: 'เนื้อ JSON ที่ POST ไปยัง URL webhook ของคุณ',
			webhooksTableColKey: 'คีย์ JSON',
			webhooksBodyDescPaymentId:
				'ค่าเดียวกับ <code>payment-id</code> บนลิงก์ชำระเงิน: UUID v4 ไม่มีขีด อักขระ hex ตัวพิมพ์เล็ก 32 ตัว ใช้กระทบยอด',
			webhooksBodyDescAmount:
				'จำนวนทศนิยมเป็นสตริง (เช่น <code>\"100\"</code> หรือ <code>\"3.14\"</code>) หรือตัวเลข JSON ปรับเป็นสตริงทศนิยมในเนื้อขาออก เมื่อ <code>swap</code> เป็น <code>true</code> นี่คือจำนวนในสกุลเงินที่ส่งมอบ (หลังสวอป)',
			webhooksBodyDescCurrency:
				'รหัสสินทรัพย์ CorePay แปลงเป็นตัวพิมพ์เล็ก ใช้ได้เฉพาะตัวอักษร ตัวเลข «.» «_» และ «-» เมื่อ <code>swap</code> เป็น <code>true</code> นี่คือสินทรัพย์หลังสวอปของผู้ให้บริการ',
			webhooksBodyDescSwap:
				'boolean ตัวเลือกจาก <code>POST /api/v1/data</code> ของผู้ให้บริการ <code>true</code> หมายถึงสวอปเป็นสินทรัพย์อื่นจากที่ผู้ชำระเงินขอไว้ <code>amount</code> และ <code>currency</code> จึงเป็นค่าหลังสวอปที่ส่งมอบจริง ละเว้นหรือ <code>false</code> เมื่อไม่มีสวอป',
			webhooksBodyDescStatus:
				'<code>sent</code> — ผู้ใช้ส่งหรือส่งมอบการโอนที่แลกเปลี่ยน (ระหว่างทาง) <code>completed</code> — ผู้ให้บริการรายงานว่าเงินเข้าบัญชีร้านค้าแล้ว',
			webhooksBodyDescAddressTo:
				'ตัวระบุฝั่งรับ (เช่น บัญชีร้านค้าหรือ id การฝาก) ตามที่ผู้ให้บริการรายงาน',
			webhooksBodyDescAddressFrom:
				'ตัวระบุฝั่งส่ง (เช่น กระเป๋าผู้ใช้หรือ id บัญชีแลกเปลี่ยน) ตามที่ผู้ให้บริการรายงาน',
			webhooksBodyDescCustomData:
				'มีเฉพาะเมื่อ GET /link ของผู้ชำระเงินมี <code>data</code> ที่ถูกต้อง อ็อบเจ็กต์ JSON มาตรฐานจากลิงก์ (เรียงคีย์ ย่อเมื่อเก็บ) เพย์โหลด webhook ทั้งก้อนถูกทำมาตรฐานอีกครั้งตอนส่ง',
			webhooksP3:
				'หัวข้อ <code>X-Signature</code>: ลายเซ็น OpenPGP แยกแบบ Base64 ครอบคลุมไบต์ UTF-8 ที่ตรงกันของเนื้อ JSON',
			webhooksP4:
				'การส่งใช้สูงสุดสามครั้ง (ทันที แล้วหลัง 10 วินาที แล้วหลัง 60 วินาที) ตรวจลายเซ็นด้วยคีย์สาธารณะภายใต้ /keys (GPG)',
			webhooksExampleTitle:
				'ตัวอย่างเนื้อ JSON POST ที่ webhook ของคุณรับ (customData เฉพาะเมื่อลิงก์ของผู้ชำระเงินมี data):',
			dataApiTitle: 'การส่งต่อข้อมูลผู้ให้บริการ — POST /api/v1/data',
			dataApiP1:
				'เรียกจากเซิร์ฟเวอร์ผู้ให้บริการ (ไม่ใช่เบราว์เซอร์ผู้ชำระเงิน) เนื้อต้องเป็นอ็อบเจ็กต์ JSON ที่มีเฉพาะคีย์ webhook บังคับจากตารางด้านบน boolean ตัวเลือก <code>swap</code> และไม่มี <code>customData</code> หรือ <code>wh</code>—URL ปลายทางตั้งตอน GET /link เดิม',
			dataApiP2:
				'หากไม่มีแถวสำหรับ paymentId การตอบกลับยังคง HTTP 200 พร้อม <code>{{ "status": "ok", "wh": "notFound" }}</code> หากมีแถว CorePay ลงชื่อและ POST ไปยัง wh ที่ลงทะเบียน การตอบกลับคือ <code>{{ "status": "ok", "wh": "found", "delivered": &lt;boolean&gt; }}</code> หลังครบการลอง หากไม่ได้ตั้งค่าลายเซ็น env DB_BINDING_NAME ไม่ตั้ง หรือ D1 ไม่พร้อม อาจได้ 503',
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
				'เมื่อทราบสถานะการชำระ ให้ส่ง JSON มาที่ /api/v1/data ของเราพร้อม paymentId amount currency status (sent หรือ completed) addressTo และ addressFrom (และ boolean ตัวเลือก swap หากเปลี่ยนสินทรัพย์) เพื่อให้เราส่ง webhook ที่ลงชื่อไปยัง URL ที่ร้านค้าลงทะเบียน',
			providerRequirementsReqReferral: 'รหัสแนะนำ',
			providerRequirementsDescReferral:
				'สร้างรหัสแนะนำสำหรับเรา เพื่อให้ผู้ใช้ที่เราส่งไปถูกระบุแหล่งที่มาอย่างถูกต้อง',
			providerSignatureTitle: 'Callback ที่ผู้ให้บริการลงลายเซ็น',
			providerSignatureBody:
				'เมื่อผู้ให้บริการที่เลือกมีการตั้งค่า URL ของ JWKS ใน <code>src/data/providers.ts</code>, <code>POST /api/v1/data</code> ต้องมี detached compact JWS ใน <code>X-Signature</code> ครอบคลุมเนื้อคำขอ UTF-8 ที่ตรงกันทั้งหมด CorePay จะระบุผู้ให้บริการจาก <code>paymentId</code> ที่เก็บไว้, ดึง <code>jwks.json</code> ของผู้ให้บริการนั้น และตอบกลับ <code>401</code> หากลายเซ็นหายไป, รูปแบบไม่ถูกต้อง หรือเซ็นด้วยคีย์ผิดชุด',
			jwksTitle: 'สร้างคีย์ Ed25519 และ JWKS',
			jwksStep1:
				'สร้างคู่คีย์ Ed25519 และเก็บ JWK ส่วนตัวไว้บนเซิร์ฟเวอร์ของคุณเท่านั้น',
			jwksStep2:
				'กำหนด <code>kid</code> ที่คงที่ เช่น <code>signing-key-01</code>',
			jwksStep3:
				'เผยแพร่เฉพาะส่วนสาธารณะผ่านปลายทาง HTTPS เช่น <code>https://your-domain/.well-known/jwks.json</code>',
			jwksStep4:
				'ลงลายเซ็นเนื้อ JSON แบบ UTF-8 ที่ตรงกันของ <code>POST /api/v1/data</code> เป็น detached compact JWS ด้วย <code>alg=EdDSA</code> และ <code>b64=false</code> แล้วส่งใน <code>X-Signature</code>',
			jwksStep5:
				'ตั้งค่า <code>keyFile</code> เป็น URL ของ JWKS ของคุณ และเลือกตั้ง <code>keyId</code> ใน <code>src/data/providers.ts</code> เพื่อให้ CorePay ตรวจสอบ callback ได้',
			jwksPrivateLabel: 'JWK ส่วนตัวที่เก็บไว้บนแบ็กเอนด์ของผู้ให้บริการ',
			jwksPublicLabel:
				'JWKS สาธารณะที่เผยแพร่ที่ <code>/.well-known/jwks.json</code>',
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
						'🇨🇭 ตลาดแลกเปลี่ยนแบบไฮบริดในสวิตเซอร์แลนด์สำหรับสกุลเงินดิจิทัลและสินทรัพย์ดิจิทัลที่ถูกแปลงรูป'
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
				webhookUrlScheme: 'URL เว็บฮุกต้องใช้ https เท่านั้น',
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
