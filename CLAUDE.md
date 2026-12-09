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
7. **Styling uses design tokens** (CSS variables in `src/index.css`). No one-off colors.
8. **Keep it lean.** No backend, no real forms or payments, no tests beyond what's needed. Note "with more time" ideas in `docs/logs.md` instead of building them.
9. Log assumptions, decisions, AI workflow notes and time in `docs/logs.md` as work happens.

## Commands
- `npm install`, then `npm run dev` (local), `npm run build` (type-check + build), `npm run lint`.
