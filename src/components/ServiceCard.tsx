import { ArrowRight } from 'lucide-react';
import type { CurrencyCode, ServiceRecord } from '../types';
import { formatPrice } from '../utils/currency';
import { ServiceImage } from './ServiceImage';

interface ServiceCardProps {
  service: ServiceRecord;
  currency: CurrencyCode;
  onViewDetails: (service: ServiceRecord) => void;
  onBookNow: (service: ServiceRecord) => void;
}

export function ServiceCard({
  service,
  currency,
  onViewDetails,
  onBookNow,
}: ServiceCardProps) {
  return (
    <article className="group flex flex-col bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden transition-colors hover:border-slate-300 dark:hover:border-slate-700">
      <button
        type="button"
        onClick={() => onViewDetails(service)}
        className="text-left focus-visible:outline-offset-[-2px] cursor-pointer"
        aria-label={`View details for ${service.name}`}
      >
        <ServiceImage
          src={service.image}
          alt={`${service.name} — ${service.category}`}
          fallbackTitle={service.category}
          aspectClass="aspect-[4/3]"
        />
      </button>

      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2">
          <span className="font-mono tabular-nums font-medium text-slate-700 dark:text-slate-300">
            {service.service_id}
          </span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{service.category}</span>
        </div>

        <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50 leading-snug mb-2">
          <button
            type="button"
            onClick={() => onViewDetails(service)}
            className="text-left hover:text-blue-800 dark:hover:text-blue-400 transition-colors cursor-pointer"
          >
            {service.name}
          </button>
        </h3>

        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2 mb-5">
          {service.summary}
        </p>

        <dl className="mt-auto grid grid-cols-3 gap-2 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
          <div>
            <dt className="text-slate-500 dark:text-slate-400 mb-0.5">Price</dt>
            <dd className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-50">
              {formatPrice(service.price, currency)}
            </dd>
          </div>
          <div>
            <dt className="text-slate-500 dark:text-slate-400 mb-0.5">Duration</dt>
            <dd className="font-mono tabular-nums font-medium text-slate-800 dark:text-slate-200">
              {service.duration_min} min
            </dd>
          </div>
          <div>
            <dt className="text-slate-500 dark:text-slate-400 mb-0.5">Slot</dt>
            <dd className="font-mono tabular-nums font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap">
              {service.available_slot}
            </dd>
          </div>
        </dl>

        <div className="mt-5 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onBookNow(service)}
            className="flex-1 inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
          >
            Book Slot
          </button>
          <button
            type="button"
            onClick={() => onViewDetails(service)}
            className="inline-flex items-center justify-center gap-1 px-3.5 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
            aria-label={`Details for ${service.name}`}
          >
            <span>Details</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
