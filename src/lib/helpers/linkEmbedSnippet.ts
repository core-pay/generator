import { DEFAULT_EMBED_PORTAL_ID, type Provider } from '$data/providers';

function sortProvidersByTitle(ps: Pick<Provider, 'id' | 'title'>[]): Pick<Provider, 'id' | 'title'>[] {
	return [...ps].sort((a, b) => a.title.localeCompare(b.title, undefined, { sensitivity: 'base' }));
}

export function resolveSelectedPortalId(
	plist: Pick<Provider, 'id' | 'title'>[],
	preferredId: string | undefined
): string {
	const sorted = sortProvidersByTitle(plist);
	const ids = new Set(sorted.map((p) => p.id));
	if (preferredId && ids.has(preferredId)) return preferredId;
	if (ids.has(DEFAULT_EMBED_PORTAL_ID)) return DEFAULT_EMBED_PORTAL_ID;
	return sorted[0]?.id ?? '';
}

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
	/** Baked in from generator settings; submitted as hidden `lang`. */
	lang: string;
	amount?: string;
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
	/** "Payment" or "Donation" (typically from `fields.donate`). */
	buttonLabel: string;
};

/**
 * Static HTML+CSS embed: GET form to `linkAction` (/link on this site). No JavaScript.
 * Visible control: `<select name="portal">`; `lang` and other parameters are hidden inputs.
 */
export function buildLinkEmbedFormHtml(opts: {
	linkAction: string;
	providers: Pick<Provider, 'id' | 'title'>[];
	/** Which `portal` option is preselected; omit or empty uses Ping when active, else first provider (A–Z by title). */
	selectedPortalId?: string;
	fields: LinkEmbedFieldValues;
	labels: LinkEmbedSnippetLabels;
	logoUrl?: string;
}): string {
	const {
		linkAction,
		providers: plist,
		selectedPortalId = '',
		fields,
		labels,
		logoUrl = 'https://corecdn.info/mark/64/corepay.svg'
	} = opts;

	const hidden: string[] = [];
	const add = (name: string, value: string) => {
		hidden.push(`<input type="hidden" name="${escapeHtmlAttr(name)}" value="${escapeHtmlAttr(value)}" />`);
	};

	add('address', fields.address);
	add('currency', fields.currency);
	add('lang', fields.lang);
	if (fields.amount) add('amount', fields.amount);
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

	const sorted = sortProvidersByTitle(plist);
	const selectedId = resolveSelectedPortalId(sorted, selectedPortalId?.trim() || undefined);
	const options = sorted
		.map(
			(p) =>
				`<option value="${escapeHtmlAttr(p.id)}"${p.id === selectedId ? ' selected' : ''}>${escapeHtmlText(p.title)}</option>`
		)
		.join('');

	const hiddenBlock = hidden.join('\n    ');

	return `<div class="cp-embed-root">
<style>
.cp-embed-root{font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;box-sizing:border-box}
.cp-embed-root *,.cp-embed-root *::before,.cp-embed-root *::after{box-sizing:inherit}
.cp-embed-card{max-width:420px;border:1px solid #475569;border-radius:16px;background:#fde6d8;padding:16px 18px}
.cp-embed-head{display:flex;align-items:flex-start;gap:14px}
.cp-embed-logo{width:48px;height:48px;border-radius:10px;flex-shrink:0;object-fit:contain}
.cp-embed-brand{font-size:1.125rem;font-weight:700;color:#0f172a;margin:0 0 2px;letter-spacing:-0.02em;line-height:1.25}
.cp-embed-payline{display:flex;align-items:center;gap:8px;flex-wrap:wrap;width:100%}
.cp-embed-paylabel{font-size:0.875rem;color:#0f172a;font-weight:400;white-space:nowrap}
.cp-embed-select-wrap{position:relative;flex:1;min-width:140px}
.cp-embed-select{width:100%;appearance:none;-webkit-appearance:none;background:transparent;border:none;font-size:0.875rem;font-weight:700;color:#0f172a;padding:4px 28px 4px 0;cursor:context-menu}
.cp-embed-select-wrap::after{content:"";position:absolute;right:4px;top:50%;width:0;height:0;border-left:5px solid transparent;border-right:5px solid transparent;border-top:6px solid #1e293b;transform:translateY(-50%);pointer-events:none}
.cp-embed-submit{margin-top:12px;width:100%;padding:10px 16px;border-radius:9999px;border:none;background:#ef6100;color:#fff;font-weight:600;font-size:0.875rem;cursor:pointer;box-shadow:0 4px 14px rgba(239,97,0,0.35)}
.cp-embed-submit:hover{background:#dc5900}
.cp-embed-submit:active{transform:scale(0.98)}
</style>
<form method="get" action="${escapeHtmlAttr(linkAction)}">
    ${hiddenBlock}
    <div class="cp-embed-card">
        <div class="cp-embed-head">
            <img class="cp-embed-logo" src="${escapeHtmlAttr(logoUrl)}" alt="" width="48" height="48" decoding="async" />
            <div style="flex:1;min-width:0">
                <div class="cp-embed-brand">${escapeHtmlText(labels.brandName)}</div>
                <div class="cp-embed-payline">
                    <span class="cp-embed-paylabel">${escapeHtmlText(labels.paymentVia)}</span>
                    <div class="cp-embed-select-wrap">
                        <select class="cp-embed-select" name="portal" required aria-label="${escapeHtmlAttr(labels.paymentVia)}">${options}</select>
                    </div>
                </div>
            </div>
        </div>
        <button class="cp-embed-submit" type="submit">${escapeHtmlText(labels.buttonLabel)}</button>
    </div>
</form>
</div>`;
}
