import { useEffect, useMemo, useState } from 'react';
import {
  EMPTY_TEST_RECORDS,
  INVALID_TEST_RECORDS,
  PRACTICE_RECORDS,
} from './data/services';
import type {
  BookingFormValues,
  BookingRecord,
  CurrencyCode,
  DatasetScenario,
  PageRoute,
  ServiceRecord,
  ThemeMode,
} from './types';
import { processServiceDataset } from './utils/dataProcessor';
import {
  applyThemeMode,
  loadBookings,
  loadCurrency,
  loadThemeMode,
  saveBookings,
  saveCurrency,
  saveThemeMode,
} from './utils/storage';
import { generateBookingReference } from './utils/validation';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailsPage } from './pages/ServiceDetailsPage';
import { BookingPage } from './pages/BookingPage';
import { ConfirmationPage } from './pages/ConfirmationPage';
import { DashboardPage } from './pages/DashboardPage';
import { ValidationPage } from './pages/ValidationPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => loadThemeMode());
  const [currency, setCurrency] = useState<CurrencyCode>(() => loadCurrency());
  const [scenario, setScenario] = useState<DatasetScenario>('normal');
  const [selectedServiceId, setSelectedServiceId] = useState<string>('SRV-001');
  const [preferredBookingDate, setPreferredBookingDate] = useState<string | undefined>(
    undefined
  );
  const [bookings, setBookings] = useState<BookingRecord[]>(() => loadBookings());
  const [latestConfirmation, setLatestConfirmation] = useState<BookingRecord | null>(
    null
  );

  // Sync theme mode (supports Light, Dark, and System default)
  useEffect(() => {
    applyThemeMode(themeMode);
    saveThemeMode(themeMode);

    if (themeMode !== 'system' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => applyThemeMode('system');
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [themeMode]);

  useEffect(() => {
    saveCurrency(currency);
  }, [currency]);

  useEffect(() => {
    saveBookings(bookings);
  }, [bookings]);

  const dataset = useMemo(() => {
    if (scenario === 'empty') {
      return processServiceDataset(EMPTY_TEST_RECORDS, 'empty');
    }
    if (scenario === 'invalid') {
      return processServiceDataset(INVALID_TEST_RECORDS, 'invalid');
    }
    return processServiceDataset(PRACTICE_RECORDS, 'normal');
  }, [scenario]);

  const selectedService = useMemo(
    () =>
      dataset.validRecords.find((s) => s.service_id === selectedServiceId) ??
      dataset.validRecords[0] ??
      null,
    [dataset.validRecords, selectedServiceId]
  );

  const navigate = (page: PageRoute) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewDetails = (service: ServiceRecord) => {
    setSelectedServiceId(service.service_id);
    navigate('details');
  };

  const handleBookService = (service: ServiceRecord, preferredDate?: string) => {
    setSelectedServiceId(service.service_id);
    setPreferredBookingDate(preferredDate);
    navigate('booking');
  };

  const handleSubmitBooking = (
    values: BookingFormValues,
    service: ServiceRecord
  ) => {
    const newBooking: BookingRecord = {
      reference: generateBookingReference(),
      service_id: service.service_id,
      serviceName: service.name,
      category: service.category,
      duration_min: service.duration_min,
      price: service.price,
      customerName: values.customerName,
      customerEmail: values.customerEmail,
      customerPhone: values.customerPhone,
      bookingDate: values.bookingDate,
      bookingTime: values.bookingTime,
      status: 'Upcoming',
      createdAt: new Date().toISOString(),
      isSimulated: true,
    };

    setBookings((prev) => [newBooking, ...prev]);
    setLatestConfirmation(newBooking);
    navigate('confirmation');
  };

  const handleCancelBooking = (reference: string) => {
    setBookings((prev) =>
      prev.map((item) =>
        item.reference === reference ? { ...item, status: 'Cancelled' } : item
      )
    );
  };

  const handleRescheduleBooking = (
    reference: string,
    newDate: string,
    newTime: string
  ) => {
    setBookings((prev) =>
      prev.map((item) =>
        item.reference === reference
          ? {
              ...item,
              bookingDate: newDate,
              bookingTime: newTime,
              status: 'Upcoming',
            }
          : item
      )
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50 transition-colors">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-blue-800 focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Header
        currentPage={currentPage}
        onNavigate={navigate}
        themeMode={themeMode}
        onThemeChange={setThemeMode}
        currency={currency}
        onCurrencyChange={setCurrency}
      />

      <main id="main-content" className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            services={dataset.validRecords}
            currency={currency}
            onCurrencyChange={setCurrency}
            themeMode={themeMode}
            onThemeChange={setThemeMode}
            onNavigate={navigate}
            onViewDetails={handleViewDetails}
            onBookService={(service) => handleBookService(service)}
          />
        )}

        {currentPage === 'services' && (
          <ServicesPage
            dataset={dataset}
            scenario={scenario}
            currency={currency}
            onCurrencyChange={setCurrency}
            themeMode={themeMode}
            onThemeChange={setThemeMode}
            onViewDetails={handleViewDetails}
            onBookService={(service) => handleBookService(service)}
            onNavigate={navigate}
            onScenarioChange={setScenario}
          />
        )}

        {currentPage === 'details' && (
          <ServiceDetailsPage
            service={selectedService}
            currency={currency}
            onCurrencyChange={setCurrency}
            themeMode={themeMode}
            onThemeChange={setThemeMode}
            onBack={() => navigate('services')}
            onContinueToBooking={handleBookService}
          />
        )}

        {currentPage === 'booking' && (
          <BookingPage
            services={dataset.validRecords}
            initialServiceId={selectedService?.service_id}
            initialDate={preferredBookingDate}
            currency={currency}
            onCurrencyChange={setCurrency}
            themeMode={themeMode}
            onThemeChange={setThemeMode}
            onBack={() => navigate('services')}
            onSubmitBooking={handleSubmitBooking}
          />
        )}

        {currentPage === 'confirmation' && (
          <ConfirmationPage
            booking={latestConfirmation}
            currency={currency}
            onNavigate={navigate}
          />
        )}

        {currentPage === 'dashboard' && (
          <DashboardPage
            bookings={bookings}
            currency={currency}
            onCurrencyChange={setCurrency}
            themeMode={themeMode}
            onThemeChange={setThemeMode}
            onCancelBooking={handleCancelBooking}
            onRescheduleBooking={handleRescheduleBooking}
            onNavigate={navigate}
          />
        )}

        {currentPage === 'validation' && (
          <ValidationPage
            dataset={dataset}
            scenario={scenario}
            themeMode={themeMode}
            onThemeChange={setThemeMode}
            onScenarioChange={setScenario}
            onNavigate={navigate}
          />
        )}
      </main>

      <Footer
        onNavigate={navigate}
        themeMode={themeMode}
        onThemeChange={setThemeMode}
        currency={currency}
        onCurrencyChange={setCurrency}
      />
    </div>
  );
}
