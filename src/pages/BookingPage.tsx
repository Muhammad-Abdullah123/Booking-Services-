import { useEffect, useState } from 'react';
import { AlertCircle, ArrowLeft, CheckCircle2, Info } from 'lucide-react';
import { EXTRA_TIME_SLOTS } from '../data/services';
import type {
  BookingFormErrors,
  BookingFormValues,
  CurrencyCode,
  ServiceRecord,
  ThemeMode,
} from '../types';
import { formatDuration, formatPrice } from '../utils/currency';
import {
  formatReadableDate,
  getTodayIsoDate,
  getUpcomingDates,
  hasValidationErrors,
  sanitizeText,
  validateBookingForm,
} from '../utils/validation';
import { CurrencySwitch, ThemeSwitch } from '../components/PreferenceControls';

interface BookingPageProps {
  services: ServiceRecord[];
  initialServiceId?: string;
  initialDate?: string;
  currency: CurrencyCode;
  onCurrencyChange: (code: CurrencyCode) => void;
  themeMode: ThemeMode;
  onThemeChange: (mode: ThemeMode) => void;
  onBack: () => void;
  onSubmitBooking: (values: BookingFormValues, service: ServiceRecord) => void;
}

export function BookingPage({
  services,
  initialServiceId,
  initialDate,
  currency,
  onCurrencyChange,
  themeMode,
  onThemeChange,
  onBack,
  onSubmitBooking,
}: BookingPageProps) {
  const upcomingDates = getUpcomingDates(6);
  const defaultService =
    services.find((s) => s.service_id === initialServiceId) ?? services[0];

  const [values, setValues] = useState<BookingFormValues>({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    serviceId: defaultService?.service_id ?? '',
    bookingDate: initialDate ?? upcomingDates[0].iso,
    bookingTime: defaultService?.available_slot ?? '',
  });
  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [submittedAttempt, setSubmittedAttempt] = useState(false);

  useEffect(() => {
    if (initialServiceId) {
      const match = services.find((s) => s.service_id === initialServiceId);
      if (match) {
        setValues((prev) => ({
          ...prev,
          serviceId: match.service_id,
          bookingTime: match.available_slot,
          ...(initialDate ? { bookingDate: initialDate } : {}),
        }));
      }
    }
  }, [initialServiceId, initialDate, services]);

  const selectedService =
    services.find((s) => s.service_id === values.serviceId) ?? null;

  const updateField = <K extends keyof BookingFormValues>(
    field: K,
    value: BookingFormValues[K]
  ) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (submittedAttempt) {
      setErrors(validateBookingForm(next));
    } else if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleServiceChange = (newServiceId: string) => {
    const match = services.find((s) => s.service_id === newServiceId);
    const next: BookingFormValues = {
      ...values,
      serviceId: newServiceId,
      bookingTime: match?.available_slot ?? '',
    };
    setValues(next);
    if (submittedAttempt) {
      setErrors(validateBookingForm(next));
    } else {
      setErrors((prev) => ({ ...prev, serviceId: undefined, bookingTime: undefined }));
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setSubmittedAttempt(true);
    const validationErrors = validateBookingForm(values);
    setErrors(validationErrors);

    if (hasValidationErrors(validationErrors) || !selectedService) {
      return;
    }

    onSubmitBooking(
      {
        ...values,
        customerName: sanitizeText(values.customerName),
        customerEmail: sanitizeText(values.customerEmail),
        customerPhone: sanitizeText(values.customerPhone),
      },
      selectedService
    );
  };

  if (services.length === 0) {
    return (
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
          Booking Unavailable (Empty Dataset)
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
          No service records are currently loaded. Restore the 24 synthetic practice records from the Validation Lab to submit a simulated booking.
        </p>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Return to Services</span>
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 pb-6 space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-800 dark:hover:text-blue-400 transition-colors cursor-pointer mb-1"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Services</span>
          </button>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-50 tracking-tight">
            Simulated Booking
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
            Complete the accessible form below to generate a simulated booking confirmation stored locally in your browser. No real appointment or payment is processed.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <CurrencySwitch value={currency} onChange={onCurrencyChange} compact />
          <ThemeSwitch value={themeMode} onChange={onThemeChange} compact />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-6"
          aria-describedby="booking-form-note"
        >
          <div className="space-y-1">
            <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-50">
              Appointment Details
            </h2>
            <p id="booking-form-note" className="text-xs text-slate-500 dark:text-slate-400">
              Fields marked with * are required. Personal information is saved only in local browser storage for demonstration.
            </p>
          </div>

          {submittedAttempt && hasValidationErrors(errors) && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 text-sm text-red-800 dark:text-red-200"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Please correct the highlighted fields below before submitting your simulated booking.
              </span>
            </div>
          )}

          {/* Service selection */}
          <div>
            <label
              htmlFor="booking-service"
              className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
            >
              Selected Service *
            </label>
            <select
              id="booking-service"
              value={values.serviceId}
              onChange={(e) => handleServiceChange(e.target.value)}
              aria-invalid={Boolean(errors.serviceId)}
              aria-describedby={errors.serviceId ? 'service-error' : undefined}
              className={`w-full px-3.5 py-2.5 rounded-lg text-sm bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 border min-h-[44px] ${
                errors.serviceId
                  ? 'border-red-600 dark:border-red-500'
                  : 'border-slate-300 dark:border-slate-700'
              }`}
            >
              <option value="">Choose a service...</option>
              {services.map((s) => (
                <option key={s.service_id} value={s.service_id}>
                  {s.service_id} — {s.name} ({formatPrice(s.price, currency)} · {s.duration_min} min)
                </option>
              ))}
            </select>
            {errors.serviceId && (
              <p id="service-error" role="alert" className="text-xs text-red-700 dark:text-red-400 mt-1.5">
                {errors.serviceId}
              </p>
            )}
          </div>

          {/* Date selection */}
          <div className="space-y-2.5">
            <label
              htmlFor="booking-date"
              className="block text-sm font-medium text-slate-800 dark:text-slate-200"
            >
              Appointment Date *
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {upcomingDates.map((d) => {
                const selected = values.bookingDate === d.iso;
                return (
                  <button
                    key={d.iso}
                    type="button"
                    onClick={() => updateField('bookingDate', d.iso)}
                    aria-pressed={selected}
                    className={`px-2 py-2 rounded-lg text-center border text-xs transition-colors cursor-pointer min-h-[52px] ${
                      selected
                        ? 'bg-blue-800 dark:bg-blue-600 text-white border-blue-800 dark:border-blue-600'
                        : 'bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:border-blue-700'
                    }`}
                  >
                    <div className="opacity-80">{d.dayName}</div>
                    <div className="font-mono tabular-nums font-semibold">{d.label}</div>
                  </button>
                );
              })}
            </div>
            <input
              id="booking-date"
              type="date"
              min={getTodayIsoDate()}
              value={values.bookingDate}
              onChange={(e) => updateField('bookingDate', e.target.value)}
              aria-invalid={Boolean(errors.bookingDate)}
              aria-describedby={errors.bookingDate ? 'date-error' : undefined}
              className={`w-full px-3.5 py-2.5 rounded-lg text-sm bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 border min-h-[44px] ${
                errors.bookingDate
                  ? 'border-red-600 dark:border-red-500'
                  : 'border-slate-300 dark:border-slate-700'
              }`}
            />
            {errors.bookingDate && (
              <p id="date-error" role="alert" className="text-xs text-red-700 dark:text-red-400">
                {errors.bookingDate}
              </p>
            )}
          </div>

          {/* Time slot selection */}
          <div className="space-y-2.5">
            <label
              htmlFor="booking-time"
              className="block text-sm font-medium text-slate-800 dark:text-slate-200"
            >
              Available Time Slot *
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {EXTRA_TIME_SLOTS.slice(0, 8).map((slot) => {
                const selected = values.bookingTime === slot;
                const isDefaultSlot = selectedService?.available_slot === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => updateField('bookingTime', slot)}
                    aria-pressed={selected}
                    className={`px-2 py-2.5 rounded-lg border text-xs font-mono tabular-nums font-medium transition-colors cursor-pointer min-h-[42px] whitespace-nowrap ${
                      selected
                        ? 'bg-blue-800 dark:bg-blue-600 text-white border-blue-800 dark:border-blue-600'
                        : isDefaultSlot
                          ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-900 dark:text-blue-200 border-blue-300 dark:border-blue-700 hover:bg-blue-100 dark:hover:bg-blue-900/60'
                          : 'bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:border-blue-700'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
            <select
              id="booking-time"
              value={values.bookingTime}
              onChange={(e) => updateField('bookingTime', e.target.value)}
              aria-invalid={Boolean(errors.bookingTime)}
              aria-describedby={errors.bookingTime ? 'time-error' : undefined}
              className={`w-full px-3.5 py-2.5 rounded-lg text-sm bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 border min-h-[44px] ${
                errors.bookingTime
                  ? 'border-red-600 dark:border-red-500'
                  : 'border-slate-300 dark:border-slate-700'
              }`}
            >
              <option value="">Select a time slot...</option>
              {EXTRA_TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                  {selectedService?.available_slot === slot ? ' (Default record slot)' : ''}
                </option>
              ))}
            </select>
            {errors.bookingTime && (
              <p id="time-error" role="alert" className="text-xs text-red-700 dark:text-red-400">
                {errors.bookingTime}
              </p>
            )}
          </div>

          <hr className="border-slate-200 dark:border-slate-800" />

          {/* Customer Information */}
          <div className="space-y-4">
            <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-50">
              Visitor Information
            </h2>

            <div>
              <label
                htmlFor="customer-name"
                className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
              >
                Full Name *
              </label>
              <input
                id="customer-name"
                type="text"
                autoComplete="name"
                value={values.customerName}
                onChange={(e) => updateField('customerName', e.target.value)}
                aria-invalid={Boolean(errors.customerName)}
                aria-describedby={errors.customerName ? 'name-error' : undefined}
                placeholder="Enter your full name"
                className={`w-full px-3.5 py-2.5 rounded-lg text-sm bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 border min-h-[44px] placeholder:text-slate-400 dark:placeholder:text-slate-500 ${
                  errors.customerName
                    ? 'border-red-600 dark:border-red-500'
                    : 'border-slate-300 dark:border-slate-700'
                }`}
              />
              {errors.customerName && (
                <p id="name-error" role="alert" className="text-xs text-red-700 dark:text-red-400 mt-1.5">
                  {errors.customerName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="customer-email"
                className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
              >
                Email Address *
              </label>
              <input
                id="customer-email"
                type="email"
                autoComplete="email"
                value={values.customerEmail}
                onChange={(e) => updateField('customerEmail', e.target.value)}
                aria-invalid={Boolean(errors.customerEmail)}
                aria-describedby={errors.customerEmail ? 'email-error' : undefined}
                placeholder="you@example.com"
                className={`w-full px-3.5 py-2.5 rounded-lg text-sm bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 border min-h-[44px] placeholder:text-slate-400 dark:placeholder:text-slate-500 ${
                  errors.customerEmail
                    ? 'border-red-600 dark:border-red-500'
                    : 'border-slate-300 dark:border-slate-700'
                }`}
              />
              {errors.customerEmail && (
                <p id="email-error" role="alert" className="text-xs text-red-700 dark:text-red-400 mt-1.5">
                  {errors.customerEmail}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="customer-phone"
                className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
              >
                Contact Number <span className="text-slate-500 font-normal">(optional)</span>
              </label>
              <input
                id="customer-phone"
                type="tel"
                autoComplete="tel"
                value={values.customerPhone}
                onChange={(e) => updateField('customerPhone', e.target.value)}
                aria-invalid={Boolean(errors.customerPhone)}
                aria-describedby={errors.customerPhone ? 'phone-error' : undefined}
                placeholder="+92 300 0000000"
                className={`w-full px-3.5 py-2.5 rounded-lg text-sm bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 border min-h-[44px] placeholder:text-slate-400 dark:placeholder:text-slate-500 ${
                  errors.customerPhone
                    ? 'border-red-600 dark:border-red-500'
                    : 'border-slate-300 dark:border-slate-700'
                }`}
              />
              {errors.customerPhone && (
                <p id="phone-error" role="alert" className="text-xs text-red-700 dark:text-red-400 mt-1.5">
                  {errors.customerPhone}
                </p>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors cursor-pointer min-h-[48px]"
          >
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>Confirm Simulated Booking</span>
          </button>
        </form>

        {/* Sticky Booking Summary */}
        <aside
          aria-label="Booking summary"
          className="lg:col-span-5 lg:sticky lg:top-24 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-7 space-y-5"
        >
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
            Booking Summary
          </h2>

          {selectedService ? (
            <dl className="space-y-4 text-sm">
              <div className="pb-4 border-b border-slate-200 dark:border-slate-800">
                <dt className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                  {selectedService.service_id} · {selectedService.category}
                </dt>
                <dd className="font-display text-base font-semibold text-slate-900 dark:text-slate-50 mt-1">
                  {selectedService.name}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4">
                <dt className="text-slate-600 dark:text-slate-400">Date</dt>
                <dd className="font-medium text-slate-900 dark:text-slate-100 text-right">
                  {values.bookingDate ? formatReadableDate(values.bookingDate) : 'Not selected'}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4">
                <dt className="text-slate-600 dark:text-slate-400">Time Slot</dt>
                <dd className="font-mono tabular-nums font-medium text-slate-900 dark:text-slate-100">
                  {values.bookingTime || 'Not selected'}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4">
                <dt className="text-slate-600 dark:text-slate-400">Duration</dt>
                <dd className="font-mono tabular-nums font-medium text-slate-900 dark:text-slate-100">
                  {formatDuration(selectedService.duration_min)}
                </dd>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-baseline justify-between gap-4">
                <dt className="font-medium text-slate-900 dark:text-slate-100">
                  Estimated Value ({currency === 'RAW' ? 'Source' : currency})
                </dt>
                <dd className="text-right">
                  <div className="font-mono tabular-nums text-2xl font-bold text-slate-900 dark:text-slate-50">
                    {formatPrice(selectedService.price, currency)}
                  </div>
                  {currency !== 'RAW' && (
                    <div className="font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400">
                      Source value: {selectedService.price}
                    </div>
                  )}
                </dd>
              </div>
            </dl>
          ) : (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Select a service from the form to review pricing and duration.
            </p>
          )}

          <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-blue-800 dark:text-blue-400" aria-hidden="true" />
            <span>
              Simulated workflow only. Submitting creates a local confirmation reference with no real payment, email dispatch, or external database storage.
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}
