# Trim Time

Customer-facing site and staff admin for a Dublin barbershop: public booking plus authenticated management of services, barbers, weekly hours, and appointments.

The Express API lives in a separate repository: [Trim-time-backend](https://github.com/mohammadsaqib2064/Trim-time-backend).

## Overview

Trim Time is a React SPA. Guests land on a marketing page, book a chair (`/book`), and staff sign in at `/login` to use the dashboard. Browser calls go to `/api/...`. In local Vite they are proxied to the API; in production they use `VITE_API_URL`.

## Problem

Walk-in and phone booking does not show which barber is free, what the menu costs, or what the shop hours are. Staff need one place to change the menu, mark people checked in, and keep a weekly schedule.

## Solution

This app is the UI for that flow. Public pages read services, barbers, hours, and slot availability from the API. Booking posts a new appointment. Admin pages reuse the same data over an httpOnly cookie session.

## Features

- Landing page: about, live menu (euro prices and durations), visit copy
- Guest booking: service, barber, calendar day, time slot, contact fields
- Slot check against `/api/availability` so two guests cannot take the same barber/time
- Staff login and session via `/api/auth/*`
- Admin: dashboard counts, services CRUD, appointment status, barber roster, weekly schedule
- If the API is down, `src/data/initialData.js` is used as a cold-start fallback in the UI (not written to MongoDB)

## Tech stack

- React 19 and Vite 8
- React Router 7
- Tailwind CSS 3
- lucide-react
- Vercel (`vercel.json` SPA rewrite to `index.html`)

## Architecture

1. `AuthProvider` calls `GET /api/auth/me` with credentials.
2. `ShopProvider` loads public shop data on mount; appointment list loads only when a staff user is present.
3. `apiUrl()` in `src/lib/api.js` prefixes paths with `VITE_API_URL` (empty string in local Vite so the proxy applies).
4. Vite `server.proxy` and `preview.proxy` send `/api` to `http://localhost:3001`.
5. Admin routes sit under `ProtectedRoute` + `AdminLayout`. Unknown paths redirect to `/`.

```
Browser  →  Vite (dev) or Vercel (prod)
              │
              ├─ static UI
              └─ /api/*  →  Express (proxy locally, or VITE_API_URL in production)
```

## Project structure

```
.
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
├── tailwind.config.js
├── postcss.config.js
├── eslint.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── lib/api.js
    ├── lib/brandImages.js
    ├── data/initialData.js
    ├── context/          # Auth + shop providers and hooks
    ├── components/
    ├── layout/AdminLayout.jsx
    └── pages/            # Landing, Book, Login, Dashboard, Services, Appointments, Barbers, Schedule
```

Routes: `/`, `/book`, `/login`, `/dashboard`, `/services`, `/appointments`, `/barbers`, `/schedule`.

## Environment variables

Copy `.env.example` to `.env` if you need a production-style API origin in Vite. Do not commit `.env`.

| Variable | Purpose |
| --- | --- |
| `VITE_API_URL` | Origin of the Express API, no trailing slash. Leave empty locally so `/api` stays on the Vite host and is proxied. |

## Local development

The `dev` script starts Vite **and** `npm run dev` in `../server`. That matches a checkout where this repo and [Trim-time-backend](https://github.com/mohammadsaqib2064/Trim-time-backend) sit next to each other as `frontend/` and `server/`. If you only cloned this repo, clone the API as `../server` or run the API yourself and use `npm run dev:vite`.

```bash
npm install
npm run dev
```

UI: `http://localhost:5173`. API (when the sibling server is running): `http://localhost:3001`.

| Script | Command |
| --- | --- |
| `npm run dev` | Vite + sibling Express (`concurrently`) |
| `npm run dev:vite` | Vite only |
| `npm run build` | `vite build` |
| `npm run lint` | `eslint .` |
| `npm run preview` | `vite preview` (same `/api` proxy as dev) |

Configure the API with `server/.env` as described in the backend README (`MONGODB_URI`, `JWT_SECRET`, `CLIENT_ORIGIN=http://localhost:5173`).

## Demo accounts

Staff login is `/login`. The API seeds this user on first MongoDB connect if `admin` is missing (same password in `SKIP_MONGO` memory mode). It is a default bootstrap credential — change it before any real use. It is not a public marketing demo.

| Username | Password | Role | Note |
| --- | --- | --- | --- |
| `admin` | `admin123` | staff | Hardcoded default seed in the backend. Disposable; replace after first run. |

## Build

```bash
npm run build
```

Output is `dist/`.

## Deployment

GitHub repo homepage is [https://trim-time-frontend.vercel.app](https://trim-time-frontend.vercel.app). `vercel.json` rewrites all paths to `index.html`.

On Vercel, set `VITE_API_URL` to the public origin of the Express app (no trailing slash). The API must allow this Vercel origin in `CLIENT_ORIGIN` and use `credentials: true` cookies (production cookie flags are set on the server when `NODE_ENV=production`).

## Backend repository

https://github.com/mohammadsaqib2064/Trim-time-backend

## Live demo

https://trim-time-frontend.vercel.app
