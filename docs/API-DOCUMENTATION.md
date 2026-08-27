# API Documentation — Nammude Kerala

Base URL: `http://localhost:4000/api/v1`
Auth: `Authorization: Bearer <token>` — either a Firebase ID token or this project's own JWT (see `backend/src/middleware/auth.ts`).

## Auth
| Method | Path | Auth | Notes |
|---|---|---|---|
| POST | `/auth/register` | none | `{ email, password, displayName, role?, language? }`. role limited to citizen/volunteer for public signup. |
| POST | `/auth/login` | none | `{ email, password }` |
| GET | `/auth/me` | required | Current user profile |

## Requests
| Method | Path | Auth | Notes |
|---|---|---|---|
| GET | `/requests` | optional | Query: `status`, `category`, `mine=true`. Location redacted unless participant/staff. |
| GET | `/requests/:id` | optional | Single request |
| POST | `/requests` | citizen/volunteer/org_staff | Creates in `submitted` status |
| PATCH | `/requests/:id` | owner/staff | Edit while draft/submitted/review |
| POST | `/requests/:id/cancel` | owner/staff | |
| POST | `/requests/:id/review` | moderator/admin | submitted → review |
| POST | `/requests/:id/reject` | moderator/admin | `{ reason }` |
| GET | `/requests/:id/matches` | moderator/admin/org_staff | Returns ranked, explainable candidates |
| POST | `/requests/:id/assign` | moderator/admin/org_staff | `{ volunteerId }`, creates an assignment (offered) |
| POST | `/requests/:id/start` | assigned volunteer/staff | assigned → in_progress |
| POST | `/requests/:id/complete` | assigned volunteer/staff | in_progress → completed |
| POST | `/requests/:id/escalate` | moderator/admin/org_staff | `{ reason }` |

## Assignments
| Method | Path | Auth | Notes |
|---|---|---|---|
| GET | `/assignments/mine` | volunteer | Requests currently assigned to caller |
| POST | `/assignments/:id/accept` | volunteer (owner) | offered → accepted |
| POST | `/assignments/:id/decline` | volunteer (owner) | offered → declined |
| POST | `/assignments/:id/complete` | volunteer (owner) | accepted/in_progress → completed |

## Volunteers
| Method | Path | Auth | Notes |
|---|---|---|---|
| GET | `/volunteers/me` | volunteer | Own profile or null |
| PUT | `/volunteers/me` | volunteer | Upsert skills/areas/availability |
| GET | `/volunteers` | moderator/admin/org_staff | Filter by serviceArea/skill/verified |
| POST | `/volunteers/:id/verification` | moderator/admin | `{ status }` |

## Organizations
| Method | Path | Auth | Notes |
|---|---|---|---|
| POST | `/organizations` | any authenticated | Registers org, sets caller role to organization_staff |
| GET | `/organizations` | moderator/admin | Filter by status |
| GET | `/organizations/:id` | authenticated | |
| POST | `/organizations/:id/status` | moderator/admin | `{ status }` |

## Reports / Moderation
| Method | Path | Auth | Notes |
|---|---|---|---|
| POST | `/reports` | authenticated | `{ targetType, targetId, reason, details? }`, rate-limited |
| GET | `/reports` | moderator/admin | Filter by status |
| POST | `/reports/:id/resolve` | moderator/admin | `{ outcome: "resolved"\|"dismissed", note? }` |
| POST | `/moderation/users/:userId/suspend` | moderator/admin | `{ reason }` |
| POST | `/moderation/requests/:requestId/hide` | moderator/admin | `{ reason }` |

## Notifications
| Method | Path | Auth | Notes |
|---|---|---|---|
| GET | `/notifications` | authenticated | Own inbox, newest first |
| POST | `/notifications/:id/read` | authenticated | Marks as read |

## Admin
| Method | Path | Auth | Notes |
|---|---|---|---|
| GET | `/admin/metrics` | moderator/admin | Dashboard counts, all real (0 when empty) |
| GET | `/admin/users` | moderator/admin | Filter by role/status |
| POST | `/admin/users/:userId/role` | admin only | `{ role }` |
| POST | `/admin/users/:userId/reinstate` | moderator/admin | Un-suspend |

## Categories
| Method | Path | Auth | Notes |
|---|---|---|---|
| GET | `/categories` | none | System-configured, seeded once |

## Realtime (Socket.IO)
Connect to the backend origin with `auth: { token }` (same token as REST). Events:
`request.created`, `request.updated`, `notification.created` (emitted to `user:<id>` room).

## Error shape
```json
{ "error": { "code": "VALIDATION_ERROR", "message": "...", "details": [...] } }
```
