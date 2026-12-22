# SWYNEX Website — Technical & Product Documentation

> **Project type:** Front-end portfolio / learning demonstration  
> **Application:** SWYNEX Service Booking Portal  
> **Stack:** React 19 · TypeScript · Vite · Tailwind CSS 4  
> **Repository:** https://github.com/Muhammad-Abdullah123/Booking-Services-

---

## 1. Project summary

SWYNEX is a responsive service discovery and simulated appointment-booking website. It demonstrates how a user can browse a structured service catalogue, inspect service details, complete a validated booking form, receive a generated reference, and manage example appointments through a dashboard.

The project is designed to demonstrate front-end engineering skills including component-based architecture, typed data models, client-side state management, reusable UI components, validation, local persistence, responsive layouts, and accessibility-minded interaction patterns.

**Important scope note:** SWYNEX is a front-end simulation. It does not currently provide real-time provider availability, customer accounts, server-side booking storage, payment processing, email or SMS notifications, or a production booking API. The service catalogue and booking examples are synthetic.

## 2. Goals and intended audience

### Project goals
- Present a clean, responsive service-booking user experience.
- Demonstrate a complete client-side booking journey.
- Apply TypeScript types to service, booking, filter, and validation data.
- Handle normal, empty, and malformed input datasets.
- Persist demonstration preferences and bookings in the browser.
- Provide maintainable project documentation for developers and reviewers.

### Intended audience
- Portfolio reviewers and recruiters.
- Front-end developers reviewing the implementation.
- Students learning React and TypeScript.
- Users exploring the interface as a demonstration.

## 3. Technology overview

| Technology | Role |
|---|---|
| React 19 | Component-driven interface and UI state |
| TypeScript | Typed data contracts and safer application logic |
| Vite | Development server and production bundling |
| Tailwind CSS 4 | Responsive utility-first styling |
| Lucide React | Interface iconography |
| LocalStorage | Local persistence for demo preferences and bookings |
| Node.js test runner + tsx | Core utility test execution |

No external API key is required for the current catalogue and simulated booking flow.

## 4. Website information architecture

The application uses a page-state navigation model managed by `src/App.tsx`. The main page states are:

| Page | Purpose | Main user actions |
|---|---|---|
| Home | Introduces SWYNEX and featured services | Explore services, open details, start a booking |
| Service Catalogue | Displays the available synthetic service records | Search, filter, sort, inspect, book |
| Service Details | Shows information for the selected service | Return to catalogue or continue to booking |
| Booking | Collects and validates appointment details | Select service/date/time and submit demo booking |
| Confirmation | Displays the latest simulated booking and reference | Continue to other areas of the site |
| Booking Dashboard | Organizes locally saved demo bookings | View upcoming/previous items, reschedule, cancel |
| Validation Lab | Demonstrates dataset processing scenarios | Switch normal, empty, and invalid test data |

### Navigation flow

```mermaid
flowchart TD
    A[Home] --> B[Service Catalogue]
    B --> C[Service Details]
    C --> D[Booking Form]
    B --> D
    D --> E{Form valid?}
    E -- No --> F[Inline validation feedback]
    F --> D
    E -- Yes --> G[Create simulated booking]
    G --> H[Confirmation]
    H --> I[Booking Dashboard]
    I --> J[Reschedule or cancel]
    J --> K[Update local browser state]
    B --> L[Validation Lab]
```

## 5. Core feature documentation

### 5.1 Service discovery
The catalogue presents synthetic service records and supports:
- Search by service name or service ID.
- Category filtering.
- Available-slot filtering.
- Maximum source-price filtering.
- Sorting by ID, price, duration, or name.
- Resetting active filters.
- Empty and invalid-data feedback states.

The catalogue is processed through the utilities in `src/utils/dataProcessor.ts`, rather than treating every incoming row as trusted display data.

### 5.2 Service details
The details page receives the selected service from the app-level state. It provides a focused view of the selected service and a path into the booking form.

### 5.3 Booking form and validation
The booking form gathers:
- Customer name.
- Email address.
- Optional phone number.
- Selected service.
- Appointment date.
- Appointment time.

Validation is implemented in `src/utils/validation.ts`. It checks required fields, basic email and optional phone formats, service selection, real calendar dates, past dates, and supported 12-hour or 24-hour time labels.

The date validation checks the actual calendar date, including leap-year handling. A syntactically plausible but impossible date should not be accepted.

### 5.4 Confirmation reference
A successful form submission creates a local booking record and a generated reference. This confirms the simulated client-side flow only; it is not a provider-issued reservation number.

### 5.5 Booking dashboard
The dashboard presents locally stored records and status groupings. In the demo flow, a user can:
- Review upcoming and previous/cancelled records.
- Open a new booking flow.
- Cancel an upcoming simulated booking.
- Reschedule a simulated booking to a valid date and time.
- See immediate UI feedback after a local state change.

### 5.6 Theme and currency preferences
The interface supports system, light, and dark theme modes. It also provides RAW, USD, EUR, and PKR display choices. These choices are user-interface preferences, not financial transactions or live foreign-exchange calculations.

**Currency note:** Any converted display values use fixed illustrative sample rates. They are not live market rates and should not be used for pricing or financial decisions.

### 5.7 Validation Lab
The Validation Lab exposes three dataset scenarios:
- **Normal:** the synthetic practice dataset.
- **Empty:** an empty dataset to test empty-state behavior.
- **Invalid:** intentionally malformed rows to demonstrate validation and rejected-record reporting.

This area is intended for testing and learning, not for uploading real customer data.

## 6. Data model

The raw service input follows a five-field contract:

| Field | Expected meaning |
|---|---|
| `service_id` | Service identifier |
| `name` | Service display name |
| `duration_min` | Duration in minutes |
| `price` | Numeric source price |
| `available_slot` | Example availability label |

The processed service model adds presentation metadata such as category, image, summary, and a synthetic-data marker.

A booking record contains a generated reference, service information, customer form values, appointment date/time, status, creation timestamp, and a marker identifying it as simulated. Type definitions are maintained in `src/types.ts`.

## 7. State and persistence

Top-level application state is managed in `src/App.tsx`. It includes:
- Current page.
- Theme mode.
- Currency display mode.
- Active dataset scenario.
- Selected service.
- Preferred booking date.
- Booking records.
- Latest confirmation.

The storage helpers in `src/utils/storage.ts` use browser LocalStorage keys:
- `swynex-theme`
- `swynex-currency`
- `swynex-simulated-bookings-v1`

Storage access is guarded so that unavailable or malformed browser storage does not crash the application. Booking records are checked before being loaded.

**Persistence boundary:** LocalStorage is specific to the current browser profile and device. It is not a secure database, is not shared between users, and may be cleared by the browser or user.

## 8. Repository structure

```text
.
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   ├── types.ts
│   ├── assets/
│   ├── components/
│   │   ├── BookingDialogs.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── PreferenceControls.tsx
│   │   ├── ServiceCard.tsx
│   │   └── ServiceImage.tsx
│   ├── data/
│   │   └── services.ts
│   ├── pages/
│   │   ├── BookingPage.tsx
│   │   ├── ConfirmationPage.tsx
│   │   ├── DashboardPage.tsx
│   │   ├── HomePage.tsx
│   │   ├── ServiceDetailsPage.tsx
│   │   ├── ServicesPage.tsx
│   │   └── ValidationPage.tsx
│   └── utils/
│       ├── currency.ts
│       ├── dataProcessor.ts
│       ├── logic.test.ts
│       ├── storage.ts
│       └── validation.ts
└── SWYNEX-DATA-AND-DOCS/
    ├── 01-ORIGINAL-INPUTS/
    └── 06-DOCUMENTATION/
```

## 9. Local setup

### Prerequisites
- Node.js 20.19+ or 22.12+.
- npm.
- Git.

### Install and run

```bash
git clone https://github.com/Muhammad-Abdullah123/Booking-Services-.git
cd Booking-Services-
npm install
npm run dev
```

Vite prints the local development URL in the terminal. The development server is configured to use port 3000.

### Production build and preview

```bash
npm run build
npm run preview
```

## 10. Project scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Creates the production build in `dist/` |
| `npm run preview` | Serves the production build locally for preview |
| `npm run lint` | Runs the TypeScript compiler in no-emit mode |
| `npm test` | Runs the utility logic tests with Node's test runner via tsx |

Recommended local verification sequence:

```bash
npm install
npm test
npm run lint
npm run build
```

Run these checks in the target environment before treating a change as verified. A successful commit alone does not prove that the app builds or passes tests.

## 11. Accessibility and responsive behavior

The implementation includes accessibility-minded patterns such as:
- Semantic page landmarks.
- A skip-to-main-content link.
- Labels associated with form controls.
- Visible keyboard focus styles.
- Status feedback announced through live regions where appropriate.
- Reduced-motion styling.
- Responsive layouts for narrow and wide screens.

These are implementation notes, not a claim of formal accessibility certification. A production release should include manual keyboard and screen-reader testing.

## 12. Security, privacy, and production readiness

SWYNEX is a demonstration and should not be used to collect real customer information.

Before converting it into a real service-booking product, the following would be required:
1. A secure backend API and persistent database.
2. Server-side authentication and authorization.
3. Server-side validation and rate limiting.
4. Provider-side availability checks and conflict prevention.
5. Secure handling of personal information and an appropriate privacy policy.
6. Payment integration only if required, using a compliant provider and server-side verification.
7. Email/SMS notifications through a trusted service.
8. Logging, monitoring, backups, and operational error handling.
9. Automated unit, integration, and end-to-end tests.
10. Deployment configuration, environment-secret management, and a documented release process.

Do not store passwords, payment details, API secrets, or sensitive customer information in LocalStorage.

## 13. Known limitations

- Service records are synthetic practice data.
- Booking creation, cancellation, and rescheduling are local simulations.
- There is no backend or shared database.
- There is no live availability synchronization.
- There is no payment processing or notification delivery.
- Currency display conversions are illustrative fixed values.
- LocalStorage data can be changed or deleted by the browser user.
- No live production URL is documented here; add one only after deployment has been completed and verified.

## 14. Suggested next steps

### Front-end quality
- Add component and browser end-to-end tests.
- Verify keyboard navigation and dialog focus behavior.
- Add verified screenshots and a live demo link after deployment.
- Add CI checks for tests, type-checking, and production builds.

### Product evolution
- Define whether the next version remains a portfolio demo or becomes a real booking product.
- If production is intended, design API contracts and database entities before implementing server-side booking.
- Add role-based access, provider schedules, booking conflict rules, and notification workflows only after the backend architecture is established.

## 15. Maintainer

**M. Abdullah** — Web Designer & Frontend Developer

- GitHub: https://github.com/Muhammad-Abdullah123
- LinkedIn: https://linkedin.com/in/rajpoot-abdullah-058043456
- Contact: muhammadabdullahtcs726@gmail.com

---

*SWYNEX Service Booking Portal — technical reference for the current front-end demonstration.*
