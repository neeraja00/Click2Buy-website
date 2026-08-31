# 🛒 Click2Buy — Full-Stack E-Commerce & QA Automation Platform

[![CI/CD Quality Gates](https://github.com/neeraja00/Click2Buy-website/actions/workflows/qa-automation.yml/badge.svg)](https://github.com/neeraja00/Click2Buy-website/actions)
[![Test Suite Status](https://img.shields.io/badge/tests-50%2B%20passing-brightgreen.svg)](./TEST_CASES_SPECIFICATION.md)
[![Test Automation](https://img.shields.io/badge/QA%20Automation-Vitest%20%7C%20RTL%20%7C%20Playwright-blue.svg)](./QA_AUTOMATION.md)
[![React](https://img.shields.io/badge/Frontend-React%2018%20%2B%20Redux%20Toolkit-61DAFB?logo=react&logoColor=black)](./client)
[![Node.js](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-339933?logo=node.js&logoColor=white)](./server)
[![Database](https://img.shields.io/badge/Database-MongoDB%20Atlas-47A248?logo=mongodb&logoColor=white)](./server)
[![License: ISC](https://img.shields.io/badge/License-ISC-yellow.svg)](https://opensource.org/licenses/ISC)

> **Click2Buy** is a modern, full-stack enterprise e-commerce platform integrated with a multi-layered **Quality Engineering & Test Automation Framework** (Backend API integration testing, React/Redux component testing, A/B experimentation QA, and cross-browser Playwright E2E automation).

---

## 🌐 Live Deployments & Demos

| Application | Live URL | Platform |
|---|---|---|
| 🛍️ **Customer Storefront** | [https://click2buy-storefront.vercel.app](https://vercel.com) | Vercel |
| 🛡️ **Admin Portal** | [https://click2buy-admin.vercel.app](https://vercel.com) | Vercel |
| ⚡ **Backend REST API** | [https://click2buy-api.onrender.com](https://render.com) | Render |
| 📊 **API Health Endpoint** | `GET https://click2buy-api.onrender.com/api/health` | Status: `200 OK` |

---

## 🏆 Wingify Shortlisting & QA Engineering Showcase

This repository contains a complete, production-grade Quality Assurance portfolio engineered according to **Wingify / VWO Quality Standards**:

| QA Deliverable | Link & Purpose |
|---|---|
| 📑 **Wingify Shortlisting Submission** | [`WINGIFY_QA_SHORTLISTING_SUBMISSION.md`](./WINGIFY_QA_SHORTLISTING_SUBMISSION.md) — Comprehensive candidate dossier & job mapping |
| 📝 **Ready-to-Copy Form Answers** | [`WINGIFY_APPLICATION_ANSWERS.md`](./WINGIFY_APPLICATION_ANSWERS.md) — Ready responses for Wingify's shortlisting questions |
| 💡 **Technical Interview Prep Guide** | [`WINGIFY_QA_INTERVIEW_PREP.md`](./WINGIFY_QA_INTERVIEW_PREP.md) — VWO web experimentation & QA interview deep-dive |
| 📋 **Master Test Plan (IEEE 829)** | [`TEST_PLAN_STRATEGY.md`](./TEST_PLAN_STRATEGY.md) — Test strategy, scope, risk analysis, entry/exit criteria |
| 🧪 **Test Cases Specification** | [`TEST_CASES_SPECIFICATION.md`](./TEST_CASES_SPECIFICATION.md) — 50+ test cases across functional, boundary, negative, and security vectors |
| 🐛 **Defect Log & RCA Report** | [`DEFECT_LOG_REPORT.md`](./DEFECT_LOG_REPORT.md) — Jira-style bug tracking with Root Cause Analysis |
| 🔗 **Traceability Matrix (RTM)** | [`REQUIREMENTS_TRACEABILITY_MATRIX.md`](./REQUIREMENTS_TRACEABILITY_MATRIX.md) — 100% bidirectional coverage |
| 🚀 **QA Automation Guide** | [`QA_AUTOMATION.md`](./QA_AUTOMATION.md) — Technical guide for Vitest, Supertest, RTL & Playwright |

---

## 🌟 Key Application Features

### 🛍️ Customer Storefront
- **Dynamic Catalog**: Full-text search with live debouncing, category/brand filtering, and pagination.
- **Cart & Wishlist State Machine**: Real-time quantity manipulation with boundary protection (min 1 limit) and total calculation.
- **Secure Authentication**: JWT-based session management, bcrypt password hashing, and protected route access.
- **Checkout & Order Tracking**: Multi-step checkout, real-time order status tracking, and order history.
- **Responsive UI/UX**: Mobile-first responsive design across all viewports.

### 🛡️ Admin Management Portal
- **Dashboard Analytics**: Revenue, order count, and customer metrics overview.
- **Product Inventory Management**: Full CRUD operations for catalog products with image uploads.
- **Order Processing**: Live order status transitions (`Pending` ➔ `Processing` ➔ `Shipped` ➔ `Delivered`).
- **User & Category Management**: Admin role-gated user administration.

---

## 🏗️ Architecture & Technology Stack

```
                                 ┌─────────────────────────────────┐
                                 │   Playwright E2E Automation     │
                                 │  (Chromium, Firefox, WebKit)    │
                                 └───────────────┬─────────────────┘
                                                 │
                  ┌──────────────────────────────┴──────────────────────────────┐
                  ▼                                                             ▼
     ┌─────────────────────────────┐                               ┌─────────────────────────────┐
     │      Customer Client        │                               │        Admin Portal         │
     │  React 18 + Redux Toolkit   │                               │  React 18 + Redux Toolkit   │
     │    Tailwind CSS + Lucide    │                               │     Tailwind CSS + Charts   │
     └──────────────┬──────────────┘                               └──────────────┬──────────────┘
                    │                                                             │
                    └──────────────────────────────┬──────────────────────────────┘
                                                   │ HTTPS / REST (JSON)
                                                   ▼
                                    ┌─────────────────────────────┐
                                    │    Express.js Backend API   │
                                    │  Node.js + JWT Auth + CORS  │
                                    └──────────────┬──────────────┘
                                                   │ Mongoose ODM
                                                   ▼
                                    ┌─────────────────────────────┐
                                    │       MongoDB Database      │
                                    │ (Atlas Cloud / Memory DB)   │
                                    └─────────────────────────────┘
```

---

## 🚀 Quick Start Guide (Local Setup)

### Prerequisites
- **Node.js** >= 18.x
- **npm** >= 9.x
- **MongoDB** (Local or MongoDB Atlas URI)

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/neeraja00/Click2Buy-website.git
cd Click2Buy-website/project

# Install root, server, client, admin, and e2e dependencies
npm install
npm --prefix server install
npm --prefix client install
npm --prefix admin install
npm --prefix e2e install
```

### 2. Environment Configuration

Create `.env` in `project/server/`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/click2buy
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

Create `.env` in `project/client/`:
```env
VITE_BACKEND_URL=http://localhost:5000
```

Create `.env` in `project/admin/`:
```env
VITE_BACKEND_URL=http://localhost:5000
```

### 3. Run Applications
```bash
# Start backend server (Port 5000)
npm --prefix server run dev

# Start client storefront (Port 5173 / 3000)
npm --prefix client run dev

# Start admin panel (Port 5174 / 3001)
npm --prefix admin run dev
```

---

## 🧪 Running QA Automation Test Suites

Execute all test suites with a single command from `project/`:

```bash
# Run all Unit, Component, and API Tests across Server, Client & Admin
npm run test:all
```

### Individual Test Suites:

```bash
# 1. Backend REST API Tests (Vitest + Supertest + In-Memory MongoDB)
npm run test:server

# 2. Client Frontend & State Machine Tests (Vitest + React Testing Library)
npm run test:client

# 3. Admin Panel UI & Auth Tests (Vitest + React Testing Library)
npm run test:admin

# 4. End-to-End Multi-Browser Tests (Playwright)
npm run test:e2e
```

---

## ☁️ How to Deploy & Make It Live (Step-by-Step)

### Option A: 1-Click Frontend Deployment on Vercel
1. Import repository to [Vercel](https://vercel.com).
2. **For Storefront**: Set Root Directory to `project/client`. Set Framework Preset to `Vite`. Set Environment Variable `VITE_BACKEND_URL` to your live API URL.
3. **For Admin Portal**: Create a second Vercel project, set Root Directory to `project/admin`, set Framework to `Vite`.

### Option B: Backend Deployment on Render / Railway
1. Create a new Web Service on [Render](https://render.com).
2. Connect your GitHub repository and set Root Directory to `project/server`.
3. Set Build Command to `npm install` and Start Command to `npm start`.
4. Add Environment Variables:
   - `MONGODB_URI`: Your MongoDB Atlas connection string.
   - `JWT_SECRET`: A secure random secret string.
   - `NODE_ENV`: `production`

---

## 📄 License & Acknowledgments

This project is licensed under the **ISC License**. Designed and developed for high-reliability e-commerce and rigorous QA Automation engineering.
