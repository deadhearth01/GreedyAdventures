# Greedy Adventures — project handoff for Codex

Migrated 2026-09-09 from project-specific Claude Code conversations, memory,
`.remember/`, repository documents and current source. This is a reviewed handoff,
not a native Claude session import. Start with `AGENTS.md`; use the source index
at `docs/claude-context/README.md` for deeper history.

## Latest state and next work

September 12 client feedback supersedes the earlier homepage exclusion and
white/tiled hero CTA direction. The homepage opening now uses HeroBanner with
a coastal paraglider scene; its approved body is unchanged. Shared hero number
cards and repeated lower kickers are removed. Hero CTAs are compact 48px blue
controls with a plain 22px SVG arrow. The header matches their size and type. Both header controls use solid soft-white
surfaces with navy text/icons and blue hover on all backgrounds. The user rejected
both solid blue and translucent blue/navy controls over the blue hero, so do not
restore them.

Book now has a distinct limestone-island scene. Home and Book have separate
1536×1024 desktop and 1024×1536 phone compositions, optimized at WebP quality 88.
HeroSubject uses native-coordinate SVG cutouts for these scenes, About's leading
traveler, Blog's boat canopy and Learn's phone helmet. Existing About/Blog/Learn
portrait masters are retained. Responsive title placement tracks the subject's
actual cover geometry, with tablet type adjustments; do not replace it with a
generic fixed top offset. Both layers share the same crop and motion. Adventure
Trips retains its approved multisport composition; individual adventure artwork
is unchanged. Mobile listing controls now stay hidden over the hero and beyond
the results, so they cannot cover the hero CTA or footer.

The user subsequently authorized a GitHub push after the final header review;
use the deadhearth01 account and main branch. Artwork details are in
`docs/editorial-hero-artwork.md`; local review scripts are `../.qa/sep12-*.mjs`.

Verification: 39 public hero routes passed at 1440/1024/390/320px with no missing
images, horizontal overflow, copy collisions or page errors. The six refreshed
openings also passed 1920/768/375px layout checks. Screenshot comparisons confirmed
actual foreground overlap on all six at desktop/tablet/390/320px; CTA navigation,
hover, reduced motion and mobile Book filter visibility/open/close passed.
Final soft-white header controls passed menu, hover and scrolled-state checks on
six pages at 1440/390/320px. Production build passed. These are Chromium checks;
native iOS Safari was not automated.

September 11 mobile sharpness follow-up: keep Adventure Trips, Learn and the
individual adventure/course heroes unchanged (explicit user instruction).
About and Blog now have dedicated 1024×1536 phone photographs, encoded as WebP
quality 88 with new `-mobile` filenames. Other main-page designs explicitly use
their full existing image on phones instead of a forced 900px landscape or a
small width-selected variant. Both depth layers use the same source and crop.
`lib/editorialHeroes.js` scopes this to main pages; the generic PageHero fallback
and individual adventure/destination designs are unchanged. Real catalogue
photographs retain their original resolution and are not artificially upscaled.

The `/adventures` index cards now use the matching `/img/adventures/*-card.webp`
photos, with scoped `adventureIndexCard` styling. Text and a dark gradient appear
on pointer hover or keyboard focus; touch devices show the content immediately.
This presentation mapping does not change the catalogue or sub-adventure pages.
Detail pages and shop products share `DetailCrumbs`: a single-line current title
with an ellipsis, plus an expandable middle trail on phones for long breadcrumbs.
Full labels remain accessible and structured breadcrumb data remains complete.
Verified the 12 affected main-page heroes at 390/320px and 2× density; adventure
cards and detail breadcrumbs at 1440/390/320px, including hover, keyboard focus,
touch navigation and intermediate breadcrumb links. Final production build passed.

September 11 hero refresh (approved for GitHub push after verification): Adventure Trips
now uses a four-sport photographic montage, with separate portrait artwork for
phones. About uses an anonymous group heading to the coast; Blog uses a boat,
camera and travel-journal scene. These generated illustrations are not client
team photographs. Originals are ignored under `assets/source/editorial-refresh/`;
optimized, versioned WebPs are in `public/img/editorial/`.

About and Blog reserve space for fully readable headlines, without foreground
masks. Adventure Trips uses `TripCanopy`: separate native-coordinate SVG clips
of the desktop/phone canopy, overlapping only the lower part of the heading.
The photo and foreground share positioning and animation; mobile uses a shorter,
faded photo area so all four athletes fit. Do not restore the old mountain ridge.
Learn now uses a male instructor and male beginner preparing for paragliding,
with “Start here” positioned near the top like the other refreshed heroes.
It has a dedicated 1024×1536 portrait WebP on phones; do not restore the soft
900px landscape crop. `LearnHelmet` adds a small desktop helmet overlap while
phone titles remain clear of the people.
These are illustrative people, not actual Greedy instructors or customers.
Other hero scenes retain their existing depth compositions. Shared entrances,
reduced-motion support, contextual collection counts and white/blue CTA hover
colors remain. `ArrowUpRight` is a stroked SVG replacing the Unicode arrow in
hero CTAs, Work with us, About adventure cards and reel controls, avoiding emoji
rendering on iPhones. Homepage remains unchanged.

Verification for this refresh: desktop/tablet/390px/320px hero screenshots and
layout checks, image loading, CTA scrolling and hover colors; About reel opening,
closing, Escape and focus restoration; entrance/reduced-motion and Blog article,
tag and internal-link checks. Newsletter extension injection is simulated by
`../.qa/newsletter-hydration.mjs` and passed at 1440/390/320px. The final
production build passed. Actual extension installations and iOS Safari were not
automated; the injected node in the reported trace was reproduced in Chromium.

September 10: the user approved the editorial Adventure Trips direction and
requested it across the inner-page heroes, with the homepage excluded. They then
flagged repeated artwork; main pages now use distinct, suitable images. The
implementation is shared in `HeroBanner`, `PageHero`, `HeroEntrance` and
`lib/editorialHeroes.js`. Named countries/destinations use their catalogue photos.
Article and product detail pages retain their dedicated reading/gallery openings.

Hero text enters with a short upward stagger on load/client navigation, respects
reduced motion, and stays readable without JavaScript. The photo settles gently
on the same timeline as its foreground mask. Hero CTAs are white with dark text
and a blue arrow tile; hover/focus swaps the button to blue and the tile to white.
The floating “A different perspective” annotation is removed. `lib/heroDepth.js`
composes photograph-specific masks and title positions. Close-up human subjects
put their full headline in front on phones; never split a headline with an
artificial horizontal clip to fake readability. Skydiving has a new spacious
composition that allows natural overlap without hiding whole words.

Contextual glass cards use `lib/heroInsights.js`. Listing cards derive their counts
from the exact items passed to `_ListingPage`, including sport/country scopes.
Mixed lists say “options” and count unique destination IDs, not location labels.
Learning, blog and shop heroes use their own catalogue counts. Do not invent
customer/review totals. Mobile cards use compact glass containers.

About now uses an editorial story, client dropzone photos, three approach
principles, adventure links, reel journal and closing invitation. Copy is in
SQLite (`scripts/content/2026-09-10-about-story.sql`), exported to pages.js.
The user removed the numbered mini-headings and reel captions, and requested
homepage-style buttons in the About body. Hero buttons retain their approved
white/blue tile style. Reels use editorial photo covers and load one Instagram
embed only when selected, inside a native dialog with Escape, focus restoration
and a direct Instagram fallback. The third-party player keeps its own branding;
never stretch an iframe or claim the cover is a frame from that specific reel.
Image provenance and page assignments: `docs/editorial-hero-artwork.md`.

Blog tags/categories now use URL filters, including Back/Forward, clear and empty
states. Four AFF article links now resolve to the actual AFF course. SQLite and
exports are updated together via `scripts/content/2026-09-09-blog-aff-links.sql`.
The Claude archive remains local and ignored; only this handoff/index are shared.

Validation: production build generated 138 routes; `db:verify` matched all 16
exports exactly. Browser checks covered 38 public hero routes at 1440×900,
1024×768, 390×844 and 320×668 without overflow, hero-copy collision, missing
plate/mask images or JavaScript errors. Compared six listing hero totals directly
with the rendered list, including sport/country filters. Snowboarding is three
options at one destination: different Gulmarg labels previously inflated the
destination count. About layout, links, reel dialog, Escape and focus restoration
passed at 1440, 390 and 320px. Verified initial/client-navigation entrances,
reduced motion, CTA color and scroll offsets, AFF navigation, blog filters,
clipboard/share URLs and 22 internal destinations across all seven articles.
Scripts/screenshots are in `../.qa/` (`editorial-review.mjs`,
`hero-depth-final.mjs`, `hero-counts-review.mjs`, `about-review.mjs`).

## Migration baseline (historical)

At migration, `main` and the local `origin/main` both point to
`d7507af37cbc612c2e0fefe21b1c80e02821d3ae`; the application working tree was clean.
No remote fetch or deployment was performed during migration.

The last substantive user message in Claude was “push it github” on September 7.
Claude reported the three final commits pushed, matching the local tracking ref:

- `58dd1c1`: draft a new hero, on `/adventure-trips` first.
- `10cbf5d`: correct the hydration-warning comment.
- `d7507af`: darker article text, tighter leading, centred article column.

The old hero-review and About-hero follow-ups are superseded by the September 10
work above. Content confirmation and newsletter persistence remain separate
unfinished product work; see below. `docs/hero-image-prompts.md` preserves the
earlier proposed art direction, not a requirement to regenerate those assets.

**Completed, do not reopen from stale notes:** blog mobile layout, heading-anchor
handling, article contrast/leading/centering, `/book` adventure filter, product
gallery mosaic and the basic SEO layer. The old note that `/book` has no canonical
is superseded: its current page calls `pageMeta` with `path: "/book"`.

## Client and scope

Jagadeesh works as **Avni Studio**, not “Avni Store”. The client is Anubhav
(Anubhav Agarwal in the recent conversation). Greedy Adventures is an adventure
travel business, initially skydiving-focused and now covering four sports.
The frontend plan records a fixed fee of **₹12,000**, not $12,000 as one automatic
archive summary incorrectly states. Treat commercial details as historical scope,
not authority to negotiate or change the agreement.

Products: experiences, courses, group/adventure trips and shop merchandise/gear.
Discovery is by adventure, country, destination and operator. Booking/enquiry
uses the existing product CTA logic and WhatsApp fallback. The app is frontend
focused; SQLite was added for authoring/build-time codegen, not a live backend.

The client's main frustration was having to point out elementary design defects:
inconsistent cards, spacing, fonts, colors, click targets, image loading and mobile
layout. Inspect the whole affected component family, measure the actual rendered
result and catch regressions before reporting completion. Preserve the homepage's
established visual language. Reuse client artwork rather than substituting rough
hand-drawn art. Use existing hand-drawn Koboyo icons consistently.

## Architecture map

All paths below are relative to `dev/` (the Git root).

| Area | Entry points and responsibilities |
|---|---|
| Framework | `package.json`: Next 16.2.3, React 19.1.0; App Router, JSX and SCSS |
| Homepage | `app/page.jsx`, `app/(homes)/home_5/page.jsx`, `components/home/home-5/` |
| Catalogue | `app/(catalog)/`, shared `_ListingPage.jsx` / `_DetailPage.jsx`; `lib/catalog.js` resolves joins, routes, prices and product views |
| Content | `content/greedy.sqlite`, `content/schema.sql`, generated `data/catalog/`; `scripts/_catalog-schema.mjs` controls mapping |
| Detail UI | `components/tour-single/` (gallery, sidebar, facts, overview, inclusions, section nav) |
| Listing cards | `components/catalog/PackageCard.jsx`, shared image slider and existing tour cards |
| Hero/chrome | `components/common/PageHero.jsx`, `HeroBanner.jsx`, `PageCrumbs.jsx`; header-5; `HeaderHeight.jsx` publishes `--header-h` |
| Article | `app/(catalog)/blog/[token]/page.jsx`, `lib/article.js`, article TOC, shared smooth scrolling |
| Icons | `components/icons/HandIcon.jsx`, `lib/pointIcon.js`, `lib/factIcons.js` |
| SEO | `lib/seo.js`, `components/common/JsonLd.jsx`, `app/sitemap.js`, `app/robots.js`, `app/icon.svg` |
| Motion/loading | `ClientProviders.jsx` (AOS), `SmoothScroll.jsx` (Lenis), `Haptics.jsx`, `PageLoader.jsx`, `CacheWarmer.jsx` |
| Styles | `styles/index.scss` → `public/sass/main.scss`; tokens in `abstracts/_variables.scss`, mobile overrides last |
| Media | Optimized files in `public/img/` and `public/video/`; originals in `assets/source/` and parent `docs/skydiving_photos/` |

The inherited GoTrip template remains in the codebase. Do not delete unused
template routes as incidental cleanup. Existing redirects in `next.config.js`
send tour lists to `/book`, blog lists to `/blog`, and login/signup to `/contact`.
This is not configured as `output: "export"`; do not infer a particular hosting
target from older notes calling it “fully static”. No deployment change is part
of the context migration.

## Content workflow and URLs

```text
content/greedy.sqlite → npm run db:generate → data/catalog/*.js → Next build
```

Edit SQLite, often with a reviewable SQL migration in `scripts/content/`, then
generate and verify. The generated JS is committed for readable diffs. `_helpers.js`
is handwritten. `db:build` goes in the opposite direction and can overwrite newer
database edits; reserve it for deliberate reconstruction. `db:verify` generates
to a scratch directory and compares exported values. See `docs/sqlite-migration.md`;
its original row/table counts are historical, since the schema has grown.

Stable URL tokens: adventure `a`, country `c`, destination `d`, experience `e`,
course `crs`, trip `gt`, shop product `p`, blog post `b`. Use `buildHref`,
`buildToken`, `buildBookHref` and the parser/resolver rather than hand-building
links. Slugs are human-readable; IDs determine lookup. Progression-step links
should discover the relevant stage/category across operators, not force one
operator's product (August 25 fix).

Preserve per-product currency and the shared display conversion. SEO Offer
currency must match the displayed amount, which may differ from the operator's
original currency. Do not rely on the early frontend plan's “no conversion” text.

## Design and performance lessons

- Current fonts: Plus Jakarta Sans for headings, DM Sans for body, Lora for
  editorial accents (`app/fonts.js`). Blue is `#3242e0` in the token map. Consult
  current tokens for spacing/radii; `docs/design-system.md` contains older proposals.
- Mobile must work at 320px and up. Keep shared card dimensions, controls, gutters,
  tap targets and corner radii consistent. A change to PackageCard/slider must
  also be checked on `/book`, `/learn`, `/adventure-trips` and the homepage callers.
- Avoid hard-coded sticky-header offsets; use the measured `--header-h`.
- `HeroBanner` is shared: image plate → oversized title → optional mountain
  foreground → veil → copy. `PageHero` selects page-specific artwork and copy.
  Phone crops preserve focal subjects. Header-over-image styles depend
  on DOM adjacency/selectors, so check header readability after markup changes.
- The older full-bleed mobile hero direction used only a heading, left-aligned low
  in the image. Preserve this intent unless the approved new draft supersedes it.
- Below-fold images need explicit lazy loading; earlier eager image preloads made
  the site slow. Use optimized local imagery, responsive variants and correct
  media dimensions. Keep the hero eager where appropriate.
- `lib/heroWidths.js` and `heroSources.js` coordinate srcsets with CacheWarmer.
  Narrow masters cannot advertise nonexistent 1800px companions or false 2400w
  dimensions. `scripts/media/build-hero-widths.sh` avoids upscaling.
- AOS sections may be invisible until scrolled into view. Check actual scroll
  behavior and reduced-motion handling, not just an unscrolled screenshot.
- HandIcon uses optical area normalization; constrain a wrapper rather than
  stretching the SVG itself with a conflicting flex-basis.
- Article paragraphs needed explicit scoped styling because the template's global
  `p` rule overrides inherited wrapper color/font size. Latest article body is
  dark navy with 1.55 leading, and the article/rail block is centred.
- Heading anchors can start with digits: use `getElementById`/escaped selectors.
- The September 11 newsletter trace identified an injected `shark-icon-container`
  before hydration. The input now mounts after hydration, replacing an equal-sized
  server placeholder; label, form and button remain server-rendered. This avoids
  the injected-sibling mismatch, which `suppressHydrationWarning` cannot cover.
  A browser test simulates this extension mutation and checks validation. This
  does not establish that all future hydration errors come from extensions.
- CacheWarmer performs idle prefetch and avoids slow/metered connections. A
  generic `networkidle` wait can stall audits; wait for the actual UI readiness.

## Known limitations and client confirmations

`docs/content-to-confirm.md` records indicative prices/dates/seat counts for new
adventures, missing operators, currency questions, stock photography, the unverified
25K+ stat, and invented review placeholders (IDs 5–14 in that document). Verify
the current records before acting; do not treat these as real endorsements or
confirmed availability. Several photographic placeholders were replaced later,
so the document's missing-image statements are not all current.

**Newsletter:** current `NewsletterForm.jsx` only validates and changes React
state. No address is saved and no email is sent. Despite its explanatory comment,
the rendered success text says “you are on the list” and promises email. That is
a real behavior/copy mismatch, not a completed subscription integration. An older
note mentioning Resend is a proposal; do not assume it is installed or connected.

Claude's final response notes the AFF article repeats its cover photo as its
first inline photo. This is a content follow-up, not a layout regression. Old
SEO notes mention long blog descriptions; recheck if doing an SEO pass.

Past disk-full errors affected temp writes. Check current disk capacity only if
relevant; historical reports do not establish today's machine state. Existing
dev servers and QA ports varied; do not kill the user's servers blindly.

## Verification expectations

From `dev/`, use `npm run db:verify` for data changes and `npm run build` for app
changes. Dev and build generate the catalog automatically. `npm run lint` is an
inherited `next lint` command, not evidence of a configured standalone lint suite.
There is no `test` script in package.json.

For visual changes, check affected routes at desktop and phone sizes, with actual
images loaded, scroll through animated sections, click cards/filters/menus, check
console and network errors and horizontal overflow. Parent `.qa/` contains local
scripts such as `sweep4.mjs`, `filter-test.mjs`, `anchor.mjs`, `hydration.mjs` and
`mobfilter.mjs`; read them before running because paths/ports are session-specific.
Claude reported 15-route/two-viewport checks for the final hero/blog work. Those
are historical reports, not tests rerun by this migration.

## Historical pivots — avoid restoring obsolete decisions

| Period | What happened | How to use it now |
|---|---|---|
| July 18–21 | Obsidian brief; bespoke MUI/Three.js then 2D SVG intro experiments | Historical; not today's architecture |
| July 24–26 | Client insisted on actual complete GoTrip base, home_5; bespoke rebuild rejected | Preserve template foundation; later scoped design work supersedes the old blanket content-only rule |
| August 6 | Multi-adventure frontend/catalogue plan, initially JS content | Product model still useful; SQLite supersedes JS as authoring source |
| August 14–17 | SQLite round-trip pipeline, typography/tokens, detail pages/media | Current structural basis |
| August 22–25 | Whole-site consistency/performance audit, landing pages, legal pages, mobile/navigation improvements | Preserve fixes; see source archive for specifics |
| September 1 | Hero/icon/SEO/loading work | Superseded in places by latest hero draft and hydration-comment fix |
| September 6–7 | Homepage spacing, book filters, product gallery, blog, new hero draft | Latest handoff above |

The external Obsidian vault `/Volumes/SSD_1TB/ai-brain/greedy-adventure/` is useful
for original briefs, not current implementation status: its NEXT_AGENT still says
to bootstrap Milestone 1. If working in that vault, use project-qualified links
because filenames collide across clients. Do not execute stale setup instructions.

Local motion skills already exist in `.agents/skills/transitions-dev/` and
`.agents/skills/transitions-polish/`. Read them if applying those workflows.
Claude tool permissions, MCP credentials, plugins, checkpoints and model settings
are not transferable project instructions and were not installed into Codex.
