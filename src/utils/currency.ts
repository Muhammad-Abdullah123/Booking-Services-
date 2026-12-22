import type { CurrencyCode } from '../types';

export interface CurrencyConfig {
  code: CurrencyCode;
  label: string;
  symbol: string;
  rateFromRaw: number;
  note: string;
}

/**
 * Raw practice dataset stores numeric prices without a currency unit.
 * USD, EUR, and PKR conversions use fixed illustrative rates strictly
 * for simulated display comparison.
 */
export const CURRENCY_CONFIGS: Record<CurrencyCode, CurrencyConfig> = {
  RAW: {
    code: 'RAW',
    label: 'Source Value',
    symbol: '',
    rateFromRaw: 1,
    note: 'Exact unformatted numeric value from practice dataset (no currency assumed).',
  },
  USD: {
    code: 'USD',
    label: 'USD',
    symbol: '$',
    rateFromRaw: 1,
    note: 'Illustrative display conversion (1 unit = 1.00 USD).',
  },
  EUR: {
    code: 'EUR',
    label: 'EUR',
    symbol: '€',
    rateFromRaw: 0.92,
    note: 'Illustrative display conversion (1 unit = 0.92 EUR).',
  },
  PKR: {
    code: 'PKR',
    label: 'PKR',
    symbol: 'PKR ',
    rateFromRaw: 278,
    note: 'Illustrative display conversion (1 unit = 278 PKR).',
  },
};

export const CURRENCY_ORDER: CurrencyCode[] = ['USD', 'EUR', 'PKR', 'RAW'];

export function formatPrice(rawPrice: number, currency: CurrencyCode): string {
  if (!Number.isFinite(rawPrice)) {
    return '—';
  }
  const config = CURRENCY_CONFIGS[currency];
  const converted = rawPrice * config.rateFromRaw;

  if (currency === 'RAW') {
    return Number.isInteger(converted) ? `${converted}` : converted.toFixed(2);
  }
  if (currency === 'PKR') {
    return `PKR ${Math.round(converted).toLocaleString('en-US')}`;
  }
  if (currency === 'EUR') {
    return `€${converted.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }
  return `$${converted.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatDuration(durationMin: number): string {
  if (!Number.isFinite(durationMin) || durationMin <= 0) {
    return 'Invalid';
  }
  if (durationMin < 60) {
    return `${durationMin} min`;
  }
  const hours = Math.floor(durationMin / 60);
  const mins = durationMin % 60;
  return mins === 0 ? `${hours}h (${durationMin} min)` : `${hours}h ${mins}m (${durationMin} min)`;
}
