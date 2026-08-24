# Master image prompts — Greedy Adventures

Everything the site needs generated, with a prompt for each slot written to be
pasted whole into an image model.

Read **§1 The master block** once. It is the half of every prompt that never
changes. Each numbered shot after it is that block plus a few lines of subject —
paste the master block, then the subject, as one prompt.

---

## 1 · The master block

Paste this above every subject.

> Editorial adventure-sports photograph. Full-frame camera, fast prime lens,
> natural available light only — no flash, no HDR, no studio lighting. Real
> people in real conditions, candid rather than posed: genuine expressions,
> slightly imperfect framing, the look of a working photographer who was
> actually there.
>
> Colour is true to life and a touch cool — deep blues, clean whites, muted
> earth and rock tones. No orange-and-teal grade, no crushed blacks, no
> oversaturation. Fine natural film grain. Sharp on the subject, shallow but
> believable depth of field.
>
> Composition leaves clean, uncluttered negative space in the lower-left third
> for text.
>
> Must not contain: text, lettering, numbers, logos, watermarks, brand marks,
> sponsor patches, signage, illustration, 3D render, CGI, painterly or plastic
> skin, over-smoothed retouching, lens flare, heavy vignette, tilt-shift,
> fisheye distortion, duplicated or malformed hands, malformed harness straps,
> motion blur on the primary subject.
>
> Equipment realism is mandatory: every item correctly worn and correctly
> fastened, helmets on where the sport requires them, harnesses tight and
> buckled, gauges clipped off rather than dangling, nothing improvised.

That last paragraph is load-bearing. These pages name the reserve parachute, the
second regulator and the fitted harness in copy sitting beside the photograph. A
picture showing kit worn wrongly contradicts the text on the same screen.

**Never generate text into an image.** Two current files break this — see §3.

---

## 2 · Ratios, paths and sizes

| Slot | Path | Ratio | Pixels |
|---|---|---|---|
| Adventure hero | `public/img/adventures/<slug>-hero.jpg` | 16:9 | 2400 × 1350 |
| Adventure index tile | `public/img/adventures/<slug>-card.jpg` | 1:1 | 1200 × 1200 |
| Product card | `public/img/client/sq/<name>.jpg` | 1:1 | 1200 × 1200 |
| Destination card | `public/img/client/pt/<name>.jpg` | 3:4 | 1200 × 1600 |
| Wide / blog / CTA | `public/img/client/<name>.jpg` | 3:2 | 2400 × 1600 |
| Video poster | `public/video/<name>-poster.jpg` | 16:9 | 2400 × 1350 |

Slugs: `skydiving`, `paragliding`, `scuba-diving`, `snowboarding`.

Every photo needs its **square** and **tall** crops as well as the wide one —
see `data/catalog/_helpers.js`. Generate at the ratio in the table above for the
slot you are filling; do not crop a 16:9 hero down to a square card, because the
subject placement that works for a hero is wrong for a card.

**Heroes:** the box is `clamp(380px, 58vh, 560px)` tall and full-bleed, so a
16:9 source is centre-cropped hard on a phone. Keep the subject in the middle
third and the lower-left quarter clear — title, subtitle and breadcrumb sit
there over a dark scrim.

---

## 3 · What is wrong right now

Generate these first. They are not "could be better" — they are wrong.

### Photographs of the wrong country

| Page shows | File used | The file actually is |
|---|---|---|
| **Bir Billing**, Himachal, India | `pokhara-2.jpg` | Nepal |
| **Gulmarg**, Kashmir | `russia.jpg` | Russia |

A card that names Bir Billing and shows Nepal is the single most damaging thing
in the set, because the whole promise of a destination card is that it is that
destination.

### Photographs of the wrong sport

`Pokhara Dropzone` uses a tandem **skydiving** shot, and it appears on the
**paragliding** page under "Where you can do it".

### Files with baked-in text

One Bir Billing card is a graphic reading "SKYDIVE NEPAL" in display type. It is
the wrong sport, the wrong country and it has text burned into it. Replace, do
not re-crop.

### Duplicates

Both paragliding experiences — *Tandem Paragliding over Phewa Lake* and *Bir
Billing Tandem Paragliding* — carry the identical two files
(`paragliding-flight.jpg`, `paragliding-wing.jpg`). Three cards in a row on the
paragliding page show what reads as the same orange wing over the same valley.
Nepal and Himachal are different mountains; the photographs should be too.

---

## 4 · Adventure heroes — 16:9, 2400 × 1350

**4.1 `skydiving-hero.jpg`**
> [MASTER BLOCK]
> Subject: two skydivers in freefall in a stable belly position high above a
> tropical coastline, shot from slightly above and to the side by a third
> jumper. Turquoise sea meeting a green headland far below, scattered cumulus at
> mid-frame, high-altitude haze on the horizon. Bright midday sun. The pair sit
> in the middle third; the lower-left quarter is open sea and sky.

**4.2 `paragliding-hero.jpg`**
> [MASTER BLOCK]
> Subject: a single paraglider wing in flight along a Himalayan ridge line,
> photographed from a neighbouring slope so the wing sits against layered blue
> ridges receding into haze. Late afternoon light raking across the ridges,
> terraced fields far below. The wing is small in frame, placed in the upper
> middle third; the lower-left quarter is open valley haze.

**4.3 `scuba-diving-hero.jpg`**
> [MASTER BLOCK]
> Subject: two divers in mid-water above a shallow tropical coral reef, shot
> from below looking up so the surface and sun read as a bright disc through
> clear blue-green water. Small reef fish, no murk. Both divers neutrally
> buoyant and horizontal with fins level — not vertical, not kneeling on the
> coral. Regulators in mouths, gauges clipped off. Divers in the middle third.

**4.4 `snowboarding-hero.jpg`**
> [MASTER BLOCK]
> Subject: a snowboarder carving through untracked powder on an open Himalayan
> face, spray lifting behind the board and catching the light. Snow-loaded pines
> scattered across the slope, high peaks behind under a pale winter sky, cold
> blue shadows in the snow. Rider in the middle third moving left to right; the
> lower-left quarter is clean untracked snow.

---

## 5 · Adventure index tiles — 1:1, 1200 × 1200

These four sit side by side in one collage at the top of `/adventures`, so they
must read as a set: same light, same season feel, same distance from subject.
Generate all four in one session.

**5.1 `skydiving-card.jpg`**
> [MASTER BLOCK]
> Subject: a tandem pair a second after exit, arms out, the instructor's canopy
> container visible on his back, the passenger grinning. Aircraft door edge just
> clipping the top-left. Sea and cloud below.

**5.2 `paragliding-card.jpg`**
> [MASTER BLOCK]
> Subject: a pilot on launch, wing inflated and overhead, brake lines in both
> hands, leaning into the harness a step before running off the slope. Mountains
> behind, grass underfoot, helmet on and chin strap fastened.

**5.3 `scuba-diving-card.jpg`**
> [MASTER BLOCK]
> Subject: a single diver close to camera above a shallow reef bommie, mask
> clear and eyes visible, one hand on the BCD inflator. Coral and fish filling
> the lower half. Bright sunlit shallow water.

**5.4 `snowboarding-card.jpg`**
> [MASTER BLOCK]
> Subject: a rider stopped on a ridge looking down the line they are about to
> take, board across the slope, goggles up on the helmet. Peaks and pines
> behind. Overcast flat light with texture still visible in the snow.

---

## 6 · Destination cards — 3:4, 1200 × 1600

Portrait, and the name is overlaid across the bottom third — so keep the bottom
third simple and mid-to-dark in tone or the white name will not read.

**6.1 `pokhara.jpg` — Pokhara Dropzone, Nepal**
> [MASTER BLOCK]
> Subject: the Annapurna range at first light seen across Phewa Lake, with
> Sarangkot ridge in the middle distance and a single paraglider wing small
> against the peaks. Still water, mist on the lake, warm light on snow high up
> and cool shadow below. Vertical composition; the lower third is calm lake
> surface.

**6.2 `bir-billing.jpg` — Bir Billing, Himachal Pradesh, India** *(new file — replaces `pokhara-2.jpg`)*
> [MASTER BLOCK]
> Subject: the Kangra Valley from the Billing launch in Himachal Pradesh —
> terraced green fields and small villages on the valley floor, tea gardens,
> the Dhauladhar range rising steeply behind with patchy late snow. Two
> paraglider wings circling low in the middle distance. Indian Himalayan
> foothills, not high-altitude Nepal. Vertical; the lower third is valley floor
> in soft shadow.

**6.3 `koh-tao.jpg` — Koh Tao, Thailand** *(new file — replaces generic `thailand.jpg`)*
> [MASTER BLOCK]
> Subject: a granite-boulder headland on a small Thai island falling into
> shallow turquoise water, longtail boats moored over pale sand, dense green
> jungle behind. Shot from a low hillside looking down into a bay. Vertical; the
> lower third is clear water over sand.

**6.4 `gulmarg.jpg` — Gulmarg, Kashmir** *(new file — replaces `russia.jpg`)*
> [MASTER BLOCK]
> Subject: the Gulmarg bowl in Kashmir — a wide open snow face above the
> treeline, snow-laden Himalayan pines below it, the Pir Panjal range behind.
> A gondola pylon small in the middle distance. Cold flat winter light, blue
> shadow in the snow. Vertical; the lower third is untracked snow.

---

## 7 · Paragliding product cards — 1:1, 1200 × 1200

Three cards sit in one row and currently share two files. Each needs its own.

**7.1 `paragliding-phewa.jpg` — Tandem over Phewa Lake, Sarangkot**
> [MASTER BLOCK]
> Subject: a tandem paraglider over a large still lake, the passenger in front
> with feet dangling and hands on the harness, pilot behind. Lake, town edge and
> the Annapurna range far behind. Morning light. Shot from a wing-mounted camera
> at arm's length so both faces are visible.

**7.2 `paragliding-kangra.jpg` — Bir Billing, the Kangra Valley flight**
> [MASTER BLOCK]
> Subject: a tandem paraglider high over terraced green Indian valley fields,
> shot from behind and slightly above so the whole wing and the valley are both
> in frame. Dhauladhar ridge on the horizon. Afternoon haze. Distinctly Indian
> foothill landscape — cultivated terraces and small flat-roofed buildings.

**7.3 `paragliding-course.jpg` — Pilot course (P1)**
> [MASTER BLOCK]
> Subject: a student on a shallow grassy training hill doing ground handling —
> wing partly inflated overhead, both arms up on the brakes, concentrating,
> instructor a few metres away watching. Low slope, not a mountain launch. Late
> afternoon side light. This is the unglamorous part of learning and should look
> like work, not like a flight.

---

## 8 · Scuba and snowboarding product cards — 1:1, 1200 × 1200

**8.1 `scuba-discover.jpg` — Discover Scuba Diving**
> [MASTER BLOCK]
> Subject: an instructor and one student in shallow, bright water, facing each
> other, the instructor's hand near the student's BCD. Sandy bottom visible
> below, reef edge behind. Both horizontal and neutrally buoyant. The student
> looks calm rather than alarmed.

**8.2 `scuba-openwater.jpg` — Open Water course**
> [MASTER BLOCK]
> Subject: three divers in a loose line over a reef slope, mid-water, an
> instructor leading and signalling. Clear blue water, good visibility, reef
> life below. Reads as a class in progress rather than a single hero shot.

**8.3 `snowboard-gulmarg.jpg` — Gulmarg snowboard day**
> [MASTER BLOCK]
> Subject: a beginner on a gentle open slope mid-turn, instructor a few metres
> downhill facing them. Helmet and wrist guards clearly worn. Snow-covered pines
> and Himalayan peaks behind. Bright overcast light.

---

## 9 · Backgrounds and video

**9.1 CTA band background — 3:2, 2400 × 1600, `cta-band.jpg`**
> [MASTER BLOCK]
> Subject: an aircraft interior a moment before exit, shot from the rear of the
> cabin toward an open jump door with bright sky and coastline beyond. Jumpers
> seated along the bench in silhouette against the doorway. Strong contrast
> between dark cabin and blown-out doorway.
>
> Additional: the image will sit behind white text at 40% opacity under a dark
> overlay, so keep it low in detail across the middle band and avoid any single
> bright highlight in the centre.

**9.2 Homepage video poster — 16:9, 2400 × 1350, `hero-reel-poster.jpg`**
> [MASTER BLOCK]
> Subject: the first frame of a jump — a skydiver in the aircraft doorway,
> one hand on each side of the frame, looking out at the coastline below,
> a second before exit. Shot from inside the cabin. The poster stands in for a
> video that has not loaded, so it must look like a held moment rather than a
> still of motion.

---

## 10 · Consistency rules for a batch

1. **Generate a set in one session.** The four index tiles are seen side by
   side; four sessions produce four different-looking photographers.
2. **Vary the distance.** If two cards in a row are both mid-distance shots of
   a wing against a valley, they read as duplicates even when they are not —
   that is exactly the current paragliding problem. Alternate wide / mid /
   close within a row.
3. **Keep the place true.** Nepal is high, bare and glacial; Himachal is green,
   terraced and cultivated; Kashmir is pine and open bowl; Koh Tao is granite
   boulders and shallow turquoise. These are not interchangeable mountains.
4. **No text, ever.** There is already one file on the site with display type
   burned into it.
5. **Name the file exactly as the table says**, drop it in the path in §2, then
   run the artwork build so the `.webp` is written beside it.

---

## 11 · Before generating anything

There are **76 real client photographs** in `docs/skydiving_photos/`. Check
there first for every slot. They are almost all skydiving, which is why the
paragliding, scuba and snowboarding slots are the ones that actually need
generating.

Everything generated is a placeholder. A generated reef is a reef; a photograph
of Koh Tao is Koh Tao — and on a card that names the place, that difference is
the entire point of the card.
