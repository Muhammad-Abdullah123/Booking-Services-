import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { EXTRA_TIME_SLOTS } from '../data/services';
import type { BookingRecord } from '../types';
import { formatReadableDate, getTodayIsoDate, isValidIsoDate, isValidTimeSlot } from '../utils/validation';

interface CancelDialogProps {
  booking: BookingRecord | null;
  onClose: () => void;
  onConfirm: (reference: string) => void;
}

export function CancelBookingDialog({
  booking,
  onClose,
  onConfirm,
}: CancelDialogProps) {
  useEffect(() => {
    if (!booking) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [booking, onClose]);

  if (!booking) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cancel-dialog-title"
    >
      <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-xl space-y-5">
        <div className="flex items-start justify-between gap-4">
          <h2
            id="cancel-dialog-title"
            className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50"
          >
            Cancel Simulated Booking
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cancel dialog"
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          Are you sure you want to mark{' '}
          <strong className="text-slate-900 dark:text-slate-100 font-semibold">
            {booking.serviceName}
          </strong>{' '}
          ({booking.reference}) scheduled for{' '}
          {formatReadableDate(booking.bookingDate)} at {booking.bookingTime} as
          cancelled?
        </p>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer min-h-[42px]"
          >
            Keep Booking
          </button>
          <button
            type="button"
            onClick={() => onConfirm(booking.reference)}
            className="px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-red-700 hover:bg-red-800 dark:bg-red-600 dark:hover:bg-red-500 transition-colors cursor-pointer min-h-[42px]"
          >
            Confirm Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

interface RescheduleDialogProps {
  booking: BookingRecord | null;
  onClose: () => void;
  onConfirm: (reference: string, newDate: string, newTime: string) => void;
}

export function RescheduleBookingDialog({
  booking,
  onClose,
  onConfirm,
}: RescheduleDialogProps) {
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (booking) {
      setNewDate(booking.bookingDate);
      setNewTime(booking.bookingTime);
      setError('');
    }
  }, [booking]);

  useEffect(() => {
    if (!booking) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [booking, onClose]);

  if (!booking) return null;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!isValidIsoDate(newDate)) {
      setError('Please choose a valid calendar date.');
      return;
    }
    if (newDate < getTodayIsoDate()) {
      setError('Please choose today or a future date.');
      return;
    }
    if (!isValidTimeSlot(newTime)) {
      setError('Please choose a valid time slot.');
      return;
    }
    onConfirm(booking.reference, newDate, newTime);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reschedule-dialog-title"
    >
      <form
        onSubmit={handleSubmit}
        noValidate
        className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-xl space-y-5"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="reschedule-dialog-title"
              className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50"
            >
              Reschedule Booking
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {booking.serviceName} ·{' '}
              <span className="font-mono">{booking.reference}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reschedule dialog"
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label
              htmlFor="reschedule-date"
              className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
            >
              New Date
            </label>
            <input
              id="reschedule-date"
              type="date"
              min={getTodayIsoDate()}
              value={newDate}
              onChange={(e) => {
                setNewDate(e.target.value);
                setError('');
              }}
              className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 min-h-[44px]"
            />
          </div>

          <div>
            <label
              htmlFor="reschedule-time"
              className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
            >
              New Time Slot
            </label>
            <select
              id="reschedule-time"
              value={newTime}
              onChange={(e) => {
                setNewTime(e.target.value);
                setError('');
              }}
              className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 min-h-[44px]"
            >
              {EXTRA_TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <p role="alert" className="text-sm text-red-700 dark:text-red-400">
              {error}
            </p>
          )}
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer min-h-[42px]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors cursor-pointer min-h-[42px]"
          >
            Save New Slot
          </button>
        </div>
      </form>
    </div>
  );
}
