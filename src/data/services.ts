import type { RawServiceRecord, ServiceCategory } from '../types';

export const HERO_IMAGE =
  '/src/assets/images/hero_service_studio_1797920791484.jpg';

export const CATEGORY_IMAGES: Record<ServiceCategory, string> = {
  'Web & Frontend': '/src/assets/images/service_web_dev_1797920789678.jpg',
  'UI/UX Design': '/src/assets/images/service_ui_design_1797920791475.jpg',
  'Cloud & Systems': '/src/assets/images/service_cloud_infra_1797920790626.jpg',
  'QA & Validation': '/src/assets/images/service_qa_audit_1797920791961.jpg',
  'Advisory & Strategy': '/src/assets/images/service_advisory_1797920792354.jpg',
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'Web & Frontend',
  'UI/UX Design',
  'Cloud & Systems',
  'QA & Validation',
  'Advisory & Strategy',
];

/**
 * Authoritative synthetic practice dataset (24 records, 5 exact fields).
 * Preserves raw numeric price values without inventing a currency unit.
 */
export const PRACTICE_RECORDS: RawServiceRecord[] = [
  { service_id: 'SRV-001', name: 'Responsive Landing Page Build', duration_min: 90, price: 240, available_slot: '09:00 AM' },
  { service_id: 'SRV-002', name: 'Frontend Performance Review', duration_min: 60, price: 165, available_slot: '10:30 AM' },
  { service_id: 'SRV-003', name: 'Design System Token Setup', duration_min: 120, price: 320, available_slot: '01:00 PM' },
  { service_id: 'SRV-004', name: 'UX Navigation & Flow Audit', duration_min: 75, price: 195, available_slot: '11:00 AM' },
  { service_id: 'SRV-005', name: 'Accessibility WCAG 2.2 Check', duration_min: 90, price: 250, available_slot: '02:30 PM' },
  { service_id: 'SRV-006', name: 'API Integration Architecture', duration_min: 120, price: 360, available_slot: '03:00 PM' },
  { service_id: 'SRV-007', name: 'Cloud Deployment Checklist', duration_min: 60, price: 180, available_slot: '09:30 AM' },
  { service_id: 'SRV-008', name: 'Form Validation QA Session', duration_min: 45, price: 120, available_slot: '10:00 AM' },
  { service_id: 'SRV-009', name: 'Cross-Browser Layout Testing', duration_min: 60, price: 150, available_slot: '04:00 PM' },
  { service_id: 'SRV-010', name: 'Component Library Refactor', duration_min: 150, price: 410, available_slot: '01:30 PM' },
  { service_id: 'SRV-011', name: 'Mobile Breakpoint Refinement', duration_min: 75, price: 190, available_slot: '11:30 AM' },
  { service_id: 'SRV-012', name: 'Interactive Prototype Review', duration_min: 60, price: 170, available_slot: '02:00 PM' },
  { service_id: 'SRV-013', name: 'Wireframe Structure Workshop', duration_min: 90, price: 230, available_slot: '09:00 AM' },
  { service_id: 'SRV-014', name: 'Typography & Contrast Review', duration_min: 45, price: 115, available_slot: '03:30 PM' },
  { service_id: 'SRV-015', name: 'Static Site Security Hygiene', duration_min: 90, price: 275, available_slot: '10:30 AM' },
  { service_id: 'SRV-016', name: 'Database Schema Planning', duration_min: 120, price: 340, available_slot: '01:00 PM' },
  { service_id: 'SRV-017', name: 'CI/CD Pipeline Assessment', duration_min: 90, price: 295, available_slot: '04:30 PM' },
  { service_id: 'SRV-018', name: 'Automated Regression Plan', duration_min: 75, price: 210, available_slot: '11:00 AM' },
  { service_id: 'SRV-019', name: 'Data Quality Rules Review', duration_min: 60, price: 160, available_slot: '09:30 AM' },
  { service_id: 'SRV-020', name: 'Release Readiness Inspection', duration_min: 90, price: 260, available_slot: '02:30 PM' },
  { service_id: 'SRV-021', name: 'Technical Discovery Session', duration_min: 60, price: 185, available_slot: '10:00 AM' },
  { service_id: 'SRV-022', name: 'Architecture Decision Review', duration_min: 120, price: 380, available_slot: '01:30 PM' },
  { service_id: 'SRV-023', name: 'Documentation Standards Setup', duration_min: 60, price: 145, available_slot: '03:00 PM' },
  { service_id: 'SRV-024', name: 'Project Scope & Roadmap Brief', duration_min: 45, price: 135, available_slot: '04:00 PM' },
];

/**
 * Controlled invalid test dataset used for Validation Scenario 03.
 * Demonstrates that invalid records are flagged and rejected while valid
 * practice records remain accessible.
 */
export const INVALID_TEST_RECORDS: RawServiceRecord[] = [
  ...PRACTICE_RECORDS.slice(0, 6),
  { service_id: 'SRV-ERR-01', name: 'Negative Duration Test Record', duration_min: -45, price: 150, available_slot: '10:00 AM' },
  { service_id: 'SRV-002', name: 'Duplicate ID Test Record', duration_min: 60, price: 165, available_slot: '11:00 AM' },
  { service_id: 'SRV-ERR-02', name: 'Invalid Price Format Record', duration_min: 60, price: 'abc', available_slot: '02:00 PM' },
  { service_id: 'SRV-ERR-03', name: 'Missing Slot Test Record', duration_min: 90, price: 220, available_slot: '' },
  { service_id: 'SRV-ERR-04', name: '', duration_min: 60, price: 140, available_slot: '03:30 PM' },
];

export const EMPTY_TEST_RECORDS: RawServiceRecord[] = [];

export const SERVICE_METADATA: Record<
  string,
  { category: ServiceCategory; summary: string }
> = {
  'SRV-001': {
    category: 'Web & Frontend',
    summary: 'Synthetic practice entry representing structured responsive layout implementation across desktop, tablet, and mobile viewports.',
  },
  'SRV-002': {
    category: 'Web & Frontend',
    summary: 'Synthetic practice entry covering asset loading order, layout stability, and rendering responsiveness checks.',
  },
  'SRV-003': {
    category: 'UI/UX Design',
    summary: 'Synthetic practice entry representing reusable color, spacing, and typography variable organization.',
  },
  'SRV-004': {
    category: 'UI/UX Design',
    summary: 'Synthetic practice entry focused on navigation clarity, information hierarchy, and task flow review.',
  },
  'SRV-005': {
    category: 'QA & Validation',
    summary: 'Synthetic practice entry covering semantic HTML, keyboard focus order, labels, and contrast verification.',
  },
  'SRV-006': {
    category: 'Cloud & Systems',
    summary: 'Synthetic practice entry covering interface contract planning and clean separation between data and presentation.',
  },
  'SRV-007': {
    category: 'Cloud & Systems',
    summary: 'Synthetic practice entry reviewing environment configuration, build verification, and static deployment hygiene.',
  },
  'SRV-008': {
    category: 'QA & Validation',
    summary: 'Synthetic practice entry covering required fields, input constraints, and clear error messaging checks.',
  },
  'SRV-009': {
    category: 'QA & Validation',
    summary: 'Synthetic practice entry testing responsive grid alignment and control usability across standard viewport widths.',
  },
  'SRV-010': {
    category: 'Web & Frontend',
    summary: 'Synthetic practice entry representing modular UI component decomposition and consistent state props.',
  },
  'SRV-011': {
    category: 'Web & Frontend',
    summary: 'Synthetic practice entry adjusting spacing, touch target sizing, and overflow prevention on small screens.',
  },
  'SRV-012': {
    category: 'UI/UX Design',
    summary: 'Synthetic practice entry reviewing interactive user journeys, state transitions, and feedback clarity.',
  },
  'SRV-013': {
    category: 'UI/UX Design',
    summary: 'Synthetic practice entry outlining page sections, content grouping, and primary call-to-action placement.',
  },
  'SRV-014': {
    category: 'UI/UX Design',
    summary: 'Synthetic practice entry evaluating type hierarchy, readable line lengths, and light/dark contrast ratios.',
  },
  'SRV-015': {
    category: 'Cloud & Systems',
    summary: 'Synthetic practice entry inspecting client-side security hygiene, safe rendering, and absence of exposed secrets.',
  },
  'SRV-016': {
    category: 'Cloud & Systems',
    summary: 'Synthetic practice entry structuring normalized entity fields, constraints, and validation rules.',
  },
  'SRV-017': {
    category: 'Cloud & Systems',
    summary: 'Synthetic practice entry reviewing automated build, lint, and test verification steps prior to release.',
  },
  'SRV-018': {
    category: 'QA & Validation',
    summary: 'Synthetic practice entry designing repeatable test cases for normal, empty, and invalid data scenarios.',
  },
  'SRV-019': {
    category: 'QA & Validation',
    summary: 'Synthetic practice entry verifying field types, duplicate identifiers, and missing value detection rules.',
  },
  'SRV-020': {
    category: 'QA & Validation',
    summary: 'Synthetic practice entry validating checklist completion, documentation accuracy, and final QA evidence.',
  },
  'SRV-021': {
    category: 'Advisory & Strategy',
    summary: 'Synthetic practice entry framing scope boundaries, user requirements, and delivery milestones.',
  },
  'SRV-022': {
    category: 'Advisory & Strategy',
    summary: 'Synthetic practice entry documenting frontend stack selection, trade-offs, and maintainable architecture choices.',
  },
  'SRV-023': {
    category: 'Advisory & Strategy',
    summary: 'Synthetic practice entry preparing README, assumptions, limitations, and reproducible setup documentation.',
  },
  'SRV-024': {
    category: 'Advisory & Strategy',
    summary: 'Synthetic practice entry organizing task breakdowns, acceptance criteria, and validation planning.',
  },
};

export const EXTRA_TIME_SLOTS: string[] = [
  '09:00 AM',
  '09:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '01:00 PM',
  '01:30 PM',
  '02:00 PM',
  '02:30 PM',
  '03:00 PM',
  '03:30 PM',
  '04:00 PM',
  '04:30 PM',
];
