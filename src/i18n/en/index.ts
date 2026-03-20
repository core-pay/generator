import type { Translation } from '../i18n-types';

const en: Translation = {
	language: {
		name: "English",
		fullName: "English - International",
		descriptiveName: "English (Int)",
		code: "en",
		icon: "🇺🇸",
		rtl: false
	},

	site: {
		description: "MOTA",
		keywords: "mota, sveltekit, dapp, blockchain, moneyx, paypass, ican, payto, oric, corepass, txms"
	},

	common: {
		account: "Account",
		loading: "Loading…",
		error: "Error",
		success: "Success",
		cancel: "Cancel",
		confirm: "Confirm",
		close: "Close",
		back: "Back",
		menu: "Menu",
		next: "Next",
		submit: "Submit",
		save: "Save",
		edit: "Edit",
		delete: "Delete",
		logout: "Logout",
		online: "Online",
		offline: "Offline",
		theme: {
			light: "Light",
			dark: "Dark",
			system: "System"
		}
	},

	helpers: {
		coreIdValidation: {
			error: "Please enter a valid Core ID",
			enterpriseError: "Enterprise network addresses cannot be used for payments",
			requiredError: "Core ID is required"
		},
		wallet: {
			walletNotConfigured: "Wallet is not configured.",
			walletNotInstalled: "Wallet is not installed or enabled.",
			walletCannotConnect: "Cannot connect to wallet.",
			walletConnected: "Wallet connected.",
			walletDisconnected: "Wallet disconnected."
		}
	},

	navbar: {
		home: "Home",
		generator: "Generator",
		info: "Info",
		providers: "Providers",
		support: "Support",
		register: "Register",
		login: "Login",
		logout: "Logout",
		connect: "Connect",
		disconnect: "Disconnect",
		profile: "Profile",
		settings: "Settings"
	},

	footer: {
		home: "Home",
		ecosystem: "Ecosystem",
		applications: "Applications",
		developers: "Developers",
		contact: "Contact",
		generator: "Generator",
		info: "Info",
		providers: "Providers",
		github: "GitHub",
		payto: "PayTo",
		support: "Support",
		coretalk: "CoreTalk",
		x: "X",
		termsOfService: "Terms of Service",
		privacyPolicy: "Privacy Policy",
		keyRegistry: "Key Registry",
		copyright: "© Copyright 2025-{year} CorePay",
		poweredBy: "Powered by MOTA"
	},

	modules: {
		support: {
			title: "Support",
			supportType: "Support Type",
			askAI: "Ask AI",
			createTicket: "Create Ticket",
			subject: "Subject",
			question: "Question",
			coreId: "Core ID",
			followUpQuestion: "Follow-up Question",
			askYourQuestion: "Ask your question…",
			send: "Send",
			processing: "Processing…",
			sendTicketByEmail: "Send Ticket by Email",
			aiResponse: "AI Response",
			errors: {
				pleaseEnterYourQuestion: "Please enter your question",
				aiServiceNotAvailable: "AI service is not available",
				supportEmailNotConfigured: "Support email is not configured",
				anErrorOccurredWhileAskingAI: "An error occurred while asking AI",
				failedToGetAIResponse: "Failed to get AI response",
				supportIsNotAvailable: "Support is not available",
				coreIdError: "Please enter a valid Core ID"
			},
			subjects: {
				general: "General Inquiry",
				account: "Account Inquiry",
				technical: "Technical Question",
				providerListing: "Provider listing",
				other: "Other"
			}
		},
		keyRegistry: {
			keyRegistry: "Keys Registry",
			welcome: "Welcome to the Keys Registry. Here you can find all types of keys for our services.",
			keyTypes: "Key Types",
			keyTypeRegistry: "{key} Keys Registry",
			welcomeTypeRegistry: "Registry for {key} keys. Here you can find all keys used in our services.",
			keyTypeInfo: "Key Types",
			publicKeyFor: "Public Key for {keyName}",
			keyId: "Key ID: {keyId}",
			copyKey: "Copy Key",
			downloadKey: "Download {keyName}",
			viewOnKeyServer: "View on Key Server",
			copiedToClipboard: "Key copied to clipboard",
			failedToCopy: "Failed to copy key"
		}
	},

	content: {
		providersPage: {
			metaTitle: "Providers — CorePay",
			metaDescription: "All supported providers and integrations for CorePay.",
			title: "Providers",
			lead: "All supported providers and integrations for CorePay—payments and integrating CorePay into your services.",
			listAriaLabel: "Provider list",
			ctaTitle: "List your integration",
			ctaText:
				"Not listed yet? We’re always expanding the ecosystem. Reach out and we’ll review your provider application.",
			ctaButton: "Apply as provider",
			badgeSuspended: "Suspended",
			badgeExpired: "Expired",
			providers: {
				ping: {
					description: "🇨🇭 Swiss-based hybrid exchange for cryptocurrencies and traditional payment methods."
				}
			}
		},
		supportPage: {
			metaTitle: "Support — CorePay",
			metaDescription:
				"Get help with CorePay—ask AI for answers or send a support request by email."
		},
		keysPage: {
			metaTitle: "Key registry — CorePay",
			metaDescription:
				"Public OpenPGP keys for verifying CorePay webhook signatures (X-Signature) and other signed payloads.",
			lead: "Use these keys to verify detached OpenPGP signatures on webhook HTTP requests (header X-Signature). They correspond to signing material configured on this CorePay deployment (see README: PRIVATE_WEBHOOK_GPG_PRIVATE_KEY)."
		},
		generatorPage: {
			metaTitle: "Payment embed — CorePay",
			metaDescription:
				"Build a static HTML payment form that submits to CorePay /link with provider-specific receiving addresses and a visible provider selector.",
			title: "Payment embed generator",
			lead: "Fill in the same parameters as the /link gateway. Add at least one provider-specific receiving address, then generate a plain HTML+CSS snippet (no JavaScript) with a provider dropdown ordered like your list. Copy it into your site.",
			noProviders: "There are no active providers right now. Suspended or expired entries are excluded.",
			sectionEmbed: "Embed settings",
			fieldLanguage: "Language",
			sectionForm: "Parameters",
			sectionPreview: "Preview",
			sectionSnippet: "Embed code",
			generate: "Generate HTML",
			copy: "Copy HTML",
			copied: "Copied",
			copyFailed: "Could not copy to the clipboard.",
			brandName: "CorePay",
			paymentVia: "Payment via",
			buttonPayment: "Pay",
			buttonDonation: "Donate",
			buttonPayWithReceiving: "with {currency}",
			fieldAddress: "Receiving addresses",
			fieldAddressHint:
				"Each row ties one active provider to a receiver wallet or client ID that must already exist at that provider. Reorder rows to set the default portal and dropdown order in the embed.",
			addressBookPickProvider: "Provider",
			addressBookReceiverPlaceholder: "Wallet or client ID",
			addressBookReceiverColumn: "Receiver wallet / ID",
			addressBookProviderColumn: "Provider",
			addressBookAdd: "Add",
			addressBookMoveUp: "Move up",
			addressBookMoveDown: "Move down",
			addressBookDelete: "Remove",
			addressBookEmpty: "No addresses yet—pick a provider, enter a receiver, then add.",
			fieldCurrency: "Currency",
			fieldAmount: "Amount",
			fieldDl: "Deadline",
			fieldDlHint: "≤400 = minutes from payment; higher = Unix timestamp (seconds if <1e12, else ms).",
			fieldFiat: "Fiat quote",
			fieldDonate: "Donation",
			fieldRc: "Recurring",
			fieldRcHint: "Leave the number empty to repeat every period (e.g. each day).",
			rcPeriodNone: "None",
			rcPeriodDay: "Day",
			rcPeriodMonth: "Month",
			rcPeriodWeek: "Week",
			rcPeriodYear: "Year",
			fieldSwap: "Swap (delivered currency)",
			fieldOrg: "Organization (≤25 chars)",
			fieldItem: "Item / purpose (≤40 chars)",
			fieldDataJson: "Additional data (JSON object, ≤250 chars canonical)",
			fieldPhoto: "Merchant photo URL",
			fieldItemPhoto: "Item photo URL",
			fieldWh: "Webhook URL",
			fieldWhHintBefore:
				"Each delivery is signed with OpenPGP (HTTP header X-Signature). Verify payloads using public keys from the ",
			fieldWhHintAfter: ".",
			optionalLegend: "Optional fields",
			sectionAdvancedSettings: "Advanced settings",
			requiredNote: "Add at least one provider address. Currency is required.",
			snippetEmpty: "Run “Generate HTML” to produce embed code.",
			embedNote:
				"The form submits to this site’s /link URL (absolute URL from the page you generate on). Replace the origin with your production domain when you go live."
		}
	}
};

export default en;
