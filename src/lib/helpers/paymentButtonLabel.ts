import ExchNumberFormat from 'exchange-rounding';

/** Map site locale codes to BCP 47 tags for `Intl` / `ExchNumberFormat`. */
export function embedLocaleToBcp47(code: string): string {
	const c = code.trim().toLowerCase();
	const special: Record<string, string> = {
		'pt-br': 'pt-BR',
		'zh-cn': 'zh-CN'
	};
	return special[c] ?? c;
}

const AMOUNT_RE = /^\d+(\.\d+)?$/;

function bidiIsolate(value: string): string {
	return value ? `\u2068${value}\u2069` : value;
}

/**
 * Embed / preview submit button: base “Pay” or “Donate” only when amount is missing or invalid;
 * otherwise append amount formatted with `exchange-rounding`. If `fiat` is set, format the numeric amount as
 * that fiat currency and append the localized `withReceivingCurrency(receiving)` suffix (receiving = crypto/asset code).
 */
export function formatPaymentEmbedButtonLabel(input: {
	baseLabel: string;
	embedLocaleCode: string;
	amount: string;
	currency: string;
	fiat?: string;
	withReceivingCurrency: (receivingCurrencyUpper: string) => string;
}): string {
	const raw = input.amount.trim();
	if (!raw || !AMOUNT_RE.test(raw)) {
		return input.baseLabel;
	}
	const num = Number(raw);
	if (!Number.isFinite(num)) {
		return input.baseLabel;
	}

	const intlLocale = embedLocaleToBcp47(input.embedLocaleCode);
	const recv = input.currency.trim().toUpperCase();
	const fiatTrim = input.fiat?.trim();

	if (fiatTrim) {
		const fiatCode = fiatTrim.toUpperCase();
		const fmt = new ExchNumberFormat(intlLocale, {
			style: 'currency',
			currency: fiatCode,
			roundingMode: 'halfFloor'
		});
		if (!recv) {
			return `${input.baseLabel} ${bidiIsolate(fmt.format(num))}`.replace(/\s+/g, ' ').trim();
		}
		const suffix = input.withReceivingCurrency(bidiIsolate(recv));
		return `${input.baseLabel} ${bidiIsolate(fmt.format(num))} ${suffix}`.replace(/\s+/g, ' ').trim();
	}

	if (!recv) {
		const dec = new ExchNumberFormat(intlLocale, {
			style: 'decimal',
			minimumFractionDigits: 2,
			maximumFractionDigits: 8,
			roundingMode: 'halfFloor'
		});
		return `${input.baseLabel} ${bidiIsolate(dec.format(num))}`.replace(/\s+/g, ' ').trim();
	}

	const fmt = new ExchNumberFormat(intlLocale, {
		style: 'currency',
		currency: recv,
		roundingMode: 'halfFloor',
		useCustomCurrency: true
	});
	return `${input.baseLabel} ${bidiIsolate(fmt.format(num))}`.replace(/\s+/g, ' ').trim();
}
