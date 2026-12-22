import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EMPTY_TEST_RECORDS,
  INVALID_TEST_RECORDS,
  PRACTICE_RECORDS,
} from '../data/services';
import { formatDuration, formatPrice } from './currency';
import { filterAndSortServices, getUniqueSlots, processServiceDataset } from './dataProcessor';
import {
  classifyBookings,
  getTodayIsoDate,
  hasValidationErrors,
  isValidIsoDate,
  isValidTimeSlot,
  validateBookingForm,
} from './validation';
import type { BookingRecord } from '../types';

test('Test 01 — Normal dataset validates all 24 synthetic records cleanly', () => {
  const result = processServiceDataset(PRACTICE_RECORDS, 'normal');
  assert.equal(result.totalReceived, 24);
  assert.equal(result.validRecords.length, 24);
  assert.equal(result.rejectedRecords.length, 0);
  assert.equal(result.issues.length, 0);
  assert.equal(result.validRecords[0].service_id, 'SRV-001');
  assert.equal(result.validRecords[23].service_id, 'SRV-024');
});

test('Test 02 — Empty dataset returns 0 records and warning without fabricating data', () => {
  const result = processServiceDataset(EMPTY_TEST_RECORDS, 'empty');
  assert.equal(result.totalReceived, 0);
  assert.equal(result.validRecords.length, 0);
  assert.equal(result.rejectedRecords.length, 0);
  assert.equal(result.issues.length, 1);
  assert.equal(result.issues[0].code, 'EMPTY_DATASET');
});

test('Test 03 — Invalid dataset rejects malformed records while keeping valid ones', () => {
  const result = processServiceDataset(INVALID_TEST_RECORDS, 'invalid');
  assert.equal(result.totalReceived, 11);
  assert.equal(result.validRecords.length, 6);
  assert.equal(result.rejectedRecords.length, 5);
  const codes = result.issues.map((i) => i.code);
  assert.ok(codes.includes('INVALID_DURATION_RANGE'));
  assert.ok(codes.includes('DUPLICATE_ID'));
  assert.ok(codes.includes('INVALID_PRICE_TYPE'));
  assert.ok(codes.includes('MISSING_SLOT'));
  assert.ok(codes.includes('MISSING_NAME'));
});

test('Search, filter, and sort functions work accurately', () => {
  const { validRecords } = processServiceDataset(PRACTICE_RECORDS, 'normal');

  const byId = filterAndSortServices(validRecords, {
    search: 'SRV-004',
    category: 'ALL',
    slot: 'ALL',
    maxPrice: null,
    sortBy: 'id-asc',
  });
  assert.equal(byId.length, 1);
  assert.equal(byId[0].name, 'UX Navigation & Flow Audit');

  const sortedByPriceAsc = filterAndSortServices(validRecords, {
    search: '',
    category: 'ALL',
    slot: 'ALL',
    maxPrice: null,
    sortBy: 'price-asc',
  });
  assert.ok(sortedByPriceAsc[0].price <= sortedByPriceAsc[1].price);
  assert.equal(sortedByPriceAsc[0].price, 115);

  const emptySearch = filterAndSortServices(validRecords, {
    search: 'nonexistent-xyz-service',
    category: 'ALL',
    slot: 'ALL',
    maxPrice: null,
    sortBy: 'id-asc',
  });
  assert.equal(emptySearch.length, 0);

  const slots = getUniqueSlots(validRecords);
  assert.ok(slots.length > 0);
  assert.equal(slots[0], '09:00 AM');

  const mixedFormatSlots = validRecords.slice(0, 3).map((service, index) => ({
    ...service,
    available_slot: ['13:00', '09:00', '12:00'][index],
  }));
  assert.deepEqual(getUniqueSlots(mixedFormatSlots), ['09:00', '12:00', '13:00']);
});

test('Currency formatting handles RAW, USD, EUR, and PKR accurately', () => {
  assert.equal(formatPrice(200, 'RAW'), '200');
  assert.equal(formatPrice(200, 'USD'), '$200.00');
  assert.equal(formatPrice(200, 'EUR'), '€184.00');
  assert.equal(formatPrice(200, 'PKR'), 'PKR 55,600');
  assert.equal(formatDuration(90), '1h 30m (90 min)');
  assert.equal(formatDuration(45), '45 min');
  assert.equal(formatDuration(-10), 'Invalid');
});

test('Booking date and time helpers reject impossible values and accept leap days', () => {
  assert.equal(isValidIsoDate('2028-02-29'), true);
  assert.equal(isValidIsoDate('2027-02-29'), false);
  assert.equal(isValidIsoDate('2026-02-31'), false);
  assert.equal(isValidIsoDate('2026-13-01'), false);
  assert.equal(isValidTimeSlot('09:30 AM'), true);
  assert.equal(isValidTimeSlot('14:30'), true);
  assert.equal(isValidTimeSlot('00:30'), true);
  assert.equal(isValidTimeSlot('13:30 PM'), false);
  assert.equal(isValidTimeSlot('25:75'), false);
  assert.equal(isValidTimeSlot('not-a-time'), false);
});

test('Booking form validation catches missing fields, invalid email, and bad phone', () => {
  const emptyErrors = validateBookingForm({
    customerName: '',
    customerEmail: 'bad-email',
    customerPhone: 'abc',
    serviceId: '',
    bookingDate: '',
    bookingTime: '',
  });
  assert.equal(hasValidationErrors(emptyErrors), true);
  assert.ok(emptyErrors.customerName);
  assert.ok(emptyErrors.customerEmail);
  assert.ok(emptyErrors.customerPhone);
  assert.ok(emptyErrors.serviceId);
  assert.ok(emptyErrors.bookingDate);
  assert.ok(emptyErrors.bookingTime);

  const validErrors = validateBookingForm({
    customerName: 'Amina Tariq',
    customerEmail: 'amina@example.com',
    customerPhone: '+92 300 1234567',
    serviceId: 'SRV-001',
    bookingDate: getTodayIsoDate(),
    bookingTime: '09:00 AM',
  });
  assert.equal(hasValidationErrors(validErrors), false);

  const impossibleDateErrors = validateBookingForm({
    customerName: 'Amina Tariq',
    customerEmail: 'amina@example.com',
    customerPhone: '',
    serviceId: 'SRV-001',
    bookingDate: '2026-02-31',
    bookingTime: '09:00 AM',
  });
  assert.ok(impossibleDateErrors.bookingDate);

  const invalidTimeErrors = validateBookingForm({
    customerName: 'Amina Tariq',
    customerEmail: 'amina@example.com',
    customerPhone: '',
    serviceId: 'SRV-001',
    bookingDate: getTodayIsoDate(),
    bookingTime: '25:75',
  });
  assert.ok(invalidTimeErrors.bookingTime);
});

test('classifyBookings separates upcoming and previous/cancelled bookings', () => {
  const today = getTodayIsoDate();
  const sample: BookingRecord[] = [
    {
      reference: 'A',
      service_id: 'SRV-001',
      serviceName: 'Service A',
      category: 'Web & Frontend',
      duration_min: 60,
      price: 100,
      customerName: 'Test User',
      customerEmail: 'test@example.com',
      customerPhone: '',
      bookingDate: today,
      bookingTime: '10:00 AM',
      status: 'Upcoming',
      createdAt: new Date().toISOString(),
      isSimulated: true,
    },
    {
      reference: 'B',
      service_id: 'SRV-002',
      serviceName: 'Service B',
      category: 'UI/UX Design',
      duration_min: 60,
      price: 120,
      customerName: 'Test User',
      customerEmail: 'test@example.com',
      customerPhone: '',
      bookingDate: today,
      bookingTime: '11:00 AM',
      status: 'Cancelled',
      createdAt: new Date().toISOString(),
      isSimulated: true,
    },
  ];

  const grouped = classifyBookings(sample);
  assert.equal(grouped.upcoming.length, 1);
  assert.equal(grouped.upcoming[0].reference, 'A');
  assert.equal(grouped.previous.length, 1);
  assert.equal(grouped.previous[0].reference, 'B');
});
