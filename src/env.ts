import { defineEnvVars } from '@sveltejs/kit/env';

// Optional server settings remain empty when absent; callers validate secrets before use.
export const variables = defineEnvVars({
	CAPTURE_COUNTRY: { schema: (input) => input ?? '' },
	CAPTURE_CITY: { schema: (input) => input ?? '' },
	AI_API_KEY: { schema: (input) => input ?? '' },
	AI_API_URL: { schema: (input) => input ?? '' },
	DB_BINDING_NAME: { schema: (input) => input ?? '' },
	PRIVATE_WEBHOOK_JWK: { schema: (input) => input ?? '' },
	WEBHOOK_SIGNING_KID: { schema: (input) => input ?? '' }
});
