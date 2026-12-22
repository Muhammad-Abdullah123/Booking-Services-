export type ServiceCategory =
  | 'Web & Frontend'
  | 'UI/UX Design'
  | 'Cloud & Systems'
  | 'QA & Validation'
  | 'Advisory & Strategy';

export type CurrencyCode = 'RAW' | 'USD' | 'EUR' | 'PKR';

export type ThemeMode = 'system' | 'light' | 'dark';

export type DatasetScenario = 'normal' | 'empty' | 'invalid';

export type SortOption =
  | 'id-asc'
  | 'price-asc'
  | 'price-desc'
  | 'duration-asc'
  | 'duration-desc'
  | 'name-asc';

export type BookingStatus = 'Upcoming' | 'Completed' | 'Cancelled';

export type PageRoute =
  | 'home'
  | 'services'
  | 'details'
  | 'booking'
  | 'confirmation'
  | 'dashboard'
  | 'validation';

/**
 * Exact five-field schema required by the SWYNEX Task 01 data dictionary.
 * Values are synthetic practice records.
 */
export interface RawServiceRecord {
  service_id: unknown;
  name: unknown;
  duration_min: unknown;
  price: unknown;
  available_slot: unknown;
}

export interface ServiceRecord {
  service_id: string;
  name: string;
  duration_min: number;
  price: number;
  available_slot: string;
  category: ServiceCategory;
  image: string;
  summary: string;
  isSynthetic: true;
}

export interface ValidationIssue {
  rowIndex: number;
  service_id: string;
  field: keyof RawServiceRecord | 'record';
  severity: 'error' | 'warning';
  code: string;
  message: string;
  rawValue: string;
}

export interface ProcessedDataset {
  scenario: DatasetScenario;
  totalReceived: number;
  validRecords: ServiceRecord[];
  rejectedRecords: Array<{
    rowIndex: number;
    raw: RawServiceRecord;
    issues: ValidationIssue[];
  }>;
  issues: ValidationIssue[];
  processedAt: string;
}

export interface BookingRecord {
  reference: string;
  service_id: string;
  serviceName: string;
  category: ServiceCategory;
  duration_min: number;
  price: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  bookingDate: string; // YYYY-MM-DD
  bookingTime: string; // HH:MM (24h or AM/PM formatted label)
  status: BookingStatus;
  createdAt: string;
  isSimulated: true;
}

export interface BookingFormValues {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  serviceId: string;
  bookingDate: string;
  bookingTime: string;
}

export interface BookingFormErrors {
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  serviceId?: string;
  bookingDate?: string;
  bookingTime?: string;
}

export interface FilterCriteria {
  search: string;
  category: string;
  slot: string;
  maxPrice: number | null;
  sortBy: SortOption;
}
