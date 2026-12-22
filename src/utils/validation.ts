import type { BookingFormErrors, BookingFormValues, BookingRecord } from '../types';

const EMAIL_PATTERN = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/;
const PHONE_PATTERN = /^[+]?[(]?[0-9]{1,4}[)]?[-\\s./0-9]{5,18}$/;
const DATE_PATTERN = /^\\d{4}-\\d{2}-\\d{2}$/;
const TIME_PATTERN =
  /^(?:(?:0?[1-9]|1[0-2]):[0-5]\\d\\s?(?:AM|PM)|(?:[01]?\\d|2[0-3]):[0-5]\\d)$/i;

export function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Returns true only when a YYYY-MM-DD value represents a real calendar date. */
export function isValidIsoDate(value: string): boolean {
  if (!DATE_PATTERN.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

/** Accepts valid 12-hour (09:30 AM) and 24-hour (14:30) time labels. */
export function isValidTimeSlot(value: string): boolean {
  if (!TIME_PATTERN.test(value.trim())) return false;
  const match = value.trim().match(/^(\\d{1,2}):([0-5]\\d)\\s*(AM|PM)?$/i);
  if (!match) return false;
  const hours = Number(match[1]);
  return match[3] ? hours >= 1 && hours <= 12 : hours >= 0 && hours <= 23;
}

export function getUpcomingDates(count = 7): Array<{ iso: string; label: string; dayName: string }> {
  const dates: Array<{ iso: string; label: string; dayName: string }> = [];
  const start = new Date();
  start.setDate(start.getDate() + 1);

  for (let i = 0; i < count; i += 1) {
    const current = new Date(start);
    current.setDate(start.getDate() + i);
    const y = current.getFullYear();
    const m = String(current.getMonth() + 1).padStart(2, '0');
    const d = String(current.getDate()).padStart(2, '0');
    const iso = `${y}-${m}-${d}`;
    const dayName = current.toLocaleDateString('en-US', { weekday: 'short' });
    const label = current.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    dates.push({ iso, label, dayName });
  }
  return dates;
}

export function sanitizeText(value: string): string {
  return value.replace(/[<>]/g, '').trim();
}

export function validateBookingForm(values: BookingFormValues): BookingFormErrors {
  const errors: BookingFormErrors = {};
  const name = sanitizeText(values.customerName);
  const email = sanitizeText(values.customerEmail);
  const phone = sanitizeText(values.customerPhone);
  const date = values.bookingDate.trim();
  const time = values.bookingTime.trim();

  if (!name) {
    errors.customerName = 'Please enter your full name.';
  } else if (name.length < 2) {
    errors.customerName = 'Name must be at least 2 characters.';
  } else if (name.length > 80) {
    errors.customerName = 'Name must be 80 characters or fewer.';
  }

  if (!email) {
    errors.customerEmail = 'Please enter an email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.customerEmail = 'Enter a valid email address (for example, name@example.com).';
  }

  if (phone && !PHONE_PATTERN.test(phone)) {
    errors.customerPhone = 'Enter a valid phone number or leave this field blank.';
  }

  if (!values.serviceId.trim()) {
    errors.serviceId = 'Please select a service from the catalogue.';
  }

  if (!date) {
    errors.bookingDate = 'Please choose an appointment date.';
  } else if (!isValidIsoDate(date)) {
    errors.bookingDate = 'Enter a real calendar date in YYYY-MM-DD format.';
  } else if (date < getTodayIsoDate()) {
    errors.bookingDate = 'Please select today or a future date.';
  }

  if (!time) {
    errors.bookingTime = 'Please select an available time slot.';
  } else if (!isValidTimeSlot(time)) {
    errors.bookingTime = 'Enter a valid time (for example, 09:30 AM or 14:30).';
  }

  return errors;
}

export function hasValidationErrors(errors: BookingFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function generateBookingReference(sequenceSeed?: number): string {
  const year = new Date().getFullYear();
  const suffix =
    typeof sequenceSeed === 'number'
      ? String(1000 + (Math.abs(sequenceSeed) % 9000))
      : String(Math.floor(1000 + Math.random() * 9000));
  return `SWX-SIM-${year}-${suffix}`;
}

export function classifyBookings(bookings: BookingRecord[]): {
  upcoming: BookingRecord[];
  previous: BookingRecord[];
} {
  const today = getTodayIsoDate();
  const upcoming: BookingRecord[] = [];
  const previous: BookingRecord[] = [];

  bookings.forEach((booking) => {
    if (booking.status === 'Cancelled' || booking.status === 'Completed' || booking.bookingDate < today) {
      previous.push(booking);
    } else {
      upcoming.push(booking);
    }
  });

  upcoming.sort((a, b) => a.bookingDate.localeCompare(b.bookingDate) || a.bookingTime.localeCompare(b.bookingTime));
  previous.sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return { upcoming, previous };
}

export function formatReadableDate(isoDate: string): string {
  if (!isValidIsoDate(isoDate)) return isoDate;
  const [year, month, day] = isoDate.split('-').map(Number);
  const dateObj = new Date(year, month - 1, day);
  return dateObj.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
