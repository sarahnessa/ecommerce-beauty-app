# Daze & Dewy — Modern Beauty E-Commerce Storefront

A responsive, editorial beauty e-commerce web application built with **Next.js**, **React**, **TypeScript**, and **Tailwind CSS**. Designed to mirror a modern direct-to-consumer (D2C) skincare and cosmetics shopping experience with clean UI/UX, accessible interactions, and production-grade front-end tooling.

🔗 **Live Demo:**

- **Vercel Demo (password-gated | Password: "MySecret123"):** [https://ecommerce-beauty-app.vercel.app](https://ecommerce-beauty-app.vercel.app)

---

## Preview

<img width="500" height="295" alt="daze-and-dewy-resized" src="https://github.com/user-attachments/assets/7b6a73ec-5960-4a29-8e57-b40315daa2f5" />

---

## Key Features

- **Curated Product Discovery:** Browse featured beauty essentials across Skincare, Makeup, Bath & Body, Candles, and Tools with clear merchandising badges (_New_, _Bestseller_, _Exclusive_).
- **Interactive Shopping Bag:** Slide-over cart drawer with real-time item count updates, quick-add actions, and dynamic progress toward the **\$75+ complimentary shipping** threshold.
- **Editorial Brand Experience:** Custom typography, mood-based category navigation (_Color Play_, _Slow Down_, _Set the Mood_), and responsive layouts optimized for mobile, tablet, and desktop viewports.
- **Accessible & Resilient UI:** Semantic HTML structure, keyboard-friendly navigation, and strict TypeScript type safety across components and product data.
- **Newsletter Confirmation Flow:** Footer email sign-up triggers an editorial HTML confirmation via EmailJS, with graceful demo/fallback handling when env vars are omitted.

---

## Completed Enhancements

The following items from the original roadmap have already been shipped in this repository:

- [x] Persisted shopping bag state across sessions via versioned `localStorage` data
- [x] Added live category filtering and sorting (by price, bestseller, and skin concern)
- [x] Built inline product variant selection, ingredient highlights, and AM/PM rituals inside product detail accordions
- [x] Connected checkout flow to Stripe Test Mode
- [x] Added Footer newsletter confirmation emails via EmailJS

---

## Demo Checkout (Stripe Sandbox)

This checkout is a **demo / sandbox integration using Stripe Test Mode**—nothing will actually be charged, and no real card details are processed by this app.

- **Test card (success):** `4242424242424242` (or `4242 4242 4242 4242`)
- **Expiration & CVC:** Any future expiration date and any CVC
- **Test card (decline):** `4000000000000002`

> **Note:** Checkout requires the server-enabled Vercel deployment; the GitHub Pages build is static and does not run the Checkout API route.

---

## Tech Stack & Engineering Tooling

- **Framework:** Next.js (App Router) & React
- **Language:** TypeScript
- **Styling:** Tailwind CSS & PostCSS
- **Testing:** Vitest (unit/components) & Playwright (Multi-Browser E2E across Chromium, Firefox, WebKit, and Mobile Viewports)
- **Code Quality & CI/CD:** ESLint, Prettier, Husky pre-commit hooks, and GitHub Actions workflows

---

## Architecture & Project Structure

```text
├── .github/workflows/   # Automated CI checks (linting, type-checking, tests)
├── .husky/              # Pre-commit hooks enforcing code formatting and lint rules
├── app/                 # Next.js App Router pages, layouts, and UI components
├── e2e/                 # Playwright multi-browser test suites
├── playwright.config.ts # Cross-browser & mobile Playwright setup
├── public/              # Static assets, product imagery, and brand SVGs
├── vitest.config.ts     # Vitest configuration for unit and component testing
└── next.config.ts       # Next.js build and deployment settings
```

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation & Local Development

1. **Clone the repository:**

   ```bash
   git clone https://github.com/sarahnessa/ecommerce-beauty-app.git
   cd ecommerce-beauty-app
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Set up environment variables (if applicable):**

   ```bash
   cp .env.example .env.local
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Running Tests & Quality Checks

```bash
# Run unit and component tests with Vitest
npm run test

# Run ESLint
npm run lint

# Build for production
npm run build

# Multi-browser E2E tests (Chromium, Firefox, WebKit, Mobile)
npx playwright test

# Interactive Playwright UI mode
npx playwright test --ui
```

---

## Links

- **Vercel Demo (password-gated | Password: "MySecret123"):** [https://ecommerce-beauty-app.vercel.app](https://ecommerce-beauty-app.vercel.app)
- **Repository:** [https://github.com/sarahnessa/ecommerce-beauty-app](https://github.com/sarahnessa/ecommerce-beauty-app)

## Author

**Sarah Nessa** — Front-End Developer

- GitHub: [@sarahnessa](https://github.com)
- Email: sarahnessaa@gmail.com
