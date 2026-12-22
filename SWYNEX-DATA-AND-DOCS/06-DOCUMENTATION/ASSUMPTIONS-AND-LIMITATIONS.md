# Assumptions & Technical Decisions

## Data Assumptions
1. Because no external binary CSV/PDF attachments were mounted in the workspace, a clean **24-record synthetic `practice-data.csv`** and matching `data-dictionary.csv` were authored using the exact required 5-field schema (`service_id`, `name`, `duration_min`, `price`, `available_slot`).
2. Raw `price` values contain no currency unit; the UI preserves raw numbers under the **Raw** display toggle and applies fixed illustrative conversion rates for **USD (×1.00)**, **EUR (×0.92)**, and **PKR (×278)**.
3. Category assignments, scope descriptions, and category photography are illustrative interface metadata clearly labeled as synthetic.

## Technical Decisions
- **Framework**: React 19 + TypeScript + Vite inside the workspace's established runtime for fast local execution and clean modular components.
- **Styling**: Tailwind CSS v4 with semantic CSS variables and `@custom-variant dark (&:where(.dark, .dark *));` so toggling `.dark` on `<html>` works reliably across **System**, **Light**, and **Dark** modes.
- **State & Persistence**: Pure client-side React state synced to `localStorage` for theme preference, display currency, and simulated bookings — honoring the requirement to avoid real accounts, databases, or external APIs.
- **Validation Architecture**: Decoupled pure modules (`src/utils/dataProcessor.ts`, `src/utils/validation.ts`, `src/utils/currency.ts`) covered by automated unit tests (`src/utils/logic.test.ts`).
- **Limitations**: Does not perform real payment processing, calendar syncing, email dispatch, multi-user authentication, or server-side booking persistence.
