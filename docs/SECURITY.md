# Security Notes

## Authentication
- Two accepted token types on every protected route: a Firebase ID token
  (verified server-side via `firebase-admin`, only if
  `backend/serviceAccountKey.json` is present) or this project's own
  bcrypt+JWT flow. Either way, verification happens **server-side** on every
  request — the frontend role shown in the UI is never trusted by itself.
- Passwords are never stored in plaintext (`bcryptjs`, 10 rounds). Firebase-
  managed users have no local password at all.

## Authorization
- RBAC middleware (`requireRole`) on every staff/admin route.
- Object-level authorization in every service function (e.g. a citizen can
  only cancel their own request; a volunteer can only accept their own
  assignment) — see `backend/src/modules/requests/requestsService.ts` and
  `assignmentsService.ts`.
- Location precision is redacted server-side (`redactLocation`) for anyone
  who is not the requester, the assigned volunteer, or staff — never left to
  the frontend to hide.

## Input validation
- Every request body is parsed through a Zod schema before touching a
  service. Validation errors return `422` with per-field messages, never a
  stack trace.

## Rate limiting
- Global limiter on `/api/*`.
- Stricter limiters on `/auth/*` (20/15min), report creation (15/hour), and
  general writes (30/min) — see `backend/src/middleware/rateLimit.ts`.

## Error handling
- Central `errorHandler` never leaks internals to the client in production;
  in development it appends a `debug` field for local troubleshooting only.

## Secrets
- `.env` and `serviceAccountKey.json` are git-ignored on both frontend and
  backend. The values shipped in `.env.example` are meant for local
  development against the `kerala-3ed3a` Firebase project only — rotate them
  before any real deployment.
- Firebase **web** config (API key, project id, etc.) is safe to ship in a
  frontend bundle; it identifies the project, it does not authorize
  privileged access. Actual access control lives in Firebase Auth + your
  Firestore/Storage security rules and, in this backend, RBAC middleware.

## Audit logging
- Every sensitive mutation (status transitions, assignment decisions,
  moderation actions, role changes, suspensions) writes to `auditLogs` with
  actor, action, entity, and timestamp — never secrets or private documents.

## Known gaps for a real production deployment
- No CSRF protection layer (this API is bearer-token based, not
  cookie-session based, which mitigates most CSRF risk, but review before
  going live).
- No file-upload virus/MIME scanning yet — `multer` is installed but no
  upload endpoint is wired in this build.
- No automated security test suite yet (IDOR/role-escalation tests are
  scaffolded as a checklist item in `docs/IMPLEMENTATION-CHECKLIST.md`, not
  yet written).
