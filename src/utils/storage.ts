import type { BookingRecord, CurrencyCode, ThemeMode } from '../types';

const THEME_KEY = 'swynex-theme';
const CURRENCY_KEY = 'swynex-currency';
const BOOKINGS_KEY = 'swynex-simulated-bookings-v1';

export function loadThemeMode(): ThemeMode {
  try {
    const raw = window.localStorage.getItem(THEME_KEY);
    if (raw === 'light' || raw === 'dark' || raw === 'system') {
      return raw;
    }
  } catch {
    // Ignore storage unavailability
  }
  return 'system';
}

export function saveThemeMode(mode: ThemeMode): void {
  try {
    window.localStorage.setItem(THEME_KEY, mode);
  } catch {
    // Ignore storage unavailability
  }
}

export function applyThemeMode(mode: ThemeMode): void {
  if (typeof document === 'undefined') return;
  const prefersDark =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = mode === 'dark' || (mode === 'system' && prefersDark);
  document.documentElement.classList.toggle('dark', isDark);
  document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
}

export function loadCurrency(): CurrencyCode {
  try {
    const raw = window.localStorage.getItem(CURRENCY_KEY);
    if (raw === 'USD' || raw === 'EUR' || raw === 'PKR' || raw === 'RAW') {
      return raw;
    }
  } catch {
    // Ignore storage unavailability
  }
  return 'USD';
}

export function saveCurrency(currency: CurrencyCode): void {
  try {
    window.localStorage.setItem(CURRENCY_KEY, currency);
  } catch {
    // Ignore storage unavailability
  }
}

function isValidBookingRecord(value: unknown): value is BookingRecord {
  if (!value || typeof value !== 'object') return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.reference === 'string' &&
    typeof record.service_id === 'string' &&
    typeof record.serviceName === 'string' &&
    typeof record.customerName === 'string' &&
    typeof record.customerEmail === 'string' &&
    typeof record.bookingDate === 'string' &&
    typeof record.bookingTime === 'string' &&
    typeof record.duration_min === 'number' &&
    typeof record.price === 'number' &&
    (record.status === 'Upcoming' ||
      record.status === 'Completed' ||
      record.status === 'Cancelled')
  );
}

/**
 * Loads simulated bookings persisted locally in the browser.
 * Seeds one past completed example and zero fabricated upcoming bookings
 * on first visit so the dashboard demonstrates previous vs upcoming clearly.
 */
export function loadBookings(): BookingRecord[] {
  try {
    const raw = window.localStorage.getItem(BOOKINGS_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter(isValidBookingRecord);
      }
    }
  } catch {
    // Ignore malformed local data and fall back cleanly
  }
  return getInitialDemoBookings();
}

export function saveBookings(bookings: BookingRecord[]): void {
  try {
    window.localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
  } catch {
    // Ignore storage unavailability
  }
}

function getRelativeIsoDate(offsetDays: number): string {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getInitialDemoBookings(): BookingRecord[] {
  return [
    {
      reference: 'SWX-SIM-2026-1042',
      service_id: 'SRV-004',
      serviceName: 'UX Navigation & Flow Audit',
      category: 'UI/UX Design',
      duration_min: 75,
      price: 195,
      customerName: 'Amina Tariq (Sample)',
      customerEmail: 'sample.visitor@example.com',
      customerPhone: '',
      bookingDate: getRelativeIsoDate(3),
      bookingTime: '11:00 AM',
      status: 'Upcoming',
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      isSimulated: true,
    },
    {
      reference: 'SWX-SIM-2026-0918',
      service_id: 'SRV-005',
      serviceName: 'Accessibility WCAG 2.2 Check',
      category: 'QA & Validation',
      duration_min: 90,
      price: 250,
      customerName: 'Amina Tariq (Sample)',
      customerEmail: 'sample.visitor@example.com',
      customerPhone: '',
      bookingDate: getRelativeIsoDate(-5),
      bookingTime: '02:30 PM',
      status: 'Completed',
      createdAt: new Date(Date.now() - 86400000 * 10).toISOString(),
      isSimulated: true,
    },
  ];
}
