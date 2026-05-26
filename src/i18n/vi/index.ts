import type { Translation } from '../i18n-types';
import type { DeepPartial } from '$lib/helpers/i18n';
import { deepMergeDict } from '$lib/helpers/i18n';
import en from '../en/index';

const viPartial: DeepPartial<Translation> = {
	language: {
		name: 'Tiếng Việt',
		fullName: 'Tiếng Việt',
		descriptiveName: 'Tiếng Việt',
		code: 'vi',
		icon: '🇻🇳'
	},
	navbar: {
		home: 'Trang chủ',
		generator: 'Trình tạo',
		info: 'Thông tin',
		providers: 'Nhà cung cấp',
		support: 'Hỗ trợ'
	},
	footer: {
		home: 'Trang chủ',
		ecosystem: 'Hệ sinh thái',
		developers: 'Nhà phát triển',
		contact: 'Liên hệ',
		generator: 'Trình tạo',
		info: 'Thông tin',
		providers: 'Nhà cung cấp',
		support: 'Hỗ trợ',
		termsOfService: 'Điều khoản dịch vụ',
		privacyPolicy: 'Chính sách riêng tư',
		keyRegistry: 'Kho khóa'
	},
	content: {
		homePage: {
			metaTitle: 'CorePay — Liên kết thanh toán, biểu mẫu nhúng và API',
			metaDescription:
				'Tạo URL thanh toán /link và biểu mẫu HTML tĩnh, duyệt nhà cung cấp, xác minh chữ ký webhook và đọc tài liệu tham chiếu hệ thống CorePay.',
			heroTitle: 'CorePay',
			heroTagline: 'Liên kết thanh toán, biểu mẫu tĩnh và API cho ₡ore và các nhà cung cấp đối tác.',
			heroLead:
				'Gửi người trả tiền đến các ứng dụng đã cấu hình bằng GET /link, sao chép biểu mẫu HTML không cần JavaScript từ trình tạo và xác minh webhook được ký bằng JOSE.',
			ctaBuildEmbed: 'Tạo biểu mẫu thanh toán',
			ctaSystemInfo: 'Thông tin hệ thống',
			ctaProviders: 'Nhà cung cấp',
			ctaSupport: 'Hỗ trợ',
			ctaKeyRegistry: 'Kho khóa',
			topicsTitle: 'Bạn có thể làm gì ở đây',
			topicGatewayTitle: 'Cổng liên kết thanh toán',
			topicGatewayBody:
				'GET /link phân tích sổ địa chỉ (các cặp providerId:receiver). Với một cặp, portal hoặc provider là tùy chọn; với nhiều cặp, portal hoặc provider sẽ chọn nhà cung cấp. Chuyển hướng sử dụng address= với đúng một ID người nhận đó, cùng currency và các trường khác, chứ không gửi cả chuỗi sổ địa chỉ gọn. portal và provider không bao giờ được chuyển tiếp.',
			topicGeneratorTitle: 'Trình tạo biểu mẫu thanh toán',
			topicGeneratorBody:
				'Tạo một biểu mẫu HTML+CSS đơn giản (không JavaScript) gửi tới /link của trang này với cùng các trường như cổng. Nhiều dòng địa chỉ sẽ thêm bộ chọn nhà cung cấp; một dòng thì không.',
			topicApiTitle: 'API REST',
			topicApiBody:
				'GET /api/v1/providers cho các tích hợp đang hoạt động; GET health và ping cho vận hành; POST /api/v1/data từ backend của nhà cung cấp để kích hoạt việc gửi có chữ ký tới URL webhook đã lưu cùng payment-id.',
			topicWebhooksTitle: 'Webhook đã ký',
			topicWebhooksBody:
				'Người bán có thể đăng ký wh trên GET /link; sau khi bạn POST các trường thanh toán tới /api/v1/data, CorePay sẽ gửi JSON tối giản canonical kèm X-Signature (detached compact JWS, EdDSA). Xác minh bằng /.well-known/jwks.json.',
			topicKeysTitle: 'Khóa ký webhook',
			topicKeysBody:
				'Khóa công khai Ed25519 ở dạng JWKS tại /.well-known/jwks.json dành cho kiểm toán viên và bên tích hợp xác minh chữ ký webhook gửi ra từ phiên bản CorePay này.',
			topicProvidersTitle: 'Danh mục nhà cung cấp',
			topicProvidersBody:
				'Duyệt các sàn giao dịch và ứng dụng được hỗ trợ, URL đầu ra và trạng thái. Danh sách JSON cho giao diện của bạn đến từ API nhà cung cấp.',
			multiProviderTitle: 'Hỗ trợ nhiều nhà cung cấp',
			multiProviderBody:
				'Nhiều nhà cung cấp thanh toán được hỗ trợ sẵn. Người dùng cuối chọn nơi thanh toán bằng danh sách thả xuống trên URL /link có thể chia sẻ, trong biểu mẫu HTML tĩnh từ trình tạo hoặc trong quy trình thanh toán riêng của bạn dùng API nhà cung cấp. Mỗi mục gắn một nhà cung cấp với ví nhận hoặc ID khách hàng để việc chuyển hướng, mã giới thiệu và webhook luôn nhất quán.',
			ctaProviderList: 'Danh sách nhà cung cấp',
			ctaBecomeProvider: 'Trở thành nhà cung cấp mới',
			integrationCtaTitle: 'Bắt đầu nhận thanh toán',
			integrationCtaBody:
				'Sẵn sàng nhận thanh toán trên trang của bạn chưa? Mở trình tạo nhúng, thêm địa chỉ nhận cho từng nhà cung cấp, đặt currency, rồi sao chép biểu mẫu HTML tĩnh để bắt đầu tích hợp.',
			integrationCtaGenerateNow: 'Tạo ngay'
		},
		providersPage: {
			metaTitle: 'Nhà cung cấp — CorePay',
			metaDescription: 'Tất cả nhà cung cấp và tích hợp được CorePay hỗ trợ.',
			title: 'Nhà cung cấp',
			lead: 'Tất cả nhà cung cấp và tích hợp được CorePay hỗ trợ.',
			listAriaLabel: 'Danh sách nhà cung cấp',
			ctaTitle: 'Trở thành nhà cung cấp CorePay',
			ctaText: 'Chưa có trong danh sách? Chúng tôi luôn mở rộng hệ sinh thái. Hãy liên hệ và chúng tôi sẽ xem xét hồ sơ của bạn.',
			ctaButton: 'Đăng ký',
			badgeSuspended: 'Tạm ngưng',
			badgeExpired: 'Hết hạn',
			providers: {
				ping: {
					description: '🇨🇭 Nền tảng giao dịch lai có trụ sở tại Thụy Sĩ dành cho tiền mã hóa và phương thức thanh toán truyền thống.'
				}
			}
		},
		supportPage: {
			metaTitle: 'Hỗ trợ — CorePay',
			metaDescription: 'Nhận trợ giúp với CorePay — hỏi AI hoặc gửi yêu cầu hỗ trợ qua email.'
		},
		keysPage: {
			metaTitle: 'Kho khóa — CorePay',
			metaDescription: 'Khóa ký theo kiểu JWKS để xác minh chữ ký webhook của CorePay.',
			lead: 'Sử dụng /.well-known/jwks.json để xác minh detached compact JWS trên các yêu cầu webhook HTTP.'
		},
		generatorPage: {
			metaTitle: 'Biểu mẫu thanh toán — CorePay',
			title: 'Trình tạo biểu mẫu thanh toán',
			lead: 'Điền cùng các tham số như cổng /link, thêm ít nhất một địa chỉ nhận theo nhà cung cấp rồi tạo đoạn mã HTML+CSS tĩnh.',
			sectionEmbed: 'Cài đặt nhúng',
			fieldLanguage: 'Ngôn ngữ',
			sectionForm: 'Tham số',
			sectionPreview: 'Xem trước',
			sectionSnippet: 'Mã nhúng',
			generate: 'Tạo HTML',
			copy: 'Sao chép HTML',
			copied: 'Đã sao chép',
			paymentVia: 'Thanh toán qua',
			buttonPayment: 'Thanh toán',
			fieldAddress: 'Địa chỉ nhận',
			addressBookPickProvider: 'Nhà cung cấp',
			addressBookAdd: 'Thêm',
			addressBookDelete: 'Xóa',
			fieldCurrency: 'Tiền tệ',
			fieldAmount: 'Số tiền',
			fieldWh: 'URL webhook',
			requiredNote: 'Thêm ít nhất một địa chỉ nhà cung cấp. Tiền tệ là bắt buộc.'
		},
		infoPage: {
			metaTitle: 'Thông tin hệ thống — CorePay',
			title: 'Thông tin hệ thống',
			lead: 'Tổng quan kỹ thuật về triển khai này — yêu cầu nhà cung cấp, chuyển tiếp dữ liệu máy chủ với máy chủ, trình tạo biểu mẫu và API JSON.',
			toc: 'Trong trang này',
			navOverview: 'Tổng quan',
			navGenerator: 'Trình tạo',
			navLinkParams: 'Tham số liên kết thanh toán',
			navApi: 'API REST',
			navWebhooks: 'Webhook và chữ ký',
			navProviderRequirements: 'Yêu cầu nhà cung cấp'
		}
	}
};

const vi: Translation = deepMergeDict(en as any, viPartial as DeepPartial<Translation>);
export default vi;
