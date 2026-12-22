import { ArrowRight, CheckCircle2, ShieldCheck, Smartphone } from 'lucide-react';
import { HERO_IMAGE } from '../data/services';
import type { CurrencyCode, PageRoute, ServiceRecord, ThemeMode } from '../types';
import { ServiceCard } from '../components/ServiceCard';
import { ServiceImage } from '../components/ServiceImage';
import { CurrencySwitch, ThemeSwitch } from '../components/PreferenceControls';

interface HomePageProps {
  services: ServiceRecord[];
  currency: CurrencyCode;
  onCurrencyChange: (code: CurrencyCode) => void;
  themeMode: ThemeMode;
  onThemeChange: (mode: ThemeMode) => void;
  onNavigate: (page: PageRoute) => void;
  onViewDetails: (service: ServiceRecord) => void;
  onBookService: (service: ServiceRecord) => void;
}

const WORKFLOW_STEPS = [
  {
    number: '01',
    title: 'Explore Service Records',
    description:
      'Search and filter the 24 synthetic practice records by service name, ID, category, price, duration, or available time slot.',
  },
  {
    number: '02',
    title: 'Select Date and Slot',
    description:
      'Review complete service metadata including raw and converted prices (USD, EUR, PKR), then choose your preferred appointment date and time.',
  },
  {
    number: '03',
    title: 'Confirm and Manage Locally',
    description:
      'Submit the validated form to receive a simulated reference number. Upcoming bookings can be rescheduled or cancelled in your dashboard.',
  },
];

const PLATFORM_PRINCIPLES = [
  {
    icon: ShieldCheck,
    title: 'Transparent Synthetic Data',
    description:
      'Every record preserves its original service_id, name, duration_min, price, and available_slot values without fabricated business claims.',
  },
  {
    icon: CheckCircle2,
    title: 'Accessible Interactions',
    description:
      'Semantic headings, visible keyboard focus rings, labeled form fields, and live validation messages follow WCAG 2.2 AA practices.',
  },
  {
    icon: Smartphone,
    title: 'Responsive Across Viewports',
    description:
      'Flexible CSS Grid layouts adapt smoothly from 375px mobile phones and 768px tablets up to 1440px desktop monitors without horizontal overflow.',
  },
];

export function HomePage({
  services,
  currency,
  onCurrencyChange,
  themeMode,
  onThemeChange,
  onNavigate,
  onViewDetails,
  onBookService,
}: HomePageProps) {
  const featuredServices = (() => {
    const picked: ServiceRecord[] = [];
    const usedCategories = new Set<string>();
    for (const s of services) {
      if (!usedCategories.has(s.category)) {
        picked.push(s);
        usedCategories.add(s.category);
      }
      if (picked.length === 6) break;
    }
    for (const s of services) {
      if (picked.length === 6) break;
      if (!picked.some((p) => p.service_id === s.service_id)) {
        picked.push(s);
      }
    }
    return picked;
  })();
  const categoriesCount = new Set(services.map((s) => s.category)).size;
  const minDuration =
    services.length > 0 ? Math.min(...services.map((s) => s.duration_min)) : 0;
  const maxDuration =
    services.length > 0 ? Math.max(...services.map((s) => s.duration_min)) : 0;

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-6 space-y-20">
      {/* Hero Split Section */}
      <section aria-labelledby="hero-heading" className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-xs font-medium text-blue-800 dark:text-blue-400 tracking-wide">
              SWYNEX Technologies · Simulated Practice Portal
            </p>

            <h1
              id="hero-heading"
              className="font-display font-bold text-slate-900 dark:text-slate-50 tracking-tight leading-[1.08]"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
            >
              Clear, structured service booking for modern teams
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-[54ch]">
              {services.length === 0
                ? 'Empty-input validation mode is currently active (0 records loaded). Navigation remains available and no placeholder services are fabricated.'
                : `Browse ${services.length} validated synthetic service ${services.length === 1 ? 'record' : 'records'} with transparent durations, multi-currency pricing, and selectable appointment slots. Test the complete booking workflow safely in your browser with no account required.`}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[46px]"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('booking')}
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg text-sm font-semibold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[46px]"
              >
                Book Now
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[260px] lg:min-h-[400px] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
              <ServiceImage
                src={HERO_IMAGE}
                alt="Modern SWYNEX consultation studio with natural daylight and pale oak conference table"
                fallbackTitle="SWYNEX Consultation Studio"
                aspectClass="h-full aspect-[16/10] lg:aspect-auto"
                loading="eager"
              />
            </div>
          </div>
        </div>

        {/* Full-width facts & preferences row below hero split */}
        <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col xl:flex-row xl:items-center justify-between gap-6">
          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-6 flex-1">
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">Active Records</dt>
              <dd className="font-mono tabular-nums text-xl font-semibold text-slate-900 dark:text-slate-50 mt-0.5">
                {services.length}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">Categories</dt>
              <dd className="font-mono tabular-nums text-xl font-semibold text-slate-900 dark:text-slate-50 mt-0.5">
                {categoriesCount}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">Duration Range</dt>
              <dd className="font-mono tabular-nums text-xl font-semibold text-slate-900 dark:text-slate-50 mt-0.5">
                {services.length > 0 ? `${minDuration}–${maxDuration}m` : '—'}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">Pricing Display</dt>
              <dd className="font-mono tabular-nums text-xl font-semibold text-slate-900 dark:text-slate-50 mt-0.5">
                {currency === 'RAW' ? 'Source' : currency}
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <CurrencySwitch value={currency} onChange={onCurrencyChange} compact />
            <ThemeSwitch value={themeMode} onChange={onThemeChange} compact />
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section aria-labelledby="featured-heading" className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2
              id="featured-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 tracking-tight"
            >
              Featured Services
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
              Selected entries from the supplied synthetic practice dataset. All prices reflect exact source values converted for display when a currency is chosen.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-800 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>View all {services.length} services</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {featuredServices.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-3">
            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
              No service records loaded
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
              The active dataset scenario is empty. Open the Validation Lab to restore the 24 synthetic practice records.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('validation')}
              className="mt-2 inline-flex items-center px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors cursor-pointer"
            >
              Open Validation Lab
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.map((service) => (
              <ServiceCard
                key={service.service_id}
                service={service}
                currency={currency}
                onViewDetails={onViewDetails}
                onBookNow={onBookService}
              />
            ))}
          </div>
        )}
      </section>

      {/* How Booking Works */}
      <section
        aria-labelledby="workflow-heading"
        className="pt-12 border-t border-slate-200 dark:border-slate-800 space-y-8"
      >
        <div className="space-y-2 max-w-2xl">
          <h2
            id="workflow-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 tracking-tight"
          >
            How Booking Works
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Three straightforward steps take you from exploring synthetic records to managing simulated appointments locally.
          </p>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {WORKFLOW_STEPS.map((step) => (
            <li
              key={step.number}
              className="space-y-3 pt-5 border-t border-slate-300 dark:border-slate-700"
            >
              <span className="font-mono tabular-nums text-xs font-semibold text-blue-800 dark:text-blue-400">
                {step.number}
              </span>
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
                {step.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Built-in Quality Principles */}
      <section
        aria-labelledby="principles-heading"
        className="pt-12 border-t border-slate-200 dark:border-slate-800 space-y-8"
      >
        <div className="space-y-2 max-w-2xl">
          <h2
            id="principles-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 tracking-tight"
          >
            Design and Validation Standards
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Built strictly around the supplied data dictionary and accessibility checklist without unverified claims.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PLATFORM_PRINCIPLES.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3"
            >
              <Icon
                className="w-5 h-5 text-blue-800 dark:text-blue-400"
                aria-hidden="true"
              />
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-50">
                {title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
