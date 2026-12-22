import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import type { BookingRecord, CurrencyCode, PageRoute } from '../types';
import { formatDuration, formatPrice } from '../utils/currency';
import { formatReadableDate } from '../utils/validation';

interface ConfirmationPageProps {
  booking: BookingRecord | null;
  currency: CurrencyCode;
  onNavigate: (page: PageRoute) => void;
}

export function ConfirmationPage({
  booking,
  currency,
  onNavigate,
}: ConfirmationPageProps) {
  if (!booking) {
    return (
      <div className="max-w-[760px] mx-auto px-4 sm:px-6 py-16 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
          No Active Confirmation
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Submit a simulated booking to view your reference summary here.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('services')}
          className="px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer"
        >
          Return to Services
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-[760px] mx-auto px-4 sm:px-6 pt-12 pb-8 space-y-6">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-10 space-y-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
            <span>Simulated Booking Confirmed</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-50 tracking-tight">
            Your simulated appointment is saved
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Reference{' '}
            <strong className="font-mono tabular-nums text-slate-900 dark:text-slate-100">
              {booking.reference}
            </strong>{' '}
            has been recorded locally in your browser. This is a practice demonstration only — no real appointment has been scheduled.
          </p>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 py-6 border-y border-slate-200 dark:border-slate-800 text-sm">
          <div>
            <dt className="text-xs text-slate-500 dark:text-slate-400 mb-1">
              Simulated Reference
            </dt>
            <dd className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-50">
              {booking.reference}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500 dark:text-slate-400 mb-1">
              Service ID
            </dt>
            <dd className="font-mono tabular-nums font-medium text-slate-900 dark:text-slate-100">
              {booking.service_id}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500 dark:text-slate-400 mb-1">
              Selected Service
            </dt>
            <dd className="font-semibold text-slate-900 dark:text-slate-50">
              {booking.serviceName}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500 dark:text-slate-400 mb-1">
              Category
            </dt>
            <dd className="text-slate-800 dark:text-slate-200">
              {booking.category}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500 dark:text-slate-400 mb-1">
              Appointment Date
            </dt>
            <dd className="font-medium text-slate-900 dark:text-slate-100">
              {formatReadableDate(booking.bookingDate)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500 dark:text-slate-400 mb-1">
              Selected Slot
            </dt>
            <dd className="font-mono tabular-nums font-medium text-slate-900 dark:text-slate-100">
              {booking.bookingTime}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500 dark:text-slate-400 mb-1">
              Duration
            </dt>
            <dd className="font-mono tabular-nums font-medium text-slate-900 dark:text-slate-100">
              {formatDuration(booking.duration_min)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500 dark:text-slate-400 mb-1">
              Estimated Value ({currency === 'RAW' ? 'Source' : currency})
            </dt>
            <dd className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-50">
              {formatPrice(booking.price, currency)}
              {currency !== 'RAW' && (
                <span className="text-xs font-normal text-slate-500 dark:text-slate-400 ml-2">
                  (raw: {booking.price})
                </span>
              )}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500 dark:text-slate-400 mb-1">
              Visitor Name
            </dt>
            <dd className="text-slate-900 dark:text-slate-100">
              {booking.customerName}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500 dark:text-slate-400 mb-1">
              Email Address
            </dt>
            <dd className="text-slate-900 dark:text-slate-100 break-all">
              {booking.customerEmail}
            </dd>
          </div>
        </dl>

        <div className="flex items-start gap-2.5 p-4 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
          <Info className="w-4 h-4 shrink-0 mt-0.5 text-blue-800 dark:text-blue-400" aria-hidden="true" />
          <span>
            Notice: This is a simulated booking created for SWYNEX Technologies Task 01 evaluation. No real reservation, payment charge, or email confirmation was dispatched.
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors cursor-pointer min-h-[46px]"
          >
            <span>Open Booking Dashboard</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex items-center justify-center px-5 py-3 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer min-h-[46px]"
          >
            Return to Services
          </button>
        </div>
      </div>
    </div>
  );
}
