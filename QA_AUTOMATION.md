# 🧪 QA Automation Guide - Click2Buy Platform

This guide explains the QA Automation framework implemented for the Click2Buy platform, including Backend API testing, Client and Admin frontend testing, End-to-End (E2E) browser automation, and CI/CD quality gates.

---

## 🏗️ Architecture Overview

The QA Automation test matrix spans 4 layers:

| Layer | Framework & Tools | Scope | Path |
|---|---|---|---|
| **Backend API QA** | Vitest, Supertest, MongoDB Memory Server | Auth, Products, Orders, Cart, Categories, Brands, Health | `project/server/tests/` |
| **Client Frontend QA** | Vitest, React Testing Library, JSDOM | Redux Slices, UI Components, Search, Cart Button, Formatting | `project/client/src/tests/` |
| **Admin Panel QA** | Vitest, React Testing Library, JSDOM | Admin Auth Slice, Login Page Form & Validations | `project/admin/src/tests/` |
| **E2E Browser Automation** | Playwright, Chromium, Firefox, WebKit | Customer Browsing Journey, Cart, Admin Login | `project/e2e/tests/` |
| **CI/CD Quality Gates** | GitHub Actions | Automated lint, unit, component, API, and E2E regression on PR/Push | `project/.github/workflows/qa-automation.yml` |

---

## 🚀 Quick Execution

Run tests across all layers directly from the `project/` root directory:

```bash
# Run all unit, component, and API tests across server, client, and admin
npm run test:all

# Run backend API tests
npm run test:server

# Run client frontend tests
npm run test:client

# Run admin frontend tests
npm run test:admin

# Run E2E Playwright tests
npm run test:e2e
```

---

## 📁 Test Suite Catalog

### 1. Server API Tests (`project/server/tests/`)
- **`setup.mjs`**: In-memory MongoDB lifecycle management (auto-starts isolated DB instance, clears collections between tests, tears down cleanly).
- **`api/health.test.mjs`**: Validates server health check endpoint (`/api/health`) and base welcome route.
- **`api/auth.test.mjs`**: Tests user registration, password hashing with bcrypt, duplicate email rejection, invalid email handling, password length enforcement, user login, admin login, and JWT bearer token authorization.
- **`api/products.test.mjs`**: Tests catalog querying, category/brand filters, full-text search, pagination response structure, single product retrieval, and inventory stock updates.
- **`api/cart-orders.test.mjs`**: Tests adding products to cart, retrieving cart, creating orders, and fetching order history.
- **`api/categories-brands.test.mjs`**: Tests category and brand listing endpoints.

### 2. Client Frontend Tests (`project/client/src/tests/`)
- **`setup.js`**: JSDOM matchers (`@testing-library/jest-dom`), window mocks (`matchMedia`, `scrollTo`).
- **`redux/orebiSlice.test.js`**: Full state machine verification for `addToCart`, `increaseQuantity`, `decreaseQuantity` (including boundary removal), `deleteItem`, `resetCart`, `addToWishlist`, `deleteFromWishlist`, `addUser`, and `removeUser`.
- **`components/PriceFormat.test.jsx`**: Validates INR currency formatting, fallback handling for 0/NaN/null, and custom CSS classes.
- **`components/AddToCartButton.test.jsx`**: Validates interactive addition, dynamic quantity counter toggle, and Redux state synchronization.
- **`components/SearchInput.test.jsx`**: Tests live typing, debounced search API invocation, and clear query button behavior.

### 3. Admin Panel Tests (`project/admin/src/tests/`)
- **`authSlice.test.js`**: Validates admin token persistence to `localStorage`, error tracking, and logout cleanup.
- **`LoginPage.test.jsx`**: Validates admin form field rendering, submission, and auth service integration.

### 4. End-to-End (E2E) Browser Tests (`project/e2e/tests/`)
- **`storefront.spec.js`**: Automates real browser interactions for navigating storefront pages, searching products, and cart interaction.
- **`auth.spec.js`**: Automates customer sign-in and sign-up page validations in modern browsers.
- **`admin.spec.js`**: Automates Admin portal login page validation.

---

## 🛠️ Adding New Tests

### Adding a new Server API Test
1. Create a new file in `server/tests/api/yourFeature.test.mjs`.
2. Import `describe, it, expect` from `vitest` and `request` from `supertest`.
3. Import `app` from `../../app.mjs`.
4. Write test scenarios utilizing `request(app)`.

### Adding a new Frontend Component Test
1. Create a new test file in `client/src/tests/components/YourComponent.test.jsx`.
2. Render your component using `@testing-library/react`.
3. Assert user interactions using `@testing-library/user-event` and `expect(...).toBeInTheDocument()`.

---

## 🌐 CI/CD Integration

The platform includes `.github/workflows/qa-automation.yml` configured to:
- Run on every `push` and `pull_request` to `main`, `master`, and `develop`.
- Execute parallel jobs for **Backend API Tests**, **Client Tests**, **Admin Tests**, and **Playwright E2E Tests**.
- Automatically record and upload Playwright test reports as workflow artifacts.
