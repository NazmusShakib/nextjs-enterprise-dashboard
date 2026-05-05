# Vision UI Dashboard (Next.js)

Production-ready Next.js App Router dashboard foundation with app-scoped routing, modular feature structure, typed API skeleton, and test setup.

![Dashboard Preview](./public/screenshot.png)

## Tech Stack

- `next@16` + App Router
- `react@19` + `typescript@5`
- `@mui/material` + `@emotion/*` (design system and styling)
- `zustand` (global client state)
- `apexcharts` + `react-apexcharts` (charts)
- `react-icons` (icons)
- `vitest` (unit tests)
- `@playwright/test` (e2e)

## Quick Start

### 1) Prerequisites

- Node.js `>=20` (project uses `.nvmrc` with `20.20.0`)
- npm

### 2) Install

```bash
npm install
```

### 3) Environment Setup

```bash
cp .env.example .env.local
cp .env.test.example .env.test
```

Use `.env.production.example` as the template for deployment variables.

### 4) Run Dev Server

```bash
npm run dev
```

Open `http://localhost:3000`.

## Scripts

```bash
npm run dev         # start local dev server
npm run build       # production build
npm run start       # run production server
npm run typecheck   # TypeScript checks + route typegen
npm run test        # unit tests (Vitest)
npm run e2e         # end-to-end tests (Playwright)
```

## Route Overview

- Public auth pages:
  - `/signin`
  - `/signup`
- App scoped routes:
  - `/apps/{appKey}/dashboard`
  - `/apps/{appKey}/blank`
  - `/apps/{appKey}/blank-two`
  - `/apps/{appKey}/zustand-demo`
  - `/apps/{appKey}/api-demo`
- Error pages:
  - `/401`, `/404`, `/501`

## Project Structure

```text
app/                    Next.js route entrypoints
features/               Feature and module implementations
features/apps/modules/  App-specific modules (ticket/crm/subscription)
shared/                 Shared dashboard shell blocks
components/             Reusable UI primitives
layouts/                Structural page shells
lib/                    Utilities, API helpers, navigation/proxy helpers
store/                  Zustand stores
tests/                  Vitest + Playwright tests
docs/                   Developer documentation
```

## Extend This Project

Use the full engineering guide here:

- [Developer Guidelines](./docs/DEVELOPER_GUIDELINES.md)

This includes:
- how to add new app pages/features
- where to place components/services/state
- API and middleware/proxy extension patterns
- testing and delivery checklist
