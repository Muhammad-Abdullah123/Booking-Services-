import { CATEGORY_IMAGES, SERVICE_METADATA } from '../data/services';
import type {
  DatasetScenario,
  FilterCriteria,
  ProcessedDataset,
  RawServiceRecord,
  ServiceRecord,
  ValidationIssue,
} from '../types';

const SLOT_PATTERN = /^(0?[1-9]|1[0-2]):[0-5][0-9]\\s?(AM|PM)$|^([01]?[0-9]|2[0-3]):[0-5][0-9]$/i;

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function parseStrictNumber(value: unknown): number | null {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : null;
  }
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value.trim());
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

export function processServiceDataset(
  rawRecords: RawServiceRecord[],
  scenario: DatasetScenario = 'normal'
): ProcessedDataset {
  const validRecords: ServiceRecord[] = [];
  const rejectedRecords: ProcessedDataset['rejectedRecords'] = [];
  const allIssues: ValidationIssue[] = [];
  const seenIds = new Set<string>();

  if (!Array.isArray(rawRecords) || rawRecords.length === 0) {
    allIssues.push({
      rowIndex: 0,
      service_id: '—',
      field: 'record',
      severity: 'warning',
      code: 'EMPTY_DATASET',
      message: 'Dataset contains 0 service records. No synthetic fallback services were fabricated.',
      rawValue: '[]',
    });
    return {
      scenario,
      totalReceived: 0,
      validRecords: [],
      rejectedRecords: [],
      issues: allIssues,
      processedAt: new Date().toISOString(),
    };
  }

  rawRecords.forEach((raw, index) => {
    const rowNumber = index + 1;
    const rowIssues: ValidationIssue[] = [];
    const idStr = isNonEmptyString(raw?.service_id) ? raw.service_id.trim() : '';

    if (!idStr) {
      rowIssues.push({
        rowIndex: rowNumber,
        service_id: '(missing)',
        field: 'service_id',
        severity: 'error',
        code: 'MISSING_ID',
        message: 'service_id is required and must be a non-empty string.',
        rawValue: String(raw?.service_id ?? ''),
      });
    } else if (seenIds.has(idStr)) {
      rowIssues.push({
        rowIndex: rowNumber,
        service_id: idStr,
        field: 'service_id',
        severity: 'error',
        code: 'DUPLICATE_ID',
        message: `Duplicate service_id "${idStr}" rejected to preserve unique record identity.`,
        rawValue: idStr,
      });
    }

    const nameStr = isNonEmptyString(raw?.name) ? raw.name.trim() : '';
    if (!nameStr) {
      rowIssues.push({
        rowIndex: rowNumber,
        service_id: idStr || '(missing)',
        field: 'name',
        severity: 'error',
        code: 'MISSING_NAME',
        message: 'name is required and must be a non-empty string.',
        rawValue: String(raw?.name ?? ''),
      });
    }

    const durationNum = parseStrictNumber(raw?.duration_min);
    if (durationNum === null) {
      rowIssues.push({
        rowIndex: rowNumber,
        service_id: idStr || '(missing)',
        field: 'duration_min',
        severity: 'error',
        code: 'INVALID_DURATION_TYPE',
        message: 'duration_min must be a valid finite number.',
        rawValue: String(raw?.duration_min ?? ''),
      });
    } else if (durationNum <= 0 || !Number.isInteger(durationNum)) {
      rowIssues.push({
        rowIndex: rowNumber,
        service_id: idStr || '(missing)',
        field: 'duration_min',
        severity: 'error',
        code: 'INVALID_DURATION_RANGE',
        message: 'duration_min must be a positive whole number of minutes.',
        rawValue: String(raw?.duration_min ?? ''),
      });
    }

    const priceNum = parseStrictNumber(raw?.price);
    if (priceNum === null) {
      rowIssues.push({
        rowIndex: rowNumber,
        service_id: idStr || '(missing)',
        field: 'price',
        severity: 'error',
        code: 'INVALID_PRICE_TYPE',
        message: 'price must be a valid numeric value without currency symbols.',
        rawValue: String(raw?.price ?? ''),
      });
    } else if (priceNum < 0) {
      rowIssues.push({
        rowIndex: rowNumber,
        service_id: idStr || '(missing)',
        field: 'price',
        severity: 'error',
        code: 'NEGATIVE_PRICE',
        message: 'price cannot be negative.',
        rawValue: String(raw?.price ?? ''),
      });
    }

    const slotStr = isNonEmptyString(raw?.available_slot)
      ? raw.available_slot.trim()
      : '';
    if (!slotStr) {
      rowIssues.push({
        rowIndex: rowNumber,
        service_id: idStr || '(missing)',
        field: 'available_slot',
        severity: 'error',
        code: 'MISSING_SLOT',
        message: 'available_slot is required and cannot be blank.',
        rawValue: String(raw?.available_slot ?? ''),
      });
    } else if (!SLOT_PATTERN.test(slotStr)) {
      rowIssues.push({
        rowIndex: rowNumber,
        service_id: idStr || '(missing)',
        field: 'available_slot',
        severity: 'error',
        code: 'INVALID_SLOT_FORMAT',
        message: 'available_slot must match a valid time format (e.g., 09:30 AM or 14:30).',
        rawValue: slotStr,
      });
    }

    if (rowIssues.length > 0) {
      rejectedRecords.push({
        rowIndex: rowNumber,
        raw,
        issues: rowIssues,
      });
      allIssues.push(...rowIssues);
      return;
    }

    seenIds.add(idStr);
    const meta = SERVICE_METADATA[idStr] ?? {
      category: 'Advisory & Strategy' as const,
      summary: 'Synthetic practice service record supplied for demonstration.',
    };

    validRecords.push({
      service_id: idStr,
      name: nameStr,
      duration_min: durationNum!,
      price: priceNum!,
      available_slot: slotStr,
      category: meta.category,
      image: CATEGORY_IMAGES[meta.category],
      summary: meta.summary,
      isSynthetic: true,
    });
  });

  return {
    scenario,
    totalReceived: rawRecords.length,
    validRecords,
    rejectedRecords,
    issues: allIssues,
    processedAt: new Date().toISOString(),
  };
}

function getSlotMinutes(slot: string): number {
  const match = slot.trim().match(/^(\\d{1,2}):(\\d{2})\\s*(AM|PM)?$/i);
  if (!match) return Number.MAX_SAFE_INTEGER;
  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const meridiem = match[3]?.toUpperCase();
  if (minutes > 59) return Number.MAX_SAFE_INTEGER;
  if (meridiem) {
    if (hours < 1 || hours > 12) return Number.MAX_SAFE_INTEGER;
    if (meridiem === 'PM' && hours !== 12) hours += 12;
    if (meridiem === 'AM' && hours === 12) hours = 0;
  } else if (hours < 0 || hours > 23) {
    return Number.MAX_SAFE_INTEGER;
  }
  return hours * 60 + minutes;
}

export function filterAndSortServices(
  services: ServiceRecord[],
  criteria: FilterCriteria
): ServiceRecord[] {
  const query = criteria.search.trim().toLowerCase();

  const filtered = services.filter((service) => {
    if (query) {
      const matchesName = service.name.toLowerCase().includes(query);
      const matchesId = service.service_id.toLowerCase().includes(query);
      const matchesCategory = service.category.toLowerCase().includes(query);
      if (!matchesName && !matchesId && !matchesCategory) {
        return false;
      }
    }

    if (criteria.category && criteria.category !== 'ALL') {
      if (service.category !== criteria.category) {
        return false;
      }
    }

    if (criteria.slot && criteria.slot !== 'ALL') {
      if (service.available_slot !== criteria.slot) {
        return false;
      }
    }

    if (criteria.maxPrice !== null && Number.isFinite(criteria.maxPrice)) {
      if (service.price > criteria.maxPrice) {
        return false;
      }
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    switch (criteria.sortBy) {
      case 'price-asc':
        return a.price - b.price || a.service_id.localeCompare(b.service_id);
      case 'price-desc':
        return b.price - a.price || a.service_id.localeCompare(b.service_id);
      case 'duration-asc':
        return a.duration_min - b.duration_min || a.service_id.localeCompare(b.service_id);
      case 'duration-desc':
        return b.duration_min - a.duration_min || a.service_id.localeCompare(b.service_id);
      case 'name-asc':
        return a.name.localeCompare(b.name);
      case 'id-asc':
      default:
        return a.service_id.localeCompare(b.service_id);
    }
  });
}

export function getUniqueSlots(services: ServiceRecord[]): string[] {
  const unique = Array.from(new Set(services.map((s) => s.available_slot)));
  return unique.sort((a, b) => getSlotMinutes(a) - getSlotMinutes(b) || a.localeCompare(b));
}
