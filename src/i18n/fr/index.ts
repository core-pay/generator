import type { Translation } from '../i18n-types';
import type { DeepPartial } from '$lib/helpers/i18n';
import { deepMergeDict } from '$lib/helpers/i18n';
import en from '../en/index';

const frPartial: DeepPartial<Translation> = {
	language: {
		name: 'Français',
		fullName: 'Français',
		descriptiveName: 'Français',
		code: 'fr',
		icon: '🇫🇷'
	},

	common: {
		account: 'Compte',
		loading: 'Chargement…',
		error: 'Erreur',
		success: 'Succès',
		cancel: 'Annuler',
		confirm: 'Confirmer',
		close: 'Fermer',
		back: 'Retour',
		menu: 'Menu',
		next: 'Suivant',
		submit: 'Envoyer',
		save: 'Enregistrer',
		edit: 'Modifier',
		delete: 'Supprimer',
		logout: 'Se déconnecter',
		online: 'En ligne',
		offline: 'Hors ligne',
		theme: {
			light: 'Clair',
			dark: 'Sombre',
			system: 'Système'
		}
	},

	navbar: {
		home: 'Accueil',
		generator: 'Générateur',
		info: 'Infos',
		providers: 'Fournisseurs',
		support: 'Support',
		register: 'S’inscrire',
		login: 'Se connecter',
		logout: 'Se déconnecter',
		connect: 'Connecter',
		disconnect: 'Déconnecter',
		profile: 'Profil',
		settings: 'Paramètres'
	},

	footer: {
		home: 'Accueil',
		ecosystem: 'Écosystème',
		applications: 'Applications',
		developers: 'Développeurs',
		contact: 'Contact',
		generator: 'Générateur',
		info: 'Infos',
		providers: 'Fournisseurs',
		support: 'Support',
		termsOfService: "Conditions d’utilisation",
		privacyPolicy: 'Politique de confidentialité',
		keyRegistry: 'Registre des clés',
		poweredBy: 'Propulsé par MOTA'
	},

	modules: {
		support: {
			title: 'Support',
			supportType: 'Type de support',
			askAI: 'Demander à l’IA',
			createTicket: 'Créer un ticket',
			subject: 'Sujet',
			question: 'Question',
			coreId: 'Core ID',
			followUpQuestion: 'Question de suivi',
			askYourQuestion: 'Posez votre question…',
			send: 'Envoyer',
			processing: 'Traitement…',
			sendTicketByEmail: 'Envoyer le ticket par e-mail',
			aiResponse: 'Réponse de l’IA',
			errors: {
				pleaseEnterYourQuestion: 'Veuillez saisir votre question',
				aiServiceNotAvailable: 'Le service d’IA n’est pas disponible',
				supportEmailNotConfigured: 'L’e-mail de support n’est pas configuré',
				anErrorOccurredWhileAskingAI: 'Une erreur est survenue lors de la demande à l’IA',
				failedToGetAIResponse: 'Impossible d’obtenir la réponse de l’IA',
				supportIsNotAvailable: 'Le support n’est pas disponible',
				coreIdError: 'Veuillez saisir un Core ID valide'
			},
			subjects: {
				general: 'Demande générale',
				account: 'Demande de compte',
				technical: 'Question technique',
				providerListing: 'Référencement fournisseur',
				other: 'Autre'
			}
		},
		keyRegistry: {
			keyRegistry: 'Registre des clés',
			welcome: 'Bienvenue dans le registre des clés. Vous trouverez ici tous les types de clés utilisés par nos services.',
			keyTypes: 'Types de clés',
			keyTypeRegistry: 'Registre des clés {key}',
			welcomeTypeRegistry: 'Registre des clés {key}. Vous trouverez ici toutes les clés utilisées dans nos services.',
			keyTypeInfo: 'Types de clés',
			publicKeyFor: 'Clé publique pour {keyName}',
			keyId: 'ID de clé : {keyId}',
			copyKey: 'Copier la clé',
			downloadKey: 'Télécharger {keyName}',
			viewOnKeyServer: 'Voir sur le serveur de clés',
			copiedToClipboard: 'Clé copiée dans le presse-papiers',
			failedToCopy: 'Impossible de copier la clé',
			backToList: 'Retour à la liste'
		}
	},

	content: {
		homePage: {
			metaTitle: 'CorePay — Liens de paiement mondiaux décentralisés',
			metaDescription:
				'Créez des liens de paiement et des intégrations HTML statiques pour des paiements mondiaux décentralisés en un clic.',
			heroTagline: 'Liens de paiement mondiaux décentralisés et intégrations HTML statiques pour tout site web.',
			heroLead:
				'Créez des liens de paiement en un clic, copiez une intégration HTML sans JavaScript et laissez vos clients payer dans le monde entier via les fournisseurs pris en charge.',
			ctaBuildEmbed: 'Créer une intégration',
			ctaSystemInfo: 'Informations système',
			ctaProviders: 'Fournisseurs',
			ctaSupport: 'Support',
			ctaKeyRegistry: 'Registre des clés',
			topicsTitle: 'Ce que vous pouvez faire ici',
			topicGatewayTitle: 'Passerelle de liens de paiement',
			topicGatewayBody:
				'GET /link analyse le carnet d’adresses (paires providerId:receiver). Avec une seule paire, portal ou provider est facultatif ; avec plusieurs, portal ou provider sélectionne le fournisseur. La redirection utilise address= avec cet identifiant de bénéficiaire unique, plus la devise et d’autres champs, et non la chaîne compacte du carnet. portal et provider ne sont jamais transmis.',
			topicGeneratorTitle: 'Générateur d’intégration',
			topicGeneratorBody:
				'Produisez un formulaire HTML+CSS simple (sans JavaScript) qui envoie vers /link sur ce site avec les mêmes champs que la passerelle. Plusieurs lignes d’adresse ajoutent un sélecteur de fournisseur ; une seule ligne n’en ajoute pas.',
			topicApiTitle: 'API REST',
			topicApiBody:
				'GET /api/v1/providers pour les intégrations actives ; GET health et ping pour l’exploitation ; POST /api/v1/data depuis le backend d’un fournisseur pour déclencher la livraison signée vers l’URL webhook stockée avec le payment-id.',
			topicWebhooksTitle: 'Webhooks signés',
			topicWebhooksBody:
				'Les marchands peuvent enregistrer wh via GET /link ; après l’envoi des champs de paiement à /api/v1/data, CorePay envoie un JSON canonique minifié avec X-Signature (JWS compact détaché, EdDSA). Vérifiez-le avec /.well-known/jwks.json.',
			topicKeysTitle: 'Clés de signature des webhooks',
			topicKeysBody:
				'Clés publiques Ed25519 au format JWKS sur /.well-known/jwks.json pour les auditeurs et intégrateurs qui vérifient les signatures de webhook sortantes de cette instance CorePay.',
			topicProvidersTitle: 'Annuaire des fournisseurs',
			topicProvidersBody:
				'Parcourez les plateformes et applications prises en charge, les URL sortantes et leur statut. La liste JSON pour votre propre interface provient de l’API des fournisseurs.',
			multiProviderTitle: 'Prise en charge multi-fournisseurs',
			multiProviderBody:
				'Plusieurs fournisseurs de paiement sont pris en charge nativement. Les utilisateurs choisissent où payer via une liste déroulante sur des URL /link partageables, dans des intégrations HTML statiques générées ici, ou dans votre propre caisse en utilisant l’API des fournisseurs. Chaque entrée associe un fournisseur à un portefeuille de réception ou à un identifiant client pour garder cohérents redirections, parrainages et webhooks.',
			ctaProviderList: 'Liste des fournisseurs',
			ctaBecomeProvider: 'Devenir fournisseur',
			integrationCtaTitle: 'Commencez à accepter des paiements',
			integrationCtaBody:
				'Prêt à accepter des paiements sur votre site ? Ouvrez le générateur d’intégration, ajoutez vos adresses de réception par fournisseur, définissez la devise, puis copiez le formulaire HTML statique et lancez votre intégration.',
			integrationCtaGenerateNow: 'Générer maintenant'
		},
		providersPage: {
			metaTitle: 'Fournisseurs — CorePay',
			metaDescription: 'Tous les fournisseurs et intégrations pris en charge par CorePay.',
			title: 'Fournisseurs',
			lead: 'Tous les fournisseurs et intégrations pris en charge par CorePay.',
			listAriaLabel: 'Liste des fournisseurs',
			ctaTitle: 'Devenir fournisseur CorePay',
			ctaText: 'Pas encore listé ? Contactez-nous et nous examinerons votre candidature.',
			ctaButton: 'Postuler',
			badgeSuspended: 'Suspendu',
			badgeExpired: 'Expiré',
			providers: {
				ping: {
					description: '🇨🇭 Plateforme hybride suisse pour les cryptomonnaies et les actifs numérisés.'
				}
			}
		},
		supportPage: {
			metaTitle: 'Support — CorePay',
			metaDescription: 'Obtenez de l’aide pour CorePay — posez une question à l’IA ou envoyez une demande par e-mail.'
		},
		keysPage: {
			metaTitle: 'Registre des clés — CorePay',
			metaDescription: 'Clés de signature au format JWKS pour vérifier les signatures de webhook CorePay.',
			lead: 'Utilisez /.well-known/jwks.json pour vérifier les JWS compacts détachés sur les requêtes webhook HTTP.'
		},
		generatorPage: {
			metaTitle: 'Intégration de paiement — CorePay',
			metaDescription:
				'Créez un formulaire de paiement HTML statique qui envoie vers CorePay /link avec des adresses de réception spécifiques au fournisseur.',
			title: 'Générateur d’intégration de paiement',
			lead: 'Renseignez les mêmes paramètres que la passerelle /link, ajoutez au moins une adresse de réception par fournisseur, puis générez un extrait HTML+CSS statique.',
			noProviders: 'Aucun fournisseur actif pour le moment. Les entrées suspendues ou expirées sont exclues.',
			sectionEmbed: 'Paramètres de l’intégration',
			fieldLanguage: 'Langue',
			sectionForm: 'Paramètres',
			sectionPreview: 'Aperçu',
			sectionSnippet: 'Code d’intégration',
			generate: 'Générer le HTML',
			previewOpenLinkAria: 'Ouvrir le lien de paiement dans un nouvel onglet',
			copy: 'Copier le HTML',
			copied: 'Copié',
			copyFailed: 'Impossible de copier dans le presse-papiers.',
			paymentVia: 'Paiement via',
			buttonPayment: 'Payer',
			buttonDonation: 'Faire un don',
			buttonPayWithReceiving: 'avec {currency}',
			fieldAddress: 'Adresses de réception',
			fieldAddressHint:
				'Chaque ligne associe un fournisseur actif à un portefeuille de réception ou à un identifiant client. Réorganisez les lignes pour définir l’ordre du menu déroulant.',
			addressBookPickProvider: 'Fournisseur',
			addressBookReceiverPlaceholder: 'CB…',
			addressBookReceiverColumn: 'Core ID / ID',
			addressBookProviderColumn: 'Fournisseur',
			addressBookAdd: 'Ajouter',
			addressBookMoveUp: 'Monter',
			addressBookMoveDown: 'Descendre',
			addressBookDelete: 'Supprimer',
			addressBookEmpty: 'Aucune adresse pour le moment — choisissez un fournisseur, saisissez un destinataire puis ajoutez.',
			fieldCurrency: 'Actif',
			fieldNetwork: 'Réseau',
			fieldNetworkOtherOption: 'Autre…',
			fieldNetworkCustomPlaceholder: 'Entrez le ticker, ex. btc',
			networkBackToPresets: 'Retour à la liste des réseaux',
			sectionChain: 'Chaîne',
			fieldChainId: 'ID de chaîne',
			fieldChainIdHint: 'Identifiant décimal de chaîne facultatif.',
			fieldAmount: 'Montant',
			fieldDigitize: 'Numériser les actifs',
			fieldDigitizeHint:
				'Si le fournisseur ne dispose pas du fiat correspondant, autorisez une alternative numérisée (USDX, USDC, RUBX, …). La préférence est définie par le fournisseur ou les réglages de l’utilisateur.',
			fieldDl: 'Date limite',
			fieldDlHint: '≤400 = minutes après le paiement ; valeur supérieure = horodatage Unix (secondes si <1e12, sinon ms).',
			fieldFiat: 'Cotisation fiat',
			fieldDonate: 'Don',
			fieldRc: 'Récurrence',
			fieldRcHint: 'Laissez le nombre vide pour répéter à chaque période.',
			rcPeriodNone: 'Aucune',
			rcPeriodDay: 'Jour',
			rcPeriodMonth: 'Mois',
			rcPeriodWeek: 'Semaine',
			rcPeriodYear: 'Année',
			fieldSwap: 'Swap (devise livrée)',
			fieldOrg: 'Organisation (≤25 caractères)',
			fieldItem: 'Article / objet (≤40 caractères)',
			fieldDataJson: 'Données supplémentaires (objet JSON, ≤250 caractères canoniques)',
			fieldPhoto: 'URL de la photo du marchand',
			fieldItemPhoto: 'URL de la photo de l’article',
			fieldWh: 'URL du webhook',
			fieldWhHintBefore:
				'Chaque livraison est signée avec JOSE EdDSA (en-tête HTTP X-Signature : JWS compact détaché sur le corps JSON brut). Vérifiez avec ',
			fieldWhSigningKeysLink: 'jwks.json',
			fieldWhHintAfter: ' (issuer et clés Ed25519 au format JWKS).',
			optionalLegend: 'Champs facultatifs',
			sectionAdvancedSettings: 'Paramètres avancés',
			requiredNote: 'Ajoutez au moins une adresse fournisseur. L’actif est obligatoire.',
			snippetEmpty: 'Exécutez « Générer le HTML » pour produire le code d’intégration.',
			embedNote:
				'Le formulaire envoie vers l’URL /link de ce site. Remplacez l’origine par votre domaine de production lors de la mise en ligne.'
		},
		infoPage: {
			metaTitle: 'Informations système — CorePay',
			metaDescription:
				'Référence développeur pour CorePay : exigences fournisseur, relais des données fournisseur, générateur d’intégration de paiement, webhooks signés, vérification JOSE (EdDSA) et API REST.',
			title: 'Informations système',
			lead: 'Vue technique de ce déploiement : exigences fournisseur, relais serveur à serveur, générateur d’intégration, signature des webhooks et API JSON.',
			toc: 'Sur cette page',
			navOverview: 'Vue d’ensemble',
			navStack: 'Stack',
			navGenerator: 'Générateur',
			navLinkParams: 'Paramètres du lien de paiement',
			navApi: 'API REST',
			navWebhooks: 'Webhooks et signatures',
			navDataApi: 'Relais de données fournisseur',
			navProviderRequirements: 'Exigences fournisseur',
			overviewTitle: 'Vue d’ensemble',
			overviewP1:
				'CorePay est un site SvelteKit qui envoie les payeurs vers des fournisseurs configurés (plateformes d’échange et intégrations similaires), peut enregistrer un webhook signé par lien de paiement (conservé jusqu’à la confirmation du fournisseur), et expose de petites API JSON pour les listes et les relais serveur à serveur.',
			overviewP2:
				'Les intégrateurs construisent généralement des liens ou des formulaires qui appellent GET /link, utilisent GET /api/v1/providers pour les listes d’interface, et vérifient les corps des webhooks via /.well-known/jwks.json.',
			stackTitle: 'Stack et configuration',
			stackP1:
				"L’application utilise la stack MOTA ĐApp (SvelteKit). Les locales et la navigation viennent de la configuration du site (par ex. vite-plugin-config) ; les fournisseurs de paiement sont définis dans src/data/providers.ts (ids, URLs, dataUrl optionnel, refCode optionnel, remapKeys optionnels, suspension, expiration).",
			stackP2:
				'Le gestionnaire de lien de paiement se trouve sous src/lib/server/link ; les champs optionnels wh + data sur GET /link sont persistés dans Cloudflare D1 à l’aide du binding Workers nommé par env DB_BINDING_NAME. Appliquez le SQL de _migrations/ sur cette base. POST /api/v1/data depuis le fournisseur compose le corps du webhook signé et l’envoie à l’URL stockée.',
			tableColRequirement: 'Exigence',
			tableColDesc: 'Description',
			generatorTitle: 'Générateur d’intégration de paiement',
			generatorP1:
				'La page /generator crée un formulaire HTML statique (sans JavaScript) dont l’action est l’URL /link de ce site. Les champs suivent les mêmes règles que la passerelle de lien de paiement (devise obligatoire). Utilisez votre origine de production dans l’extrait lors de la mise en ligne.',
			linkParamsTitle: 'Composition du lien de paiement (GET /link)',
			linkParamsIntro1:
				'Ce flux est un lien de paiement normalisé : CorePay harmonise vos paramètres puis redirige directement le payeur vers l’application de paiement du fournisseur. Ce n’est pas le même produit que le lien marchand ou marketing natif du fournisseur ; ce sont des produits distincts.',
			linkParamsIntro2:
				'Vous appelez GET /link sur votre origine CorePay. La passerelle valide la query, résout le fournisseur et le destinataire, puis répond avec un HTTP 302 vers l’URL de paiement configurée du fournisseur (paymentUrl ou url dans providers.ts). Quand wh est défini, CorePay le valide ainsi que data optionnel, les stocke dans D1 sous la nouvelle payment-id, et ne place jamais wh ni data sur l’URL de redirection.',
			linkParamsIntro3:
				'Le générateur d’intégration utilise les noms de paramètres du premier tableau. L’aperçu orange ouvre les valeurs actuelles dans un nouvel onglet. Le carnet d’adresses compact (et tout sélecteur portal interne dans les intégrations multi-fournisseurs) n’existe que sur la requête CorePay. Sur GET /link vous pouvez utiliser le paramètre provider comme synonyme de portal ; aucun des deux n’est envoyé à l’application de paiement. Sur l’URL du fournisseur, le même nom address signifie un seul identifiant de bénéficiaire (le destinataire résolu), pas le carnet séparé par des virgules.',
			linkParamsInboundTitle: 'Paramètres de la requête CorePay /link',
			linkTableColParameter: 'Paramètre',
			linkTableColReq: 'Obligatoire / facultatif',
			linkTableColDesc: 'Description',
			linkReqBadgeRequired: 'Obligatoire',
			linkReqBadgeOptional: 'Facultatif',
			linkParamDescAddress:
				'Obligatoire uniquement sur GET /link : carnet compact séparé par des virgules sous la forme providerId:receiver. CorePay le résout en un fournisseur et un identifiant de bénéficiaire. Lors de la redirection, cet identifiant est envoyé comme une unique valeur address= (et non comme la chaîne complète du carnet). Chaque provider id doit être enregistré et actif ici.',
			linkParamDescCurrency:
				'Code de l’actif reçu (mis en minuscules par le serveur). Lettres, chiffres, ".", "_" et "-" uniquement.',
			linkParamDescPortal:
				"Quand <code>address</code> contient plusieurs paires <code>providerId:receiver</code>, ce champ est requis : ce provider id sélectionne la ligne du bénéficiaire. Avec une seule paire, il est facultatif (s’il est présent, il doit correspondre à cet id). Spécifique à CorePay ; non envoyé dans la redirection.",
			linkParamDescProvider:
				'Synonyme de <code>portal</code> (mêmes règles). N’envoyez qu’un seul des deux champs <code>portal</code> ou <code>provider</code> par requête. Spécifique à CorePay ; jamais transféré à l’application de paiement.',
			linkParamDescLang:
				'Langue de l’interface / de l’application de paiement ; doit être une locale activée sur ce site. Omettre pour utiliser en par défaut.',
			linkParamDescAmount:
				'Montant décimal positif facultatif transmis à l’application de paiement.',
			linkParamDescDigitize:
				'Facultatif. Quand la valeur est <code>true</code>, <code>1</code> ou <code>yes</code>, elle est transmise comme <code>digitize=true</code> afin que le fournisseur puisse proposer des alternatives numérisées (USDX, USDC, RUBX, …) lorsque le fiat correspondant n’est pas disponible. La préférence est définie par le fournisseur ou les réglages de l’utilisateur. Avec <code>false</code>, <code>0</code>, <code>no</code> ou en l’absence du paramètre, celui-ci n’est pas envoyé ; les fournisseurs interprètent l’absence comme false.',
			linkParamDescDonate:
				'Envoyez donate=1 pour marquer un flux de don lorsque le fournisseur le prend en charge.',
			linkParamDescRc:
				'Motif récurrent facultatif (par ex. d, m, 3d, 2w) validé par la passerelle.',
			linkParamDescFiat:
				'Code de cotation fiat facultatif (mis en minuscules lors du transfert).',
			linkParamDescDl:
				'Échéance facultative : les valeurs ≤400 sont traitées comme des minutes à partir de maintenant ; les valeurs supérieures comme un temps Unix (secondes si &lt;1e12, sinon ms). Les échéances passées sont rejetées.',
			linkParamDescSwap:
				'Indice facultatif de devise livrée pour l’application de paiement.',
			linkParamDescOrg:
				'Libellé d’organisation facultatif, 25 caractères Unicode maximum.',
			linkParamDescItem:
				'Libellé d’article ou d’usage facultatif, 40 caractères Unicode maximum.',
			linkParamDescPhoto:
				"URL facultative de l’image du marchand (https, ipfs, ou http sur localhost). Si l’application de paiement n’accepte que https, remplacez <code>ipfs://</code> par la passerelle <code>https://ipf.sk/</code> en gardant le même schéma de chemin (ex. <code>ipfs://bafy…/file</code> → <code>https://ipf.sk/ipfs/bafy…/file</code>).",
			linkParamDescItemPhoto:
				'URL facultative de l’image de l’article (mêmes règles que photo), y compris la réécriture de <code>ipfs://</code> vers <code>https://ipf.sk/</code> lorsque https est nécessaire.',
			linkParamDescWh:
				'URL de webhook facultative (site https sécurisé uniquement ; pas de localhost ni de cible IP brute). Si elle est définie, CorePay la valide, la stocke dans D1 avec la payment-id générée, et ne l’ajoute pas à la redirection fournisseur. La livraison a lieu plus tard quand votre backend envoie les détails du paiement à /api/v1/data.',
			linkParamDescData:
				'Objet JSON facultatif (encodé dans l’URL) ; autorisé uniquement quand wh est défini. Canonicalisé (clés triées, version minifiée) avant stockage. Non envoyé à l’URL de paiement du fournisseur. Devient <code>customData</code> dans le webhook sortant lorsqu’il est présent.',
			linkParamsOutboundTitle: 'Ce que reçoit l’URL de paiement du fournisseur',
			linkParamsOutboundIntro:
				'Le navigateur suit la redirection vers le point d’entrée de paiement réel du fournisseur, c’est-à-dire l’environnement où le payeur termine le transfert. CorePay envoie address= (identifiant de bénéficiaire résolu), currency= (en minuscules), et payment-id (nouveau à chaque redirection). ref-code est inclus lorsque providers.ts définit refCode. lang= est inclus lorsque la langue résolue n’est pas l’anglais ; il est omis pour l’anglais. Chaque ligne facultative ci-dessous n’est envoyée que si elle est présente et valide sur GET /link. Les paramètres data et wh ne sont jamais envoyés au fournisseur. Le carnet compact, portal et provider n’apparaissent jamais sur cette URL.',
			linkParamsOutboundRemapNote:
				'Les remapKeys facultatifs par fournisseur dans providers.ts renomment toute clé de query par défaut (par ex. ref-code → affiliate, payment-id → txn, amount → amt) pour l’application de paiement de ce fournisseur. Les clés de la map sont les noms canoniques de CorePay ; celles qui sont omises gardent la valeur par défaut. Cela s’applique aussi à tous les paramètres facultatifs du tableau.',
			linkOutDescAddress:
				'Identifiant unique du bénéficiaire : le destinataire de votre carnet pour le fournisseur sélectionné (la valeur après providerId: dans cette ligne). Le nom address correspond à celui de GET /link, mais ici c’est un seul identifiant, pas le carnet séparé par des virgules. L’application de paiement le lit dans le paramètre de query address.',
			linkOutDescCurrency: 'Devise de la requête, en minuscules.',
			linkOutDescLang:
				'Omis lorsque la langue de paiement est l’anglais (par défaut). Présent comme lang= lorsque la requête se résout vers une locale non anglaise activée sur ce site.',
			linkOutDescRefCode:
				'Facultatif quand refCode est défini dans providers.ts pour ce fournisseur ; envoyé comme ref-code sauf si remapKeys le renomme.',
			linkOutDescPaymentId:
				'Obligatoire. Généré par CorePay pour cette redirection : UUID v4 sans tirets, en hexadécimal minuscule (ex. a1b2c3d4e5f6789012345678abcdef). Utilisez-le dans les webhooks et la réconciliation ; remapKeys peut renommer la clé.',
			linkOutDescAmount:
				'Facultatif. Inclus lorsqu’il est envoyé sur GET /link et valide : montant décimal positif. remapKeys peut renommer la clé.',
			linkOutDescDigitize:
				'Facultatif. Inclus uniquement lorsque GET /link envoie une valeur truthy pour <code>digitize</code> (<code>true</code>, <code>1</code> ou <code>yes</code>) ; la valeur est <code>true</code>. Omis quand elle est false ou absente sur la requête passerelle. remapKeys peut renommer la clé.',
			linkOutDescDl:
				'Facultatif. Inclus lorsqu’il est envoyé sur GET /link et valide : échéance (≤400 = minutes à partir de maintenant ; au-delà = temps Unix en secondes si &lt;1e12, sinon ms). Les échéances passées sont rejetées par la passerelle.',
			linkOutDescFiat:
				'Facultatif. Inclus lorsqu’il est envoyé sur GET /link ; la valeur est mise en minuscules sur l’URL sortante.',
			linkOutDescDonate:
				'Facultatif. Inclus lorsque donate=1 ou true est envoyé sur GET /link.',
			linkOutDescRc:
				'Facultatif. Inclus lorsqu’il est envoyé sur GET /link avec un motif récurrent valide (par ex. d, m, 3d, 2w), en minuscules.',
			linkOutDescSwap:
				'Facultatif. Inclus lorsqu’il est envoyé sur GET /link (indice de devise livrée pour l’application de paiement).',
			linkOutDescOrg:
				'Facultatif. Inclus lorsqu’il est envoyé sur GET /link et valide : libellé d’organisation, 25 caractères Unicode maximum.',
			linkOutDescItem:
				'Facultatif. Inclus lorsqu’il est envoyé sur GET /link et valide : libellé d’article ou d’usage, 40 caractères Unicode maximum.',
			linkOutDescPhoto:
				'Facultatif. Inclus lorsqu’il est envoyé sur GET /link et valide : URL d’image du marchand (https, ipfs, ou http sur localhost). Pour les interfaces n’acceptant que https, réécrivez <code>ipfs://</code> vers <code>https://ipf.sk/</code> en conservant le chemin équivalent.',
			linkOutDescItemPhoto:
				'Facultatif. Inclus lorsqu’il est envoyé sur GET /link et valide : URL d’image de l’article (mêmes règles que photo), y compris <code>ipfs://</code> → <code>https://ipf.sk/</code> lorsque requis.',
			linkExampleInboundTitle: 'Exemple GET /link (passerelle CorePay)',
			linkExampleInboundNote:
				'Cette URL touche d’abord votre déploiement CorePay. Le payeur est ensuite redirigé vers l’hôte et le chemin du fournisseur.',
			linkExampleOutboundTitle: 'Exemple d’URL chez le fournisseur',
			linkParamsProviderCustomizationNote:
				'Le navigateur du payeur charge cette URL chez le fournisseur final. Si vous dépendez déjà d’une autre structure de lien de paiement ou si le fournisseur ne documente qu’un format fixe, contactez-nous pour une personnalisation.',
			apiTitle: 'API REST — /api/v1/…',
			apiP1:
				'Réponses JSON. OPTIONS est pris en charge ; les réponses incluent des en-têtes CORS (par ex. Access-Control-Allow-Origin: *) et X-APP-Version. Remplacez le segment de version si votre déploiement utilise un autre dossier de version d’API.',
			apiLiProviders:
				'GET /api/v1/providers — objet JSON avec un tableau providers d’entrées (id, title, url, icon) pour chaque fournisseur actif (non suspendu, non expiré).',
			apiLiData:
				'POST /api/v1/data — le backend du fournisseur signale un paiement : JSON strict avec paymentId, amount, currency, status (sent ou completed), addressTo et addressFrom obligatoires, plus le booléen facultatif <code>swap</code>. CorePay recherche la payment-id dans D1 ; si elle est absente, il renvoie HTTP 200 avec le corps {{ "status": "ok", "wh": "notFound" }}. Si elle est trouvée, il construit un JSON canonique (plus customData facultatif du lien), le signe, l’envoie en POST au wh stocké avec X-Signature, réessaie jusqu’à trois fois, puis renvoie HTTP 200 avec {{ "status": "ok", "wh": "found", "delivered": &lt;boolean&gt; }}. Taille max du corps : 64 KiB.',
			apiLiHealth:
				'GET /api/v1/health — JSON avec les champs status, timestamp, environment et version pour les contrôles de disponibilité.',
			apiLiPing:
				'GET /api/v1/ping — JSON simple avec status, message et timestamp.',
			webhooksTitle: 'Webhooks et X-Signature',
			webhooksP1:
				'Quand un payeur ouvre GET /link avec wh, CorePay stocke l’URL du webhook et les données optionnelles dans D1 sous la payment-id générée, puis redirige le navigateur vers le fournisseur. Aucun POST vers votre serveur n’a lieu au moment de la redirection.',
			webhooksP2:
				'Le backend du fournisseur appelle <code>POST /api/v1/data</code> avec les clés requises du tableau ci-dessous et peut ajouter le booléen facultatif <code>swap</code> ; les clés inconnues sont rejetées avec 400. CorePay les fusionne avec le <code>customData</code> optionnel du lien, canonicalise l’objet complet (clés triées, version minifiée), le signe, puis l’envoie en <code>POST</code> au <code>wh</code> enregistré avec <code>Content-Type: application/json</code>.',
			webhooksTableTitle: 'Corps JSON envoyé à votre URL webhook',
			webhooksTableColKey: 'Clé JSON',
			webhooksBodyDescPaymentId:
				'Même valeur que <code>payment-id</code> sur le lien de paiement : UUID v4 sans tirets, 32 caractères hexadécimaux minuscules. À utiliser pour la réconciliation.',
			webhooksBodyDescAmount:
				'Montant décimal sous forme de chaîne (par ex. <code>"100"</code> ou <code>"3.14"</code>) ou nombre JSON ; normalisé en chaîne décimale dans le corps sortant. Quand <code>swap</code> vaut <code>true</code>, il s’agit du montant dans la devise livrée après swap.',
			webhooksBodyDescCurrency:
				'Code d’actif ; mis en minuscules par CorePay. Lettres, chiffres, ".", "_" et "-" uniquement. Quand <code>swap</code> vaut <code>true</code>, c’est l’actif livré après le swap du fournisseur.',
			webhooksBodyDescSwap:
				'Booléen facultatif issu du <code>POST /api/v1/data</code> du fournisseur. <code>true</code> signifie que le fournisseur a changé d’actif par rapport à celui demandé initialement ; <code>amount</code> et <code>currency</code> deviennent alors les valeurs effectivement livrées après swap. Omettez ce champ ou utilisez <code>false</code> lorsqu’aucun swap n’a eu lieu.',
			webhooksBodyDescStatus:
				'<code>sent</code> — l’utilisateur a envoyé ou soumis le transfert sur la plateforme (en cours). <code>completed</code> — le fournisseur signale que les fonds ont été crédités sur le compte marchand.',
			webhooksBodyDescAddressTo:
				'Identifiant côté réception (par ex. compte marchand ou identifiant de dépôt) tel que rapporté par le fournisseur.',
			webhooksBodyDescAddressFrom:
				'Identifiant côté envoi (par ex. portefeuille utilisateur ou identifiant de compte d’exchange) tel que rapporté par le fournisseur.',
			webhooksBodyDescCustomData:
				'Présent uniquement si le GET /link du payeur contenait un <code>data</code> valide. Objet JSON canonique issu du lien (clés triées, minifié lors du stockage) ; la charge utile complète du webhook est canonicalisée de nouveau au moment de l’envoi.',
			webhooksP3:
				'En-tête <code>X-Signature</code> : JWS compact détaché (JOSE, EdDSA / Ed25519, RFC 7797 avec <code>b64:false</code>) appliqué aux octets UTF-8 exacts du corps JSON — forme <code>protected..signature</code> (deux points).',
			webhooksP4:
				'La livraison utilise jusqu’à trois tentatives (immédiate, puis après 10 s, puis après 60 s). Vérifiez les signatures avec les clés de <code>/.well-known/jwks.json</code>.',
			webhooksExampleTitle:
				'Exemple de corps JSON POST reçu par votre webhook (customData uniquement si le lien du payeur incluait data) :',
			dataApiTitle: 'Relais de données fournisseur — POST /api/v1/data',
			dataApiP1:
				'Appelé par les serveurs du fournisseur (et non par le navigateur du payeur). Le corps doit être un objet JSON contenant uniquement les clés webhook requises du tableau ci-dessus, le booléen facultatif <code>swap</code>, et aucun <code>customData</code> ni <code>wh</code> — l’URL cible a été définie sur le GET /link d’origine. Si le fournisseur dispose d’un JWKS configuré, signez le corps UTF-8 exact et envoyez le JWS compact détaché dans <code>X-Signature</code>.',
			dataApiP2:
				'Si aucune ligne n’existe pour paymentId, la réponse reste HTTP 200 avec <code>{{ "status": "ok", "wh": "notFound" }}</code>. Si une ligne existe, CorePay vérifie d’abord <code>X-Signature</code> par rapport au JWKS du fournisseur résolu depuis le lien de paiement stocké, puis signe et POSTe vers le wh enregistré ; la réponse est <code>{{ "status": "ok", "wh": "found", "delivered": &lt;boolean&gt; }}</code> après la fin des tentatives. Les signatures manquantes ou invalides renvoient 401. Si la signature n’est pas configurée, si env DB_BINDING_NAME est absent, si D1 est indisponible ou si la migration de métadonnées fournisseur manque, vous pouvez recevoir 503.',
			providerRequirementsTitle: 'Exigences fournisseur',
			providerRequirementsIntro:
				'Attentes envers les fournisseurs de paiement qui s’intègrent à CorePay : fournir un lien de paiement qui préremplit les détails du transfert dans votre portail, accepter notre identifiant de paiement, confirmer les règlements, et nous donner un code de parrainage pour les utilisateurs que nous vous envoyons.',
			providerRequirementsReqPaymentLink: 'Lien de paiement',
			providerRequirementsDescPaymentLink:
				'Créez un lien de paiement dont le rôle est de préremplir les informations de transfert lorsque le payeur ouvre votre portail.',
			providerRequirementsReqPaymentId: 'Variable d’identifiant de paiement',
			providerRequirementsDescPaymentId:
				'Intégrez la variable d’identifiant de paiement que nous vous envoyons ; utilisez-la dans votre flux et gardez-la cohérente de bout en bout.',
			providerRequirementsReqWebhook: 'Webhook après transfert réussi',
			providerRequirementsDescWebhook:
				'Une fois l’état du paiement connu, envoyez un POST JSON à notre /api/v1/data avec paymentId, amount, currency, status (sent ou completed), addressTo et addressFrom (et le booléen facultatif swap si vous avez changé d’actif). Si votre fournisseur signe les callbacks, publiez un JWKS et signez le corps exact dans <code>X-Signature</code> afin que CorePay puisse le vérifier avant de livrer le webhook marchand.',
			providerRequirementsReqReferral: 'Code de parrainage',
			providerRequirementsDescReferral:
				'Créez pour nous un code de parrainage afin que les utilisateurs que nous envoyons soient correctement attribués.',
			providerSignatureTitle: 'Callback fournisseur signé',
			providerSignatureBody:
				'Lorsque le fournisseur sélectionné dispose d’une URL JWKS configurée dans <code>src/data/providers.ts</code>, <code>POST /api/v1/data</code> doit inclure un JWS compact détaché dans <code>X-Signature</code> portant sur le corps UTF-8 exact de la requête. CorePay résout le fournisseur à partir du <code>paymentId</code> stocké, récupère son <code>jwks.json</code>, et renvoie <code>401</code> si la signature est absente, mal formée ou signée par la mauvaise clé.',
			jwksTitle: 'Générer des clés Ed25519 et un JWKS',
			jwksStep1:
				'Générez une paire de clés Ed25519 et conservez la JWK privée uniquement sur votre serveur.',
			jwksStep2:
				'Attribuez un <code>kid</code> stable, par exemple <code>signing-key-01</code>.',
			jwksStep3:
				'Publiez uniquement la partie publique sur un endpoint HTTPS tel que <code>https://your-domain/.well-known/jwks.json</code>.',
			jwksStep4:
				'Signez le corps JSON UTF-8 exact de <code>POST /api/v1/data</code> sous forme de JWS compact détaché avec <code>alg=EdDSA</code> et <code>b64=false</code>, puis envoyez-le dans <code>X-Signature</code>.',
			jwksStep5:
				'Définissez <code>keyFile</code> sur votre URL JWKS et, optionnellement, <code>keyId</code> dans <code>src/data/providers.ts</code> pour que CorePay puisse vérifier le callback.',
			jwksPrivateLabel: 'JWK privée conservée sur le backend du fournisseur',
			jwksPublicLabel:
				'JWKS publique publiée sur <code>/.well-known/jwks.json</code>',
			versionNote:
				'Les réponses API peuvent inclure l’en-tête X-APP-Version (issu de VITE_APP_VERSION à la compilation).'
		}
	}
};

const fr: Translation = deepMergeDict(en as any, frPartial as DeepPartial<Translation>);
export default fr;
