# Images we need

Prompts you can paste into whichever generator you use, or hand to a photographer as a brief. Everything here has a placeholder in place already, so the site works without them — these replace stand-ins, they do not unblock anything.

**House style, and it matters more than any single prompt.** The site is white, roomy, and photographic; the one accent is `#3554d1`. Every image should look like it came off the same card as the client's own skydiving photos: real light, no HDR crunch, no orange-and-teal grade, nobody looking at the camera unless they are mid-action. If two images sit on one screen they must look like the same trip, not the same stock library.

Naming below is what the code expects. Drop files in at those paths and they appear.

---

## 1. Blog hero — the one I need most

`public/img/blog/hero.jpg` — **2400 × 1000**, and a mobile crop at `hero-sm.jpg` **1200 × 900**.

> A wide aerial photograph taken from a light aircraft door at altitude, looking down and out along a tropical coastline. Late afternoon, sun low and behind camera so the water reads turquoise rather than white. Part of the doorframe and one wing strut visible in the left third, slightly out of focus, to give the shot a point of view — this is what it looks like to sit in the door, not what it looks like from a drone. No people in frame. Natural contrast, no colour grading. Room across the middle of the frame for a headline to sit over it.

Why this one: the blog opens with a headline and nothing else, so the page currently looks like a list of files. The prompt is deliberately about *point of view* rather than spectacle — the blog is instructors explaining things, and a shot from where they actually sit says that before a word is read.

**A second option if the above is hard to get:** a flat-lay from directly above of a packed rig, altimeter, logbook, goggles and a pair of well-used trainers on concrete. Same dimensions. Less dramatic, more obviously "guides written by people who do this". Either works; the first is better if the light cooperates.

---

## 2. Adventure page heroes — four of them

The four sport pages are the client's biggest complaint: the site still reads as a skydiving site with three extra tabs. These are the single largest fix for that.

**2400 × 1200 each**, plus a **1200 × 1200** square crop for cards. Paths:

| File | Prompt |
|---|---|
| `public/img/adventures/skydiving-hero.jpg` | A tandem pair in freefall over a coastline, shot from a camera flyer slightly above and to the side. Both faces visible, the student's expression readable — not screaming, the moment just after the fear goes. Curved horizon, cloud below, mid-afternoon light. |
| `public/img/adventures/paragliding-hero.jpg` | A single paraglider mid-flight over Himalayan foothills, shot from level with the wing rather than from below. The wing fills the upper third and reads clearly against the ridgeline; the valley falls away underneath. Clear autumn air, long shadows, mountains layered into haze behind. |
| `public/img/adventures/scuba-diving-hero.jpg` | Two divers over a shallow tropical reef in strong natural light, no strobe. Shot from slightly above so the reef fills the lower two thirds and the surface shimmers at the top of the frame. Fish present but not swarming. Water blue-green, not the over-saturated cyan of dive-shop posters. |
| `public/img/adventures/snowboarding-hero.jpg` | A rider carving through untracked snow between spaced pine trees, shot from the side and slightly behind so the spray catches the light. Overcast, flat Himalayan light — no bluebird sky. Real mountain terrain, no lift or piste marker in frame. |

The instruction that matters across all four: **same treatment, same weight.** If the skydiving image is a hero and the scuba one is a stock thumbnail, the page keeps saying skydiving is the real product.

---

## 3. The three new trips

Currently frames pulled from your stock videos — on-topic, but not your operations.

**1200 × 800**, plus **800 × 800** square. Paths: `public/img/client/<name>.jpg` and `public/img/client/sq/<name>.jpg`

| File | What it should show |
|---|---|
| `paragliding-trip.jpg` | The Bir Billing launch on a flying morning — wings laid out, pilots kitting up, the Dhauladhar behind. A group getting ready, not a hero shot of one wing. |
| `scuba-trip.jpg` | A dive boat deck on Koh Tao between dives: tanks in racks, kit hung, people in half-peeled wetsuits. The social half of a dive week, which is what people actually book. |
| `snowboarding-trip.jpg` | Riders and a guide at the top of the Gulmarg gondola, gearing up with the valley behind. Avalanche kit visible — it is in the inclusions and this is the shot that proves it. |

These three are shot as *groups getting ready* on purpose. The trips sell a week with other people; a solo action shot sells a day out.

---

## 4. The shop hero — the one gap left

Every other page in the catalogue now opens on a photograph. The shop is the
exception, because nothing in the delivery suits it: putting a tandem skydive
above a rack of t-shirts sells the jump, not the shirt, and I would rather ask
than misuse a good photograph.

`public/img/shop/hero.jpg` — **2400 × 1000**.

> A flat-lay shot from directly above on a concrete or plywood floor: a folded
> canopy, a packed rig, an altimeter, a logbook, a pair of goggles and a
> Greedy Adventures t-shirt laid out with space between the objects. Daylight
> from one side, real shadows, nothing arranged too neatly — it should look like
> kit laid out to check rather than a product shoot. Muted colours so the
> merchandise is the brightest thing in frame. Room across the lower third for
> a headline.

Drop it at that path and it appears; the page already has the hero structure
waiting for it.

## Unused from the delivery

The **four square cards** (`*-card.jpg/webp`) are exported but not on any page.
They were tried behind the homepage "Choose your adventure" cards and reverted —
the card is sized by its text, so a photograph only ever filled the top half, and
the four hand-drawn marks on a flat ground compare better at a glance than four
different scenes do. They are kept because they are the right crop for any square
slot that appears later.

## 5. Nice to have, not blocking

- **A purpose-shot Learn hero.** Learn covers courses across all four
  adventures, and it is currently using the bluebird snowboarding frame — the
  only unused wide master. It works, but a single sport heading a page about all
  four is a compromise. Something like: an instructor and a student side by side
  going through a briefing, gear in shot, whichever discipline.
- **`public/img/blog/covers/`** — one 1200 × 800 per post. There are seven posts sharing a small set of covers, so the same photo appears more than once in the grid.
- **Two or three instructor portraits**, 800 × 1000, shot at the dropzone in working clothes rather than against a backdrop. The trust section talks about certified instructors and shows an icon; a face is worth more.
- **A short vertical clip per adventure**, 8–12s, 1080 × 1920 — if these exist I can build per-adventure page intros the way the homepage hero works now.

---

## What I still have as placeholders

So it is all in one place:

- Ten of the fourteen reviews are written, not real — see `content-to-confirm.md`
- The three new trips' dates, prices and seat counts are indicative
- The INR → THB exchange rate is a placeholder
- The "25K+" figure was never verified
