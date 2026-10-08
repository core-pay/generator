import { canonicalJson } from '#lib/helpers/linkCanonicalJson.js';
import type { LinkEmbedFormValues } from '#lib/validation/linkEmbedSchema.js';

/** Builds absolute `GET /link?…` URL matching the static embed form and gateway validation. */
export function buildLinkGatewayHref(
	linkBaseUrl: string,
	fields: LinkEmbedFormValues,
	opts: {
		embedLangCode: string;
		/** Required when the compact `address` lists more than one provider. */
		portal?: string;
	}
): string {
	const params = new URLSearchParams();
	params.set('address', fields.address);
	params.set('currency', fields.currency);
	const lang = opts.embedLangCode.trim();
	if (lang.toLowerCase() !== 'en') {
		params.set('lang', lang);
	}
	const portal = opts.portal?.trim();
	if (portal) {
		params.set('portal', portal);
	}
	if (fields.amount) params.set('amount', fields.amount);
	if (fields.digitize) params.set('digitize', '1');
	if (fields.dl) params.set('dl', fields.dl);
	if (fields.fiat) params.set('fiat', fields.fiat);
	if (fields.donate) params.set('donate', '1');
	if (fields.rc) params.set('rc', fields.rc);
	if (fields.swap) params.set('swap', fields.swap);
	if (fields.org) params.set('org', fields.org);
	if (fields.item) params.set('item', fields.item);
	const dj = fields.dataJson?.trim();
	if (dj && fields.wh?.trim()) {
		params.set('data', canonicalJson(JSON.parse(dj) as Record<string, unknown>));
	}
	if (fields.photo) params.set('photo', fields.photo);
	if (fields.itemPhoto) params.set('item-photo', fields.itemPhoto);
	if (fields.wh) params.set('wh', fields.wh);

	const u = new URL('/link', linkBaseUrl);
	u.search = params.toString();
	return u.href;
}
