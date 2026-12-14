import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'corepay',
		compatibilityDate: '2026-12-14',
		compatibilityFlags: ['nodejs_als'],
		placement: { mode: 'smart' },
		env: {
			COREPAY_DB: bindings.d1({
				id: 'c7bf4608-0390-4534-926c-86c03bb4bd74',
				name: 'corepay-prod'
			}),
			DB_BINDING_NAME: bindings.text('COREPAY_DB'),
			LINK_WEBHOOK_PENDING_RETENTION_DAYS: bindings.text('7'),
			WEBHOOK_SIGNING_KID: bindings.text('corepay-key-1')
		}
	}
});
