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
			topicGatewayBody:
				'GET /link แปลงสมุดที่อยู่ (คู่ providerId:ผู้รับ) หากมีคู่เดียว portal ไม่บังคับ หากมีหลายคู่ portal เลือกผู้ให้บริการ การเปลี่ยนเส้นทางใช้ wallet= เฉพาะผู้รับนั้น พร้อมสกุลเงินและฟิลด์อื่น—ไม่ส่งสมุดดิบทั้งเล่ม',
			topicGeneratorBody:
				'สร้างแบบฟอร์ม HTML+CSS แบบ static (ไม่มี JavaScript) ส่ง GET ไปที่ /link ของไซต์นี้—ฟิลด์เดียวกับเกตเวย์ หลายแถวที่อยู่จะมีตัวเลือกผู้ให้บริการ แถวเดียวไม่มี',
			multiProviderBody:
				'รองรับหลายผู้ให้บริการชำระเงินโดยตรง ผู้ใช้เลือกผ่านดรอปดาวน์ว่าจะจ่ายที่ไหน—บน URL /link ที่แชร์ได้ ใน HTML embed แบบ static จากเจนเนอเรเตอร์ หรือในชำระเงินของคุณผ่าน API ผู้ให้บริการ แต่ละรายการผูกผู้ให้บริการกับกระเป๋าหรือรหัสลูกค้าเพื่อให้การเปลี่ยนเส้นทาง การอ้างอิง และเว็บฮุกสอดคล้องกัน'
		},
		infoPage: {
			gatewayP1:
				'ตรวจพารามิเตอร์ query แยกวิเคราะห์ address เป็นคู่ providerId:ผู้รับ แก้กระเป๋าสำหรับผู้ให้บริการที่เลือก (ต้องมี portal เมื่อมีมากกว่าหนึ่งคู่) ผสาน refId ของผู้ให้บริการ เติม payment-id แล้วตอบ HTTP 302 ไปยัง URL ชำระเงินพร้อม wallet= ของผู้รับนั้น—ไม่ใช่ address=',
			gatewayP2:
				'จำเป็น: address (สมุดแบบกระชับ), currency (ตัวพิมพ์เล็ก) portal (รหัสผู้ให้บริการ) จำเป็นเมื่อ address มีหลายผู้ให้บริการ ไม่บังคับเมื่อมีคู่เดียว (ถ้าส่งต้องตรงกัน) ทางเลือก: lang, amount, dl, network (รหัสเชนเป็นตัวเลขฐานสิบ), fiat, donate, rc, swap, org (≤25 ตัวอักษร), item (≤40 ตัวอักษร), wh, data, photo, item-photo portal, address และ wh ไม่ถูกส่งต่อไปยังแอปชำระเงิน'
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
		generatorPage: {
			metaDescription:
				'สร้างแบบฟอร์มชำระเงิน HTML แบบ static ที่ส่งไปยัง CorePay /link พร้อมที่อยู่รับเงินตามผู้ให้บริการ และตัวเลือกผู้ให้บริการเมื่อมีมากกว่าหนึ่งราย',
			lead: 'พารามิเตอร์เดียวกับเกตเวย์ /link เพิ่มอย่างน้อยหนึ่งที่อยู่รับต่อผู้ให้บริการ แล้วสร้าง snippet HTML+CSS แบบ static (ไม่มี JavaScript) หลายแถวจะได้ดรอปดาวน์ผู้ให้บริการตามลำดับรายการ แถวเดียวไม่มีฟิลด์ portal คัดลอกไปใส่ไซต์ของคุณ',
			fieldAddressHint:
				'แต่ละแถวเชื่อมผู้ให้บริการที่ใช้งานกับกระเป๋าผู้รับหรือรหัสลูกค้า ลำดับแถวกำหนดดรอปดาวน์และค่าเริ่มต้นเมื่อมีหลายผู้ให้บริการ แถวเดียวไม่ต้องมี portal ใน embed',
			sectionNetwork: 'เครือข่าย',
			fieldNetworkId: 'รหัสเครือข่าย',
			fieldNetworkIdHint:
				'รหัสเชนทางเลือกเป็นตัวเลขฐานสิบ (เช่น 137 สำหรับ Polygon)',
			paymentVia: 'ชำระผ่าน',
			buttonPayment: 'จ่าย',
			buttonDonation: 'บริจาค',
			buttonPayWithReceiving: 'ด้วย {currency}',
			addressBookReceiverColumn: 'Core ID / กระเป๋าผู้รับ / ID'
		}
	}
};

const th: Translation = deepMergeDict(en as any, thPartial as DeepPartial<Translation>);
export default th;
