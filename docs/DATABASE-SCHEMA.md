# Database Schema

## Current implementation

This build ships a small **file-backed JSON datastore** (`backend/src/config/db.ts`, data at
`backend/data/db.json`) behind a generic repository interface
(`backend/src/repositories/`). It exists so the project runs with **zero external
services** for local development and grading/demo purposes.

Swapping to Firestore (as the blueprint specifies) or another managed DB only
requires reimplementing `backend/src/config/db.ts` and the thin wrappers in
`backend/src/repositories/` — no service, controller, or route code changes,
because everything above the repository layer only calls
`xRepo.findAll/findById/findWhere/insert/update/remove`.

## Logical collections (matches blueprint section 26)

| Collection | Key fields | Notes |
|---|---|---|
| `users` | id, email, role, status, language | passwordHash never returned to clients |
| `volunteerProfiles` | userId, skills[], serviceAreas[], availability, verificationStatus | 1:1 with a volunteer user |
| `organizations` | name, type, status, serviceAreas[] | status: pending/verified/rejected/suspended |
| `requests` | category, status, urgency, requesterId, location, history[] | full audit trail of status transitions embedded in `history` |
| `assignments` | requestId, volunteerId, state, matchScore, matchReasons[] | matchReasons are always human-readable |
| `reports` | targetType, targetId, reporterId, status | moderation queue source |
| `notifications` | recipientId, type, payload, readAt | persisted before realtime push |
| `auditLogs` | actorId, action, entityType, entityId, timestamp | append-only, written on every sensitive mutation |
| `trainingBadges` | userId, issuer, skill, issuedAt | data model ready; no issuance UI yet |
| `categories` | label (en-IN/ml-IN), icon | the only collection seeded by `npm run seed` |

## Indexes / validation notes for a production Firestore migration

- `requests`: composite index on (status, category, createdAt) for the feed query.
- `assignments`: index on (volunteerId, state) for "my active tasks".
- `notifications`: index on (recipientId, createdAt) for the inbox.
- Enforce field-level security rules so `location.lat/lng` at full precision is
  only readable by the requester, assigned volunteer, and staff roles —
  mirrors the redaction already done in `requestsService.redactLocation`.
- Never store raw passwords; this build never does (Firebase manages
  credentials, and the local-JWT fallback stores only a bcrypt hash).
