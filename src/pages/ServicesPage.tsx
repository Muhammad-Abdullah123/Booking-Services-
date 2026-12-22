import { useMemo, useState } from 'react';
import { AlertTriangle, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/services';
import type {
  CurrencyCode,
  DatasetScenario,
  FilterCriteria,
  PageRoute,
  ProcessedDataset,
  ServiceRecord,
  SortOption,
  ThemeMode,
} from '../types';
import { CURRENCY_CONFIGS } from '../utils/currency';
import { filterAndSortServices, getUniqueSlots } from '../utils/dataProcessor';
import { ServiceCard } from '../components/ServiceCard';
import { CurrencySwitch, ThemeSwitch } from '../components/PreferenceControls';

interface ServicesPageProps {
  dataset: ProcessedDataset;
  scenario: DatasetScenario;
  currency: CurrencyCode;
  onCurrencyChange: (code: CurrencyCode) => void;
  themeMode: ThemeMode;
  onThemeChange: (mode: ThemeMode) => void;
  onViewDetails: (service: ServiceRecord) => void;
  onBookService: (service: ServiceRecord) => void;
  onNavigate: (page: PageRoute) => void;
  onScenarioChange: (scenario: DatasetScenario) => void;
}

const DEFAULT_FILTERS: FilterCriteria = {
  search: '',
  category: 'ALL',
  slot: 'ALL',
  maxPrice: null,
  sortBy: 'id-asc',
};

export function ServicesPage({
  dataset,
  scenario,
  currency,
  onCurrencyChange,
  themeMode,
  onThemeChange,
  onViewDetails,
  onBookService,
  onNavigate,
  onScenarioChange,
}: ServicesPageProps) {
  const [filters, setFilters] = useState<FilterCriteria>(DEFAULT_FILTERS);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const services = dataset.validRecords;
  const availableSlots = useMemo(() => getUniqueSlots(services), [services]);

  const maxDatasetPrice = useMemo(() => {
    if (services.length === 0) return 500;
    return Math.max(...services.map((s) => s.price));
  }, [services]);

  const filteredServices = useMemo(
    () => filterAndSortServices(services, filters),
    [services, filters]
  );

  const hasActiveFilters =
    filters.search.trim() !== '' ||
    filters.category !== 'ALL' ||
    filters.slot !== 'ALL' ||
    filters.maxPrice !== null ||
    filters.sortBy !== 'id-asc';

  const resetFilters = () => setFilters(DEFAULT_FILTERS);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 pb-6 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-50 tracking-tight">
            Service Catalogue
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
            Explore synthetic practice records by name, service ID, category, price, duration, or appointment slot. {CURRENCY_CONFIGS[currency].note}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <CurrencySwitch value={currency} onChange={onCurrencyChange} compact />
          <ThemeSwitch value={themeMode} onChange={onThemeChange} compact />
        </div>
      </div>

      {/* Validation Notice Banner when running controlled test scenarios */}
      {scenario === 'invalid' && dataset.rejectedRecords.length > 0 && (
        <div
          role="status"
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-amber-950 dark:text-amber-200"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-amber-700 dark:text-amber-400" aria-hidden="true" />
            <div className="text-sm leading-relaxed">
              <strong className="font-semibold">Invalid-input test active:</strong>{' '}
              {dataset.rejectedRecords.length} malformed records were flagged and rejected while{' '}
              {dataset.validRecords.length} valid records remain accessible below.
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('validation')}
              className="px-3 py-2 rounded-lg text-xs font-semibold bg-white dark:bg-slate-900 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-700 hover:bg-amber-100 dark:hover:bg-amber-900/50 transition-colors cursor-pointer"
            >
              Inspect Errors
            </button>
            <button
              type="button"
              onClick={() => onScenarioChange('normal')}
              className="px-3 py-2 rounded-lg text-xs font-semibold bg-amber-800 dark:bg-amber-700 text-white hover:bg-amber-900 transition-colors cursor-pointer"
            >
              Restore 24 Records
            </button>
          </div>
        </div>
      )}

      {/* Search & Filter Controls */}
      <section
        aria-label="Search and filter services"
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-5">
            <label htmlFor="service-search" className="sr-only">
              Search by service name or service ID
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="service-search"
                type="search"
                value={filters.search}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, search: e.target.value }))
                }
                placeholder="Search by name or ID (e.g. SRV-004, UX)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 placeholder:text-slate-400 dark:placeholder:text-slate-500 min-h-[44px]"
              />
            </div>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="slot-filter" className="sr-only">
              Filter by available slot
            </label>
            <select
              id="slot-filter"
              value={filters.slot}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, slot: e.target.value }))
              }
              className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 min-h-[44px]"
            >
              <option value="ALL">All Time Slots</option>
              {availableSlots.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="sort-select" className="sr-only">
              Sort services
            </label>
            <select
              id="sort-select"
              value={filters.sortBy}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  sortBy: e.target.value as SortOption,
                }))
              }
              className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 min-h-[44px]"
            >
              <option value="id-asc">Default (ID)</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="duration-asc">Duration: Shortest</option>
              <option value="duration-desc">Duration: Longest</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>

          <div className="md:col-span-2 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAdvanced((prev) => !prev)}
              aria-expanded={showAdvanced}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors min-h-[44px] whitespace-nowrap cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
              <span>Price</span>
            </button>

            <button
              type="button"
              onClick={resetFilters}
              disabled={!hasActiveFilters}
              aria-label="Reset all filters"
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer shrink-0"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Category segmented buttons for fast one-click filtering */}
        <div
          role="group"
          aria-label="Category filter"
          className="flex flex-wrap items-center gap-1.5 pt-1"
        >
          {['ALL', ...SERVICE_CATEGORIES].map((cat) => {
            const active = filters.category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, category: cat }))}
                aria-pressed={active}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[34px] ${
                  active
                    ? 'bg-blue-800 dark:bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat === 'ALL' ? 'All Services' : cat}
              </button>
            );
          })}
        </div>

        {showAdvanced && (
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 max-w-md">
            <div>
              <label
                htmlFor="max-price-filter"
                className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5"
              >
                <span>Max Source Price Value</span>
                <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100">
                  {filters.maxPrice !== null ? `≤ ${filters.maxPrice}` : 'No limit'}
                </span>
              </label>
              <div className="flex items-center gap-3 min-h-[44px]">
                <input
                  id="max-price-filter"
                  type="range"
                  min={100}
                  max={Math.max(maxDatasetPrice, 150)}
                  step={10}
                  value={filters.maxPrice ?? Math.max(maxDatasetPrice, 150)}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      maxPrice: Number(e.target.value),
                    }))
                  }
                  className="flex-1 accent-blue-800 dark:accent-blue-500"
                />
                {filters.maxPrice !== null && (
                  <button
                    type="button"
                    onClick={() =>
                      setFilters((prev) => ({ ...prev, maxPrice: null }))
                    }
                    className="text-xs font-medium text-blue-800 dark:text-blue-400 hover:underline whitespace-nowrap cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Results Count */}
      <div className="flex items-center justify-between gap-4">
        <p
          role="status"
          aria-live="polite"
          className="text-sm text-slate-600 dark:text-slate-400 tabular-nums"
        >
          Showing{' '}
          <strong className="font-semibold text-slate-900 dark:text-slate-50">
            {filteredServices.length}
          </strong>{' '}
          of {services.length} synthetic service records
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-sm font-medium text-blue-800 dark:text-blue-400 hover:underline cursor-pointer"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Results Grid / Empty States */}
      {services.length === 0 ? (
        <div
          role="status"
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-12 text-center space-y-4"
        >
          <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-50">
            No Service Data Available
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-lg mx-auto leading-relaxed">
            The current dataset returned 0 records (Empty-Input Validation Test). No placeholder or fabricated services are displayed. Other site navigation remains fully functional.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onScenarioChange('normal')}
              className="px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors cursor-pointer"
            >
              Restore 24 Practice Records
            </button>
            <button
              type="button"
              onClick={() => onNavigate('validation')}
              className="px-5 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              View Validation Log
            </button>
          </div>
        </div>
      ) : filteredServices.length === 0 ? (
        <div
          role="status"
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-12 text-center space-y-3"
        >
          <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-50">
            No matching services found
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
            Try clearing your search term or relaxing the category, time slot, or price filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Reset Filters</span>
          </button>
        </div>
      ) : (
        <div
          data-testid="service-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredServices.map((service) => (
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
    </div>
  );
}
