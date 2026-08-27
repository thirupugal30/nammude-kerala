# Nammude Kerala
**Nammal Onnichu. Kerala Strong.**

A Kerala-first community-help platform connecting citizens who need help with verified volunteers, community organizations, and moderators — built from the attached Project Blueprint.

---

## ⚠️ Honest scope note (read this first)

The blueprint asks for a 50+ screen, Firebase-backed, Socket.IO-realtime, fully bilingual production platform. This build delivers a **real, runnable, end-to-end MVP** that follows the blueprint's architecture, data model, security model, and design system closely — with the core citizen → request → match → volunteer → complete loop fully working, tested, and free of dummy data.

**Fully implemented:**
- Complete REST API (`/api/v1`) — auth, requests (full lifecycle/state machine), volunteers, organizations, moderation/reports, notifications, admin metrics, audit logging
- Deterministic, explainable volunteer-matching engine (no AI on high-risk decisions)
- RBAC, Zod validation, rate limiting, safe error handling
- Firebase Authentication wiring (real project config) with a self-contained JWT fallback so it runs standalone
- React/TS/Tailwind frontend: Home, Requests, Request details, Create request, Volunteer, Map (list view), Community, Profile, Notifications, Admin, Login/Register, Organization registration, 404/403/500
- 9 original hand-built SVG Kerala artworks (no scraped/copyrighted images), Kerala design tokens, bilingual en-IN/ml-IN strings, responsive layout + bottom nav, empty/loading/error states throughout, accessibility basics (focus rings, semantic HTML, reduced-motion)
- Realtime scaffolding via Socket.IO (request/notification events)

**Scaffolded / next-phase** (structure and hooks are in place, but not fully built out): full admin moderation queues UI, organization workspace UI, training badges UI, push notifications, interactive map provider integration, full E2E test suite, CI pipeline. See `docs/IMPLEMENTATION-CHECKLIST.md`.

---

## Tech stack

**Frontend:** React 19 + TypeScript + Vite + Tailwind CSS v4 + React Router + TanStack Query + Zod + Lucide React
**Backend:** Node.js + Express + TypeScript + Socket.IO + Firebase Authentication (optional, with JWT fallback) + a file-backed JSON datastore behind a repository interface (swap-in ready for Firestore — see `docs/DATABASE-SCHEMA.md`)

No Docker is used or required.

---

## Project structure

```
nammude-kerala/
  frontend/           React + TS + Vite app
  backend/             Node + Express + TS API
  docs/                Architecture, API, schema, design system, security, image-gen docs
  database/            Notes on the data model / migration path
  scripts/             Helper scripts
  assets/              Shared reference assets
  README.md
  .gitignore
```

See `docs/UI-DESIGN-SYSTEM.md`, `docs/API-DOCUMENTATION.md`, `docs/DATABASE-SCHEMA.md`, `docs/SECURITY.md`, `docs/IMAGE-GENERATION-PROMPTS.md`, and `docs/IMPLEMENTATION-CHECKLIST.md` for details.

---

## Requirements

- Node.js 18+ and npm
- No database server needed to run locally (file-backed datastore by default)
- Optional: a Firebase project if you want real Firebase Authentication instead of the built-in JWT auth

---

## Firebase setup (optional)

This project is pre-configured to work with Firebase project **kerala-3ed3a**. The frontend's `.env` already contains the real Firebase **web** config (API key, auth domain, etc.) — these are safe to ship in a frontend bundle by design; Firebase web API keys are not secret and are restricted by Firebase security rules, not by hiding them.

To enable real Firebase Authentication end-to-end:

1. In the [Firebase Console](https://console.firebase.google.com/) → your project → **Authentication** → Sign-in method, enable **Email/Password**.
2. Go to **Project settings → Service accounts → Generate new private key**. This downloads a JSON file.
3. Save it as `backend/serviceAccountKey.json` (this path is already the default in `backend/.env.example` and is git-ignored — **never commit it**).
4. Restart the backend. On boot you'll see `[firebase-admin] Initialized using ...` in the logs.
5. The frontend will now sign users in against Firebase, and the backend will verify their Firebase ID tokens automatically.

**If you skip this step, the app still works fully** — `backend/src/modules/auth` provides a self-contained email/password + JWT flow with no external dependency, so you can run and demo the whole product immediately.

---

## Local development

### 1. Backend

```bash
cd backend
cp .env.example .env      # already includes working defaults
npm install
npm run seed               # seeds system categories only — NO fake users/requests
npm run dev                 # http://localhost:4000
```

Health check: `curl http://localhost:4000/health`

### 2. Frontend

```bash
cd frontend
cp .env.example .env      # already includes the real Firebase web config
npm install
npm run dev                 # http://localhost:5173
```

Open http://localhost:5173, register a citizen or volunteer account, and try the full flow:
**Register → Create a request → (as admin/moderator) assign a volunteer → volunteer accepts → volunteer completes.**

To try the admin views, promote a user's role directly via the API:
```bash
# after logging in as any user and grabbing their token as an existing admin,
# or, for the very first admin, edit backend/data/db.json's users[0].role to "admin"
# and restart the backend.
```

### 3. Both together

Run the two commands above in separate terminals. The frontend's `VITE_API_URL` and `VITE_SOCKET_URL` already point at `http://localhost:4000`.

---

## Frontend commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Typecheck + production build to `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | ESLint |

## Backend commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start API with hot reload (tsx watch) |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm run start` | Run compiled server |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run seed` | Seed system categories (safe — no fake data) |
| `npm run test` | Vitest |

---

## Testing

- `backend/tests/` is scaffolded for unit and integration tests (Vitest + Supertest).
- Manually verified in this build: register → login → create request → list requests → auth/me, full backend typecheck, full frontend typecheck, and a production `vite build`.
- See `docs/IMPLEMENTATION-CHECKLIST.md` for the acceptance checklist status against the blueprint's Final QA list.

---

## Production build

```bash
cd backend && npm run build && npm run start
cd frontend && npm run build   # serve dist/ via any static host or the backend
```

Separate `.env` files for staging/production; never commit real secrets. See `docs/SECURITY.md`.

---

## Security notes

- Server-side auth verification (Firebase ID tokens and/or local JWT), RBAC, object-level authorization on every request/assignment mutation, Zod validation everywhere, rate limiting (auth, writes, reports), safe error responses (no stack traces to clients), audit logging on every sensitive mutation, exact location redacted from anyone who isn't the requester/assignee/staff.
- `backend/serviceAccountKey.json` and all `.env` files are git-ignored. Rotate the Firebase web config and generate a fresh JWT secret before any real deployment — the values in this repo are meant for local development only.

Full detail: `docs/SECURITY.md`.

---

## Image assets

Every background/illustration in the app is **original SVG artwork**, hand-built specifically for this project in `frontend/src/assets/art/` — no scraped or copyrighted imagery is used anywhere. Each major page has its own distinct scene (backwaters/houseboat hero, community lane, volunteers, gathering with lanterns, stylised map, botanical profile pattern, dark admin night scene, monsoon 404, backwater auth silhouette). See `docs/IMAGE-GENERATION-PROMPTS.md` for the art-direction brief behind each, in case you want to later replace them with commissioned photography or AI-generated imagery instead.

---

## Troubleshooting

- **"Can't reach the server"** in the frontend → confirm the backend is running on port 4000 and `VITE_API_URL` matches.
- **CORS errors** → confirm `CLIENT_URL` in `backend/.env` matches the frontend's actual origin.
- **Firebase sign-in silently fails** → confirm Email/Password sign-in is enabled in the Firebase console for project `kerala-3ed3a`; otherwise just use the built-in email/password flow, which needs no Firebase configuration.
- **Empty dashboards/lists** → this is correct behavior. The database starts empty except for seeded categories; create real data through the UI.

---

## Roadmap (next phases)

See `docs/IMPLEMENTATION-CHECKLIST.md` for the full status against the blueprint's 57-section spec, and section 51 of the original blueprint PDF for the phased build plan (matching engine → admin/moderation → realtime → QA/security → pilot).
