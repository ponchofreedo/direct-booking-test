# CLAUDE.md: build rules for the Evolve direct booking prototype

Take-home case study prototype: a redesigned direct-booking checkout for evolve.com
(drop-off #3, checkout to confirmed booking). Time box is 2 to 3 hours, so keep it lean.

## Stack
- React + TypeScript (Vite), Tailwind CSS v4, shadcn/ui, React Router. Deployed to Vercel (`vercel.json` handles SPA routes).
- shadcn components live in `src/components/ui`. Add new ones with `npx shadcn@latest add <name>` from your machine.
- Path alias: `@/` maps to `src/`.

## Routes (the flow)
`/` search results → `/listing/:id` listing detail → `/checkout/:id` checkout → `/confirmation/:id` confirmation.
Main flow uses `lakeside-cabin`. Recovery paths (hold dates, share with co-deciders, reminders) get added later.

## Rules
1. **One pricing source.** Every price, fee, tax, total, date and refund tier comes from `src/data/listing.ts`
   via `quote()`. Never hard-code or recompute a price in a component. Totals must match on every screen.
2. **Mock data is labeled.** Anything invented is marked MOCK in code and visible as mock in the UI.
   No invented data presented as fact (no fake reviews, fake scarcity, or real-looking stats).
3. **Each fee has a one-line explanation** in the data module.
4. **No fake urgency.** Popularity or scarcity signals are a labeled nice-to-have placeholder only, never a focal point.
5. **Collapsed fees must never make the total look lower.** The total shown first always includes all fees and taxes.
6. **Mobile-first.** Design and check at phone width first; group decisions happen on phones.
7. **Styling uses design tokens** (CSS variables in `src/index.css`). No one-off colors. See "Design tokens" below.
8. **Keep it lean.** No backend, no real forms or payments, no tests beyond what's needed. Note "with more time" ideas in `docs/logs.md` instead of building them.
9. Log assumptions, decisions, AI workflow notes and time in `docs/logs.md` as work happens.

## Design tokens
Source: evolve.com screenshots. Raw values live in `src/index.css` as `--evolve-*`; components only use the semantic classes below.

**Color roles**
| Class | Value | Use |
|---|---|---|
| `text-foreground` | #093f46 ink | All headings and body text |
| `text-muted-foreground` | #557479 (derived) | Secondary text, captions |
| `bg-primary` / `ring` | #1ab2c5 teal | Brand + interactive fills (selected states, toggles, focus ring). Label on teal is ink, never white |
| `text-link` / `text-teal-strong` | #0e7c8a teal-strong | Text links and any small teal text or icons. #1ab2c5 is 2.56:1 on white, so it is never used for text |
| `bg-cta` | #d24f45 red | Primary CTA only. See CTA rule |
| `bg-tag` | #854592 plum | Tags/badges, white label |
| `bg-accent-sun` / `bg-accent-teal` / `bg-accent-lime` | 15% tints | Accent palette: soft backgrounds behind icons and graphics (e.g. refund timeline tiers). Never for text or as the only signal |
| `text-destructive` | #d24f45 | Errors only, text/icon level |

**CTA rule (strict).** `<Button variant="cta" size="lg">` appears exactly twice in the whole flow:
1. Listing page: go to checkout. 2. Checkout: complete booking.
Every other action near them uses `variant="cta-outline"` (same red, outline, less obstructive) or a teal/ghost/link variant. Red label text is 4.25:1 on white, so CTA labels stay at `size="lg"` (18px bold) to pass AA large text.

**Type.** Nunito (`font-heading`, 600 to 800) for h1 to h4 and card titles. Montserrat (`font-sans`, 400 to 700) for everything else. Both load from Google Fonts in `index.html`.

**Radius.** `rounded-control` 16px for buttons and interactive elements, `rounded-field` 12px for inputs and small media, `rounded-card` 24px for cards and large media, `rounded-full` for tags and pills.

**Spacing.** A 4px base unit (Tailwind default): use steps 1, 2, 3, 4, 5, 6, 8, 10 (4, 8, 12, 16, 20, 24, 32, 40px), then 12 and 16 for page-level gaps. It moves in 4px steps up to 24, then 8px steps. Avoid odd steps like 7 or 9.

## Commands
- `npm install`, then `npm run dev` (local), `npm run build` (type-check + build), `npm run lint`.
