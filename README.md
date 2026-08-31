# 🛒 Click2Buy — Full-Stack E-Commerce Platform

[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)
[![React](https://img.shields.io/badge/Frontend-React%2018%20%2B%20Redux%20Toolkit-61DAFB?logo=react&logoColor=black)](./client)
[![Node.js](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-339933?logo=node.js&logoColor=white)](./server)
[![Database](https://img.shields.io/badge/Database-MongoDB%20Atlas-47A248?logo=mongodb&logoColor=white)](./server)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind%20CSS-38B2AC?logo=tailwind-css&logoColor=white)](./client)
[![Testing](https://img.shields.io/badge/QA%20Tests-Vitest%20%7C%20Playwright%20%7C%20RTL-brightgreen)](./QA_AUTOMATION.md)

**Click2Buy** is a modern, responsive, full-stack e-commerce web application featuring a customer storefront, a dedicated admin management dashboard, secure REST APIs, and an automated multi-tier testing suite.

---

## 🌟 Key Features

### 🛍️ Customer Storefront (`/client`)
- **Product Catalog & Filtering**: Browse products by category, brand, and price range with instant search debouncing.
- **Dynamic Shopping Cart**: Real-time quantity adjustments, price calculations, and persistent cart state.
- **Wishlist System**: Save favorite items with one-click toggling.
- **User Authentication**: Secure sign-up, sign-in, profile management, and JWT-authenticated sessions.
- **Order Management**: Multi-step checkout with order history tracking and status indicators.
- **Responsive UI/UX**: Optimized layout across mobile, tablet, and desktop viewports.

### 🛡️ Admin Portal (`/admin`)
- **Analytics Dashboard**: Real-time insights into total sales, order volume, and customer registrations.
- **Product Management**: Full CRUD capabilities (create, update, delete products with image upload support).
- **Order Tracking & Fulfillment**: Manage order statuses (`Pending`, `Processing`, `Shipped`, `Delivered`).
- **Brand & Category Controls**: Organize products and inventory tags.
- **Customer Account Management**: View registered user profiles and role permissions.

### ⚡ Backend REST API (`/server`)
- **JWT & Password Security**: Stateless authentication with bcrypt password hashing and role-based middleware.
- **Modular Architecture**: Controller-service-route pattern powered by Express.js and Mongoose ODM.
- **Comprehensive Testing Suite**: In-memory MongoDB testing with Supertest and Vitest.

---

## 🏗️ Architecture & Technology Stack

```
                              ┌──────────────────────────────────┐
                              │       End-to-End Testing         │
                              │  (Playwright: Chromium, Firefox) │
                              └────────────────┬─────────────────┘
                                               │
               ┌───────────────────────────────┴───────────────────────────────┐
               ▼                                                               ▼
  ┌─────────────────────────────┐                                 ┌─────────────────────────────┐
  │     Customer Storefront     │                                 │     Admin Management Panel  │
  │  React 18 + Redux Toolkit   │                                 │  React 18 + Redux Toolkit   │
  │    Tailwind CSS + Lucide    │                                 │     Tailwind CSS + Charts   │
  └──────────────┬──────────────┘                                 └──────────────┬──────────────┘
                 │                                                               │
                 └──────────────────────────────┬────────────────────────────────┘
                                                │ REST API (JSON / JWT)
                                                ▼
                                 ┌─────────────────────────────┐
                                 │    Express.js Backend API   │
                                 │  Node.js + MongoDB Mongoose │
                                 └──────────────┬──────────────┘
                                                │
                                                ▼
                                 ┌─────────────────────────────┐
                                 │       MongoDB Database      │
                                 │  (Atlas Cloud / In-Memory)  │
                                 └─────────────────────────────┘
```

---

## 📁 Repository Structure

```
Click2Buy-website/
├── client/                     # Customer Storefront (React 18, Vite, Tailwind CSS)
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   ├── pages/              # Storefront views (Shop, Cart, Checkout, Profile)
│   │   ├── redux/              # Redux Toolkit state slices
│   │   └── tests/              # Component and Redux test suites
│   └── package.json
│
├── admin/                      # Admin Management Portal (React 18, Vite)
│   ├── src/
│   │   ├── components/         # Admin UI components and charts
│   │   ├── pages/              # Admin pages (Dashboard, Products, Orders)
│   │   └── tests/              # Admin auth and component tests
│   └── package.json
│
├── server/                     # Backend REST API (Node.js, Express, Mongoose)
│   ├── config/                 # Database & service configurations
│   ├── controllers/            # Request handlers (auth, products, orders, categories)
│   ├── middleware/             # Auth guards & file upload middleware
│   ├── models/                 # Mongoose schemas
│   ├── routes/                 # Express route definitions
│   ├── tests/                  # Integration & API test suites (Supertest, Vitest)
│   └── package.json
│
├── e2e/                        # End-to-End Browser Automation (Playwright)
│   ├── tests/                  # Cross-browser user journey tests
│   └── playwright.config.js
│
├── QA_AUTOMATION.md            # Detailed QA Testing Guide
├── TEST_PLAN_STRATEGY.md       # Master Test Plan & QA Strategy
├── TEST_CASES_SPECIFICATION.md # Comprehensive Test Cases Specification
├── DEFECT_LOG_REPORT.md        # Defect Tracking & Root Cause Analysis Log
├── REQUIREMENTS_TRACEABILITY_MATRIX.md # Requirements Traceability Matrix
└── README.md                   # Project Documentation
```

---

## 🚀 Getting Started (Local Development)

### Prerequisites
- **Node.js**: v18.x or higher
- **npm**: v9.x or higher
- **MongoDB**: Local MongoDB instance or MongoDB Atlas cluster

### 1. Installation
Clone the repository and install dependencies for all modules:

```bash
git clone https://github.com/neeraja00/Click2Buy-website.git
cd Click2Buy-website/project

# Install root dependencies
npm install

# Install server, client, admin, and e2e dependencies
npm --prefix server install
npm --prefix client install
npm --prefix admin install
npm --prefix e2e install
```

### 2. Environment Variables Configuration

Create a `.env` file in `project/server/`:
```env
PORT=8000
MONGODB_URI=mongodb://localhost:27017/click2buy
JWT_SECRET=your_secret_jwt_key_here
NODE_ENV=development
```

Create a `.env` file in `project/client/`:
```env
VITE_BACKEND_URL=http://localhost:8000
```

Create a `.env` file in `project/admin/`:
```env
VITE_BACKEND_URL=http://localhost:8000
```

### 3. Running the Applications

Open separate terminals or run concurrently:

```bash
# Start Backend API (Port 8000)
npm --prefix server run dev

# Start Customer Storefront (Port 5173)
npm --prefix client run dev

# Start Admin Dashboard (Port 5174)
npm --prefix admin run dev
```

---

## 🧪 Testing & Quality Assurance

Click2Buy includes automated test coverage across all layers of the application:

```bash
# Run all Unit, Component, and API tests across Server, Client, and Admin
npm run test:all

# Run Backend API Integration Tests (Vitest + Supertest)
npm run test:server

# Run Client Frontend Tests (Vitest + React Testing Library)
npm run test:client

# Run Admin Panel Tests (Vitest + React Testing Library)
npm run test:admin

# Run Playwright End-to-End Browser Tests
npm run test:e2e
```

---

## 🌐 Deployment Guide

### Deploying Backend (Render)
1. Link your GitHub repository on **[Render](https://render.com/)**.
2. Set **Root Directory** to `server`.
3. Set **Build Command** to `npm install` and **Start Command** to `npm start`.
4. Set Environment Variables: `MONGODB_URI`, `JWT_SECRET`, `NODE_ENV=production`.

### Deploying Frontend & Admin (Vercel)
1. Import your GitHub repository on **[Vercel](https://vercel.com/)**.
2. For the **Storefront**: Set Root Directory to `client` and add environment variable `VITE_BACKEND_URL` pointing to your live backend.
3. For the **Admin Portal**: Create a second project on Vercel, set Root Directory to `admin`, and add `VITE_BACKEND_URL`.

---

## 📄 License
This project is licensed under the **ISC License**.
