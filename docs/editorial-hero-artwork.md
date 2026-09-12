# Editorial hero artwork — September 2026

## September 11 mobile sharpness update

About and Blog use new 1024×1536 portrait compositions on phones:
`about-people-mobile.webp` and `blog-journal-mobile.webp`, WebP quality 88.
Their generated source PNGs are in ignored `assets/source/editorial-refresh/`.
The references are the current desktop compositions, preserving the group-at-
the-coast and boat/travel-journal themes. They remain illustrative artwork.
Other main-page mobile heroes use the full existing master rather than a 900px
landscape thumbnail. Desktop, Adventure Trips, Learn and individual adventure
pages retain the previous approved artwork. The older assignments below are
historical; see `docs/codex-context.md` and `lib/editorialHeroes.js` for current use.

Generated with the built-in `image_gen` tool. Images are illustrative travel artwork, not evidence of actual staff, locations or products. Named destination pages use catalogue photography instead.

Final browser assets are in `public/img/editorial/`, with a 1536px-wide WebP and a 900px companion for each scene. Source PNGs are preserved locally in ignored `assets/source/editorial-2026-09-10/`. Desktop encodes use WebP quality 82; 900px versions use 80. The trip mountain scene is in `public/img/adventures/trips-editorial-v2.webp` and its `-900.webp` companion; a clipped copy of the same plate forms the foreground.

| Page | Artwork |
| --- | --- |
| Adventure Trips | trips-editorial-v2.webp — mountain ridge |
| About | about.webp — shared alpine journey |
| Contact | contact.webp — coastal path |
| Blog | blog.webp — traveler above a glacial lake |
| Adventures | adventures.webp — paraglider above alpine ridges |
| Learn | learn.webp — skydivers above the coast |
| Shop | shop.webp — adventure equipment |
| Privacy | coast.webp — quiet island seascape |
| Book, Dropzones, Help, Work with us, Terms, Cancellations | Separate existing photographs, assigned in lib/editorialHeroes.js |

## Prompt set

### about

Use case: photorealistic-natural. Asset type: premium Greedy Adventures website hero background photograph, landscape 1536x1024. Three small anonymous adventure travelers seen from behind standing on a rugged ridge in the lower right, looking across a vast layered alpine valley, pale blue morning atmosphere, feeling of shared discovery. No identifiable staff or uniforms. Composition: upper 45 percent mostly uncluttered sky for oversized white website title, bottom left quieter darker terrain for white supporting text. Beautiful editorial travel photography, realistic texture, restrained blue palette. Landscape must also crop gracefully to a central portrait on phones. No text, no typography, no logos, no UI, no watermark. Distinct natural landscape, not a collage.

### contact

Use case: photorealistic-natural. Asset type: premium Greedy Adventures website hero background photograph, landscape 1536x1024. A quiet coastal lookout with a winding footpath from the bottom toward a small lookout on the right overlooking an expansive turquoise ocean, distant hazy headland, welcoming late afternoon light, contemplative invitation to start a journey. No people or buildings. Composition: upper 45 percent mostly uncluttered sky for oversized white website title, bottom left quieter darker terrain for white supporting text. Beautiful editorial travel photography, realistic texture, restrained blue palette. Landscape must also crop gracefully to a central portrait on phones. No text, no typography, no logos, no UI, no watermark. Distinct natural landscape, not a collage.

### blog

Use case: photorealistic-natural. Asset type: premium Greedy Adventures website hero background photograph, landscape 1536x1024. A dramatic glacial lake and dark pine forest seen from a high overlook, a single tiny traveler with a plain red backpack standing at the lower right edge, distant jagged mountains confined below the midpoint, broad open blue sky. Evokes stories from the road. Composition: upper 45 percent mostly uncluttered sky for oversized white website title, bottom left quieter darker terrain for white supporting text. Beautiful editorial travel photography, realistic texture, restrained blue palette. Landscape must also crop gracefully to a central portrait on phones. No text, no typography, no logos, no UI, no watermark. Distinct natural landscape, not a collage.

### adventures

Use case: photorealistic-natural. Asset type: premium Greedy Adventures website hero background photograph, landscape 1536x1024. A single paraglider with a vivid blue and white canopy flying over sweeping green alpine ridges, subject in middle right below the upper third, enormous sense of space and freedom, clear blue sky and soft clouds, natural midday sun. Correct plausible paraglider lines and harness. Composition: upper 45 percent mostly uncluttered sky for oversized white website title, bottom left quieter darker terrain for white supporting text. Beautiful editorial travel photography, realistic texture, restrained blue palette. Landscape must also crop gracefully to a central portrait on phones. No text, no typography, no logos, no UI, no watermark. Distinct natural landscape, not a collage.

### Earlier scenes (art-direction summaries)

- Trips: photorealistic mountain ridge under blue sky, broad composition for a huge white title layered behind the central peak, dark lower foreground for copy. No text or UI.
- Learn: editorial aerial photograph, two skydivers toward the lower right above sea, cloud and coastline, deep clean blue upper sky for title, no logos or text.
- Shop: premium travel still life, unbranded backpack, helmet and jacket on the right against mountains and blue sky, clear title area, no logos or text.
- Coast: photorealistic turquoise sea and limestone island on the right, broad azure sky and uncluttered lower-left area, no text or UI.

## September 12: shared opening and responsive subject depth

The homepage exclusion below is historical: the latest client feedback includes
the homepage opening while preserving its body. New illustrative scenes:

- `home-flight-v2.webp` / `home-flight-v2-mobile.webp`: blue/white paraglider
  above a turquoise coast; desktop has more open sky, phone has a larger canopy.
- `book-island-v2.webp` / `book-island-v2-mobile.webp`: limestone island and boat,
  a new booking-page composition with a narrow peak for readable title overlap.

Generated with the built-in image tool on September 12. Original PNGs are
preserved in ignored `assets/source/hero-september12/`; browser assets are WebP
quality 88, 1536×1024 desktop and 1024×1536 phone. These are illustrative travel
scenes, not documentary photographs of a promised itinerary or actual customers.

`HeroSubject.jsx` clips the original photograph in its native coordinates. Its
desktop/phone paths follow the canopy/peak, About's lead traveler's head, Blog's
boat canopy and Learn's phone helmet. Existing portrait masters on About, Blog
and Learn are reused. CSS and SVG both use top-aligned cover geometry for the
new clips; Learn's existing desktop helmet keeps its existing centered crop.
The cutout and photograph animate together. Headings remain one accessible h1.

## Behavior (September 10 historical baseline)

Shared type, brand colors, CTA hover and short staggered entrances connect the pages. Image choice and mobile focal positions differ by subject. Homepage and dedicated product/article detail layouts are unchanged. Generated people are anonymous illustrative subjects; the real team appears in the existing About content.

## Foreground depth and September 10 refinements

The built-in image generation tool produced black/white subject masks in
`public/img/editorial/masks/` (WebP quality 90), with source PNGs preserved in
ignored `assets/source/editorial-masks/`. CSS luminance masking reveals a second
copy of the original photograph, avoiding a color mismatch between layers.
Each mask is encoded to its photograph's dimensions. `lib/heroDepth.js` records
composition, focal positions and the Learn mask's measured vertical correction.
The plate and foreground share the same subtle scale entrance.

Mask prompt template: “Produce an exact binary segmentation mask of the reference
photograph. Fill the foreground subject in flat white, everything else flat black.
Preserve exact framing, aspect ratio and pixel positions of subject outlines.
No movement, cropping, invented shapes, texture or gray shading. Crisp antialiased
silhouette for CSS luminance masking.” Subjects include mountain ridges, coastal
headlands, people, equipment and aircraft, selected per photograph. Portrait-only
Bir Billing, Koh Tao and Gulmarg assets use their actual `client/pt/` paths and
matching portrait masks. Krasnaya Polyana uses illustrative snowboarding artwork
because its first catalogue photo depicts an aircraft with a Thai flag.

Skydiving uses new `editorial/skydiving.webp` and `skydiving-900.webp`, with the
`skydiving-new.webp` mask. Original prompt: “Premium photographic website hero,
landscape 1536x1024. Tandem skydiving pair in plausible harnesses over blue sea and
layered white clouds, natural midday light. Pair on the right; expansive clean sky
across the upper and left portions for typography. Realistic editorial sports
photograph, natural anatomy, correctly attached harness, atmospheric scale.
No text, logos, watermarks or UI.” It is illustrative, not a named destination.

## About page references

Design research: [Black Tomato's origin-story structure](https://www.blacktomato.com/us/about-us/)
and [Much Better Adventures' community emphasis](https://www.muchbetteradventures.com/en-us/about/about/).
Used for the editorial sequence and balance of narrative and photography; no
third-party imagery or copy was copied into the site. About's body uses existing
client dropzone photographs. Reel cards use editorial covers from that collection,
not purported video thumbnails. The selected Instagram embed loads in a dialog.
Mini-headings and reel captions were removed at the user's request; body buttons
reuse the homepage's existing button classes.
