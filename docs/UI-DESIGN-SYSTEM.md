# UI Design System — Kerala Identity

Implemented in `frontend/src/index.css` (Tailwind v4 `@theme` tokens) per blueprint section 8.

## Color tokens
| Token | Hex | Use |
|---|---|---|
| `coconut-700` | #0B6B4A | Primary / buttons |
| `coconut-900` | #063B2C | Navigation / headings / deep surfaces |
| `coconut-500` | #0D8B73 | Backwater teal — secondary actions / map |
| `gold-500` | #D9A441 | Highlights / accents |
| `cream-100` | #FFF8EA | Hero surfaces |
| `danger-500` | #B63A3A | Urgent states only — used sparingly |

## Type
- Display/headings: serif (`Fraunces` fallback stack, with Malayalam serif fallback)
- Body: sans (`Inter` fallback stack, with Malayalam sans fallback)

## Components
`Button`, `EmptyState`, `SkeletonList`, `ErrorState`, `UrgencyBadge`, `StatusBadge`,
`AppShell` (TopBar + BottomNav), `RequestCard` — all in
`frontend/src/components/` and `frontend/src/features/`.

## Kerala visual language
Nine original SVG illustrations in `frontend/src/assets/art/` — see
`IMAGE-GENERATION-PROMPTS.md` for the brief behind each. No neon, no glow,
no glassmorphism, no stock photography — restrained, organic, warm.

## Motion
Skeleton shimmer only; `prefers-reduced-motion` disables all animation
globally via a CSS media query in `index.css`.

## Radius / shadow
12–18px card radius (`--radius-card: 16px`), soft natural shadows
(`--shadow-soft`, `--shadow-soft-lg`) — no hard drop shadows or glow.
