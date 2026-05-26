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
			askAI: "Demander à l’IA",
			createTicket: 'Créer un ticket',
			subject: 'Sujet',
			question: 'Question',
			coreId: 'Core ID',
			followUpQuestion: 'Question de suivi',
			askYourQuestion: 'Posez votre question…',
			send: 'Envoyer',
			processing: 'Traitement…',
			sendTicketByEmail: 'Envoyer le ticket par e-mail',
			aiResponse: "Réponse de l’IA",
			subjects: {
				general: 'Question générale',
				account: 'Question sur le compte',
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
			metaTitle: 'CorePay — Liens de paiement, intégrations et API',
			metaDescription:
				'Créez des URL de paiement /link et des intégrations HTML statiques, parcourez les fournisseurs, vérifiez les signatures de webhook et consultez la référence système CorePay.',
			heroTagline: 'Liens de paiement, intégrations statiques et API pour ₡ore et les fournisseurs partenaires.',
			heroLead:
				'Envoyez les payeurs vers des applications configurées avec GET /link, copiez un formulaire HTML sans JavaScript depuis le générateur et vérifiez les webhooks signés JOSE (EdDSA).',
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
					description: '🇨🇭 Plateforme hybride suisse pour les cryptomonnaies et les moyens de paiement traditionnels.'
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
			addressBookReceiverPlaceholder: 'Portefeuille ou ID client',
			addressBookReceiverColumn: 'Core ID / Portefeuille destinataire / ID',
			addressBookProviderColumn: 'Fournisseur',
			addressBookAdd: 'Ajouter',
			addressBookMoveUp: 'Monter',
			addressBookMoveDown: 'Descendre',
			addressBookDelete: 'Supprimer',
			addressBookEmpty: 'Aucune adresse pour le moment — choisissez un fournisseur, saisissez un destinataire puis ajoutez.',
			fieldCurrency: 'Devise',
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
				'Si le fournisseur ne dispose pas du fiat correspondant, autorisez une alternative numérisée (USDX, USDC, RUBX, …).',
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
			optionalLegend: 'Champs facultatifs',
			sectionAdvancedSettings: 'Paramètres avancés',
			requiredNote: 'Ajoutez au moins une adresse fournisseur. La devise est obligatoire.',
			snippetEmpty: 'Exécutez « Générer le HTML » pour produire le code d’intégration.',
			embedNote:
				'Le formulaire envoie vers l’URL /link de ce site. Remplacez l’origine par votre domaine de production lors de la mise en ligne.'
		},
		infoPage: {
			metaTitle: 'Informations système — CorePay',
			metaDescription:
				'Référence développeur pour CorePay : exigences fournisseur, relais de données, générateur d’intégration, webhooks signés et API REST.',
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
			stackTitle: 'Stack et configuration',
			generatorTitle: 'Générateur d’intégration de paiement',
			linkParamsTitle: 'Composition du lien de paiement (GET /link)',
			linkParamsInboundTitle: 'Paramètres de la requête CorePay /link',
			linkParamsOutboundTitle: 'Ce que reçoit l’URL de paiement du fournisseur',
			linkExampleInboundTitle: 'Exemple GET /link (passerelle CorePay)',
			linkExampleOutboundTitle: 'Exemple d’URL chez le fournisseur',
			apiTitle: 'API REST — /api/v1/…',
			webhooksTitle: 'Webhooks et X-Signature',
			webhooksTableTitle: 'Corps JSON envoyé à votre URL webhook',
			dataApiTitle: 'Relais de données fournisseur — POST /api/v1/data',
			providerRequirementsTitle: 'Exigences fournisseur',
			providerRequirementsReqPaymentLink: 'Lien de paiement',
			providerRequirementsReqPaymentId: 'Variable payment ID',
			providerRequirementsReqWebhook: 'Webhook après transfert réussi',
			providerRequirementsReqReferral: 'Code de parrainage',
			providerSignatureTitle: 'Callback fournisseur signé',
			jwksTitle: 'Générer des clés Ed25519 et un JWKS',
			versionNote:
				'Les réponses API peuvent inclure l’en-tête X-APP-Version (issu de VITE_APP_VERSION à la compilation).'
		}
	}
};

const fr: Translation = deepMergeDict(en as any, frPartial as DeepPartial<Translation>);
export default fr;
