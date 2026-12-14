import { bindings, defineConfig } from 'cf/config';

export const previewDatabase = {
	id: '7afb2a5d-b7d3-4f1f-8f1e-3f4a647bb627',
	name: 'corepay-dev'
};

const productionDatabase = {
	id: 'c7bf4608-0390-4534-926c-86c03bb4bd74',
	name: 'corepay-prod'
};

export default defineConfig(({ isPreview }) => ({
	worker: {
		name: 'corepay',
		compatibilityDate: '2026-12-14',
		compatibilityFlags: ['nodejs_als'],
		placement: { mode: 'smart' },
		env: {
			COREPAY_DB: bindings.d1(isPreview ? previewDatabase : productionDatabase),
			DB_BINDING_NAME: bindings.text('COREPAY_DB'),
			LINK_WEBHOOK_PENDING_RETENTION_DAYS: bindings.text('7'),
			WEBHOOK_SIGNING_KID: bindings.text('corepay-key-1')
		}
	}
}));
