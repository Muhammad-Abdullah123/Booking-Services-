<div align="center">

# SWYNEX — Service Booking Portal

### A polished, responsive service discovery and simulated booking experience

<img src="https://readme-typing-svg.herokuapp.com?font=Plus+Jakarta+Sans&weight=600&size=20&pause=1200&color=2563EB&center=true&vCenter=true&width=760&lines=Explore+services+with+live+search+and+filters;Validate+booking+details+with+TypeScript;Manage+demo+appointments+in+a+local+dashboard" alt="Animated project introduction" />

<p>
  <a href="https://github.com/Muhammad-Abdullah123/Booking-Services-"><img src="https://img.shields.io/badge/Project-SWYNEX-1D4ED8?style=for-the-badge" alt="SWYNEX project" /></a>
  <img src="https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-7-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
</p>

<p>
  <a href="#-overview">Overview</a> ·
  <a href="#-features">Features</a> ·
  <a href="#-getting-started">Get started</a> ·
  <a href="#-quality-checks">Quality checks</a> ·
  <a href="#-project-structure">Structure</a>
</p>

</div>

---

## ✨ Overview

**SWYNEX Service Booking Portal** is a front-end demonstration project built with React, TypeScript, Vite, and Tailwind CSS. It lets visitors explore a catalogue of 24 synthetic technology-service records, review service details, complete a simulated booking flow, and manage demo appointments in a local dashboard.

The project also includes a validation lab for normal, empty, and intentionally invalid datasets. It demonstrates component-based UI development, client-side state, input validation, responsive design, and browser storage.

> [!IMPORTANT]
> This is a **simulation / portfolio project**, not a production booking platform. It does not connect to a real booking provider, payment gateway, email service, authentication system, or external database. Do not enter sensitive personal information.

## 📘 Website documentation

For the full technical and product guide—including page architecture, user flows, data models, validation, state persistence, setup, accessibility, limitations, and future production-readiness steps—see **[SWYNEX Website Documentation](docs/WEBSITE_DOCUMENTATION.md)**.

## 🧭 Contents

- [Features](#-features)
- [Technology stack](#-technology-stack)
- [Application flow](#-application-flow)
- [Getting started](#-getting-started)
- [Available scripts](#-available-scripts)
- [Quality checks](#-quality-checks)
- [Project structure](#-project-structure)
- [Data and limitations](#-data-and-limitations)
- [Accessibility](#-accessibility)
- [Future improvements](#-future-improvements)
- [Author](#-author)

## 🚀 Features

| Area | What it includes |
|---|---|
| **Home** | Service overview, featured records, and booking journey introduction |
| **Service catalogue** | Search by service name, ID, or category; category and slot filters; price filter; sorting |
| **Service details** | Service information, available slot, duration, and booking entry point |
| **Booking flow** | Customer form, date and time selection, inline validation, and booking summary |
| **Confirmation** | Generated simulated reference number |
| **Booking dashboard** | Upcoming and previous bookings with cancel and reschedule dialogs |
| **Validation lab** | Normal, empty, and invalid dataset scenarios with issue reporting |
| **Preferences** | System/light/dark theme and USD/EUR/PKR/raw-value display options |
| **Persistence** | Theme, currency, and simulated bookings stored in browser LocalStorage |

### Small details that matter

- Responsive layouts for desktop, tablet, and mobile.
- Accessible labels, keyboard focus styles, status messages, and a skip link.
- Strict calendar-date and time-slot validation.
- Mixed 12-hour and 24-hour time sorting.
- Graceful empty states instead of fabricated fallback records.
- Reduced-motion support for visitors who prefer less animation.

## 🧰 Technology stack

<div align="center">

<img src="https://skillicons.dev/icons?i=react,ts,vite,tailwind,html,css,git,github&perline=8" alt="React, TypeScript, Vite, Tailwind CSS, HTML, CSS, Git and GitHub" />

</div>

- **React 19** — component-based interface and state management
- **TypeScript** — typed application models and safer data handling
- **Vite 8** — local development server and production bundling
- **Tailwind CSS 4** — utility-first styling and responsive layouts
- **Lucide React** — interface icons
- **Node.js test runner + tsx** — automated tests for core logic
- **LocalStorage** — browser-only demo persistence

## 🔄 Application flow

```mermaid
flowchart TD
    A[Open SWYNEX] --> B[Browse service catalogue]
    B --> C[Search, filter and sort]
    C --> D[View service details]
    D --> E[Complete booking form]
    E --> F{Input valid?}
    F -- No --> G[Show inline validation]
    G --> E
    F -- Yes --> H[Create simulated booking]
    H --> I[Show confirmation reference]
    I --> J[Manage booking in dashboard]
    J --> K[Reschedule or cancel]
    K --> L[Save changes in LocalStorage]
```

## 🖥️ Getting started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm (included with Node.js)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Muhammad-Abdullah123/Booking-Services-.git
cd Booking-Services-
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open the local URL printed by Vite. The project currently configures the development server to use port **3000**.

### 4. Create a production build

```bash
npm run build
npm run preview
```

No API key or external service is required for the current simulated front-end workflow.

## 📜 Available scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create optimized production assets with Vite |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run the TypeScript compiler with `noEmit` (type-check only) |
| `npm test` | Run the automated logic tests |

## 🧪 Quality checks

Run these commands before committing changes:

```bash
npm test
npm run lint
npm run build
```

The automated test suite covers:

- Normal, empty, and invalid service datasets.
- Search, filtering, sorting, and time-slot ordering.
- Currency and duration formatting.
- Real calendar dates, leap years, and valid time formats.
- Booking form validation.
- Upcoming and previous booking classification.

## 🗂️ Project structure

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
│   │   └── images/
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

## 📊 Data and limitations

- The catalogue contains **24 synthetic practice records** with a five-field source schema: `service_id`, `name`, `duration_min`, `price`, and `available_slot`.
- Source prices are numeric values without an original currency. USD, EUR, and PKR values are illustrative display conversions using fixed sample rates; they are not live exchange rates.
- Booking references and dashboard entries are generated locally for demonstration.
- Browser LocalStorage is not a secure or shared database. Clearing browser data can remove saved demo bookings.
- The app does not provide user accounts, real availability checks, payment processing, notifications, email dispatch, or server-side persistence.

<details>
<summary><strong>Why are some bookings already visible in the dashboard?</strong></summary>

A small sample booking set is seeded on a first visit to demonstrate the upcoming and previous booking sections. These entries are synthetic examples, not real customer appointments. After the first save, the browser's stored booking list is used.

</details>

<details>
<summary><strong>Does the app need a Gemini API key?</strong></summary>

The current booking and catalogue experience does not call Gemini or another external API. The repository includes an environment example inherited from the development template, but no API key is needed to run this front-end demonstration locally.

</details>

## ♿ Accessibility

The interface includes semantic page landmarks, a skip-to-content link, visible keyboard focus, associated form labels, inline error descriptions, live status messaging, and reduced-motion styling. These are implementation practices, not a claim of formal WCAG certification.

## 🛣️ Future improvements

- Add component-level and browser end-to-end tests.
- Add screenshots and a verified live demo link.
- Add a deployment workflow and automated CI checks.
- Improve dialog focus trapping and restore focus to the triggering control.
- Introduce a real backend only if the project scope later requires secure accounts and persistent bookings.

## 👨‍💻 Author

**M. Abdullah** — Web Designer & Frontend Developer

- GitHub: [Muhammad-Abdullah123](https://github.com/Muhammad-Abdullah123)
- LinkedIn: [Connect on LinkedIn](https://linkedin.com/in/rajpoot-abdullah-058043456)
- Email: [Contact by email](mailto:muhammadabdullahtcs726@gmail.com)

---

<div align="center">

**Built with React, TypeScript, and a focus on clear user experience.**

<sub>SWYNEX Service Booking Portal · Portfolio / internship demonstration</sub>

</div>
