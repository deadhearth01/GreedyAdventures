# Hero artwork — prompts to paste into the image model

One page per section. Copy a block, paste it, save the result under the
filename given, then run the two commands at the bottom.

Read **How the hero is built** first — every prompt below is written to satisfy
those constraints, and a picture that ignores them will look wrong no matter how
good it is on its own.

---

## How the hero is built

The hero is three layers stacked on top of each other:

```
    ┌─────────────────────────────────────────┐
    │  ░░░░░░░░░  open sky  ░░░░░░░░░░░░░░░░  │  ← 1. PLATE  (the photograph)
    │                                         │
    │   A D V E N T U R E   T R I P S         │  ← 2. TITLE  (drawn by the site)
    │        ▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄                │  ← 3. CUT-OUT (subject, in front)
    │  ▄▄▄▄▄███████████████████████▄▄▄▄       │
    │  lead line, facts        proof card     │
    └─────────────────────────────────────────┘
```

Three rules follow from that, and they are the whole brief:

1. **The top half of the plate must be open sky, or something equally
   uncluttered.** The title is drawn across it at roughly 130px tall. A horizon,
   a bright cloud bank or a wing strut running through that band will cut the
   letters in half. This is the single most common way one of these goes wrong.

2. **The subject sits low.** The bottom third is where the eye lands and where
   the copy goes. Whatever the picture is *about* — the ridge, the canopy, the
   aircraft — belongs there.

3. **The cut-out is the same subject again, on transparency.** The site draws it
   *in front of* the title so the letters pass behind it. That is the move from
   the Everest reference, and it is what separates this from a heading on a
   photograph. It is optional — the hero works without it — but it is the bit
   worth getting right.

Everything is **shot for white type**. No text, no logos, no watermarks in the
image; the site draws all of that.

---

## Files, sizes and where they go

| File | Size | Format | Notes |
|---|---|---|---|
| `<name>-hero.jpg` | **2400 × 1350** | JPEG, q85 | desktop plate, 16:9 |
| `<name>-hero-sm.jpg` | **1200 × 1600** | JPEG, q85 | phone plate, 3:4 portrait |
| `<name>-cut.png` | **2400 × 900** | **PNG with alpha** | the subject, transparent |

Save all three to `dev/public/img/adventures/`.

The phone plate is a genuinely different composition, not a crop — see the
mobile note inside each prompt. A 16:9 landscape squeezed into a portrait box
loses the subject entirely.

---

## 1 · Adventure Trips  *(built — this is the one to judge)*

### 1a. Desktop plate → `trips-hero.jpg` · 2400 × 1350

```
A wide aerial photograph taken from the open door of a small turboprop
aircraft at around 4,000 metres, looking out over a tropical coastline —
deep blue ocean, a pale turquoise reef shelf, a dark green forested
headland along the right edge.

Composition is the point: the entire upper half of the frame is clean,
uninterrupted deep blue sky, graduating from dark navy at the very top to a
softer blue toward the middle. No clouds in the top third. No aircraft parts,
no wing, no strut, no door frame anywhere in the upper half.

The horizon line sits low, at about 62% of the frame height. Everything of
interest — the reef, the headland, the water — is in the bottom 38%.

Late afternoon light from the left, warm but not golden-hour orange. Rich
saturated colour, high dynamic range, sharp throughout. Shot on a full-frame
camera, 24mm, f/8.

No people, no text, no logos, no watermark. Photographic, not illustrated.
Aspect ratio 16:9, 2400 × 1350 pixels.
```

### 1b. Phone plate → `trips-hero-sm.jpg` · 1200 × 1600

```
The same scene as a vertical portrait composition: aerial view over a
tropical reef coastline from a small aircraft at altitude.

Because it is portrait, the sky takes the top 55% of the frame — clean, deep
blue, no clouds, nothing crossing it. The horizon sits at 55%. The reef,
turquoise water and green headland fill the bottom 45%.

Same light, same colour, same time of day as the landscape version so the two
read as one shoot: late afternoon, warm side light from the left, saturated.

No people, no text, no logos, no aircraft parts. Photographic.
Aspect ratio 3:4, 1200 × 1600 pixels.
```

### 1c. Cut-out → `trips-cut.png` · 2400 × 900, transparent

```
A single small white-and-blue turboprop skydiving aircraft — a Cessna
Caravan — banking gently left, photographed from slightly below and behind,
isolated on a fully transparent background.

The aircraft is positioned in the lower right of the frame and is large:
its wingspan covers about 55% of the image width. Nothing else in the frame.

Crisp, clean edges suitable for compositing — no halo, no white fringe, no
drop shadow, no ground, no sky, no clouds. Alpha channel transparency.

Lit from the left with late-afternoon warmth, matching a scene where the sun
is low and to the left. Underside slightly shadowed.

PNG with transparency, 2400 × 900 pixels.
```

> **What this achieves:** the aircraft crosses in front of the words ADVENTURE
> TRIPS, low and to the right, exactly the way the peak crosses EVEREST in the
> reference.

---

## 2 · Learn  →  `learn-hero.jpg` / `-sm` / `learn-cut.png`

### Desktop plate · 2400 × 1350
```
A skydiving student in freefall in a stable arch position, photographed from
above by a camera flyer, over patchwork farmland and a river far below.

The upper half of the frame is clean high-altitude sky — deep blue at the top
edge, paler toward the middle, with a thin band of flat cloud no higher than
60% of the frame. Nothing crosses the top third.

The jumper is small and low: positioned around 70% down the frame and 30%
across from the left, clearly readable but not dominant. The land below fills
the bottom third.

Bright midday light, crisp, cool blue cast, deep contrast. Wide angle, shot on
a helmet-mounted camera but sharp and undistorted at the edges.

No text, no logos, no watermark. Photographic.
Aspect ratio 16:9, 2400 × 1350 pixels.
```

### Phone plate · 1200 × 1600
```
Same subject as a vertical composition: a skydiving student in freefall in a
stable arch, seen from above, farmland far below.

Sky fills the top 50% of the frame, clean and empty. The jumper sits at about
62% down the frame, centred horizontally. Land fills the bottom third.

Same light and colour as the landscape version: bright midday, cool blue,
high contrast.

No text, no logos. Photographic. Aspect ratio 3:4, 1200 × 1600 pixels.
```

### Cut-out · 2400 × 900, transparent
```
A single skydiver in freefall in a full arch position — arms out, legs bent
at the knee — seen from slightly above, isolated on a fully transparent
background.

Positioned in the lower centre-right of the frame, large: roughly 40% of the
image width. Grey and yellow jumpsuit, full-face helmet, altimeter on the
left hand. Nothing else in the frame.

Clean compositing edges, no halo or fringe, no shadow, no sky.
Bright neutral daylight from above.

PNG with transparency, 2400 × 900 pixels.
```

---

## 3 · Book  →  `book-hero.jpg` / `-sm` / `book-cut.png`

### Desktop plate · 2400 × 1350
```
A tandem skydiving pair under a fully open rectangular parachute canopy,
photographed from a distance and slightly above, with a coastline and a wide
bay below them.

The top half of the frame is clean open sky, deep blue graduating lighter,
with one soft cumulus cloud bank sitting no higher than 65% down the frame.
Nothing crosses the top third.

The canopy and jumpers sit low and to the right, at about 68% down the frame.
The bay, beach and green land fill the bottom third.

Warm late-afternoon light from the right. Saturated, high dynamic range,
sharp. Shot at 70mm from another aircraft.

No text, no logos, no watermark. Photographic.
Aspect ratio 16:9, 2400 × 1350 pixels.
```

### Phone plate · 1200 × 1600
```
Same subject, vertical: a tandem pair under an open rectangular canopy over a
coastal bay.

Clean open sky fills the top 52% of the frame. The canopy sits at about 60%
down, centred. Coastline and water below.

Same warm late-afternoon light from the right, same saturation.

No text, no logos. Photographic. Aspect ratio 3:4, 1200 × 1600 pixels.
```

### Cut-out · 2400 × 900, transparent
```
A tandem skydiving pair under a fully inflated rectangular parachute canopy,
seen from the front and slightly below, isolated on a fully transparent
background.

The canopy is a bright red-and-white rectangular main, fully pressurised, with
the two jumpers suspended below it in harness. The whole rig sits in the lower
right of the frame at about 45% of the image width.

Clean edges for compositing — every line visible, no halo, no fringe, no
shadow, no sky showing through the canopy cells.
Warm afternoon light from the right.

PNG with transparency, 2400 × 900 pixels.
```

---

## 4 · Shop  →  `shop-hero.jpg` / `-sm`  *(no cut-out)*

```
A flat-lay of skydiving equipment on a weathered concrete hangar floor, shot
from directly overhead: a folded rectangular parachute container, an altimeter,
a full-face helmet, goggles, gloves and a logbook, arranged with generous
space between the objects.

The top half of the frame is empty floor — plain, evenly lit, mid-grey
concrete with subtle texture and no objects at all. All the equipment is
arranged across the bottom 40% of the frame.

Soft even daylight from a large hangar door out of frame to the left. Muted,
slightly desaturated colour. Deep shadow detail. Shot on a 50mm lens.

No text on any object, no logos, no branding, no watermark. Photographic.
Aspect ratio 16:9, 2400 × 1350 pixels.
```

Phone version: same flat-lay, vertical, equipment in the bottom 42%, empty
concrete above. 3:4, 1200 × 1600.

---

## 5 · Blog / Guides  →  `blog-hero.jpg` / `-sm`  *(no cut-out)*

```
Two skydivers sitting on the tailgate of a parked aircraft at a grass dropzone
at the end of the day, seen from behind at a distance, looking out at the
airfield. Packed canopies on the grass around them.

The top half of the frame is a wide, clean evening sky — soft gradient from
warm gold at the horizon to deep blue at the top edge, no clouds above 60%.

The aircraft, the figures and the grass fill the bottom 38% of the frame,
placed to the right of centre.

Golden-hour light, long shadows running left. Warm, filmic, gently
desaturated. Shot at 35mm.

No faces visible, no text, no logos, no watermark. Photographic.
Aspect ratio 16:9, 2400 × 1350 pixels.
```

Phone version: same scene, vertical, sky top 55%, figures and aircraft lower
right in the bottom 45%. 3:4, 1200 × 1600.

---

## 6 · About Us  →  `about-hero.jpg` / `-sm`  *(no cut-out)*

```
A group of six skydivers walking back across a grass airfield towards camera
after a jump, canopies bundled in their arms, mid-conversation, relaxed.

The upper half of the frame is open evening sky — clean, warm, no clouds in
the top third — above a low tree line at about 58% of the frame height.

The group is in the bottom 40%, walking towards the camera from the middle
distance, spread across the width. Faces small and unposed; nobody looking
directly at the lens.

Golden-hour side light from the right, long shadows, warm and filmic. Shot at
50mm, shallow depth of field on the background trees.

No text, no logos, no watermark. Photographic.
Aspect ratio 16:9, 2400 × 1350 pixels.
```

Phone version: same group, vertical, sky top 52%, the group filling the bottom
half and closer to camera. 3:4, 1200 × 1600.

---

## 7 · Contact  →  `contact-hero.jpg` / `-sm`  *(no cut-out)*

```
A dropzone manifest desk at the edge of a grass airfield, seen from outside
through the open shutter of a small building: a whiteboard with load numbers,
a radio, a mug, a chair — nobody in the frame.

The upper half is open sky above the building's roofline, which sits low at
about 60% of the frame. Clean, bright, no clouds in the top third.

The desk and the open shutter occupy the bottom 40%, positioned left of
centre.

Flat morning light, cool and even. Documentary, unstyled, slightly
desaturated. Shot at 35mm.

No readable text on the whiteboard, no logos, no watermark. Photographic.
Aspect ratio 16:9, 2400 × 1350 pixels.
```

Phone version: same subject, vertical, roofline at 55%, desk below. 3:4,
1200 × 1600.

---

## 8 · The four adventure pages

Same three-layer treatment. Substitute the subject and keep every
compositional rule identical — clean top half, subject low, cut-out on
transparency.

| Page | File stem | Subject for the plate | Subject for the cut-out |
|---|---|---|---|
| Skydiving | `skydiving-hero` | freefall over a coastline, jumper low right | one jumper in a track position |
| Paragliding | `paragliding-hero` | a wing over a Himalayan ridge, ridge line low | one paraglider wing, side on |
| Scuba diving | `scuba-diving-hero` | a reef wall with open blue water above it | one diver, mid-water, side on |
| Snowboarding | `snowboarding-hero` | a snow bowl under a clean sky, rider low right | one rider mid-turn, spray behind |

For the scuba one, "open sky" becomes **open blue water** — the top half is
empty mid-blue, the reef is along the bottom. Same rule, different medium.

---

## After the images land

```bash
cd dev

# 1. Build the responsive widths (720 / 1200 / 1800) and the webp twins.
bash scripts/media/build-hero-widths.sh

# 2. Check nothing 404s and the hero still fills the screen.
npm run build
```

If a plate comes back narrower than 1800px, add it to `NARROW_HEROES` and
`MASTER_WIDTH` in `dev/lib/heroWidths.js` — the srcset has to declare a real
width or the browser will pick a file that cannot fill the slot.

To turn the cut-out layer on for a page, pass it to the hero:

```jsx
<HeroBanner
  …
  cutout={{ src: "/img/adventures/trips-cut.png" }}
/>
```

---

## If you only generate one thing

Do **1a**, the Adventure Trips desktop plate. That is the page the design is
being judged on, and the current picture there is fighting it: its horizon runs
straight through the middle of the title and a wing strut cuts down the left
third, right where the lead line sits.
