# ShopStack: Full-Stack eCommerce Platform

A production-oriented starter architecture for a multilingual (Bangla + English) eCommerce system with persistent dark/light theme preference, RBAC auth, checkout, analytics hooks, Meta Pixel events, and admin-managed landing pages.

## Monorepo layout

- `frontend/` React + Vite storefront/admin shell
- `backend/` Express API with modular routes/services and role-based auth

## Key features delivered

### Frontend
- Responsive component-based React app with route-based pages (`/`, `/products`, `/checkout`, `/admin`).
- Internationalization context with Bangla 🇧🇩 and English 🇬🇧 toggling plus persistence.
- Theme system with:
  - system preference detection (`prefers-color-scheme`)
  - manual toggle (dark/light)
  - persistent localStorage override
- Conversion-focused landing sections and analytics event mapping.

### Backend
- Secure-by-default middleware (`helmet`, `cors`, JSON parsing).
- JWT authentication + role authorization (`admin`, `customer`).
- CRUD-ready product API with multilingual fields and stock control.
- Checkout API with stock decrement, payment-provider abstraction, and order history.
- Admin dashboard endpoints for platform metrics and landing page management.
- Meta Pixel event API + mirrored backend purchase tracking.

### Marketing / Tracking
- Standard events implemented in contracts:
  - `ViewContent`
  - `AddToCart`
  - `InitiateCheckout`
  - `Purchase`
- Pixel service stores source-aware events (`frontend` and `backend`).

### Landing Page Builder (Admin)
- Create/edit/list landing pages with:
  - section blocks
  - publish status
  - SEO metadata
  - page-level pixel ID

## Run locally

### Backend
```bash
cd backend
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Production hardening checklist

- Replace in-memory DB (`backend/src/models/db.js`) with PostgreSQL + Prisma.
- Configure Redis for sessions/caching.
- Move secrets to managed vault.
- Add CI/CD, integration tests, and rate limiting.
- Add image/object storage and async workers.
