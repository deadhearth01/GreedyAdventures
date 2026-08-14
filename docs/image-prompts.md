# Image prompts

**Status: the artwork from these prompts has been generated and is live.** What
landed where is listed at the bottom under "What is in place". The prompts stay
here so anything can be regenerated in the same style.

Prompts for the artwork the site needs. Each one says where the image
goes, what size and shape it has to be, and what file to save it as — so it
drops straight in with no code change.

**Read this first.** Every prompt below shares one house style, and getting that
consistent matters more than any single image. The site already uses a small set
of flat vector icons (`public/img/featureIcons/`) drawn in one navy-and-blue
palette. New artwork that ignores that will look bought-in, however good it is
on its own.

## The house style — paste this into every prompt

```
Flat vector illustration, clean geometric shapes, no gradients except a single
soft one where depth is essential, no drop shadows, no outlines heavier than
2px. Limited palette only: deep navy #051036, primary blue #3554D1, pale blue
#E5F0FD, light grey #F5F5F5, white #FFFFFF. Generous negative space. No text,
no lettering, no numbers, no logos, no watermarks. Centred composition on a
transparent background. Modern travel-brand aesthetic, confident and calm —
not playful, not cartoonish, not corporate clip-art.
```

## Colour reference

| Name | Hex | Used for |
|---|---|---|
| Navy | `#051036` | Outlines, primary shapes |
| Blue | `#3554D1` | Accents, highlights, the one "hero" element |
| Pale blue | `#E5F0FD` | Fills, sky, water |
| Light grey | `#F5F5F5` | Backgrounds, ground |
| White | `#FFFFFF` | Highlights, snow, cloud |

---

# 1. Adventure icons

**Where:** homepage, "Choose your adventure" — the four carousel cards.
**Also:** the Learn menu and every adventure page.

Right now these use the theme's icon font, which has no parachute, no wing and
no dive gear — so Skydiving currently shows an aeroplane and Scuba shows a beach
umbrella. Wrong in a way people notice.

**Format:** SVG, 70 × 70 px viewBox, transparent background, single weight.
Save as:

```
public/img/adventureIcons/skydiving.svg
public/img/adventureIcons/paragliding.svg
public/img/adventureIcons/scuba-diving.svg
public/img/adventureIcons/snowboarding.svg
```

Then set `icon:` in `data/catalog/adventures.js` to that path — the components
already accept a file path as well as an icon-font class.

> **All four must be drawn as a set**, same line weight, same optical size,
> same amount of detail. Generate them in one session and compare them side by
> side before accepting any of them. An icon that is right on its own but
> heavier than its neighbours will look broken in a row of four.

### Skydiving

```
A single skydiver in a stable belly-to-earth freefall position seen from
directly above — arms bent at the elbows, legs bent at the knees, symmetrical.
Simplified to essential geometry: helmet, torso, four limbs, a suggestion of a
rig on the back. The figure in deep navy, the helmet in primary blue as the one
accent. Perfectly centred, filling about 70% of a 70×70 square.
[house style]
```

### Paragliding

```
A paraglider seen from the side: a wide elliptical canopy arcing across the top
third, thin straight lines down to a small simplified pilot figure seated in a
harness below. The canopy in pale blue with one primary-blue cell to break it
up; the lines and pilot in deep navy. The whole shape reads as a wing above a
person. Centred in a 70×70 square with room above the canopy.
[house style]
```

### Scuba diving

```
A diving mask and snorkel seen straight on, or a single diver silhouette
finning horizontally with a tank on the back — whichever reads more clearly at
small size. Two or three simple bubble circles rising, in decreasing sizes.
Mask lens in pale blue, frame and figure in deep navy, bubbles in primary blue.
Centred in a 70×70 square.
[house style]
```

### Snowboarding

```
A snowboarder mid-turn seen from the side, knees bent, board angled, one arm
out for balance — the pose simplified to a few confident geometric shapes. A
short curved line beneath suggests the slope. Figure in deep navy, board in
primary blue, slope line in pale blue. Centred in a 70×70 square.
[house style]
```

---

# 2. Empty-state illustrations

**Where:** `/learn/paragliding-a2`, `/learn/scuba-diving-a3`,
`/learn/snowboarding-a4` — shown when an adventure has no courses yet.

Placeholders are in place so nothing is broken; these replace them.

**Format:** SVG, 320 × 240 viewBox (4:3), transparent background.
Save as `public/img/empty-states/<slug>.svg`, overwriting the placeholder:

```
public/img/empty-states/paragliding.svg
public/img/empty-states/scuba-diving.svg
public/img/empty-states/snowboarding.svg
public/img/empty-states/skydiving.svg      (fallback, rarely seen)
```

These are bigger and calmer than the icons — a small scene, not a symbol. They
should feel like "not yet", not like "error".

### Paragliding

```
A wide, calm scene: a paraglider wing high in an open sky, small in the frame,
with a soft hillside along the bottom edge. Plenty of empty sky — the emptiness
is the point, it should feel like a place waiting to be used rather than
something broken. Wing in primary blue and pale blue, hill in light grey, sky
left as transparent. 320×240, composition weighted to the lower left with the
wing upper right.
[house style]
```

### Scuba diving

```
A calm underwater scene: a gentle wave line across the upper third, a few
bubbles rising, and the suggestion of a reef or seabed along the bottom edge in
simple rounded shapes. No figure. Water in pale blue, reef in primary blue,
seabed in light grey. Wide open middle. 320×240.
[house style]
```

### Snowboarding

```
A quiet mountain scene: two or three overlapping peaks with white snow caps
along the bottom half, an empty sky above, and a single track line curving down
one slope. No figure. Peaks in pale blue and light grey, snow in white, track in
primary blue. 320×240, most of the frame empty sky.
[house style]
```

### Skydiving (fallback)

```
An open sky with a single small canopy descending, seen from a distance, and a
soft horizon line low in the frame. Almost entirely empty. Canopy in primary
blue, horizon in pale blue. 320×240.
[house style]
```

---

# 3. Shop product photography

**Where:** `/shop`, each `/shop/<slug>-p<id>`, and the homepage Shop section.

⚠ **These are the highest priority and they are not really a prompt problem.**
The shop currently shows dropzone photographs standing in for products — a
picture of the crew where a t-shirt should be. That is fine while the pages are
being reviewed and **not fine on a live site**, because it misrepresents what is
being sold.

The right fix is a real photograph of each item. Generated product images of
merchandise that then arrives looking different is a returns problem, not a
design problem. Only use the prompt below if the client explicitly accepts that.

**Format:** JPG, square 1:1, minimum 1200 × 1200.
Save as `public/img/client/sq/shop-<slug>.jpg`, then update `images_json` in
`data/catalog/shopProducts.js`.

### If real photography is coming — brief for the photographer

```
Flat-lay on a plain light grey (#F5F5F5) background, shot from directly above,
soft even daylight, no harsh shadow. Product fills roughly 70% of a square
frame, centred. One product per shot. Second shot of each item on a person or
in use at the dropzone for the gallery.
```

### If generated images are accepted instead

```
Product photograph of a [plain navy cotton t-shirt / heavyweight navy hoodie /
skydiving logbook / analogue wrist-mounted altimeter], flat-lay from directly
above on a plain light grey background, soft even daylight, no harsh shadows,
no text or logos on the product, centred, square 1:1 crop, photorealistic,
neutral colour, e-commerce catalogue style.
```

> No logo, no wordmark, no lettering. A generated garment with invented Greedy
> Adventures branding on it is worse than a plain one.

---

# 4. About page — the main image

**Where:** `/about`, the large image beside "Why be a Local Expert".

The template had a "Watch Video" overlay here that opened an unrelated YouTube
clip over a stock background. There is no Greedy Adventures video, so it now
shows a real instructor photograph. This prompt is for a purpose-made
replacement if one is wanted.

**Format:** JPG, 450 × 350 (roughly 9:7 landscape), minimum 1350 × 1050.
Save as `public/img/client/about-hero.jpg`, then update the `src` in
`components/about/Block2.jsx`.

> The frame is not very tall, and on desktop it sits **hard against the right
> edge of the viewport with its left third overlapped by text**. So: keep the
> subject in the right two-thirds, and leave the left side quiet.

```
Photograph of a skydiving instructor and a first-time jumper at a dropzone,
just before boarding — the instructor checking the student's harness, both in
jump gear, warm late-afternoon light. Shot slightly wide so the aircraft and
open airfield are visible behind them, softly out of focus. The two figures
positioned in the right two-thirds of the frame with open sky and empty ground
on the left third. Natural documentary style, not posed, not stock-photo
smiling-at-camera. Warm neutral colour grade, no heavy filter. 9:7 landscape.
```

**Alternative, if a wider scene works better:**

```
Photograph looking out of an open aircraft door at altitude, coastline and sea
far below, a jumper's shoulder and helmet just visible in the right of the
frame. Bright natural daylight, deep blue sea, no lens flare. The left of the
frame is open sky. Documentary, not dramatic. 9:7 landscape.
```

---

# 5. Other places that need attention

Found while auditing, listed so nothing is lost. Some are content problems, not
image problems.

| Where | Problem | What it needs |
|---|---|---|
| About — instructor cards | Names sit beside photographs that are not of those people; three cards showed no person at all | A real headshot per person, **or** drop the names and run it as an unnamed crew gallery. See the warning at the top of `data/teamData.js` |
| Homepage — partner strip | Currently switched off; the template shipped it with Amazon, AMD and Cisco logos | Real partner logos, plus written permission to name them. Switch on via `partnerStrip.enabled` in `data/catalog/homepage.js` |
| Trip cards | Camps use general freefall and formation photos | One photograph per trip that shows that specific place |
| Country cards | Thailand and Russia had each other's photograph — now swapped | Fine as is. Worth a second look once more photos exist |
| Blog covers | Reused across posts | One cover per article eventually; low priority |

---

# How to use these

1. Generate all four adventure icons **in one batch**, compare side by side,
   regenerate any that sit heavier or lighter than the rest.
2. Same for the empty states — they appear one at a time, so they need to match
   each other less strictly, but they must match the icons in palette.
3. Save each file at the exact path listed, then:
   - adventure icons → set `icon:` in `data/catalog/adventures.js`
   - empty states → no code change, they load by slug
   - shop photos → set `images_json` in `data/catalog/shopProducts.js`
   - about image → set the `src` in `components/about/Block2.jsx`
4. Check every one against a light *and* a dark card background before
   accepting it. Several existing icons only work on pale blue.


---

# What is in place

Generated from the prompts above and wired in.

| Asset | Path | Used by |
|---|---|---|
| Adventure icons ×4 | `public/img/adventureIcons/<slug>.png` | Homepage "Choose your adventure", adventure pages |
| Empty states ×4 | `public/img/empty-states/<slug>.jpg` | `/learn/<adventure>` when it has no courses |
| Shop products ×4 | `public/img/client/{,sq/,pt/}shop-<slug>.jpg` | `/shop`, product pages, homepage Shop |
| About hero | `public/img/client/about-hero.jpg` | `/about`, beside the story |

Icons were exported from the `_white bg` variants with the background made
transparent, so they sit on the pale blue cards without a white square behind
them. Shop photos exist in all three crops the site uses (wide, square, tall),
like every other image in `public/img/client/`.

**Still outstanding, and still the important one:** the About page names five
people next to photographs that are not of them. See the note at the top of
`data/teamData.js`. Also open: partner logos, and per-trip photography.

**On the shop images** — these are unbranded studio shots of a generic navy tee,
hoodie, logbook and altimeter. They show the right kind of thing, not the exact
item that will ship. Fine for review; swap for photographs of real stock before
taking orders.

---

## New adventures — Paragliding, Scuba Diving, Snowboarding

These three are now live pages rather than "coming soon" states, and they are
running on skydiving photographs as placeholders. Plausible, but not the
activity. Each needs a wide hero and two or three supporting shots; export the
usual three crops (wide 3:2, square 1:1, tall 3:4) into
`public/img/client/{,sq/,pt/}`.

Paths the pages already expect are listed against each prompt.

### Paragliding

| File | Prompt |
|---|---|
| `paragliding-sarangkot.jpg` | A tandem paraglider in flight high above a large lake at golden hour, snow-capped Himalayan peaks filling the horizon behind, forested ridge below, pilot and passenger seated in the harness, canopy fully inflated overhead, photographed from another wing in flight, natural light, documentary travel photography, no text |
| `paragliding-launch.jpg` | A paraglider pilot and passenger running off a grassy mountain launch slope as the canopy lifts, seen from the side, valley dropping away behind them, morning light, motion in the fabric, documentary sports photography |
| `paragliding-bir-billing.jpg` | A paraglider soaring along a Himalayan ridge line above a wide green valley, terraced fields far below, hazy blue mountain ranges layered into the distance, shot from above and behind the wing, late afternoon light |
| `paragliding-portrait.jpg` | Close portrait of a paragliding pilot in helmet and flight suit checking lines before launch, mountain background thrown out of focus, warm natural light, shallow depth of field |

### Scuba diving

| File | Prompt |
|---|---|
| `scuba-koh-tao.jpg` | Two scuba divers swimming above a shallow tropical coral reef in clear turquoise water, sunlight rays coming down from the surface, small reef fish around them, natural underwater light, no colour cast, documentary underwater photography |
| `scuba-first-dive.jpg` | A diving instructor and a first-time student facing each other underwater in a shallow sandy bay, instructor giving the OK hand signal, student wide-eyed behind the mask, bright shallow water, natural light |
| `scuba-boat.jpg` | Divers in wetsuits sitting on the side of a small wooden Thai dive boat, tanks on their backs, tropical island coastline behind, bright midday sun, documentary travel photography |
| `scuba-gear.jpg` | Flat overhead shot of scuba equipment laid out on a wooden boat deck — mask, fins, regulator, BCD and tank — clean composition, natural daylight |

### Snowboarding

| File | Prompt |
|---|---|
| `snowboard-gulmarg.jpg` | A snowboarder carving through deep untracked powder on an open mountain face, spray of snow behind them, Himalayan peaks and pine trees in the background, bright winter daylight, documentary action photography |
| `snowboard-lesson.jpg` | A snowboard instructor beside a beginner on a gentle nursery slope, both strapped in, instructor demonstrating a heel-edge turn, wide open snowfield behind, overcast bright light |
| `snowboard-gondola.jpg` | A mountain gondola cabin climbing above a snow-covered ridge, riders visible inside with boards, dramatic snowy peaks behind, cold blue winter light |
| `snowboard-group.jpg` | A group of five snowboarders standing at the top of a run looking out over a snow-covered mountain range, boards underarm, backs to camera, late afternoon light |

Shoot or generate these in landscape at 2000px on the long edge or larger, so
the tall 3:4 crop still has resolution to work with.
