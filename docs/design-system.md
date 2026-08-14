# Greedy Adventures — Design System

What to change, why, and the exact values. Written after studying WeRoad and the reference set the client sent.

**Governing rule from the client:** don't redesign. Change type, radius, spacing rhythm and motion. The layout, colour and components stay recognisably the same site.

---

## 1. What actually makes the references good

Stripping away the content, four things are doing the work on WeRoad:

1. **One heavy display face, used big.** Section titles are 40–48px at weight 700 with tight leading. Nothing else on the page competes. Our headings are currently the same weight as our body copy at a slightly larger size, which is why the page reads flat.
2. **Radius consistency.** Everything is on a 4-step scale and nested radii always shrink inward. Our template is 4px on everything, which reads cheap at large card sizes.
3. **Air.** Roughly 96px between sections and 24–32px inside cards. Our template is tighter and irregular, so sections blur into each other.
4. **One accent, used rarely.** White page, neutral text, a single hot colour reserved for the primary CTA and the discount pill. Everything else is greyscale.

None of that requires redrawing a single component.

---

## 2. Typography

### Current

`--font-primary: "Jost", sans-serif`, loaded from the Google Fonts CDN with a `<link>` in `app/layout.jsx`. Three problems: Jost's geometric single-storey `a` and wide caps read as 2019 template; the CDN link is render-blocking and a third-party request; and there's no `next/font`, so there's a font-swap flash on every load.

### Proposed

Self-hosted through `next/font`. No external request, no layout shift, works behind a CDN and a strict CSP.

| Role | Face | Weights | Notes |
|---|---|---|---|
| Display / headings | **Satoshi** | 700, 500 | Fontshare, free for commercial use, `next/font/local` |
| Body / UI | **Inter** | 400, 500, 600 | `next/font/google` |
| Editorial accent | **Instrument Serif** | 400 | Blog masthead and pull-quotes only. This is the "classic" half of the brief |

All-Google fallback if we'd rather not self-host a Fontshare file: **Instrument Sans** for display, **Inter** for body. Slightly more technical, less warm, otherwise equivalent.

### Scale

Fluid, so it holds up between 390px and 1440px without breakpoint juggling.

```
--t-display : clamp(40px, 5vw, 64px)   /* hero only */
--t-h1      : clamp(34px, 4vw, 52px)
--t-h2      : clamp(28px, 3vw, 40px)   /* section titles */
--t-h3      : clamp(20px, 2vw, 26px)   /* card titles */
--t-lg      : 18px                     /* section subtitles, lead paragraphs */
--t-base    : 16px
--t-sm      : 14px                     /* meta rows */
--t-xs      : 13px                     /* chips, captions */
```

Leading: `1.08` on display, `1.15` on h1–h2, `1.3` on h3, `1.55` on body.
Tracking: `-0.02em` on display and h1–h2, `-0.01em` on h3, `0` on body.
Weight: 700 headings, 500 labels and subheads, 400 body. Never 600 on a heading — that's the flatness we're fixing.

---

## 3. Radius

```
--r-xs   : 8px    /* chips, tags, small badges */
--r-sm   : 12px   /* buttons, inputs, selects */
--r-md   : 16px   /* images, media, thumbnails */
--r-lg   : 20px   /* cards, panels, sticky booking box */
--r-xl   : 28px   /* modals, sheets, large feature blocks */
--r-full : 999px  /* pills, avatars, overlay chips */
```

Two rules that matter more than the numbers:

- **Nested radius shrinks.** A 16px image inside a 20px card with 8px padding wants 12px, not 16px. Equal nested radii are what make a card look glued together.
- **Full-bleed section bands get no radius.** Only the things inside them do.

Mapping: media 16 · cards 20 · buttons 12 · inputs 12 · overlay chips pill · avatars pill · modals 28 · booking card 20.

---

## 4. Spacing and layout

8pt base. Section rhythm `96px` desktop, `56px` mobile — the template's `layout-pt-lg` / `layout-pt-md` mix is the reason section boundaries currently read as mush.

Container `1280px` with `24px` gutters. Wider than the template's 1200 and closer to the references, which lets a 6-up card row breathe.

### Patterns worth stealing

**Section header.** Big title left, muted 18px subtitle beneath it, `See all →` underlined and right-aligned on the title's baseline. We half-have this already; make it consistent everywhere.

**Card.** 3:2 media at radius 16 → 16px gap → title at `--t-h3`/700 → 14px muted meta row → price row. Price uses bold current price, struck-through original in muted, and a discount pill. We already show "Official price 17,050 THB — 14,000 THB through Greedy Adventures" as a sentence; as a price row it does more work in less space.

**Overlay chips on media.** Bottom-left factual chip (`4h`, `13,000 ft`), bottom-right rating chip (`★ 4.9`). White at 85% with a backdrop blur, pill radius, 13px. Cheap to build, immediately lifts every card.

**Bento for featured.** One large tile spanning two rows on the left, three smaller on the right. Fits the homepage plan's "featured adventures" block exactly and breaks the endless equal-grid rhythm.

**Sticky detail-page nav + booking card.** Tab bar (Overview · Itinerary · Includes · Reviews · FAQs) that sticks under the header with scroll-spy, plus a sticky right-hand price card. This is the single biggest usability win available to us — our experience pages are currently one long scroll with the price only at the top.

**"Is this jump for me?" dot meters.** Five rows with 5-dot ratings. For us: Adrenaline, Physical effort, Experience needed, Views, Group size. Almost no build cost, and it answers the question every first-timer actually has.

**Tinted section bands.** Full-bleed cream `#FFF8F2` or a pale sky tint behind one or two sections, to stop the page being 2000px of white.

---

## 5. Colour

Keep the existing blue. This is a polish pass, not a rebrand. What's missing is a proper neutral ramp and a reserved accent.

```
--ink-900 : #0B1220   /* headings */
--ink-700 : #3A4356   /* body */
--ink-500 : #6B7488   /* meta, captions */
--ink-300 : #C7CCD6   /* borders, dividers */
--surface : #FFFFFF
--surface-warm : #FFF8F2   /* tinted bands */
--surface-cool : #F2F7FD
```

Accent stays blue for primary CTAs. Add one warm accent used **only** on price savings and discount pills — the references get a lot of their energy from having exactly one colour that means "this is a deal".

---

## 6. Motion — recommendations

The template ships AOS with zoom and flip presets. Those are the dated part. Everything below is CSS or a small IntersectionObserver; no new animation library needed except optionally `motion` for the tab underline.

| # | Where | What | Spec |
|---|---|---|---|
| 1 | Any section entering view | Fade + rise, **replaces all AOS presets** | opacity 0→1, `translateY(16px)→0`, 500ms, `cubic-bezier(.16,1,.3,1)`, 60ms stagger, fires once |
| 2 | Card hover | Image push-in, card lift | `scale(1.04)` 600ms ease-out on the image inside `overflow:hidden`; shadow `0 8px 24px rgba(0,0,0,.08)`; title to accent |
| 3 | Carousels | Drag + snap; arrows fade in on container hover; active dot morphs to a pill | 200ms |
| 4 | Detail page tabs | Underline slides between tabs, driven by scroll-spy | `IntersectionObserver`, 250ms |
| 5 | Itinerary accordion | `grid-template-rows: 0fr → 1fr`, chevron rotates 180° | 260ms — this is the modern way to animate to auto height |
| 6 | Hero | Very slow ken-burns plus headline word stagger | `scale(1)→(1.06)` over 20s; words 40ms apart |
| 7 | Stats | Count up once on entry | 1.2s ease-out |
| 8 | Partner logos | Infinite marquee, pauses on hover | 40s linear |
| 9 | Buttons | Press feedback | `scale(.98)` 120ms, visible focus ring always |
| 10 | Route change | Short fade only | 150ms — anything longer reads as slow, not smooth |
| 11 | Everywhere | `@media (prefers-reduced-motion: reduce)` kills transforms, keeps opacity | non-negotiable |

**One signature moment, not many.** Suggestion: the hero altitude figure ticks up to `13,000 ft` on load, once. A single memorable beat beats motion on every element, which is what makes a site feel busy rather than premium.

---

## 7. Icons

Current state is the actual bug: the theme's icon font, hand-drawn generated SVG art and a few inline SVGs are all on screen together, at different stroke weights.

Rules going forward:

- **One family.** Sourced from Koboyo via its MCP server.
- 24px grid, 1.5px stroke, `currentColor`, no fills, no multi-colour.
- Illustrations (the generated artwork) are a separate tier — they live in empty states and section headers, never inline with text next to a UI icon.
- Swap progressively. Leave the icon font loaded until the last usage is gone, or half the site loses its glyphs mid-migration.

To wire up the MCP server, run this yourself in the session (it edits local config):

```
! claude mcp add --transport http koboyo https://api.koboyo.com/v1-mcp --header "Authorization: Bearer <token>"
```

Note: the token was pasted into chat. If it's tied to a paid account, rotate it once we're set up.

---

## 8. Order of work

1. `next/font` swap and the type scale. Biggest visible change per hour spent, and it touches one file plus the variables partial.
2. Radius and spacing tokens; sweep `rounded-4` usages.
3. Section rhythm and container width.
4. Card refactor: overlay chips, price row, hover motion.
5. Motion pass — rip out AOS presets, install the reveal utility.
6. Detail page: sticky tabs, sticky booking card, dot meters.
7. Bento featured block and tinted bands.
8. Icon migration once Koboyo is connected.

Steps 1–3 are pure token work and will change how the whole site feels before a single component is rebuilt.
