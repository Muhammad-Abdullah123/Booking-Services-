# SWYNEX Technologies — Service Booking Portal (Simulated)

Responsive, accessible simulated service booking application built for **Web Development Internship Task 01**.

## Features Implemented
- **Homepage**: Hero showcase, live dataset facts strip, featured synthetic services, 3-step workflow, and platform principles.
- **Service Catalogue**: All 24 synthetic practice records with live search (name / `service_id` / category), category & time-slot filtering, max price filter, sorting (ID, price, duration, name), reset filters, and graceful empty states.
- **Multi-Currency Display**: Toggle between **USD**, **EUR**, **PKR**, and **Raw Source Value** (illustrative fixed display rates; source numeric values remain untouched).
- **Service Details**: Complete 5-field view (`service_id`, `name`, `duration_min`, `price`, `available_slot`), quick upcoming date selection, and clear synthetic-data notice.
- **Simulated Booking Form**: Accessible form collecting name, email, optional phone, service, date, and time slot with strict inline validation and a live booking summary.
- **Booking Confirmation**: Generates a simulated booking reference (`SWX-SIM-YYYY-XXXX`) clearly marked as non-production.
- **Booking Dashboard & Management**: Separates upcoming and previous/cancelled bookings, persisted locally in `localStorage`, with accessible **Reschedule** and **Cancel** dialogs.
- **Data Validation Lab**: Interactive switcher between **Normal Input (24 records)**, **Empty Input (0 records)**, and **Invalid Input (6 valid + 5 rejected faulty records)** demonstrating live validation without fabricating or silently mutating data.
- **Theme Switcher**: Accessible **System (default computer mode)**, **Light**, and **Dark** theme toggle persisted locally.

## Technology Stack
- React 19, TypeScript, Vite 8
- Tailwind CSS v4 (with `@custom-variant dark`)
- Lucide React icons
- Node built-in test runner (`node:test`) for unit testing pure validation and data-processing modules

## Data Honesty & Limitations
- All 24 records are clearly labeled as **synthetic** demonstration data.
- No real customer accounts, payment gateways, email servers, or production databases are connected.
- Currency conversion rates (`1 unit = 1 USD = 0.92 EUR = 278 PKR`) are illustrative only.
- Simulated bookings are stored strictly in the browser's `localStorage`.

## Security & Accessibility
- Zero public API keys or secrets exposed.
- Strict input sanitization and React safe bindings (no `dangerouslySetInnerHTML`).
- No blocking browser dialogs (`window.alert` / `window.confirm`).
- WCAG 2.2 AA practices: semantic landmarks, skip-to-content link, keyboard navigation, visible focus rings, proper `<label>` associations, `aria-live` status regions, and non-hue-only status labels.
