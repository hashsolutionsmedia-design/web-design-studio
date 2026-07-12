# Afri General — Design Directions

One shared content set + IA, two visually distinct systems. Brand orange `#EF8236`
extracted from the AFRI logo. Tagline everywhere: *“Experience, Original Quality, Every Time.”*
Trust spine: sole authorized LG agent / authorized HP agent / genuine vs grey market.

## Design A — “Heritage Editorial” (`/a`)

White-dominant, premium, editorial. The trust story is told like a magazine feature.

- **Pattern**: Trust & Authority — proof high on every page (agency badges, originality strip).
- **Surfaces**: white + warm off-white (`#FAF6F0`); dark editorial footer band (`#211A14`).
- **Orange**: accents only — eyebrow labels, CTA buttons (deep `#C2410C` for contrast), rules, icon strokes, the logo’s dotted-Africa motif as a background texture.
- **Type**: Playfair Display (display serif) + Inter (body). Generous scale contrast.
- **Shape**: soft — `1.25rem` card radius, pill buttons, hairline warm borders.
- **Motion (Framer Motion)**: calm fade-and-rise (24px, ~0.5s, easeOut), 60ms stagger,
  slow hero image drift, underline-grow hovers, gentle card lift.

## Design B — “Showroom Bold” (`/b`)

Orange-dominant, kinetic, confident — a street-level showroom poster.

- **Pattern**: Feature-rich showcase — oversized type, product-forward blocks.
- **Surfaces**: brand orange `#EF8236` heroes/bands, warm cream page base (`#FFF6EC`),
  inverted near-black brown blocks (`#23150C`).
- **Contrast discipline**: body text on orange is always ink `#23150C` (white only for
  oversized display); buttons on orange are ink-filled or white-filled.
- **Type**: Archivo Black (uppercase display) + Archivo (body).
- **Shape**: sharp — small radius, 2px ink borders, hard offset shadows (6px 6px 0 ink).
- **Motion**: energetic — marquee tagline strips, spring slide-ins (±40px), snappy 250ms
  hovers with flood inversion (card flips to ink/cream), count-up stats.

## Shared

- Tokens are one vocabulary (`bg-brand`, `text-ink`, `font-display`, `rounded-card`,
  `shadow-lift`…) scoped by `.design-a` / `.design-b` in `src/app/globals.css`.
- WhatsApp (+211 926 605 084) and call CTAs get equal-or-greater weight than card checkout.
- Payments run through `src/lib/payments` (demo provider now, Stripe drop-in later).
- Accessibility: AA contrast pairs chosen per surface; focus rings kept; reduced-motion respected.
