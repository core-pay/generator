import type { Translation } from '../i18n-types';
import type { DeepPartial } from '$lib/helpers/i18n';
import { deepMergeDict } from '$lib/helpers/i18n';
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
		generator: 'Oluşturucu',
		info: 'Bilgi',
		providers: 'Sağlayıcılar',
		support: 'Destek',
		termsOfService: 'Hizmet Şartları',
		privacyPolicy: 'Gizlilik Politikası',
		keyRegistry: 'Anahtar Kaydı'
	},

	modules: {
		support: {
			title: 'Destek',
			supportType: 'Destek türü',
			askAI: 'Yapay zekâya sor',
			createTicket: 'Talep oluştur',
			subject: 'Konu',
			question: 'Soru',
			send: 'Gönder',
			processing: 'İşleniyor…',
			aiResponse: 'Yapay zekâ yanıtı',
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
			welcome: 'Anahtar kaydına hoş geldiniz. Burada hizmetlerimizde kullanılan anahtar türlerini bulabilirsiniz.'
		}
	},

	content: {
		homePage: {
			metaTitle: 'CorePay — Ödeme bağlantıları, gömmeler ve API’ler',
			metaDescription:
				'/link ödeme URL’leri ve statik HTML gömmeleri oluşturun, sağlayıcıları inceleyin, webhook imzalarını doğrulayın ve CorePay sistem referansını okuyun.',
			heroTagline: '₡ore ve iş ortağı sağlayıcılar için ödeme bağlantıları, statik gömmeler ve API’ler.',
			heroLead:
				'Ödeyenleri GET /link ile yapılandırılmış uygulamalara yönlendirin, oluşturucudan JavaScript içermeyen HTML formu kopyalayın ve JOSE imzalı webhook’ları doğrulayın.',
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
					description: '🇨🇭 Kripto para birimleri ve geleneksel ödeme yöntemleri için İsviçre merkezli hibrit borsa.'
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
			fieldAddress: 'Alıcı adresleri',
			addressBookPickProvider: 'Sağlayıcı',
			addressBookAdd: 'Ekle',
			addressBookDelete: 'Kaldır',
			fieldCurrency: 'Para birimi',
			fieldAmount: 'Tutar',
			fieldDigitize: 'Varlıkları dijitalleştir',
			fieldDl: 'Son tarih',
			fieldFiat: 'Fiat kuru',
			fieldDonate: 'Bağış',
			fieldRc: 'Yinelenen',
			fieldSwap: 'Swap (teslim edilen para birimi)',
			fieldOrg: 'Kuruluş (≤25 karakter)',
			fieldItem: 'Öğe / amaç (≤40 karakter)',
			fieldDataJson: 'Ek veri (JSON nesnesi)',
			fieldPhoto: 'Satıcı fotoğraf URL’si',
			fieldItemPhoto: 'Öğe fotoğraf URL’si',
			fieldWh: 'Webhook URL’si',
			optionalLegend: 'İsteğe bağlı alanlar',
			sectionAdvancedSettings: 'Gelişmiş ayarlar',
			requiredNote: 'En az bir sağlayıcı adresi ekleyin. Para birimi zorunludur.',
			snippetEmpty: 'Gömme kodu üretmek için “HTML üret” seçeneğini çalıştırın.'
		},
		infoPage: {
			metaTitle: 'Sistem bilgisi — CorePay',
			metaDescription:
				'CorePay için geliştirici referansı: sağlayıcı gereksinimleri, veri aktarımı, gömme oluşturucu, imzalı webhook’lar ve REST API’ler.',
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
			jwksTitle: 'Ed25519 anahtarları ve JWKS oluşturma'
		}
	}
};

const tr: Translation = deepMergeDict(en as any, trPartial as DeepPartial<Translation>);
export default tr;
