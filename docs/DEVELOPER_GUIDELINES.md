# Developer Guidelines

This guide explains how to extend features in this project without breaking routing, module boundaries, or shell behavior.

## 1) Architecture Rules

```text
app/                     Route entrypoints only
app/apps/[appKey]/       App-scoped routes
features/                Business and page implementations
features/apps/modules/   Ticket/CRM/Subscription module implementations
shared/                  Shared dashboard shell pieces
components/              Reusable UI primitives
layouts/                 Structural shells (auth/page/dashboard wrappers)
lib/                     Core utilities (API, navigation, proxy pipeline)
store/                   Zustand stores
context/                 Vision UI shell context state
tests/                   Unit and e2e tests
```

### Non-negotiables

1. Keep route files in `app/` thin.
2. Keep domain logic in `features/`.
3. Keep layout wrappers in `layouts/` only.
4. Add reusable widgets to `components/` or `shared/` (not route files).
5. Use `.tsx` / `.ts` only; no new `.jsx`.

## 2) Feature Extension Playbook

### Add a new app-scoped page

Example: `/apps/{appKey}/reports`

1. Create route entrypoint:
   - `app/apps/[appKey]/reports/page.tsx`
2. Create feature page:
   - `features/reports/pages/reports-page.tsx`
3. Use existing shell if needed:
   - `layouts/page-shell.tsx`
4. Register left-nav route:
   - `features/navigation/nav-links.tsx`
5. Add test coverage:
   - unit + e2e route smoke

Route entrypoint pattern:

```tsx
import ReportsPage from "features/reports/pages/reports-page";

export default ReportsPage;
```

### Add a new app module

1. Create module folder:
   - `features/apps/modules/<app-key>/`
2. Add module pages under:
   - `features/apps/modules/<app-key>/pages/`
3. Export module config from:
   - `features/apps/modules/<app-key>/index.ts`
4. Register in:
   - `features/apps/modules/registry.ts`
5. Make sure routes resolve via:
   - `features/apps/components/module-section-page.tsx`

## 3) State Management Rules

Use this order:

1. Local state (`useState`, `useReducer`) for page-local UI.
2. `context/index.tsx` only for shell-wide UI controls (sidenav/navbar/configurator/theme mode).
3. `store/` (Zustand) for cross-page client state.

Avoid:

1. API side effects directly in shared UI components.
2. Mixing server concerns in Zustand stores.
3. Growing shell context into business state.

## 4) API Layer Pattern

Use:

1. Contracts: `lib/api/contracts/*`
2. Typed client: `lib/api/client.ts`
3. Response helpers: `lib/api/response.ts`
4. Feature service wrappers: `features/<feature>/services/*`
5. Route handlers: `app/api/<resource>/route.ts`, `app/api/<resource>/[id]/route.ts`

Reference implementation:

- `features/api-demo/services/demo-items-api.ts`
- `app/api/demo-items/route.ts`
- `app/api/demo-items/[id]/route.ts`

## 5) Proxy/Middleware Pattern (for auth + roles)

Pipeline entry:

- `proxy.ts`
- `lib/proxy/run-pipeline.ts`
- `lib/proxy/handlers/*`

Recommended handler order:

1. alias canonicalization
2. auth session guard
3. role/permission guard
4. telemetry/audit (optional)

Keep proxy checks fast. Do heavy authorization on server actions/API routes.

## 6) UI and Component Standards

1. Keep cards/tables spacing consistent with existing dashboard sections.
2. Prefer existing Vui/MUI patterns before adding new abstractions.
3. Use strong prop typing, no `any`.
4. Keep interaction behavior explicit (no hidden auto-state side effects).

## 7) Testing and Delivery Checklist

Before merge:

```bash
npm run typecheck
npm run test
npm run build
npm run e2e
```

## 8) Environment Conventions

Templates committed:

- `.env.example`
- `.env.test.example`
- `.env.production.example`

Usage:

1. `.env.local` for local development.
2. `.env.test` for test overrides.
3. Production values in deployment environment config.

Security:

1. Do not put secrets in `NEXT_PUBLIC_*`.
2. Only browser-safe values go in `NEXT_PUBLIC_*`.
