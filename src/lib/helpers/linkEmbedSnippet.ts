import type { Provider } from '$data/providers';

export function escapeHtmlAttr(s: string): string {
	return s
		.replace(/&/g, '&amp;')
		.replace(/"/g, '&quot;')
		.replace(/</g, '&lt;')
		.replace(/'/g, '&#39;');
}

export function escapeHtmlText(s: string): string {
	return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export type LinkEmbedFieldValues = {
	address: string;
	currency: string;
	/**
	 * Optional UI locale for `/link` and the payment app redirect. Omit when English: `/link` defaults to `en`
	 * (same as `resolveLinkLangParam` when `lang` is missing).
	 */
	lang?: string;
	amount?: string;
	/** When true, embed includes <code>digitize=1</code>; when false, omitted (default false at provider). */
	digitize?: boolean;
	dl?: string;
	fiat?: string;
	donate?: boolean;
	rc?: string;
	swap?: string;
	org?: string;
	item?: string;
	dataCanonical?: string;
	photo?: string;
	itemPhoto?: string;
	wh?: string;
};

export type LinkEmbedSnippetLabels = {
	brandName: string;
	paymentVia: string;
	/** “Pay” or “Donate” (plus optional amount text from the generator). */
	buttonLabel: string;
};

/**
 * Static HTML+CSS embed: **GET** form to `linkAction` (this site’s `/link`). No JavaScript.
 * Visible control: if more than one **`portalOptions`** entry, a `<select name="portal">` in that order (first preselected, required). With a single provider, no portal control (gateway infers the payee from the compact `address` book alone).
 */
export function buildLinkEmbedFormHtml(opts: {
	/** Absolute URL to `GET /link` on the CorePay site (e.g. production origin). */
	linkAction: string;
	/** One entry per address-book row, in order; first portal is the default selection. */
	portalOptions: Pick<Provider, 'id' | 'title'>[];
	fields: LinkEmbedFieldValues;
	labels: LinkEmbedSnippetLabels;
	rtl?: boolean;
	logoUrl?: string;
}): string {
	const {
		linkAction,
		portalOptions: plist,
		fields,
		labels,
		rtl = false,
		logoUrl = 'https://corecdn.info/mark/64/corepay.svg'
	} =
		opts;

	if (plist.length === 0) {
		throw new Error('buildLinkEmbedFormHtml: portalOptions must not be empty');
	}

	const hidden: string[] = [];
	const add = (name: string, value: string) => {
		const idSlug = name.replace(/[^a-zA-Z0-9_-]/g, '-');
		hidden.push(
			`<input type="hidden" id="cp-embed-${escapeHtmlAttr(idSlug)}" name="${escapeHtmlAttr(name)}" value="${escapeHtmlAttr(value)}" />`
		);
	};

	add('address', fields.address);
	add('currency', fields.currency);
	if (fields.lang?.trim()) add('lang', fields.lang.trim());
	if (fields.amount) add('amount', fields.amount);
	if (fields.digitize) add('digitize', '1');
	if (fields.dl) add('dl', fields.dl);
	if (fields.fiat) add('fiat', fields.fiat);
	if (fields.donate) add('donate', '1');
	if (fields.rc) add('rc', fields.rc);
	if (fields.swap) add('swap', fields.swap);
	if (fields.org) add('org', fields.org);
	if (fields.item) add('item', fields.item);
	if (fields.dataCanonical) add('data', fields.dataCanonical);
	if (fields.photo) add('photo', fields.photo);
	if (fields.itemPhoto) add('item-photo', fields.itemPhoto);
	if (fields.wh) add('wh', fields.wh);

	const options = plist
		.map(
			(p, i) =>
				`<option value="${escapeHtmlAttr(p.id)}"${i === 0 ? ' selected' : ''}>${escapeHtmlText(p.title)}</option>`
		)
		.join('');

	const payViaInner =
		plist.length > 1
			? `<span class="cp-embed-paylabel">${escapeHtmlText(labels.paymentVia)}</span>
                    <div class="cp-embed-select-wrap">
                        <select id="cp-embed-portal" class="cp-embed-select" name="portal" required aria-label="${escapeHtmlAttr(labels.paymentVia)}" dir="${rtl ? 'rtl' : 'ltr'}">${options}</select>
                    </div>`
			: rtl
				? `<div class="cp-embed-paystack">
                        <span class="cp-embed-paylabel">${escapeHtmlText(labels.paymentVia)}</span>
                        <span class="cp-embed-provider-title" dir="auto">${escapeHtmlText(plist[0]!.title)}</span>
                    </div>`
				: `<span class="cp-embed-paylabel">${escapeHtmlText(labels.paymentVia)}</span>
                    <span class="cp-embed-provider-title" dir="auto">${escapeHtmlText(plist[0]!.title)}</span>`;

	const hiddenBlock = hidden.join('\n    ');

	return `<div class="cp-embed-root" dir="${rtl ? 'rtl' : 'ltr'}">
<style>
.cp-embed-root{font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;box-sizing:border-box}
.cp-embed-root *,.cp-embed-root *::before,.cp-embed-root *::after{box-sizing:inherit}
.cp-embed-card{max-width:420px;border:1px solid #b45309;border-radius:16px;background:#fde6d8;padding:16px 18px}
.cp-embed-head{display:flex;align-items:flex-start;gap:14px}
.cp-embed-logo{width:48px;height:48px;border-radius:10px;flex-shrink:0;object-fit:contain}
.cp-embed-body{flex:1;min-width:0}
.cp-embed-brand{font-size:1.125rem;font-weight:700;color:#0f172a;margin:0 0 2px;letter-spacing:-0.02em;line-height:1.25}
.cp-embed-payline{display:flex;align-items:center;gap:8px;flex-wrap:wrap;width:100%}
.cp-embed-paylabel{font-size:0.875rem;color:#0f172a;font-weight:400;white-space:nowrap}
.cp-embed-provider-title{font-size:0.875rem;color:#0f172a;font-weight:700;white-space:nowrap}
.cp-embed-paystack{display:flex;flex-direction:column;align-items:flex-end;text-align:right;width:100%}
.cp-embed-select-wrap{position:relative;flex:1;min-width:140px}
.cp-embed-select{width:100%;appearance:none;-webkit-appearance:none;background:transparent;border:none;font-size:0.875rem;font-weight:700;color:#0f172a;padding:4px 28px 4px 0;cursor:context-menu;text-align:start}
.cp-embed-select-wrap::after{content:"";position:absolute;right:4px;top:50%;width:0;height:0;border-left:5px solid transparent;border-right:5px solid transparent;border-top:6px solid #1e293b;transform:translateY(-50%);pointer-events:none}
.cp-embed-submit{margin-top:12px;width:100%;padding:10px 16px;border-radius:9999px;border:none;background:#ef6100;color:#fff;font-weight:600;font-size:0.875rem;cursor:pointer;box-shadow:0 4px 14px rgba(239,97,0,0.35)}
.cp-embed-submit:hover{background:#dc5900}
.cp-embed-submit:active{transform:scale(0.98)}
.cp-embed-root[dir="rtl"] .cp-embed-card{text-align:right}
.cp-embed-root[dir="rtl"] .cp-embed-payline{justify-content:flex-end}
.cp-embed-root[dir="rtl"] .cp-embed-body{text-align:right}
.cp-embed-root[dir="rtl"] .cp-embed-select{padding:4px 0 4px 28px}
.cp-embed-root[dir="rtl"] .cp-embed-select-wrap::after{left:4px;right:auto}
</style>
<form method="get" action="${escapeHtmlAttr(linkAction)}">
    ${hiddenBlock}
    <div class="cp-embed-card">
        <div class="cp-embed-head">
            <img class="cp-embed-logo" src="${escapeHtmlAttr(logoUrl)}" alt="" width="48" height="48" decoding="async" />
            <div class="cp-embed-body">
                <div class="cp-embed-brand">${escapeHtmlText(labels.brandName)}</div>
                <div class="cp-embed-payline">
                    ${payViaInner}
                </div>
            </div>
        </div>
        <button id="cp-embed-submit" class="cp-embed-submit" type="submit">${escapeHtmlText(labels.buttonLabel)}</button>
    </div>
</form>
</div>`;
}
