# ODMS App (web)

A web version of the DA (delivery assistant) mobile app, used to test the DA APIs
(`/api/v1/app/...`) of `odms-backend` before the real mobile app is built.
Screens follow the Figma file "ODMS App — UI/UX Redesign".

## Stack

Same as the admin panel (`odms-frontend`):

- React + TypeScript, built with Vite
- Tailwind CSS v4 + shadcn/ui components (`src/components/ui`)
- React Router for pages, TanStack Query for server data, Zustand for the login session
- axios (`src/lib/api-client.ts`) adds the token and refreshes it on 401
- react-hook-form + zod for forms

## Run locally

```bash
npm install
cp .env.example .env   # point VITE_API_PROXY_TARGET at your backend
npm run dev            # http://localhost:5174
```

In dev, the browser calls `/api/...` on the Vite server and Vite forwards it to the backend,
so no CORS setup is needed. Port 5174 lets it run next to the panel (5173).

## Screens so far

| Path | Screen | API |
| --- | --- | --- |
| `/login` | Log in with SAP ID (da_code) + password; 409 "logged in on another device" sheet | `POST /app/auth/login` |
| `/change-password` | Forced after login when `must_reset` is true; also from Menu | `POST /app/auth/change-password` |
| `/` | Today: search bar, greeting, Dhaka clock, your details | `GET /app/auth/me` |
| `/search` | Customer search; each result shows up to 3 action buttons by priority (Deliver, Collect cash, Collect due, Add visit, Set/Update location) | `GET /app/customers/search` |
| `/menu` | Profile card, feature list (most "Soon"), log out sheet | `POST /app/auth/logout` |
| `/profile` | DA profile | `GET /app/auth/me` |

Invoices, Route and Overdue tabs are placeholders until their APIs are tested here.

## Folder layout

```
src/
  app/router.tsx            routes and guards
  components/               layout (mobile shell, header, bottom tabs), shared UI
  features/<feature>/       api.ts, hooks.ts, types.ts, components/, pages/
  lib/                      api client, query client, helpers
  stores/                   Zustand stores (login session)
```
