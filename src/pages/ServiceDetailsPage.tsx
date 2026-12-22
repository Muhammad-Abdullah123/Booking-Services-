import { ArrowLeft, Calendar, Clock, Info, Tag } from 'lucide-react';
import type { CurrencyCode, ServiceRecord, ThemeMode } from '../types';
import { CURRENCY_CONFIGS, formatDuration, formatPrice } from '../utils/currency';
import { getUpcomingDates } from '../utils/validation';
import { ServiceImage } from '../components/ServiceImage';
import { CurrencySwitch, ThemeSwitch } from '../components/PreferenceControls';

interface ServiceDetailsPageProps {
  service: ServiceRecord | null;
  currency: CurrencyCode;
  onCurrencyChange: (code: CurrencyCode) => void;
  themeMode: ThemeMode;
  onThemeChange: (mode: ThemeMode) => void;
  onBack: () => void;
  onContinueToBooking: (service: ServiceRecord, preferredDate?: string) => void;
}

export function ServiceDetailsPage({
  service,
  currency,
  onCurrencyChange,
  themeMode,
  onThemeChange,
  onBack,
  onContinueToBooking,
}: ServiceDetailsPageProps) {
  const upcomingDates = getUpcomingDates(5);

  if (!service) {
    return (
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
          Service Not Found
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Select a valid service from the catalogue to inspect its full details.
        </p>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Services</span>
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 pb-6 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-800 dark:hover:text-blue-400 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Service Catalogue</span>
        </button>

        <div className="flex flex-wrap items-center gap-3">
          <CurrencySwitch value={currency} onChange={onCurrencyChange} compact />
          <ThemeSwitch value={themeMode} onChange={onThemeChange} compact />
        </div>
      </div>

      <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        <div className="lg:col-span-6">
          <div className="h-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
            <ServiceImage
              src={service.image}
              alt={`${service.name} — ${service.category}`}
              fallbackTitle={service.category}
              aspectClass="h-full aspect-[4/3] lg:aspect-auto"
              loading="eager"
            />
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-mono tabular-nums font-semibold text-slate-800 dark:text-slate-200">
                {service.service_id}
              </span>
              <span aria-hidden="true">·</span>
              <span>{service.category}</span>
              <span aria-hidden="true">·</span>
              <span>Synthetic practice record</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-50 tracking-tight leading-tight">
              {service.name}
            </h1>

            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              {service.summary}
            </p>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-6 border-y border-slate-200 dark:border-slate-800">
            <div className="space-y-1">
              <dt className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                <Tag className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Price ({currency === 'RAW' ? 'Source' : currency})</span>
              </dt>
              <dd className="font-mono tabular-nums text-2xl font-bold text-slate-900 dark:text-slate-50">
                {formatPrice(service.price, currency)}
              </dd>
              {currency !== 'RAW' && (
                <dd className="font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400">
                  Source value: {service.price}
                </dd>
              )}
            </div>

            <div className="space-y-1">
              <dt className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Duration</span>
              </dt>
              <dd className="font-mono tabular-nums text-lg font-semibold text-slate-900 dark:text-slate-50">
                {formatDuration(service.duration_min)}
              </dd>
            </div>

            <div className="space-y-1">
              <dt className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Available Slot</span>
              </dt>
              <dd className="font-mono tabular-nums text-lg font-semibold text-slate-900 dark:text-slate-50">
                {service.available_slot}
              </dd>
            </div>
          </dl>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Quick-select upcoming date for {service.available_slot}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {upcomingDates.map((d) => (
                <button
                  key={d.iso}
                  type="button"
                  onClick={() => onContinueToBooking(service, d.iso)}
                  className="px-3 py-2.5 rounded-lg text-center border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-blue-700 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/40 transition-colors cursor-pointer min-h-[54px]"
                >
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {d.dayName}
                  </div>
                  <div className="font-mono tabular-nums text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {d.label}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onContinueToBooking(service)}
              className="flex-1 inline-flex items-center justify-center px-6 py-3.5 rounded-lg text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors cursor-pointer min-h-[48px]"
            >
              Continue to Booking
            </button>
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center justify-center px-5 py-3.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer min-h-[48px]"
            >
              Browse Others
            </button>
          </div>
        </div>
      </article>

      {/* Transparent data notice */}
      <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-700 dark:text-slate-300">
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-blue-800 dark:text-blue-400" aria-hidden="true" />
        <p className="leading-relaxed">
          Data transparency note: Only the five supplied dataset fields (<span className="font-mono text-xs">service_id</span>, <span className="font-mono text-xs">name</span>, <span className="font-mono text-xs">duration_min</span>, <span className="font-mono text-xs">price</span>, <span className="font-mono text-xs">available_slot</span>) are authoritative. Scope text and currency conversion ({CURRENCY_CONFIGS[currency].note}) are provided strictly for simulated interface demonstration.
        </p>
      </div>
    </div>
  );
}
