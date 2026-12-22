import { useMemo, useState } from 'react';
import { Calendar, CalendarClock, CheckCircle2, Plus, XCircle } from 'lucide-react';
import type { BookingRecord, CurrencyCode, PageRoute, ThemeMode } from '../types';
import { formatPrice } from '../utils/currency';
import { classifyBookings, formatReadableDate } from '../utils/validation';
import {
  CancelBookingDialog,
  RescheduleBookingDialog,
} from '../components/BookingDialogs';
import { CurrencySwitch, ThemeSwitch } from '../components/PreferenceControls';

interface DashboardPageProps {
  bookings: BookingRecord[];
  currency: CurrencyCode;
  onCurrencyChange: (code: CurrencyCode) => void;
  themeMode: ThemeMode;
  onThemeChange: (mode: ThemeMode) => void;
  onCancelBooking: (reference: string) => void;
  onRescheduleBooking: (reference: string, newDate: string, newTime: string) => void;
  onNavigate: (page: PageRoute) => void;
}

type DashboardTab = 'upcoming' | 'previous';

export function DashboardPage({
  bookings,
  currency,
  onCurrencyChange,
  themeMode,
  onThemeChange,
  onCancelBooking,
  onRescheduleBooking,
  onNavigate,
}: DashboardPageProps) {
  const [activeTab, setActiveTab] = useState<DashboardTab>('upcoming');
  const [cancelling, setCancelling] = useState<BookingRecord | null>(null);
  const [rescheduling, setRescheduling] = useState<BookingRecord | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  const { upcoming, previous } = useMemo(
    () => classifyBookings(bookings),
    [bookings]
  );

  const visibleBookings = activeTab === 'upcoming' ? upcoming : previous;
  const cancelledCount = bookings.filter((b) => b.status === 'Cancelled').length;
  const completedCount = bookings.filter((b) => b.status === 'Completed').length;

  const handleConfirmCancel = (reference: string) => {
    onCancelBooking(reference);
    setCancelling(null);
    setFeedbackMessage(`Simulated booking ${reference} was marked as cancelled.`);
  };

  const handleConfirmReschedule = (
    reference: string,
    newDate: string,
    newTime: string
  ) => {
    onRescheduleBooking(reference, newDate, newTime);
    setRescheduling(null);
    setFeedbackMessage(
      `Simulated booking ${reference} rescheduled to ${formatReadableDate(newDate)} at ${newTime}.`
    );
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 pb-6 space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-50 tracking-tight">
            Booking Dashboard
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
            Manage your locally saved simulated appointments. Reschedule upcoming slots or cancel reservations anytime with instant state updates.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <CurrencySwitch value={currency} onChange={onCurrencyChange} compact />
          <ThemeSwitch value={themeMode} onChange={onThemeChange} compact />
        </div>
      </div>

      {/* Summary metrics strip */}
      <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <dt className="text-xs text-slate-500 dark:text-slate-400">Total Simulated</dt>
          <dd className="font-mono tabular-nums text-2xl font-bold text-slate-900 dark:text-slate-50 mt-1">
            {bookings.length}
          </dd>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <dt className="text-xs text-slate-500 dark:text-slate-400">Upcoming</dt>
          <dd className="font-mono tabular-nums text-2xl font-bold text-blue-800 dark:text-blue-400 mt-1">
            {upcoming.length}
          </dd>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <dt className="text-xs text-slate-500 dark:text-slate-400">Completed</dt>
          <dd className="font-mono tabular-nums text-2xl font-bold text-slate-900 dark:text-slate-50 mt-1">
            {completedCount}
          </dd>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <dt className="text-xs text-slate-500 dark:text-slate-400">Cancelled</dt>
          <dd className="font-mono tabular-nums text-2xl font-bold text-slate-900 dark:text-slate-50 mt-1">
            {cancelledCount}
          </dd>
        </div>
      </dl>

      {feedbackMessage && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center justify-between gap-4 p-4 rounded-xl bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 text-sm text-blue-950 dark:text-blue-100"
        >
          <span>{feedbackMessage}</span>
          <button
            type="button"
            onClick={() => setFeedbackMessage(null)}
            className="text-xs font-semibold hover:underline cursor-pointer shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Tabs + New Booking button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Booking categories"
          className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 self-start"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'upcoming'}
            onClick={() => setActiveTab('upcoming')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap cursor-pointer min-h-[38px] ${
              activeTab === 'upcoming'
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            Upcoming ({upcoming.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'previous'}
            onClick={() => setActiveTab('previous')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap cursor-pointer min-h-[38px] ${
              activeTab === 'previous'
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            Previous &amp; Cancelled ({previous.length})
          </button>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('booking')}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>New Booking</span>
        </button>
      </div>

      {/* Booking Rows */}
      {visibleBookings.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-12 text-center space-y-3">
          <Calendar className="w-8 h-8 text-slate-400 mx-auto" aria-hidden="true" />
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
            {activeTab === 'upcoming'
              ? 'No upcoming simulated bookings'
              : 'No previous or cancelled bookings'}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
            {activeTab === 'upcoming'
              ? 'Select a service from the catalogue to create your next simulated appointment.'
              : 'Completed or cancelled bookings will appear here for reference.'}
          </p>
          {activeTab === 'upcoming' && (
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="mt-2 inline-flex items-center px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors cursor-pointer"
            >
              Explore Services
            </button>
          )}
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden divide-y divide-slate-200 dark:divide-slate-800">
          {visibleBookings.map((booking) => {
            const isUpcoming = booking.status === 'Upcoming';
            return (
              <div
                key={booking.reference}
                className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
              >
                <div className="space-y-2 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono tabular-nums font-semibold text-slate-800 dark:text-slate-200">
                      {booking.reference}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{booking.service_id}</span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={`inline-flex items-center gap-1 font-semibold ${
                        booking.status === 'Upcoming'
                          ? 'text-blue-800 dark:text-blue-400'
                          : booking.status === 'Completed'
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-red-700 dark:text-red-400'
                      }`}
                    >
                      {booking.status === 'Completed' && (
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      {booking.status === 'Cancelled' && (
                        <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      {booking.status === 'Upcoming' && (
                        <CalendarClock className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{booking.status}</span>
                    </span>
                  </div>

                  <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
                    {booking.serviceName}
                  </h2>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600 dark:text-slate-400">
                    <span>{formatReadableDate(booking.bookingDate)}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{booking.bookingTime}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{booking.duration_min} min</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                      {formatPrice(booking.price, currency)}
                    </span>
                  </div>

                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {booking.customerName} · {booking.customerEmail}
                  </div>
                </div>

                {isUpcoming && (
                  <div className="flex items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => setRescheduling(booking)}
                      aria-label={`Reschedule ${booking.reference} — ${booking.serviceName}`}
                      className="px-4 py-2 rounded-lg text-sm font-medium text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer min-h-[42px]"
                    >
                      Reschedule
                    </button>
                    <button
                      type="button"
                      onClick={() => setCancelling(booking)}
                      aria-label={`Cancel ${booking.reference} — ${booking.serviceName}`}
                      className="px-4 py-2 rounded-lg text-sm font-medium text-red-700 dark:text-red-400 border border-red-200 dark:border-red-900/70 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors whitespace-nowrap cursor-pointer min-h-[42px]"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <CancelBookingDialog
        booking={cancelling}
        onClose={() => setCancelling(null)}
        onConfirm={handleConfirmCancel}
      />

      <RescheduleBookingDialog
        booking={rescheduling}
        onClose={() => setRescheduling(null)}
        onConfirm={handleConfirmReschedule}
      />
    </div>
  );
}
