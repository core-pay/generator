import type { Translation } from '../i18n-types';
import type { DeepPartial } from '#lib/helpers/i18n.js';
import { deepMergeDict } from '#lib/helpers/i18n.js';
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
	common: {
		online: 'Trực tuyến',
		offline: 'Ngoại tuyến'
	},
	footer: {
		home: 'Trang chủ',
		ecosystem: 'Hệ sinh thái',
		developers: 'Nhà phát triển',
		contact: 'Liên hệ',
		generator: 'Trình tạo',
		info: 'Thông tin',
		github: 'GitHub',
		payto: 'PayTo',
		providers: 'Nhà cung cấp',
		support: 'Hỗ trợ',
		coretalk: 'CoreTalk',
		termsOfService: 'Điều khoản dịch vụ',
		privacyPolicy: 'Chính sách riêng tư',
		keyRegistry: 'Kho khóa',
		poweredBy: 'Được vận hành bởi MOTA'
	},
	modules: {
		support: {
			title: 'Hỗ trợ',
			supportType: 'Loại hỗ trợ',
			askAI: 'Hỏi AI',
			createTicket: 'Tạo ticket',
			subject: 'Chủ đề',
			question: 'Câu hỏi',
			coreId: 'Core ID',
			followUpQuestion: 'Câu hỏi tiếp theo',
			askYourQuestion: 'Hãy đặt câu hỏi của bạn…',
			send: 'Gửi',
			processing: 'Đang xử lý…',
			sendTicketByEmail: 'Gửi ticket qua email',
			aiResponse: 'Phản hồi từ AI',
			errors: {
				pleaseEnterYourQuestion: 'Vui lòng nhập câu hỏi của bạn',
				aiServiceNotAvailable: 'Dịch vụ AI không khả dụng',
				supportEmailNotConfigured: 'Email hỗ trợ chưa được cấu hình',
				anErrorOccurredWhileAskingAI: 'Đã xảy ra lỗi khi hỏi AI',
				failedToGetAIResponse: 'Không thể nhận phản hồi từ AI',
				supportIsNotAvailable: 'Hỗ trợ không khả dụng',
				coreIdError: 'Vui lòng nhập Core ID hợp lệ'
			},
			subjects: {
				general: 'Yêu cầu chung',
				account: 'Yêu cầu về tài khoản',
				technical: 'Câu hỏi kỹ thuật',
				providerListing: 'Niêm yết nhà cung cấp',
				other: 'Khác'
			}
		},
		keyRegistry: {
			keyRegistry: 'Kho khóa',
			welcome: 'Chào mừng đến với kho khóa. Tại đây bạn có thể tìm thấy mọi loại khóa dùng cho các dịch vụ của chúng tôi.',
			keyTypes: 'Loại khóa',
			keyTypeRegistry: 'Kho khóa {key}',
			welcomeTypeRegistry: 'Kho dành cho các khóa {key}. Tại đây bạn có thể tìm thấy mọi khóa được dùng trong các dịch vụ của chúng tôi.',
			keyTypeInfo: 'Loại khóa',
			publicKeyFor: 'Khóa công khai cho {keyName}',
			keyId: 'ID khóa: {keyId}',
			copyKey: 'Sao chép khóa',
			downloadKey: 'Tải xuống {keyName}',
			viewOnKeyServer: 'Xem trên máy chủ khóa',
			copiedToClipboard: 'Đã sao chép khóa vào bộ nhớ tạm',
			failedToCopy: 'Không thể sao chép khóa',
			backToList: 'Quay lại danh sách'
		}
	},
	content: {
		homePage: {
			metaTitle: 'CorePay — Liên kết thanh toán toàn cầu phi tập trung',
			metaDescription:
				'Tạo liên kết thanh toán và biểu mẫu HTML tĩnh cho thanh toán toàn cầu phi tập trung chỉ với một cú nhấp.',
			heroTitle: 'CorePay',
			heroTagline: 'Liên kết thanh toán toàn cầu phi tập trung và biểu mẫu HTML tĩnh cho mọi website.',
			heroLead:
				'Tạo liên kết thanh toán chỉ với một cú nhấp, sao chép biểu mẫu HTML không cần JavaScript và cho phép khách hàng thanh toán toàn cầu qua các nhà cung cấp được hỗ trợ.',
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
					description: '🇨🇭 Nền tảng giao dịch lai có trụ sở tại Thụy Sĩ dành cho tiền mã hóa và tài sản số hóa.'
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
			copyFailed: 'Không thể sao chép vào clipboard.',
			paymentVia: 'Thanh toán qua',
			buttonPayment: 'Thanh toán',
			buttonDonation: 'Quyên góp',
			buttonPayWithReceiving: 'bằng {currency}',
			fieldAddress: 'Địa chỉ nhận',
			fieldAddressHint:
				'Mỗi hàng gắn một nhà cung cấp đang hoạt động với ví nhận hoặc ID khách hàng. Hãy sắp xếp lại các hàng để đặt thứ tự dropdown khi bạn có nhiều nhà cung cấp; một hàng duy nhất thì không cần portal trong embed.',
			addressBookPickProvider: 'Nhà cung cấp',
			addressBookReceiverPlaceholder: 'CB…',
			addressBookReceiverColumn: 'Core ID / ID',
			addressBookProviderColumn: 'Nhà cung cấp',
			addressBookAdd: 'Thêm',
			addressBookMoveUp: 'Chuyển lên',
			addressBookMoveDown: 'Chuyển xuống',
			addressBookDelete: 'Xóa',
			addressBookEmpty: 'Chưa có địa chỉ nào — hãy chọn nhà cung cấp, nhập người nhận, rồi thêm.',
			fieldCurrency: 'Tài sản',
			fieldAmount: 'Số tiền',
			fieldDigitize: 'Số hóa tài sản',
			fieldDigitizeHint:
				'Nếu nhà cung cấp không hỗ trợ tiền pháp định được yêu cầu, hãy cho phép một lựa chọn kỹ thuật số thay thế. Nhà cung cấp hoặc cài đặt của người dùng quyết định lựa chọn nào được ưu tiên.',
			fieldDl: 'Thời hạn',
			fieldDlHint: '≤400 = số phút từ lúc thanh toán; cao hơn = Unix timestamp (giây nếu <1e12, nếu không là ms).',
			fieldFiat: 'Báo giá fiat',
			fieldSwap: 'Hoán đổi (tiền tệ nhận)',
			fieldOrg: 'Tổ chức (≤25 ký tự)',
			fieldItem: 'Mặt hàng / mục đích (≤40 ký tự)',
			fieldDataJson: 'Dữ liệu bổ sung (đối tượng JSON, ≤250 ký tự canonical)',
			fieldPhoto: 'URL ảnh người bán',
			fieldItemPhoto: 'URL ảnh mặt hàng',
			fieldWh: 'URL webhook',
			fieldWhHintBefore:
				'Mỗi lần gửi được ký bằng JOSE EdDSA (HTTP header X-Signature: detached compact JWS trên raw JSON body). Xác minh bằng ',
			fieldWhSigningKeysLink: 'jwks.json',
			fieldWhHintAfter: ' (issuer và khóa Ed25519 ở dạng JWKS).',
			optionalLegend: 'Trường tùy chọn',
			sectionAdvancedSettings: 'Cài đặt nâng cao',
			fieldDonate: 'Quyên góp',
			fieldRc: 'Định kỳ',
			fieldRcHint: 'Để trống số để lặp lại theo mỗi chu kỳ (ví dụ mỗi ngày).',
			rcPeriodNone: 'Không',
			rcPeriodDay: 'Ngày',
			rcPeriodMonth: 'Tháng',
			rcPeriodWeek: 'Tuần',
			rcPeriodYear: 'Năm',
			requiredNote: 'Thêm ít nhất một địa chỉ nhà cung cấp. Tài sản là bắt buộc.',
			snippetEmpty: 'Chạy “Tạo HTML” để tạo mã nhúng.'
		},
		infoPage: {
			metaTitle: 'Thông tin hệ thống — CorePay',
			metaDescription:
				'Tài liệu dành cho nhà phát triển CorePay: yêu cầu nhà cung cấp, relay dữ liệu nhà cung cấp, trình tạo nhúng thanh toán, webhook đã ký, xác minh JOSE (EdDSA) và REST API.',
			title: 'Thông tin hệ thống',
			lead: 'Tổng quan kỹ thuật về triển khai này — yêu cầu nhà cung cấp, chuyển tiếp dữ liệu máy chủ với máy chủ, trình tạo biểu mẫu và API JSON.',
			toc: 'Trong trang này',
			navOverview: 'Tổng quan',
			navStack: 'Ngăn xếp',
			navGenerator: 'Trình tạo',
			navLinkParams: 'Tham số liên kết thanh toán',
			navApi: 'API REST',
			navWebhooks: 'Webhook và chữ ký',
			navDataApi: 'Relay dữ liệu nhà cung cấp',
			navProviderRequirements: 'Yêu cầu nhà cung cấp',
			overviewTitle: 'Tổng quan',
			overviewP1:
				'CorePay là một trang SvelteKit đưa người thanh toán tới các nhà cung cấp đã cấu hình (sàn giao dịch và các tích hợp tương tự), có thể đăng ký một webhook đã ký cho mỗi payment link, và cung cấp các JSON API nhỏ cho danh sách và relay server-to-server.',
			overviewP2:
				'Các bên tích hợp thường tạo link hoặc form gọi GET /link, dùng GET /api/v1/providers cho danh sách giao diện, và xác minh phần thân webhook bằng /.well-known/jwks.json.',
			stackTitle: 'Ngăn xếp và cấu hình',
			stackP1:
				'Ứng dụng dùng MOTA ĐApp stack (SvelteKit). Locale và navigation đến từ site config (ví dụ vite-plugin-config); các payment provider được định nghĩa trong src/data/providers.ts (ids, URLs, dataUrl tùy chọn, refCode tùy chọn, remapKeys tùy chọn, suspension, expiration).',
			stackP2:
				'Payment link handler nằm trong src/lib/server/link; wh + data tùy chọn trên GET /link được lưu vào Cloudflare D1 bằng Workers binding có tên env DB_BINDING_NAME. Hãy áp dụng SQL trong _migrations/ cho database đó. POST /api/v1/data từ phía provider sẽ tạo webhook body đã ký và gửi tới URL đã lưu.',
			tableColRequirement: 'Yêu cầu',
			tableColDesc: 'Mô tả',
			generatorTitle: 'Trình tạo payment embed',
			generatorP1:
				'Trang /generator có thể tạo native HTML embed (biểu mẫu tĩnh không JavaScript) hoặc Widget embed được tải từ /widget bằng các thuộc tính data-*. Cả hai chế độ dùng cùng quy tắc với gateway /link (currency là bắt buộc), và widget yêu cầu HTML đã render từ API có phiên bản.',
			linkParamsTitle: 'Cấu tạo payment link (GET /link)',
			linkParamsIntro1:
				'Luồng này là một payment link đã được làm sạch: CorePay chuẩn hóa các tham số của bạn rồi chuyển người trả tiền thẳng tới payment app của provider. Nó không giống payment link merchant hay marketing riêng của provider; đó là các sản phẩm riêng biệt.',
			linkParamsIntro2:
				'Bạn gọi GET /link trên origin CorePay của mình. Gateway xác thực query, resolve provider và payee, rồi phản hồi bằng HTTP 302 tới payment URL đã cấu hình của provider (paymentUrl hoặc url trong providers.ts). Khi có wh, CorePay xác thực nó và data tùy chọn, lưu chúng trong D1 theo payment-id mới, và không bao giờ đặt wh hay data lên URL redirect.',
			linkParamsIntro3:
				'Embed generator dùng tên tham số trong bảng đầu tiên. Bản xem trước màu cam mở các giá trị hiện tại trong tab mới. Compact address book (và mọi portal selector nội bộ trong embed nhiều provider) chỉ tồn tại trên request CorePay. Trên GET /link bạn có thể dùng provider như từ đồng nghĩa của portal; cả hai đều không được gửi tới payment app. Trên URL của provider, address chỉ là một payee id đã resolve, không phải chuỗi address book phân tách bằng dấu phẩy.',
			linkParamsInboundTitle: 'Các tham số trên request CorePay /link',
			linkTableColParameter: 'Tham số',
			linkTableColReq: 'Bắt buộc / tùy chọn',
			linkTableColDesc: 'Mô tả',
			linkReqBadgeRequired: 'Bắt buộc',
			linkReqBadgeOptional: 'Tùy chọn',
			linkParamDescAddress:
				'Chỉ bắt buộc trên GET /link: compact book dạng providerId:receiver, ngăn cách bằng dấu phẩy. CorePay resolve nó thành một provider và một payee id. Trên redirect, id đó được gửi dưới dạng một query value address= duy nhất, không phải cả chuỗi book.',
			linkParamDescCurrency:
				'Mã tài sản nhận vào (server chuyển thành chữ thường). Chỉ cho phép chữ cái, chữ số, ".", "_" và "-".',
			linkParamDescPortal:
				'Khi <code>address</code> chứa nhiều cặp <code>providerId:receiver</code>, trường này là bắt buộc: provider id đó chọn hàng payee. Với một cặp duy nhất, nó là tùy chọn. Đây là tham số chỉ dành cho CorePay và không được gửi trong redirect.',
			linkParamDescProvider:
				'Đồng nghĩa với <code>portal</code> (cùng quy tắc). Mỗi request chỉ gửi một trong hai <code>portal</code> hoặc <code>provider</code>. Chỉ dành cho CorePay; không bao giờ được chuyển tới payment app.',
			linkParamDescLang:
				'Ngôn ngữ UI / payment app; phải là locale đã bật trên site này. Bỏ qua để dùng en mặc định.',
			linkParamDescAmount:
				'Số tiền thập phân dương tùy chọn được chuyển tới payment app.',
			linkParamDescDigitize:
				'Không bắt buộc. Nếu giá trị là <code>true</code>, <code>1</code> hoặc <code>yes</code>, tham số được gửi dưới dạng <code>digitize=true</code>. Khi đó, nhà cung cấp có thể đưa ra một lựa chọn kỹ thuật số thay thế nếu tiền pháp định được yêu cầu không có sẵn. Nhà cung cấp hoặc cài đặt của người dùng quyết định lựa chọn nào được ưu tiên. Nếu giá trị là <code>false</code>, <code>0</code> hoặc <code>no</code>, hoặc tham số bị bỏ qua, tham số sẽ không được gửi. Nhà cung cấp xem việc thiếu tham số là false.',
			linkParamDescDonate:
				'Gửi donate=1 để đánh dấu luồng quyên góp khi provider hỗ trợ.',
			linkParamDescRc:
				'Mẫu lặp lại tùy chọn (ví dụ d, m, 3d, 2w) được gateway xác thực.',
			linkParamDescFiat:
				'Mã fiat quote tùy chọn (được chuyển thành chữ thường khi chuyển tiếp).',
			linkParamDescDl:
				'Hạn chót tùy chọn: giá trị ≤400 được hiểu là số phút kể từ bây giờ; giá trị lớn hơn là Unix time (giây nếu &lt;1e12, nếu không là ms). Hạn trong quá khứ sẽ bị từ chối.',
			linkParamDescSwap:
				'Gợi ý loại tiền được nhận tùy chọn cho payment app.',
			linkParamDescOrg:
				'Nhãn tổ chức tùy chọn, tối đa 25 ký tự Unicode.',
			linkParamDescItem:
				'Nhãn mặt hàng hoặc mục đích tùy chọn, tối đa 40 ký tự Unicode.',
			linkParamDescPhoto:
				'URL ảnh người bán tùy chọn (https, ipfs, hoặc http trên localhost). Nếu payment app chỉ chấp nhận https, hãy thay <code>ipfs://</code> bằng <code>https://ipf.sk/</code> với cùng bố cục đường dẫn.',
			linkParamDescItemPhoto:
				'URL ảnh mặt hàng tùy chọn (cùng quy tắc với photo), bao gồm việc đổi <code>ipfs://</code> thành <code>https://ipf.sk/</code> khi cần.',
			linkParamDescWh:
				'Webhook URL tùy chọn (chỉ website https an toàn; không chấp nhận localhost hoặc IP trực tiếp). Nếu được đặt, CorePay xác thực nó, lưu nó cùng payment-id vào D1, và không đưa nó vào redirect của provider. Việc gửi webhook xảy ra sau đó khi backend của bạn POST dữ liệu thanh toán tới /api/v1/data.',
			linkParamDescData:
				'JSON object tùy chọn (URL-encoded); chỉ được phép khi wh đã được đặt. Dữ liệu được canonicalize trước khi lưu (sắp xếp key, minify). Nó không được gửi tới payment URL của provider. Khi có mặt, nó trở thành <code>customData</code> trong outgoing webhook.',
			linkParamsOutboundTitle: 'Provider cuối cùng nhận gì trên payment URL',
			linkParamsOutboundIntro:
				'Trình duyệt sẽ theo redirect tới điểm vào thanh toán thực sự của provider, nơi người dùng hoàn tất việc chuyển tiền. CorePay gửi address= (resolved payee id), currency= (lowercase), và payment-id (mới cho mỗi redirect). ref-code được thêm khi providers.ts có refCode. lang= chỉ được thêm khi ngôn ngữ giao diện không phải English. data và wh không bao giờ được gửi tới provider. Compact book, portal và provider selector cũng không xuất hiện trên URL này.',
			linkParamsOutboundRemapNote:
				'remapKeys tùy chọn theo provider trong providers.ts có thể đổi tên các query key mặc định (ví dụ ref-code → affiliate, payment-id → txn, amount → amt). Các key trong map là tên canonical của CorePay; key bị bỏ qua sẽ giữ nguyên mặc định.',
			linkOutDescAddress: 'Một payee id duy nhất cho provider đã chọn.',
			linkOutDescCurrency: 'Currency ở dạng lowercase từ request.',
			linkOutDescLang:
				'Bị bỏ qua khi ngôn ngữ thanh toán là English; có mặt dưới dạng lang= khi locale resolved không phải English.',
			linkOutDescRefCode:
				'Tùy chọn khi refCode được đặt trong providers.ts; gửi dưới dạng ref-code trừ khi remapKeys đổi tên.',
			linkOutDescPaymentId:
				'Bắt buộc. Được CorePay tạo cho redirect này: UUID v4 không có dấu gạch ngang, ở dạng hexadecimal chữ thường.',
			linkOutDescAmount:
				'Tùy chọn. Có mặt khi GET /link gửi một số tiền thập phân hợp lệ.',
			linkOutDescDigitize:
				'Tùy chọn. Chỉ có mặt khi GET /link gửi <code>digitize</code> truthy.',
			linkOutDescDl:
				'Tùy chọn. Có mặt khi GET /link gửi deadline hợp lệ.',
			linkOutDescFiat:
				'Tùy chọn. Có mặt khi GET /link gửi fiat; giá trị được lowercase trên URL đi ra.',
			linkOutDescDonate:
				'Tùy chọn. Có mặt khi donate=1 hoặc true trên GET /link.',
			linkOutDescRc:
				'Tùy chọn. Có mặt khi GET /link gửi recurring pattern hợp lệ.',
			linkOutDescSwap:
				'Tùy chọn. Có mặt khi GET /link gửi delivered-currency hint.',
			linkOutDescOrg:
				'Tùy chọn. Có mặt khi GET /link gửi nhãn tổ chức hợp lệ.',
			linkOutDescItem:
				'Tùy chọn. Có mặt khi GET /link gửi nhãn mặt hàng hoặc mục đích hợp lệ.',
			linkOutDescPhoto:
				'Tùy chọn. Có mặt khi GET /link gửi URL ảnh người bán hợp lệ.',
			linkOutDescItemPhoto:
				'Tùy chọn. Có mặt khi GET /link gửi URL ảnh mặt hàng hợp lệ.',
			linkExampleInboundTitle: 'Ví dụ GET /link (CorePay gateway)',
			linkExampleInboundNote:
				'Request này đi qua deployment CorePay của bạn trước, sau đó người dùng được redirect tới host và path của provider.',
			linkExampleOutboundTitle: 'Ví dụ URL tại provider',
			linkParamsProviderCustomizationNote:
				'Trình duyệt của người thanh toán sẽ tải URL này tại provider cuối cùng. Nếu bạn đang phụ thuộc vào bố cục payment link khác, hãy liên hệ với chúng tôi để tùy biến.',
			apiTitle: 'REST API — /api/v1/…',
			apiP1:
				'Response là JSON. OPTIONS được hỗ trợ; response gồm CORS headers và X-APP-Version.',
			apiLiProviders:
				'GET /api/v1/providers — JSON object có mảng providers với các entry id, title, url, icon cho từng provider đang hoạt động.',
			apiLiData:
				'POST /api/v1/data — backend của provider báo cáo một payment bằng strict JSON với paymentId, amount, currency, status, addressTo, addressFrom, và optional boolean <code>swap</code>. Nếu không tìm thấy payment-id trong D1, CorePay vẫn trả về HTTP 200 với {{ "status": "ok", "wh": "notFound" }}. Nếu tìm thấy, CorePay tạo canonical JSON, ký nó, POST tới wh đã lưu, retry tối đa ba lần, rồi trả về kết quả.',
			apiLiHealth:
				'GET /api/v1/health — JSON có status, timestamp, environment và version.',
			apiLiPing:
				'GET /api/v1/ping — JSON đơn giản có status, message và timestamp.',
			webhooksTitle: 'Webhook và X-Signature',
			webhooksP1:
				'Khi người thanh toán mở GET /link với wh, CorePay lưu webhook URL và data tùy chọn vào D1 dưới payment-id được tạo ra, rồi redirect trình duyệt tới provider. Không có POST nào tới server của bạn tại thời điểm redirect.',
			webhooksP2:
				'Backend của provider gọi <code>POST /api/v1/data</code> với các key bắt buộc trong bảng bên dưới và có thể thêm <code>swap</code> tùy chọn. CorePay trộn dữ liệu đó với <code>customData</code> tùy chọn từ link, canonicalize toàn bộ object, ký, rồi <code>POST</code> tới <code>wh</code> đã đăng ký với <code>Content-Type: application/json</code>.',
			webhooksTableTitle: 'JSON body được POST tới webhook URL của bạn',
			webhooksTableColKey: 'JSON key',
			webhooksBodyDescPaymentId:
				'Cùng giá trị với <code>payment-id</code> trên payment link.',
			webhooksBodyDescAmount:
				'Số tiền thập phân ở dạng string hoặc number, được chuẩn hóa trong outgoing body.',
			webhooksBodyDescCurrency:
				'Mã tài sản, được CorePay chuyển thành chữ thường.',
			webhooksBodyDescSwap:
				'Boolean tùy chọn cho biết provider có swap sang tài sản khác hay không.',
			webhooksBodyDescStatus:
				'<code>sent</code> hoặc <code>completed</code>.',
			webhooksBodyDescAddressTo:
				'Định danh phía nhận theo báo cáo của provider.',
			webhooksBodyDescAddressFrom:
				'Định danh phía gửi theo báo cáo của provider.',
			webhooksBodyDescCustomData:
				'Chỉ có khi GET /link của người thanh toán chứa <code>data</code> hợp lệ.',
			webhooksP3:
				'Header <code>X-Signature</code> là detached compact JWS trên chính xác các byte UTF-8 của JSON body.',
			webhooksP4:
				'Việc gửi có tối đa ba lần thử. Hãy xác minh chữ ký bằng các key trong <code>/.well-known/jwks.json</code>.',
			webhooksExampleTitle:
				'Ví dụ JSON POST body mà webhook của bạn nhận được:',
			dataApiTitle: 'Relay dữ liệu nhà cung cấp — POST /api/v1/data',
			dataApiP1:
				'Endpoint này được gọi bởi server của provider, không phải trình duyệt của người thanh toán. Body phải là JSON object chỉ chứa các webhook key bắt buộc ở bảng trên, optional <code>swap</code>, và không có <code>customData</code> hoặc <code>wh</code>. Nếu provider có JWKS, hãy ký exact UTF-8 body và gửi detached compact JWS trong <code>X-Signature</code>.',
			dataApiP2:
				'Nếu không có row nào cho paymentId, response vẫn là HTTP 200 với <code>{{ "status": "ok", "wh": "notFound" }}</code>. Nếu có row, CorePay sẽ verify <code>X-Signature</code> theo provider JWKS, ký lại và POST tới wh đã đăng ký, rồi trả về trạng thái delivery.',
			providerRequirementsTitle: 'Yêu cầu nhà cung cấp',
			providerRequirementsIntro:
				'Kỳ vọng đối với các payment provider tích hợp với CorePay: cung cấp payment link có thể điền sẵn thông tin chuyển khoản trong portal của bạn, chấp nhận payment ID của chúng tôi, xác nhận settlement, và cấp referral code cho người dùng mà chúng tôi gửi sang.',
			providerRequirementsReqPaymentLink: 'Payment link',
			providerRequirementsDescPaymentLink:
				'Tạo payment link có nhiệm vụ điền sẵn thông tin chuyển khoản khi người thanh toán mở portal của bạn.',
			providerRequirementsReqPaymentId: 'Biến payment ID',
			providerRequirementsDescPaymentId:
				'Tích hợp biến payment ID mà chúng tôi gửi cho bạn và giữ cho nó nhất quán xuyên suốt quy trình.',
			providerRequirementsReqWebhook: 'Webhook sau khi chuyển khoản thành công',
			providerRequirementsDescWebhook:
				'Sau khi biết trạng thái thanh toán, hãy POST JSON tới /api/v1/data của chúng tôi với paymentId, amount, currency, status, addressTo và addressFrom (cùng optional boolean swap nếu bạn đã đổi tài sản). Nếu provider của bạn ký callback, hãy publish JWKS và ký exact body trong <code>X-Signature</code> để CorePay có thể verify trước khi chuyển tiếp merchant webhook.',
			providerRequirementsReqReferral: 'Mã giới thiệu',
			providerRequirementsDescReferral:
				'Tạo referral code cho chúng tôi để người dùng mà chúng tôi gửi sang được ghi nhận đúng.',
			providerSignatureTitle: 'Callback đã ký của provider',
			providerSignatureBody:
				'Khi provider đã chọn có URL JWKS cấu hình trong <code>src/data/providers.ts</code>, <code>POST /api/v1/data</code> phải bao gồm detached compact JWS trong <code>X-Signature</code> trên exact UTF-8 request body.',
			jwksTitle: 'Tạo khóa Ed25519 và JWKS',
			jwksStep1:
				'Tạo một cặp khóa Ed25519 và chỉ giữ private JWK trên server của bạn.',
			jwksStep2:
				'Gán một <code>kid</code> ổn định như <code>signing-key-01</code>.',
			jwksStep3:
				'Chỉ publish phần public tại một HTTPS endpoint như <code>https://your-domain/.well-known/jwks.json</code>.',
			jwksStep4:
				'Ký exact UTF-8 JSON body của <code>POST /api/v1/data</code> dưới dạng detached compact JWS với <code>alg=EdDSA</code> và <code>b64=false</code>, sau đó gửi nó trong <code>X-Signature</code>.',
			jwksStep5:
				'Đặt <code>keyFile</code> thành JWKS URL của bạn và tùy chọn <code>keyId</code> trong <code>src/data/providers.ts</code> để CorePay có thể xác minh callback.',
			jwksPrivateLabel: 'Private JWK được giữ trong backend của provider',
			jwksPublicLabel: 'Public JWKS được publish tại <code>/.well-known/jwks.json</code>',
			versionNote:
				'API response có thể bao gồm header X-APP-Version (lấy từ VITE_APP_VERSION tại thời điểm build).'
		}
	}
};

const vi: Translation = deepMergeDict(en as any, viPartial as DeepPartial<Translation>);
export default vi;
