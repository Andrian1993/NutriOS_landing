# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Waitlist landing page for **NutriOS** ("Personal Nutrition OS"). Single page, no router, no backend. [SPEC.md](SPEC.md) is the source of truth for content, section order, UX, visual direction, accessibility and Definition of Done — consult it before changing copy or behavior.

Stack: Vite 8 · React 19 · TypeScript 7 · oxlint · plain CSS with design tokens (no UI framework, no CSS-in-JS, no state library) · vanilla JS runtime of the taste-skill design kit in `public/assets/`.

## Commands

```bash
npm run dev       # dev server
npm run build     # tsc -b (type check) + vite build → dist/
npm run lint      # oxlint (config: .oxlintrc.json)
npm run preview   # serve dist/
```

There is no test runner. Verify changes with `npm run build` (type check) and `npm run lint`.

## Language

SPEC.md is written in English and says the UI is English, but the project was deliberately translated: **the UI, code comments and README are in Russian.** Keep new copy and comments in Russian.

## Architecture

- **All visible copy lives in [src/content/landing.ts](src/content/landing.ts)** (`landingContent`). Components read from it; don't hardcode strings in JSX. Section anchor ids come from `sectionIds` there (note `safety` maps to the `about` anchor). Mock data for the dashboard preview is in `src/content/dashboardMock.ts` and must stay clearly labelled as a concept.
- **Page composition**: [src/app/App.tsx](src/app/App.tsx) renders `Navbar` (fixed), 8 sections from `src/components/landing/` in SPEC order, then `Footer`. The waitlist section (`FinalCtaSection`, anchor `waitlist`) is the **last child of `<main>`** (so skip link / landmark navigation reach the form); it is dark and `Footer` continues the same background, forming one closing screen. Critical Geist woff2 files get `<link rel="preload">` injected at build time by a small plugin in `vite.config.ts`.
- **`Section`** ([src/components/layout/Section.tsx](src/components/layout/Section.tsx)) is the wrapper every landing section uses: sets `id`, `aria-labelledby`, `tabIndex=-1` (focus target for anchor navigation), a `tone` (`warm` | `surface` | `forest`), an optional `viewEvent` (fires once via `useTrackView`), `screens` / `phoneScreens` (1|2 — section height in viewports, via `--h` / `--hm`), `moment` (→ `data-moment`) and `containerClassName`. Rule: one section = one or two screens; no eyebrows above headings.
- **Design-kit runtime** (taste skill, copied to `public/assets/`): `useKitRuntime` (called in `App`) dynamically imports `motion/motion.js` (hero entrance via `data-enter`, button step/press, card lift), `moments/moments.js` (`word-highlight` in Problem, `pinned-chapters` in How it works) and `diagrams/diagram.js` (`data-diagram` JSON spec in Philosophy; ~90 KB, so it loads lazily — when the diagram nears the viewport or on browser idle, whichever comes first). CSS is linked from `index.html`, which also sets `m-enter` / `mo-js` with timed fallbacks and has `<link rel="modulepreload">` for the motion/moments modules so they download in parallel with the bundle — keep that list in sync when moments change. `diagram.css` loads non-blocking (preload → stylesheet), so `.ctx-panel` reserves its own `min-height`. Don't add your own transforms/transitions on buttons or cards — the motion layer owns them. `public/assets/**` is excluded from oxlint.
- **Photos**: `Photo` ([src/components/ui/Photo.tsx](src/components/ui/Photo.tsx)) serves `public/assets/img/photo-<id>-{500,960,1280}.jpg` with srcset. Current images are licensed stand-ins (credits in `footer.photoCredits` and `public/assets/img/credits.json`) — replace with own photography and update credits.
- **Anchor navigation**: use `handleAnchorClick` / `scrollToSection` from `src/lib/scroll.ts` — smooth scroll respecting `prefers-reduced-motion`, moves focus to the section, doesn't change the URL.
- **Analytics**: Vercel Web Analytics (`@vercel/analytics`, user-approved) — `<Analytics />` from `@vercel/analytics/react` in `App` collects page views. `track()` in `src/services/analytics.ts` dispatches a `nutrios:analytics` CustomEvent on `window` and forwards it to Vercel's `track()` as a custom event. Don't add other trackers. Event names are a closed union type — add new ones there. Never put email or other PII in payloads.
- **Waitlist** (`src/services/waitlist.ts`): POSTs `{ email }` to `VITE_WAITLIST_ENDPOINT` (see `.env.example`). If unset, throws `WaitlistNotConfiguredError` and the form shows an "unavailable" state — **never fake success**. `WaitlistForm` implements the SPEC §4.3 states: idle / invalid / submitting / success / error / unavailable.
- **Styles**: `src/styles/global.css` imports fonts (Geist + JetBrains Mono via @fontsource-variable), `tokens.css` (palette, type scale, spacing, 12-col grid tokens, plus kit alias tokens like `--bg`, `--ink`, `--accent` — use tokens, and note the contrast comments on muted colors), `components.css` (`.container.wrap`, `.section`, `.split`, `.app-window`, `.photo`, `.concept-badge`), `utilities.css`. Component-specific CSS sits next to the component (`Foo.css`). UI mocks carry `data-ui` attributes; content must stay visible without JS and under reduced-motion.

## Product constraints (from SPEC §0, §9, §11)

- NutriOS is positioned as nutrition **education / meal-planning assistance**, not a medical service, calorie counter or diet generator. Don't add medical, weight-loss or health-outcome claims, or present it as guidance for medical conditions, pregnancy, eating disorders or serious allergies.
- Don't invent testimonials, user counts, ratings, certifications, compliance (HIPAA/GDPR), encryption or other privacy guarantees, or backend endpoints.
- Every visible control must work; no decorative fake controls.
- Legal/contact URLs in `legal` (landing.ts) are `null` until provided — they render as "скоро" (not links) or are hidden. Don't fabricate them.
- Out of scope: auth, real app/backend, AI integration, payments, external integrations.
