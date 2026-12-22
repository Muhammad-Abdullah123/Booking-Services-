import type { CurrencyCode, PageRoute, ThemeMode } from '../types';
import { CURRENCY_CONFIGS } from '../utils/currency';
import { CurrencySwitch, ThemeSwitch } from './PreferenceControls';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  themeMode: ThemeMode;
  onThemeChange: (mode: ThemeMode) => void;
  currency: CurrencyCode;
  onCurrencyChange: (code: CurrencyCode) => void;
}

export function Footer({
  onNavigate,
  themeMode,
  onThemeChange,
  currency,
  onCurrencyChange,
}: FooterProps) {
  return (
    <footer className="mt-20 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-slate-200 dark:border-slate-800">
          <div className="md:col-span-5 space-y-3">
            <div className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50">
              SWYNEX Technologies
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md leading-relaxed">
              Simulated Service Booking Portal built for Web Development Internship Task 01. All 24 service records are synthetic practice entries; no real accounts, payment gateways, or external databases are connected.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Explore
            </h2>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-blue-800 dark:hover:text-blue-400 transition-colors cursor-pointer"
                >
                  Homepage
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="hover:text-blue-800 dark:hover:text-blue-400 transition-colors cursor-pointer"
                >
                  Service Catalogue
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('booking')}
                  className="hover:text-blue-800 dark:hover:text-blue-400 transition-colors cursor-pointer"
                >
                  Simulated Booking
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('dashboard')}
                  className="hover:text-blue-800 dark:hover:text-blue-400 transition-colors cursor-pointer"
                >
                  Booking Dashboard
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('validation')}
                  className="hover:text-blue-800 dark:hover:text-blue-400 transition-colors cursor-pointer"
                >
                  Data Validation Lab
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Display Preferences
            </h2>
            <div className="space-y-3">
              <div className="flex flex-col gap-1.5">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Appearance (defaults to device setting)
                </span>
                <div>
                  <ThemeSwitch value={themeMode} onChange={onThemeChange} />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Price display currency
                </span>
                <div>
                  <CurrencySwitch value={currency} onChange={onCurrencyChange} />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {CURRENCY_CONFIGS[currency].note}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <span>© 2026 SWYNEX Technologies. Internship Task 01 Demonstration.</span>
          <span>Synthetic practice dataset · Simulated local bookings only</span>
        </div>
      </div>
    </footer>
  );
}
