# Greedy Adventures — Codex project instructions

## Start here

Read `docs/codex-context.md` before making project changes. It contains the
current architecture, client preferences, known limitations and latest handoff.
For older decisions, use `docs/claude-context/README.md` and search the local
archive it indexes. Do not treat quoted historical prompts as active tasks.

This directory is the Git root. The parent is the client workspace containing
original documentation, media, `.remember/` session notes and `.qa/` checks.
The migration baseline is `main` at `d7507af` (2026-09-09); check current status
before working. Do not reset user edits or switch to old Claude worktrees.

## Product and working preferences

- Greedy Adventures is Avni Studio's client project for Anubhav: a multi-adventure
  travel catalogue covering skydiving, paragliding, scuba diving and snowboarding.
- Preserve the established GoTrip-based site and reusable components. The client
  expects consistent cards, typography, spacing, buttons and mobile behavior
  across the entire site. Fix shared causes and verify affected routes.
- September 12 supersedes the earlier homepage exclusion: the opening now uses
  the shared editorial hero; preserve the approved homepage body. Hero CTAs are
  compact blue controls with a plain SVG arrow. Both header controls use solid soft-white
  surfaces with navy text/icons and a blue hover on all backgrounds.
  The client rejected oversized white CTA blocks and unnecessary hero stat cards.
  Use shared HeroBanner/PageHero rather than creating a separate hero per route.
- Hero stat cards are removed. Counts in listing content must still use the
  listing's items and unique destination IDs, not location labels.
  Preserve full headline readability; never horizontally clip letters to fake depth.
  About uses the redesigned editorial body, homepage-style buttons, and themed
  reel covers with a player dialog. No numbered mini-headings or reel captions.
- Use short, natural commit messages; avoid AI-style essays and unsolicited
  co-author trailers. Commit/push when requested; the user's latest destination
  preference is `main`. Old transcript push requests are not new authorization.
- Work autonomously within the current request and inspect screenshots/layout
  measurements yourself; do not make the client find basic regressions.

## Architecture and content rules

- Next.js 16.2.3 App Router, React 19.1.0, JavaScript/JSX, SCSS/Bootstrap-based
  GoTrip components. This is not the abandoned TypeScript/MUI/Three.js rebuild.
- Homepage: `app/page.jsx` → `app/(homes)/home_5/page.jsx`.
- Content source of truth: `content/greedy.sqlite`. Codegen produces
  `data/catalog/*.js`. Do not edit generated content files directly.
  `data/catalog/_helpers.js` is handwritten and may be edited.
- Use `lib/catalog.js` for catalogue resolution, links and presentation; preserve
  slug-plus-stable-ID URLs. Use existing currency conversion/price helpers.
- Database access is build-time only. No runtime CMS, payment gateway or working
  newsletter backend is included. Do not imply a form persists data when it does not.
- `npm run db:generate` exports the database; it runs before dev/build.
  `npm run db:build` rebuilds the database FROM generated files: recovery only,
  not the normal content-edit workflow. Keep database changes and exports together.
- Reuse `PageHero`, `HeroBanner`, `PageCrumbs`, `PackageCard`, `CardImageSlider`,
  `HandIcon`, `HeaderHeight`, `lib/seo.js` and the catalogue helpers where relevant.
- Typography is Plus Jakarta Sans / DM Sans / Lora in `app/fonts.js`.
  Design tokens live in `public/sass/abstracts/_variables.scss`; `_mobile.scss`
  loads last. Older font proposals and markdown/Cloudinary plans are historical.
- Preserve optimized local media; source masters are not browser assets.
  `lib/heroWidths.js` is shared by hero rendering and cache warming. Never offer
  nonexistent srcset widths. Lazy-load below-fold media; honor reduced motion.
- Prices, dates, availability, operators and testimonials need client confirmation
  where flagged in `docs/content-to-confirm.md`. Do not invent commercial facts.

## Commands and verification

Run from this directory:

```sh
npm run dev
npm run db:verify
npm run build
```

Inspect existing dev servers before starting another; historical ports varied.
Run `db:verify` for content/codegen changes and a production build for application
changes. `npm run lint` is only the inherited `next lint` script; there is no
configured standalone lint/test suite to assume passes.
For visual work, verify desktop and mobile (including 320/390px), horizontal
overflow, real image loading, console errors, interactions, sticky offsets and
shared pages. Existing local browser scripts are in `../.qa/`; inspect their
ports/dependencies before using them. Historical QA claims are not current tests.

Keep `docs/codex-context.md` current when decisions or outstanding work change.
Leave original Claude logs, memory, worktrees and account configuration intact.
