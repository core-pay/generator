import type { Translation } from '../i18n-types';
import type { DeepPartial } from '#lib/helpers/i18n.js';
import { deepMergeDict } from '#lib/helpers/i18n.js';
import en from '../en/index';

const trPartial: DeepPartial<Translation> = {
	language: {
		name: 'Türkçe',
		fullName: 'Türkçe',
		descriptiveName: 'Türkçe',
		code: 'tr',
		icon: '🇹🇷'
	},

	common: {
		loading: 'Yükleniyor…',
		error: 'Hata',
		success: 'Başarılı',
		cancel: 'İptal',
		confirm: 'Onayla',
		close: 'Kapat',
		back: 'Geri',
		menu: 'Menü',
		next: 'İleri',
		submit: 'Gönder',
		save: 'Kaydet',
		edit: 'Düzenle',
		delete: 'Sil',
		logout: 'Çıkış yap',
		online: 'Çevrimiçi',
		offline: 'Çevrimdışı'
	},

	navbar: {
		home: 'Ana sayfa',
		generator: 'Oluşturucu',
		info: 'Bilgi',
		providers: 'Sağlayıcılar',
		support: 'Destek',
		login: 'Giriş yap',
		logout: 'Çıkış yap',
		profile: 'Profil',
		settings: 'Ayarlar'
	},

	footer: {
		home: 'Ana sayfa',
		ecosystem: 'Ekosistem',
		developers: 'Geliştiriciler',
		contact: 'İletişim',
		github: 'GitHub',
		payto: 'PayTo',
		generator: 'Oluşturucu',
		info: 'Bilgi',
		providers: 'Sağlayıcılar',
		support: 'Destek',
		coretalk: 'CoreTalk',
		termsOfService: 'Hizmet Şartları',
		privacyPolicy: 'Gizlilik Politikası',
		keyRegistry: 'Anahtar Kaydı',
		poweredBy: 'MOTA tarafından desteklenmektedir'
	},

	modules: {
		support: {
			title: 'Destek',
			supportType: 'Destek türü',
			askAI: 'Yapay zekâya sor',
			createTicket: 'Talep oluştur',
			subject: 'Konu',
			question: 'Soru',
			coreId: 'Core ID',
			followUpQuestion: 'Takip sorusu',
			askYourQuestion: 'Sorunuzu sorun…',
			send: 'Gönder',
			processing: 'İşleniyor…',
			sendTicketByEmail: 'Talebi e-postayla gönder',
			aiResponse: 'Yapay zekâ yanıtı',
			errors: {
				pleaseEnterYourQuestion: 'Lütfen sorunuzu girin',
				aiServiceNotAvailable: 'Yapay zekâ servisi kullanılamıyor',
				supportEmailNotConfigured: 'Destek e-postası yapılandırılmamış',
				anErrorOccurredWhileAskingAI: 'Yapay zekâya sorarken bir hata oluştu',
				failedToGetAIResponse: 'Yapay zekâ yanıtı alınamadı',
				supportIsNotAvailable: 'Destek kullanılamıyor',
				coreIdError: 'Lütfen geçerli bir Core ID girin'
			},
			subjects: {
				general: 'Genel soru',
				account: 'Hesap sorusu',
				technical: 'Teknik soru',
				providerListing: 'Sağlayıcı listeleme',
				other: 'Diğer'
			}
		},
		keyRegistry: {
			keyRegistry: 'Anahtar Kaydı',
			welcome: 'Anahtar kaydına hoş geldiniz. Burada hizmetlerimizde kullanılan anahtar türlerini bulabilirsiniz.',
			keyTypes: 'Anahtar türleri',
			keyTypeRegistry: '{key} Anahtar Kaydı',
			welcomeTypeRegistry: '{key} anahtarları kaydı. Burada hizmetlerimizde kullanılan tüm anahtarları bulabilirsiniz.',
			keyTypeInfo: 'Anahtar türleri',
			publicKeyFor: '{keyName} için açık anahtar',
			keyId: 'Anahtar kimliği: {keyId}',
			copyKey: 'Anahtarı kopyala',
			downloadKey: '{keyName} öğesini indir',
			viewOnKeyServer: 'Anahtar sunucusunda görüntüle',
			copiedToClipboard: 'Anahtar panoya kopyalandı',
			failedToCopy: 'Anahtar kopyalanamadı',
			backToList: 'Listeye dön'
		}
	},

	content: {
		homePage: {
			metaTitle: 'CorePay — Merkeziyetsiz küresel ödeme bağlantıları',
			metaDescription:
				'Tek tıkla merkeziyetsiz küresel ödemeler için ödeme bağlantıları ve statik HTML gömmeleri oluşturun.',
			heroTagline: 'Her web sitesi için merkeziyetsiz küresel ödeme bağlantıları ve statik HTML gömmeleri.',
			heroLead:
				'Tek tıkla ödeme bağlantıları oluşturun, JavaScript gerektirmeyen HTML gömmesini kopyalayın ve müşterilerinizin desteklenen sağlayıcılarla dünya çapında ödeme yapmasını sağlayın.',
			ctaBuildEmbed: 'Ödeme gömmesi oluştur',
			ctaSystemInfo: 'Sistem bilgisi',
			ctaProviders: 'Sağlayıcılar',
			ctaSupport: 'Destek',
			ctaKeyRegistry: 'Anahtar kaydı',
			topicsTitle: 'Burada yapabilecekleriniz',
			topicGatewayTitle: 'Ödeme bağlantısı geçidi',
			topicGatewayBody:
				'GET /link adres defterini (providerId:receiver çiftleri) ayrıştırır. Tek bir çift varsa portal veya provider eşanlamlısı isteğe bağlıdır; birden fazla çift varsa portal ya da provider sağlayıcıyı seçer. Yönlendirme, sıkıştırılmış defter dizgesi yerine address= ile tek alıcı kimliğini, para birimini ve diğer alanları kullanır. portal ve provider asla iletilmez.',
			topicGeneratorTitle: 'Ödeme gömme oluşturucu',
			topicGeneratorBody:
				'Bu sitenin /link adresine gönderilen sade bir HTML+CSS formu (JavaScript olmadan) üretir; alanlar geçitle aynıdır. Birden fazla adres satırı sağlayıcı seçicisi ekler; tek satır eklemez.',
			topicApiTitle: 'REST API’ler',
			topicApiBody:
				'Aktif entegrasyonlar için GET /api/v1/providers; operasyonlar için GET health ve ping; ödeme sırasında saklanan webhook URL’sine imzalı teslimatı tetiklemek için sağlayıcı arka ucundan POST /api/v1/data kullanın.',
			topicWebhooksTitle: 'İmzalı webhook’lar',
			topicWebhooksBody:
				'Tüccarlar GET /link üzerinde wh kaydedebilir; ödeme alanlarını /api/v1/data adresine POST ettikten sonra CorePay, X-Signature (ayrık kompakt JWS, EdDSA) ile kanonik küçültülmüş JSON gönderir. Bunu /.well-known/jwks.json ile doğrulayın.',
			topicKeysTitle: 'Webhook imzalama anahtarları',
			topicKeysBody:
				'Bu CorePay örneğinden çıkan webhook imzalarını doğrulayan denetçiler ve entegratörler için /.well-known/jwks.json üzerinde JWKS biçiminde Ed25519 açık anahtarları bulunur.',
			topicProvidersTitle: 'Sağlayıcı dizini',
			topicProvidersBody:
				'Desteklenen borsalara ve uygulamalara, giden URL’lere ve durum bilgilerine göz atın. Kendi arayüzünüz için JSON listeleme sağlayıcılar API’sinden gelir.',
			multiProviderTitle: 'Çoklu sağlayıcı desteği',
			multiProviderBody:
				'Birden fazla ödeme sağlayıcısı yerel olarak desteklenir. Son kullanıcılar, paylaşılabilir /link URL’lerinde, oluşturucudaki statik HTML gömmelerinde veya kendi ödeme sayfanızda sağlayıcılar API’sini kullanarak açılır listeden nerede ödeme yapacaklarını seçer. Her giriş bir sağlayıcıyı alıcı cüzdanına veya istemci kimliğine bağlayarak yönlendirmeleri, yönlendirme kodlarını ve webhook’ları tutarlı tutar.',
			ctaProviderList: 'Sağlayıcı listesi',
			ctaBecomeProvider: 'Yeni sağlayıcı olun',
			integrationCtaTitle: 'Ödeme almaya başlayın',
			integrationCtaBody:
				'Sitenizde ödeme almaya hazır mısınız? Gömme oluşturucuyu açın, her sağlayıcı için alıcı adreslerini ekleyin, para birimini ayarlayın, sonra statik HTML formunu kopyalayın ve entegrasyonunuzu başlatın.',
			integrationCtaGenerateNow: 'Şimdi oluştur'
		},
		providersPage: {
			metaTitle: 'Sağlayıcılar — CorePay',
			metaDescription: 'CorePay tarafından desteklenen tüm sağlayıcılar ve entegrasyonlar.',
			title: 'Sağlayıcılar',
			lead: 'CorePay tarafından desteklenen tüm sağlayıcılar ve entegrasyonlar.',
			listAriaLabel: 'Sağlayıcı listesi',
			ctaTitle: 'CorePay sağlayıcısı olun',
			ctaText: 'Henüz listede değil misiniz? Ekosistemi sürekli genişletiyoruz. Bize ulaşın, sağlayıcı başvurunuzu inceleyelim.',
			ctaButton: 'Başvur',
			badgeSuspended: 'Askıya alındı',
			badgeExpired: 'Süresi doldu',
			providers: {
				ping: {
					description: '🇨🇭 Kripto para birimleri ve dijitalleştirilmiş varlıklar için İsviçre merkezli hibrit borsa.'
				}
			}
		},
		supportPage: {
			metaTitle: 'Destek — CorePay',
			metaDescription: 'CorePay için yardım alın — yapay zekâya sorun veya e-posta ile destek isteği gönderin.'
		},
		keysPage: {
			metaTitle: 'Anahtar kaydı — CorePay',
			metaDescription: 'CorePay webhook imzalarını doğrulamak için JWKS tarzı imzalama anahtarları.',
			lead: 'Webhook HTTP isteklerindeki ayrık kompakt JWS imzalarını doğrulamak için /.well-known/jwks.json kullanın.'
		},
		generatorPage: {
			metaTitle: 'Ödeme gömmesi — CorePay',
			metaDescription:
				'Sağlayıcıya özel alıcı adresleriyle CorePay /link’e gönderilen statik bir HTML ödeme formu oluşturun.',
			title: 'Ödeme gömme oluşturucu',
			lead: '/link geçidiyle aynı parametreleri doldurun, en az bir alıcı adresi ekleyin ve statik HTML+CSS kodu üretin.',
			noProviders: 'Şu anda etkin sağlayıcı yok. Askıya alınan veya süresi dolan kayıtlar hariç tutulur.',
			sectionEmbed: 'Gömme ayarları',
			fieldLanguage: 'Dil',
			sectionForm: 'Parametreler',
			sectionPreview: 'Önizleme',
			sectionSnippet: 'Gömme kodu',
			generate: 'HTML üret',
			copy: 'HTML’i kopyala',
			copied: 'Kopyalandı',
			copyFailed: 'Panoya kopyalanamadı.',
			paymentVia: 'Ödeme yöntemi',
			buttonPayment: 'Öde',
			buttonDonation: 'Bağış yap',
			buttonPayWithReceiving: '{currency} ile',
			fieldAddress: 'Alıcı adresleri',
			fieldAddressHint:
				'Her satır bir etkin sağlayıcıyı bir alıcı cüzdanına veya istemci kimliğine bağlar. Birden fazla sağlayıcınız varsa açılır liste sırasını belirlemek için satırları yeniden düzenleyin; tek satırda embed içinde portal alanı gerekmez.',
			addressBookPickProvider: 'Sağlayıcı',
			addressBookReceiverPlaceholder: 'CB…',
			addressBookReceiverColumn: 'Core ID / ID',
			addressBookProviderColumn: 'Sağlayıcı',
			addressBookAdd: 'Ekle',
			addressBookMoveUp: 'Yukarı taşı',
			addressBookMoveDown: 'Aşağı taşı',
			addressBookDelete: 'Kaldır',
			addressBookEmpty: 'Henüz adres yok — bir sağlayıcı seçin, alıcıyı girin, sonra ekleyin.',
			fieldCurrency: 'Varlık',
			fieldAmount: 'Tutar',
			fieldDigitize: 'Varlıkları dijitalleştir',
			fieldDigitizeHint:
				'Sağlayıcı istenen itibari para birimini sunamıyorsa dijital bir alternatife izin verin. Hangi seçeneğin tercih edileceğini sağlayıcı veya kullanıcının ayarları belirler.',
			fieldDl: 'Son tarih',
			fieldFiat: 'Fiat kuru',
			fieldDonate: 'Bağış',
			fieldRc: 'Yinelenen',
			fieldRcHint: 'Her dönemde tekrarlamak için sayıyı boş bırakın (örn. her gün).',
			rcPeriodNone: 'Yok',
			rcPeriodDay: 'Gün',
			rcPeriodMonth: 'Ay',
			rcPeriodWeek: 'Hafta',
			rcPeriodYear: 'Yıl',
			fieldSwap: 'Swap (teslim edilen para birimi)',
			fieldOrg: 'Kuruluş (≤25 karakter)',
			fieldItem: 'Öğe / amaç (≤40 karakter)',
			fieldDataJson: 'Ek veri (JSON nesnesi)',
			fieldPhoto: 'Satıcı fotoğraf URL’si',
			fieldItemPhoto: 'Öğe fotoğraf URL’si',
			fieldWh: 'Webhook URL’si',
			fieldWhHintBefore:
				'Her teslimat JOSE EdDSA ile imzalanır (HTTP başlığı X-Signature: ham JSON gövdesi üzerinde detached compact JWS). Şununla doğrulayın: ',
			fieldWhSigningKeysLink: 'jwks.json',
			fieldWhHintAfter: ' (issuer ve Ed25519 anahtarları JWKS biçiminde).',
			optionalLegend: 'İsteğe bağlı alanlar',
			sectionAdvancedSettings: 'Gelişmiş ayarlar',
			requiredNote: 'En az bir sağlayıcı adresi ekleyin. Varlık zorunludur.',
			snippetEmpty: 'Gömme kodu üretmek için “HTML üret” seçeneğini çalıştırın.'
		},
		infoPage: {
			metaTitle: 'Sistem bilgisi — CorePay',
			metaDescription:
				'CorePay için geliştirici referansı: sağlayıcı gereksinimleri, sağlayıcı veri aktarımı, ödeme yerleştirme oluşturucu, imzalı webhook’lar, JOSE (EdDSA) doğrulaması ve REST API.',
			title: 'Sistem bilgisi',
			lead: 'Bu dağıtımın teknik özeti — sağlayıcı gereksinimleri, sunucudan sunucuya veri aktarımı, gömme oluşturucu, webhook imzalama ve JSON API’leri.',
			toc: 'Bu sayfada',
			navOverview: 'Genel bakış',
			navStack: 'Yığın',
			navGenerator: 'Oluşturucu',
			navLinkParams: 'Ödeme bağlantısı parametreleri',
			navApi: 'REST API',
			navWebhooks: 'Webhook’lar ve imzalar',
			navDataApi: 'Sağlayıcı veri aktarımı',
			navProviderRequirements: 'Sağlayıcı gereksinimleri',
			providerRequirementsTitle: 'Sağlayıcı gereksinimleri',
			overviewTitle: 'Genel bakış',
			overviewP1:
				'CorePay, ödeyenleri yapılandırılmış sağlayıcılara (borsalar ve benzer entegrasyonlar) yönlendiren, her ödeme bağlantısı için imzalı bir webhook kaydedebilen (sağlayıcı onaylayana kadar saklanır) ve listeleme ile sunucudan sunucuya aktarım için küçük JSON API’leri sunan bir SvelteKit sitesidir.',
			overviewP2:
				'Entegrasyon yapanlar genelde GET /link çağıran bağlantılar veya formlar kurar, arayüz listeleri için GET /api/v1/providers kullanır ve webhook gövdelerini /.well-known/jwks.json ile doğrular.',
			stackTitle: 'Yığın ve yapılandırma',
			stackP1:
				'Uygulama MOTA ĐApp yığınını (SvelteKit) kullanır. Diller ve gezinme site yapılandırmasından gelir (örn. vite-plugin-config); ödeme sağlayıcıları src/data/providers.ts içinde tanımlanır (ids, URLs, isteğe bağlı dataUrl, isteğe bağlı refCode, isteğe bağlı remapKeys, askıya alma, sona erme).',
			stackP2:
				'Ödeme bağlantısı işleyicisi src/lib/server/link altında yer alır; GET /link üzerindeki isteğe bağlı wh + data değerleri, env DB_BINDING_NAME ile adlandırılan Workers binding kullanılarak Cloudflare D1 içinde saklanır. Bu veritabanına _migrations/ içindeki SQL’i uygulayın. Sağlayıcıdan gelen POST /api/v1/data, imzalı webhook gövdesini oluşturur ve kayıtlı URL’ye teslim eder.',
			tableColRequirement: 'Gereksinim',
			tableColDesc: 'Açıklama',
			generatorTitle: 'Ödeme gömme oluşturucu',
			generatorP1:
				'/generator sayfası native HTML embed (JavaScript içermeyen statik form) veya data-* öznitelikleriyle /widget üzerinden yüklenen Widget embed üretebilir. Her iki mod da /link ağ geçidiyle aynı kuralları kullanır (para birimi zorunludur) ve widget render edilmiş HTML’i sürümlü API’den ister.',
			linkParamsTitle: 'Ödeme bağlantısı bileşimi (GET /link)',
			linkParamsIntro1:
				'Bu akış temizlenmiş bir ödeme bağlantısıdır: CorePay parametrelerinizi normalize eder ve ödeyeni doğrudan sağlayıcının ödeme uygulamasına yönlendirir. Bu, sağlayıcının kendi satıcı veya pazarlama bağlantısıyla aynı ürün değildir; bunlar ayrı ürünlerdir.',
			linkParamsIntro2:
				'CorePay origin’inizde GET /link çağrısı yaparsınız. Ağ geçidi sorguyu doğrular, sağlayıcıyı ve alıcıyı çözer, ardından sağlayıcının yapılandırılmış ödeme URL’sine (providers.ts içindeki paymentUrl veya url) HTTP 302 ile yanıt verir. wh ayarlandığında CorePay bunu ve isteğe bağlı data değerini doğrular, yeni payment-id altında D1’de saklar ve wh ya da data’yı asla yönlendirme URL’sine koymaz.',
			linkParamsIntro3:
				'Gömme oluşturucu ilk tablodaki parametre adlarını kullanır. Turuncu önizleme mevcut değerleri yeni bir sekmede açar. Kompakt adres defteri (ve çok sağlayıcılı gömmelerdeki dahili portal seçici) yalnızca CorePay isteğinde bulunur. GET /link üzerinde provider parametresini portal eşanlamlısı olarak kullanabilirsiniz; bunların hiçbiri ödeme uygulamasına gönderilmez. Sağlayıcı URL’sinde aynı address adı tek bir alıcı kimliği anlamına gelir (çözümlenmiş receiver), virgülle ayrılmış defter anlamına gelmez.',
			linkParamsInboundTitle: 'CorePay /link isteğindeki parametreler',
			linkTableColParameter: 'Parametre',
			linkTableColReq: 'Zorunlu / isteğe bağlı',
			linkTableColDesc: 'Açıklama',
			linkReqBadgeRequired: 'Zorunlu',
			linkReqBadgeOptional: 'İsteğe bağlı',
			linkParamDescAddress:
				'Yalnızca GET /link üzerinde zorunludur: virgülle ayrılmış providerId:receiver kompakt defteri. CorePay bunu tek bir sağlayıcıya ve tek bir alıcı kimliğine çözer. Yönlendirmede bu kimlik tek bir address= sorgu değeri olarak gönderilir (defter dizgesinin tamamı değil). Her provider id burada kayıtlı ve aktif olmalıdır.',
			linkParamDescCurrency:
				'Alınan varlık kodu (sunucu tarafından küçük harfe çevrilir). Yalnızca harfler, rakamlar, ".", "_" ve "-".',
			linkParamDescPortal:
				'<code>address</code> birden fazla <code>providerId:receiver</code> çifti içeriyorsa zorunludur: ilgili provider id alıcı satırını seçer. Tek bir çift varsa isteğe bağlıdır (varsa o kimlikle eşleşmelidir). Sadece CorePay içindir; yönlendirmede gönderilmez.',
			linkParamDescProvider:
				'<code>portal</code> ile eşanlamlıdır (aynı kurallar). Her istekte yalnızca <code>portal</code> veya <code>provider</code> alanlarından birini gönderin. Sadece CorePay içindir; ödeme uygulamasına asla iletilmez.',
			linkParamDescLang:
				'UI / ödeme uygulaması dili; bu sitede etkin bir locale olmalıdır. Varsayılan en için atlayın.',
			linkParamDescAmount:
				'Ödeme uygulamasına iletilen isteğe bağlı pozitif ondalık tutar.',
			linkParamDescDigitize:
				'İsteğe bağlıdır. Değer <code>true</code>, <code>1</code> veya <code>yes</code> ise parametre <code>digitize=true</code> olarak iletilir. Böylece istenen itibari para birimi kullanılamadığında sağlayıcı dijital bir alternatif sunabilir. Hangi seçeneğin tercih edileceğini sağlayıcı veya kullanıcının ayarları belirler. Değer <code>false</code>, <code>0</code> veya <code>no</code> ise ya da parametre atlanırsa gönderilmez. Sağlayıcılar eksik parametreyi false olarak yorumlar.',
			linkParamDescDonate:
				'Sağlayıcı destekliyorsa akışı bağış akışı olarak işaretlemek için donate=1 gönderin.',
			linkParamDescRc:
				'Ağ geçidi tarafından doğrulanan isteğe bağlı yinelenen desen (örn. d, m, 3d, 2w).',
			linkParamDescFiat:
				'İsteğe bağlı fiat kote sembolü (ilerletilirken küçük harfe çevrilir).',
			linkParamDescDl:
				'İsteğe bağlı son tarih: ≤400 değerleri şimdiden itibaren dakika olarak, daha büyük değerler Unix zamanı olarak yorumlanır ( &lt;1e12 ise saniye, aksi halde ms). Geçmiş son tarihler reddedilir.',
			linkParamDescSwap:
				'Ödeme uygulaması için isteğe bağlı teslim edilen para birimi ipucu.',
			linkParamDescOrg:
				'En fazla 25 Unicode karakterlik isteğe bağlı kuruluş etiketi.',
			linkParamDescItem:
				'En fazla 40 Unicode karakterlik isteğe bağlı ürün veya amaç etiketi.',
			linkParamDescPhoto:
				'İsteğe bağlı satıcı görseli URL’si (https, ipfs veya localhost üzerinde http). Ödeme uygulaması yalnızca https kabul ediyorsa <code>ipfs://</code> ifadesini aynı yol düzeniyle <code>https://ipf.sk/</code> ağ geçidiyle değiştirin.',
			linkParamDescItemPhoto:
				'İsteğe bağlı ürün görseli URL’si (photo ile aynı kurallar), gerekirse <code>ipfs://</code> → <code>https://ipf.sk/</code> dönüşümü dahil.',
			linkParamDescWh:
				'İsteğe bağlı webhook URL’si (yalnızca güvenli https sitesi; localhost veya IP-literal hedef yok). Ayarlanırsa CorePay bunu doğrular, üretilen payment-id ile birlikte D1’de saklar ve sağlayıcı yönlendirmesine eklemez. Teslimat daha sonra backend’iniz ödeme ayrıntılarını /api/v1/data adresine POST ettiğinde yapılır.',
			linkParamDescData:
				'İsteğe bağlı JSON nesnesi (URL-encoded); yalnızca wh ayarlıysa izin verilir. Saklanmadan önce canonical hale getirilir (anahtarlar sıralanır, küçültülür). Sağlayıcı ödeme URL’sine gönderilmez. Varsa giden webhook içinde <code>customData</code> olur.',
			linkParamsOutboundTitle: 'Son sağlayıcının ödeme URL’sinin aldığı veriler',
			linkParamsOutboundIntro:
				'Tarayıcı yönlendirmeyi sağlayıcının gerçek ödeme girişine izler; ödeyenin transferi tamamladığı ortam budur. CorePay address= (çözümlenmiş alıcı kimliği), currency= (küçük harf), ve payment-id (her yönlendirme için yeni) gönderir. providers.ts içindeki refCode ayarlıysa ref-code eklenir. Çözülen UI dili İngilizce değilse lang= eklenir; İngilizce için atlanır. Aşağıdaki isteğe bağlı satırların her biri yalnızca GET /link üzerinde mevcut ve geçerliyse gönderilir. data ve wh parametreleri sağlayıcıya asla gönderilmez. Kompakt defter, portal ve provider seçici parametreleri bu URL’de görünmez.',
			linkParamsOutboundRemapNote:
				'providers.ts içindeki isteğe bağlı sağlayıcı bazlı remapKeys, varsayılan sorgu anahtarlarını (örn. ref-code → affiliate, payment-id → txn, amount → amt) o sağlayıcının ödeme uygulaması için yeniden adlandırır. Haritadaki anahtarlar CorePay’in kanonik adlarıdır; eksik olanlar varsayılanı korur. Bu aynı zamanda tablodaki her isteğe bağlı iletilen parametre için de geçerlidir.',
			linkOutDescAddress:
				'Tek alıcı kimliği: seçilen sağlayıcı için defterinizdeki receiver (ilgili satırda providerId: sonrasındaki değer). address adı GET /link ile aynıdır, ancak burada virgülle ayrılmış defter değil tek bir kimliktir.',
			linkOutDescCurrency: 'İstekten gelen küçük harfli para birimi.',
			linkOutDescLang:
				'Ödeme dili İngilizceyse (varsayılan) atlanır. İstek bu sitede etkin olan İngilizce dışı bir locale’e çözülürse lang= olarak yer alır.',
			linkOutDescRefCode:
				'Bu sağlayıcı için providers.ts içinde refCode ayarlıysa isteğe bağlıdır; remapKeys yeniden adlandırmıyorsa ref-code olarak gönderilir.',
			linkOutDescPaymentId:
				'Zorunludur. Bu yönlendirme için CorePay tarafından üretilir: kısa çizgileri kaldırılmış, küçük harfli hexadecimal UUID v4 (örn. a1b2c3d4e5f6789012345678abcdef). Webhook’larda ve mutabakatta kullanın; remapKeys sorgu anahtarını yeniden adlandırabilir.',
			linkOutDescAmount:
				'İsteğe bağlıdır. GET /link üzerinde gönderildiğinde ve geçerliyse dahil edilir: pozitif ondalık tutar. remapKeys sorgu anahtarını yeniden adlandırabilir.',
			linkOutDescDigitize:
				'İsteğe bağlıdır. Yalnızca GET /link, truthy bir <code>digitize</code> değeri gönderdiğinde (<code>true</code>, <code>1</code> veya <code>yes</code>) dahil edilir; değer <code>true</code> olur. False olduğunda veya gateway isteğinde yoksa atlanır. remapKeys sorgu anahtarını yeniden adlandırabilir.',
			linkOutDescDl:
				'İsteğe bağlıdır. GET /link üzerinde gönderildiğinde ve geçerliyse dahil edilir: son tarih (≤400 = şu andan itibaren dakika; daha büyük = &lt;1e12 ise saniye, aksi halde ms cinsinden Unix zamanı). Geçmiş son tarihler gateway tarafından reddedilir.',
			linkOutDescFiat:
				'İsteğe bağlıdır. GET /link üzerinde gönderildiğinde dahil edilir; giden URL’de küçük harfe çevrilir.',
			linkOutDescDonate:
				'İsteğe bağlıdır. GET /link üzerinde donate=1 veya true olduğunda dahil edilir.',
			linkOutDescRc:
				'İsteğe bağlıdır. GET /link üzerinde geçerli yineleme deseniyle (örn. d, m, 3d, 2w) gönderildiğinde küçük harfle dahil edilir.',
			linkOutDescSwap:
				'İsteğe bağlıdır. GET /link üzerinde gönderildiğinde dahil edilir (ödeme uygulaması için teslim edilen para birimi ipucu).',
			linkOutDescOrg:
				'İsteğe bağlıdır. GET /link üzerinde gönderildiğinde ve geçerliyse dahil edilir: en fazla 25 Unicode karakterlik kuruluş etiketi.',
			linkOutDescItem:
				'İsteğe bağlıdır. GET /link üzerinde gönderildiğinde ve geçerliyse dahil edilir: en fazla 40 Unicode karakterlik ürün veya amaç etiketi.',
			linkOutDescPhoto:
				'İsteğe bağlıdır. GET /link üzerinde gönderildiğinde ve geçerliyse dahil edilir: satıcı görseli URL’si (https, ipfs veya localhost üzerinde http). Yalnızca https kabul eden arayüzlerde <code>ipfs://</code> değerini eşdeğer yolu koruyarak <code>https://ipf.sk/</code> biçimine dönüştürün.',
			linkOutDescItemPhoto:
				'İsteğe bağlıdır. GET /link üzerinde gönderildiğinde ve geçerliyse dahil edilir: ürün görseli URL’si (photo ile aynı kurallar), gerekirse <code>ipfs://</code> → <code>https://ipf.sk/</code> dönüşümü dahil.',
			linkExampleInboundTitle: 'Örnek GET /link (CorePay gateway)',
			linkExampleInboundNote:
				'Bu önce sizin CorePay dağıtımınıza gider. Ardından ödeyen sağlayıcının kendi host ve path’ine yönlendirilir.',
			linkExampleOutboundTitle: 'Sağlayıcıdaki örnek URL (gösterim amaçlı)',
			linkParamsProviderCustomizationNote:
				'Ödeyenin tarayıcısı bu URL’yi son sağlayıcıda yükler. Halihazırda farklı bir ödeme bağlantısı düzenine bağımlıysanız veya sağlayıcı yalnızca sabit bir bağlantı biçimi belgeliyorsa, özelleştirme için bizimle iletişime geçin.',
			apiTitle: 'REST API — /api/v1/…',
			apiP1:
				'Yanıtlar JSON’dur. OPTIONS desteklenir; yanıtlar CORS başlıklarını (örn. Access-Control-Allow-Origin: *) ve X-APP-Version içerir. Dağıtımınız başka bir API sürüm klasörü kullanıyorsa sürüm segmentini değiştirin.',
			apiLiProviders:
				'GET /api/v1/providers — her aktif sağlayıcı için (askıda değil, süresi geçmemiş) id, title, url, icon alanlarına sahip providers dizisi içeren JSON nesnesi.',
			apiLiData:
				'POST /api/v1/data — sağlayıcı backend’i bir ödemeyi bildirir: gerekli paymentId, amount, currency, status (sent veya completed), addressTo, addressFrom ve isteğe bağlı boolean <code>swap</code> içeren katı JSON. CorePay payment-id değerini D1’de arar; yoksa HTTP 200 ve {{ "status": "ok", "wh": "notFound" }} döner. Bulunursa canonical JSON oluşturur (bağlantıdan gelen isteğe bağlı customData ile), imzalar, saklı wh adresine X-Signature ile POST eder, üç kereye kadar yeniden dener, ardından HTTP 200 ve {{ "status": "ok", "wh": "found", "delivered": &lt;boolean&gt; }} döner. Azami gövde boyutu 64 KiB.',
			apiLiHealth:
				'GET /api/v1/health — durum denetimleri için status, timestamp, environment ve version alanlarını içeren JSON.',
			apiLiPing:
				'GET /api/v1/ping — status, message ve timestamp alanlarına sahip basit JSON.',
			webhooksTitle: 'Webhook’lar ve X-Signature',
			webhooksP1:
				'Ödeyen GET /link çağrısını wh ile açtığında CorePay webhook URL’sini ve isteğe bağlı data’yı üretilen payment-id altında D1’de saklar, sonra tarayıcıyı sağlayıcıya yönlendirir. Yönlendirme anında sunucunuza POST yapılmaz.',
			webhooksP2:
				"Sağlayıcının backend’i aşağıdaki tablodaki gerekli anahtarlarla <code>POST /api/v1/data</code> çağrısını yapar ve isteğe bağlı <code>swap</code> (boolean) ekleyebilir — bilinmeyen anahtarlar 400 ile reddedilir. CorePay bunları linkten gelen isteğe bağlı <code>customData</code> ile birleştirir, nesnenin tamamını canonical hale getirir (anahtarlar sıralı, küçültülmüş), imzalar ve kayıtlı <code>wh</code> adresine <code>Content-Type: application/json</code> ile <code>POST</code> eder.",
			webhooksTableTitle: 'Webhook URL’nize POST edilen JSON gövdesi',
			webhooksTableColKey: 'JSON anahtarı',
			webhooksBodyDescPaymentId:
				'Ödeme bağlantısındaki <code>payment-id</code> ile aynı değerdir: kısa çizgisiz, 32 küçük harfli hex karakterden oluşan UUID v4. Mutabakat için kullanın.',
			webhooksBodyDescAmount:
				'Ondalık tutar string olarak (örn. <code>"100"</code> veya <code>"3.14"</code>) ya da JSON number olarak gelir; giden gövdede ondalık string’e normalize edilir. <code>swap</code> <code>true</code> olduğunda bu, teslim edilen (swap sonrası) para birimindeki tutardır.',
			webhooksBodyDescCurrency:
				'Varlık kodu; CorePay tarafından küçük harfe çevrilir. Yalnızca harfler, rakamlar, ".", "_" ve "-". <code>swap</code> <code>true</code> olduğunda bu, sağlayıcının swap işleminden sonra teslim ettiği varlıktır.',
			webhooksBodyDescSwap:
				"Sağlayıcının <code>POST /api/v1/data</code> çağrısından gelen isteğe bağlı boolean. <code>true</code>, sağlayıcının ödeyenin başlangıçta istediğinden farklı bir varlığa geçtiği anlamına gelir; bu durumda <code>amount</code> ve <code>currency</code> fiilen teslim edilen swap sonrası değerlerdir. Swap olmadıysa alanı atlayın veya <code>false</code> kullanın.",
			webhooksBodyDescStatus:
				'<code>sent</code> — kullanıcı transferi borsada gönderdi veya iletti (devam ediyor). <code>completed</code> — sağlayıcı fonların satıcı hesabına geçtiğini bildirir.',
			webhooksBodyDescAddressTo:
				'Sağlayıcının bildirdiği alıcı taraf kimliği (örn. satıcı hesabı veya yatırma kimliği).',
			webhooksBodyDescAddressFrom:
				'Sağlayıcının bildirdiği gönderici taraf kimliği (örn. kullanıcı cüzdanı veya borsa hesap kimliği).',
			webhooksBodyDescCustomData:
				'Yalnızca ödeyenin GET /link isteğinde geçerli <code>data</code> varsa bulunur. Linkten gelen canonical JSON nesnesidir (saklanırken anahtarlar sıralanır, küçültülür); tam webhook payload’u gönderim anında yeniden canonical hale getirilir.',
			webhooksP3:
				'<code>X-Signature</code> başlığı: JSON gövdesinin tam UTF-8 baytları üzerinde detached compact JWS (JOSE, EdDSA / Ed25519, RFC 7797 <code>b64:false</code>) — biçim <code>protected..signature</code> (iki nokta).',
			webhooksP4:
				'Teslimat en fazla üç deneme kullanır (hemen, 10 sn sonra, 60 sn sonra). İmzaları <code>/.well-known/jwks.json</code> içindeki anahtarlarla doğrulayın.',
			webhooksExampleTitle:
				'Webhook’unuzun aldığı örnek JSON POST gövdesi (customData yalnızca ödeyenin bağlantısında data varsa):',
			dataApiTitle: 'Sağlayıcı veri aktarımı — POST /api/v1/data',
			dataApiP1:
				'Bu uç nokta sağlayıcının sunucuları tarafından çağrılır (ödeyenin tarayıcısı tarafından değil). Gövde, yalnızca yukarıdaki tablodaki gerekli webhook anahtarlarını, isteğe bağlı <code>swap</code> (boolean) değerini içeren ve <code>customData</code> ya da <code>wh</code> içermeyen bir JSON nesnesi olmalıdır — hedef URL orijinal GET /link isteğinde ayarlanmıştır. Sağlayıcının yapılandırılmış bir JWKS’i varsa, tam UTF-8 gövdeyi imzalayın ve detached compact JWS’i <code>X-Signature</code> içinde gönderin.',
			dataApiP2:
				'paymentId için satır yoksa yanıt yine HTTP 200 ve <code>{{ "status": "ok", "wh": "notFound" }}</code> olur. Satır varsa CorePay önce saklı ödeme bağlantısından çözülen sağlayıcı JWKS’ine karşı <code>X-Signature</code> doğrulaması yapar, sonra kayıtlı wh adresine imzalayıp POST eder; tüm denemeler tamamlandığında yanıt <code>{{ "status": "ok", "wh": "found", "delivered": &lt;boolean&gt; }}</code> olur. Eksik veya geçersiz sağlayıcı imzaları 401 döner. İmzalama yapılandırılmamışsa, env DB_BINDING_NAME ayarsızsa, D1 kullanılamıyorsa veya sağlayıcı metadata migration’ı eksikse 503 alabilirsiniz.',
			providerRequirementsIntro:
				'CorePay ile entegre olan ödeme sağlayıcılarından beklentiler: portalınızda transfer ayrıntılarını önceden dolduran bir ödeme bağlantısı sağlamak, ödeme kimliğimizi kabul etmek, mutabakatları bize doğrulamak ve gönderdiğimiz kullanıcılar için bize bir yönlendirme kodu vermek.',
			providerRequirementsReqPaymentLink: 'Ödeme bağlantısı',
			providerRequirementsDescPaymentLink:
				'Ödeyen portalınızı açtığında transfer bilgisini önceden dolduracak bir ödeme bağlantısı oluşturun.',
			providerRequirementsReqPaymentId: 'Ödeme kimliği değişkeni',
			providerRequirementsDescPaymentId:
				'Size gönderdiğimiz ödeme kimliği değişkenini entegre edin — akışınızda kullanın ve uçtan uca tutarlı tutun.',
			providerRequirementsReqWebhook: 'Başarılı transfer sonrası webhook',
			providerRequirementsDescWebhook:
				'Ödeme durumunu öğrendikten sonra paymentId, amount, currency, status (sent veya completed), addressTo ve addressFrom ile (varlığı değiştirdiyseniz isteğe bağlı boolean swap ile birlikte) /api/v1/data adresimize JSON POST edin. Sağlayıcınız callback imzalıyorsa bir JWKS yayınlayın ve tam gövdeyi <code>X-Signature</code> içinde imzalayın; böylece CorePay satıcı webhook’unu teslim etmeden önce bunu doğrulayabilir.',
			providerRequirementsReqReferral: 'Yönlendirme kodu',
			providerRequirementsDescReferral:
				'Gönderdiğimiz kullanıcılar doğru şekilde ilişkilendirilsin diye bizim için bir yönlendirme kodu oluşturun.',
			providerSignatureTitle: 'İmzalı sağlayıcı callback’i',
			providerSignatureBody:
				'Seçilen sağlayıcının <code>src/data/providers.ts</code> içinde yapılandırılmış bir JWKS URL’si varsa, <code>POST /api/v1/data</code> tam UTF-8 istek gövdesi üzerinde detached compact JWS’i <code>X-Signature</code> içinde göndermelidir. CorePay sağlayıcıyı kayıtlı <code>paymentId</code> üzerinden çözer, ilgili <code>jwks.json</code> dosyasını alır ve imza eksik, bozuk veya yanlış anahtarla imzalanmışsa <code>401</code> döner.',
			jwksTitle: 'Ed25519 anahtarları ve JWKS oluşturma',
			jwksStep1:
				'Bir Ed25519 anahtar çifti üretin ve özel JWK’yi yalnızca sunucunuzda tutun.',
			jwksStep2:
				'<code>signing-key-01</code> gibi sabit bir <code>kid</code> atayın.',
			jwksStep3:
				'Yalnızca açık kısmı <code>https://your-domain/.well-known/jwks.json</code> gibi bir HTTPS uç noktasında yayınlayın.',
			jwksStep4:
				'<code>POST /api/v1/data</code> isteğinin tam UTF-8 JSON gövdesini <code>alg=EdDSA</code> ve <code>b64=false</code> ile detached compact JWS olarak imzalayın, sonra bunu <code>X-Signature</code> içinde gönderin.',
			jwksStep5:
				'CorePay callback’i doğrulayabilsin diye <code>src/data/providers.ts</code> içinde <code>keyFile</code> alanını JWKS URL’nize, isteğe bağlı olarak da <code>keyId</code> alanını ayarlayın.',
			jwksPrivateLabel: 'Sağlayıcı backend’inde tutulan özel JWK',
			jwksPublicLabel: '<code>/.well-known/jwks.json</code> altında yayınlanan açık JWKS',
			versionNote:
				'API yanıtları X-APP-Version başlığını içerebilir (derleme anında VITE_APP_VERSION değerinden gelir).'
		}
	}
};

const tr: Translation = deepMergeDict(en as any, trPartial as DeepPartial<Translation>);
export default tr;
