# Greedy Adventures — AI Image Prompt Sheet

Every image slot on the homepage, with a ready-to-run prompt for a 4K image model.
**Workflow:** upload the client's real skydiving photo(s) as reference with each prompt,
then drop the output into `dev/public/img/` using the **filename** noted per slot and it
appears automatically (paths are wired in `src/lib/images.ts`).

Global rules to paste into every prompt:
> Photorealistic, 4K, editorial adventure-brand quality. Natural color grade, no HDR halos,
> no oversaturation. No text, no logos, no watermarks, no distorted anatomy or extra fingers.
> Preserve the identity, gear and jumpsuit of the person in the uploaded reference.

Brand palette to mention where useful: electric blue `#1a42f0`, deep ink `#060818`,
crimson livery `#8e1c22`, clean whites.

**Ask the client for real photos of:** the founder (Anubhav) portrait on the dropzone;
a tandem exit; an AFF student with instructor; the aircraft (crimson Cessna) on the ground;
gear flat-lays (helmet, altimeter, rig, suit, goggles); students celebrating after landing;
canopy-over-coastline. These beat any generated image — request before generating the matching slot.

---

## 1 · Hero — `hero.jpg` · 21:9 (5120×2195)
> Recreate the uploaded freefall photo as a cinematic full-bleed hero: skydiver in a stable
> arch in the RIGHT third of the frame, razor-sharp, jumpsuit and helmet detail intact. Sky
> graduates from a bright hazy horizon to rich electric blue at the top; thin cloud deck and
> curved earth far below. The LEFT half must be clean open sky (negative space for large type).
> Soft sun flare upper-right, subtle GoPro wide-angle energy.

## 2 · Why / Founder — `founder.jpg` · 4:5 (1600×2000)
> Environmental portrait of the founder on the dropzone at golden hour: helmet under arm,
> crimson Cessna soft-focus behind, warm rim light on a deep-blue evening sky. Quiet confidence,
> documentary style, shallow depth of field. Space at frame edges for caption overlay.

## 3 · Choose Your Adventure (3 cards)
- `adv-experience.jpg` · 4:5 — Tandem pair mid-freefall over turquoise coastline, both faces joyful, arms out. Bright, blue-dominant. Lower third slightly darker for a caption.
- `adv-learn.jpg` · 4:5 — Solo AFF student in a belly arch with an instructor flying alongside gripping the harness, high altitude, focused expression. Lower third darker.
- `adv-private.jpg` · 4:5 — A small crew of 3–4 skydivers in a linked formation against vivid blue, shot slightly from above. Premium, exclusive feel. Lower third darker.

## 4 · Featured Destinations (5 cards) · 3:2 (1800×1200 each)
Each: a real drop-zone landscape from above with a canopy or freefaller small in frame;
crisp, postcard-grade, bottom 30% darker for the location label.
- `dest-dubai.jpg` — Palm Jumeirah / desert coastline from altitude, canopy in frame.
- `dest-thailand.jpg` — Turquoise sea-view coastline (the client's Thailand sea-view jump).
- `dest-nepal.jpg` — Himalayan peaks above the clouds, dramatic Everest-region skyline.
- `dest-russia.jpg` — Wide taiga / river-braid landscape from 13,000 ft.
- `dest-australia.jpg` — Coastal beach drop zone, aqua water and pale sand from above.

## 5 · Learn to Skydive roadmap — `learn-hero.jpg` · 16:9
> An AFF instructor and student in freefall side-by-side, the instructor signalling — a real
> teaching moment. Bright sky, sharp, room on one side for a step diagram overlay.

## 6 · Equipment "Built for the Sky" (5 items) · 1:1 (1200×1200 each), clean studio
Premium product-on-neutral shots, soft studio light, slight top-down, brand-blue seamless
backdrop, subtle shadow. Lifestyle, not e-commerce.
- `gear-helmet.jpg` — full-face skydiving helmet, visor down.
- `gear-altimeter.jpg` — wrist altimeter (analog dial) on a jumpsuit cuff.
- `gear-rig.jpg` — a packed parachute container/harness system, back view.
- `gear-suit.jpg` — a freefly jumpsuit on a stand, black with red piping (match brand).
- `gear-goggles.jpg` — skydiving goggles, tinted lens, three-quarter view.

## 7 · Gallery collage (8 tiles, mixed ratios) · `gal-1.jpg` … `gal-8.jpg`
Real GoPro / drone stills — freefall selfie, canopy over landscape, exit from the door,
group formation, packing on the ground, student thumbs-up, aircraft climb-out, sunset canopy.
Keep them raw and authentic; these should feel like real jump footage, not stock.

## 8 · Community — `community.jpg` · 16:9
> A group of students and instructors on the dropzone, helmets off, laughing together after a
> jump, aircraft behind. Warm, candid, real — the "join the community" feeling.

## 9 · Final CTA — `cta.jpg` · 21:9 (5120×2195)
> Silhouetted skydiver under an open canopy against a dramatic sunset — deep orange to violet
> sky, sun low, clouds lit from behind. Cinematic, aspirational, minimal. Dark enough that large
> white type sits cleanly on top.

---

## 10 · Mega-menu hover videos (loop, muted, ~4–6s, 16:9, 720p+)
On hover of each nav group, a short video plays in the mega-menu's right panel. Provide as
`.mp4` (H.264, no audio) in `dev/public/video/`; a poster `.jpg` of the same name shows first
and is the reduced-motion fallback. Keep them tight, clean loops.
- `menu-experience.mp4` — POV GoPro of a tandem exit and first seconds of freefall, motion-blurred sky, exhilarating.
- `menu-learn.mp4` — Slow, controlled AFF student holding a stable arch with instructor alongside; calm and reassuring.
- `menu-destinations.mp4` — Drone orbit over a stunning coastal drop zone, canopy gliding in.
- `menu-equipment.mp4` — Slow macro pans across gear being checked: altimeter, handles, helmet buckle click.

If video isn't available, the panel gracefully falls back to the matching still
(`adv-experience.jpg`, `adv-learn.jpg`, a destination image, `gear-rig.jpg`).

## 11 · Optional signature illustrations (vector, transparent PNG/SVG)
For the "Jump Experience" scroll timeline, if you want richer stages than the current
plane/diver vectors:
- `stage-canopy.svg` — flat vector skydiver under an open rectangular canopy, brand crimson/black, side view.
- `stage-land.svg` — flat vector skydiver flaring for landing, legs forward, canopy above.
- `stage-celebrate.svg` — flat vector two jumpers high-fiving on the ground, helmets off.
Match the existing traced style (flat fills, black suit + red piping) so the sequence is cohesive.

---

### Notes
- Deliver 3–4 variants per slot; pick the one with the cleanest negative space where noted.
- If a real Greedy Adventures photo exists for a slot, use it instead of generating.
- Keep faces and gear consistent across slots so the brand reads as one real operation.
- Export web-optimized (`.jpg`, sRGB, ~80% quality); the site lazy-loads below-fold images.
