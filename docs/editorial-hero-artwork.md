# Editorial hero artwork — September 2026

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

## Behavior

Shared type, brand colors, CTA hover and short staggered entrances connect the pages. Image choice and mobile focal positions differ by subject. Homepage and dedicated product/article detail layouts are unchanged. Generated people are anonymous illustrative subjects; the real team appears in the existing About content.
