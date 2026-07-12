# Afri General — Design System

**Chosen direction: Design A “Heritage Editorial”** (client selection, 2026-07-12) — now
served at the site root. Design B “Showroom Bold” remains in git history for reference.
Brand orange `#EF8236` extracted from the AFRI logo. Tagline everywhere:
*“Experience, Original Quality, Every Time.”* Trust spine: sole authorized LG agent /
authorized HP agent / genuine vs grey market.

## Design A — “Heritage Editorial”

White-dominant, premium, editorial. The trust story is told like a magazine feature.

- **Pattern**: Trust & Authority — proof high on every page (agency badges, originality strip).
- **Surfaces**: white + warm off-white (`#FAF6F0`); dark editorial footer band (`#211A14`).
- **Orange**: accents only — eyebrow labels, CTA buttons (deep `#C2410C` for contrast), rules, icon strokes, the logo’s dotted-Africa motif as a background texture.
- **Type**: Playfair Display (display serif) + Inter (body). Generous scale contrast.
- **Shape**: soft — `1.25rem` card radius, pill buttons, hairline warm borders.
- **Motion (Framer Motion)**: calm fade-and-rise (24px, ~0.5s, easeOut), 60ms stagger,
  underline-grow hovers, gentle card lift.
- **Interactive hero** (`src/designs/a/Hero.tsx`): word-by-word headline reveal;
  product card with cursor-tracking 3D tilt (spring-smoothed rotateX/rotateY,
  preserve-3d with layered translateZ depths), idle float, pulsing tint blob,
  cursor-following sheen, drifting trust badges, and an auto-rotating featured-product
  carousel (4.5s, crossfade via AnimatePresence, pause on hover, clickable dots).
  Fully static under `prefers-reduced-motion`.

## Shared

- Tokens are one vocabulary (`bg-brand`, `text-ink`, `font-display`, `rounded-card`,
  `shadow-lift`…) scoped by `.design-a` / `.design-b` in `src/app/globals.css`.
- WhatsApp (+211 926 605 084) and call CTAs get equal-or-greater weight than card checkout.
- Payments run through `src/lib/payments` (demo provider now, Stripe drop-in later).
- Accessibility: AA contrast pairs chosen per surface; focus rings kept; reduced-motion respected.
