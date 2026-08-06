# Intro loader — image prompt sheet

2D flat vector asset sheet for image generation, then vectorisation to SVG.

---

## 0. What this art is for

A full-screen intro that plays while the site loads. The shot is a locked side-on camera.

| Beat | What happens |
| --- | --- |
| **Flight** | The aircraft enters slowly from the **right** edge and eases to screen centre. A jumper is visible in the open side door, seated, geared up. Clouds stream past behind. |
| **Ready** | The jumper stands up in the doorway, hands on the frame, looking out. Brief beat. |
| **Jump** | The jumper leaves the aircraft — the exit pose, still tucked, body clearing the door sill. The aircraft continues on and leaves frame **left** (so it is needed once more with an empty door). |
| **Freefall** | The jumper is centred, belly-to-earth, stable arch. The clouds now rush upward past them for the rest of the load. |
| **Reveal** | Canopy opens, the jumper is lifted out of the top of frame, the sky panel slides away and the page is underneath. |

So the human is needed in **three poses** — on the plane, jumping, in the air — plus a fourth optional pose under canopy for the ending.

Every asset is a separate image with a transparent background. Nothing is composited into a scene; the code positions and animates each piece.

---

## 1. Global style block

Paste this verbatim at the end of **each** asset prompt in section 3. Consistency between assets matters more than any single asset looking good — they cut between each other in the same frame.

> **STYLE:** flat 2D vector illustration, clean minimal geometric style, crisp hard edges, solid flat fills only. Strictly limited palette: deep navy `#051036`, royal blue `#3554d1`, pale sky blue `#C8D5F5`, white `#FFFFFF`. No gradients, no shading, no ambient occlusion, no drop shadows, no glow, no texture, no grain, no halftone, no line-art sketch strokes, no gloss or highlights. No 3D, no isometric, no perspective depth, no photorealism, no rendering. Pure orthographic side view, front-facing flat like an icon or a pictogram. Uniform stroke weight where strokes are used, rounded caps and joins. Fully transparent background — alpha, not white. Subject centred, complete, nothing cropped by the frame edge. Vector-ready: large flat closed colour areas with clean boundaries, suitable for tracing to SVG.

> **NEGATIVE:** 3D render, perspective, isometric, gradient, shadow, glow, bloom, texture, noise, grain, watercolour, sketch, hand-drawn, painterly, outline sketch, photorealistic, photograph, background scenery, ground, horizon, sky background, white background, text, letters, numbers, watermark, logo, signature, cropped limbs, motion blur, speed lines, multiple views, character sheet grid, drop shadow under subject.

### Palette

| Swatch | Hex | Used for |
| --- | --- | --- |
| Deep navy | `#051036` | Outlines, helmet, rig, wing and tail, open doorway |
| Royal blue | `#3554d1` | Jumpsuit, fuselage stripe, harness webbing |
| Pale sky blue | `#C8D5F5` | Visor, goggle band, windows, altimeter, far clouds |
| White | `#FFFFFF` | Fuselage, near clouds |

---

## 2. Rules that keep the animation from breaking

Non-negotiable — the code depends on them.

1. **Transparent background** on every asset. A white background will show as a white box over the sky.
2. **One subject per image.** Do not let the model produce a character sheet, a grid of poses, or two views side by side.
3. **Facing.** The aircraft and the jumper face **left** (the aircraft flies right-to-left across the screen). Generate everything facing left. If the model insists on facing right that is fine — just say so and I will mirror it in code.
4. **Same character** in all four human poses: same helmet colour, same jumpsuit colour, same rig colour, same body proportions. Generate the freefall pose **first**, then feed that image back as a reference for the other three ("same character, same outfit, same colours, new pose").
5. **Same scale relationship.** The jumper should be roughly 1/9 the length of the aircraft.
6. **No ground, no horizon, no sky, no clouds** baked into the aircraft or jumper images. Clouds are a separate asset, animated independently for parallax.
7. **Square canvas, 2048×2048**, except the aircraft (see 3A).
8. **Nothing touches the canvas edge** — leave at least 6% padding on all sides, or limbs get clipped when the art is rotated.

---

## 3. The asset prompts

Generate in the order listed. File names are what I will look for.

### 3A. `aircraft-with-jumper.png` — canvas 2048×1024 (2:1)

A small skydiving jump plane in pure flat side view, facing left, drawn as a clean minimal vector icon. High-wing single-propeller turboprop of the Cessna Caravan type: long straight fuselage, a straight wing running along the top of the fuselage, fixed tricycle landing gear tucked up small, an upright tail fin and a horizontal tailplane at the back, and a three-blade propeller on the nose at the left end.

The fuselage is white `#FFFFFF` with a deep navy `#051036` outline of even weight. A single royal blue `#3554d1` stripe runs horizontally along the length of the fuselage. The wing, tail fin and tailplane are deep navy `#051036`. The propeller and its spinner are deep navy `#051036`.

A large square roll-up jump door is **open** on the near side of the fuselage, positioned behind the wing, toward the rear third. The open doorway is a clean dark rectangle — deep navy `#051036` — with softly rounded corners, reading as the shadowed interior of the cabin.

Seated in that open doorway, in the near edge of the frame, is a skydiver in full kit, side view, facing left toward the direction of flight: knees bent up, feet resting on the door sill, one hand on the door frame. He wears a royal blue `#3554d1` jumpsuit, a deep navy `#051036` full-face helmet with a pale sky blue `#C8D5F5` visor, and a deep navy `#051036` parachute container on his back with royal blue harness straps over the shoulders. He is about one ninth of the aircraft's length.

Three small round porthole windows, pale sky blue `#C8D5F5`, along the fuselage ahead of the jump door.

*[paste the global style block]*

---

### 3B. `aircraft-empty.png` — canvas 2048×1024 (2:1)

Identical aircraft to 3A in every detail — same shape, proportions, colours, and open jump door in the same position — but with **no person** in the doorway. The open doorway is an empty dark navy rectangle. This is the aircraft after the jumper has gone, and it must line up pixel-for-pixel with 3A.

Generate by feeding 3A back in as a reference image with the instruction:

> the exact same aircraft illustration, identical in shape, size, position and colour, but with the person removed from the open doorway — leave the doorway empty

*[paste the global style block]*

---

### 3C. `jumper-in-door.png` — canvas 2048×2048

The jumper alone, so the code can animate him standing up independently of the aircraft. Same character as 3A.

A single skydiver in full kit, pure flat side view, facing left, standing in a jump-ready crouch: knees slightly bent, torso pitched forward, both hands gripping an unseen door frame above and beside him, head up and looking out and forward. Body coiled, about to launch.

He wears a royal blue `#3554d1` one-piece jumpsuit, a deep navy `#051036` full-face helmet with a pale sky blue `#C8D5F5` visor, deep navy `#051036` gloves and boots, and a deep navy `#051036` parachute container on his back with royal blue `#3554d1` harness webbing over both shoulders and around the thighs. A small pale sky blue altimeter on the left wrist.

Whole body in frame, nothing cropped. No door, no aircraft, no floor, no shadow beneath him.

*[paste the global style block]*

---

### 3D. `jumper-exit.png` — canvas 2048×2048

The moment of the jump. Same character as 3C.

The same skydiver, same outfit and colours, in the instant of leaving the aircraft: pure flat side view, facing left, body pitched forward and slightly head-down, legs still tucked from the push-off with knees drawn up and trailing behind, arms swept back and out from the shoulders, chin up. Diagonal, coiled, clearly launched into open air rather than standing.

Same royal blue `#3554d1` jumpsuit, deep navy `#051036` helmet with pale sky blue `#C8D5F5` visor, deep navy parachute container with royal blue harness. Whole body in frame, no aircraft, no ground, no shadow.

*[paste the global style block]*

---

### 3E. `jumper-freefall.png` — canvas 2048×2048

**The hero asset.** Generate this one first and use it as the character reference for 3A, 3C and 3D. It is on screen the longest.

A single skydiver in a stable belly-to-earth freefall arch, seen from **directly above** — a flat top-down view looking down at his back, as if the camera is falling with him. Symmetrical and wide.

**Pose:** hips pushed forward into an arch, chest and knees back. Upper arms straight out to the sides at shoulder height, elbows bent about ninety degrees so the forearms point forward past the head — the classic box-man position. Legs spread wide and symmetric, knees bent about forty-five degrees, shins angled back, toes pointed. The whole figure is wider than it is tall.

He wears a royal blue `#3554d1` one-piece jumpsuit, deep navy `#051036` gloves and boots. On his back, facing the camera, a deep navy `#051036` parachute container with softly rounded corners, held on by royal blue `#3554d1` harness webbing running over both shoulders and down around the thighs. Head at the top: a deep navy `#051036` full-face helmet seen from above with a pale sky blue `#C8D5F5` goggle strap band running across it. A small pale sky blue `#C8D5F5` altimeter on the left wrist.

No face is visible — this is the back of the head. Whole figure in frame with padding on every side, no ground, no clouds, no shadow.

*[paste the global style block]*

---

### 3F. `jumper-under-canopy.png` — canvas 2048×2048 *(optional)*

For the ending, if we want the canopy reveal rather than a plain fade.

A skydiver hanging beneath a fully open rectangular ram-air parachute, pure flat front view, facing the viewer. The canopy is a wide rectangular wing at the top of the frame, gently arched, divided into seven vertical cells by thin lines — cells alternating royal blue `#3554d1` and white `#FFFFFF` with a deep navy `#051036` outline. Straight thin deep navy suspension lines fan down from the canopy to the jumper.

The jumper hangs below in the harness, legs relaxed and together, hands up holding the two control toggles. Same character and colours as the other poses: royal blue `#3554d1` jumpsuit, deep navy `#051036` helmet with pale sky blue `#C8D5F5` visor, deep navy harness.

Canopy and jumper both fully in frame, no ground, no shadow.

*[paste the global style block]*

---

### 3G. `clouds.png` — canvas 2048×2048 *(optional)*

Only if you want illustrated clouds instead of the ones already drawn in code. If you skip this, the code keeps its own.

A set of **six separate** simple cumulus clouds arranged with clear empty space between them so each can be cut out individually. Each cloud is a single flat closed shape: a flat base with three or four rounded swells on top. Three of the clouds are solid pale sky blue `#C8D5F5` with no outline; three are white `#FFFFFF` with an even pale sky blue `#C8D5F5` outline and no fill. Varied widths. No overlap between clouds, no background, no sky, no sun, no birds.

*[paste the global style block]*

---

## 4. Turning the images into SVG

Whatever tool you use to vectorise — Illustrator Image Trace, Figma, vectorizer.ai, potrace:

- Trace in **colour**, not greyscale, with the palette limited to the four colours above. If the tracer offers a posterise / limited-palette setting, cap it at 4–6 colours.
- Turn **off** any "preserve background" option; the background must come through as nothing at all, not as a white rectangle.
- Turn **off** stroke generation if the tracer offers "fills and strokes" — fills-only traces far more cleanly and animates without stroke-scaling artefacts.
- **Simplify aggressively.** A few hundred path nodes per asset is plenty. These render at maybe 400px on screen; a 40,000-node trace will make the animation stutter.
- Crop the SVG viewBox tightly to the artwork and note the resulting viewBox in the file. I need the real bounds to position things.

Drop the finished files in `docs/image-prompts-svg/`:

```
aircraft-with-jumper.svg
aircraft-empty.svg
jumper-in-door.svg
jumper-exit.svg
jumper-freefall.svg
jumper-under-canopy.svg   (optional)
clouds.svg                (optional)
```

---

## 5. What I need back with the files

Two things, and only two, so I can rig them without guessing:

1. **Which way the aircraft ends up facing** — left or right. If it faces right I will mirror it, I just need to know.
2. **Roughly where the jump door sits** in `aircraft-with-jumper.svg`, as a fraction across and down the artwork. Eyeballing it is fine — "about 70% across, 55% down" is enough. That point is the pivot the jumper is launched from, and it is the one measurement I cannot recover reliably from the file itself.

Everything else — scale, timing, the cloud parallax, the altimeter readout, the wind buffet on the body, the exit arc, the reveal — is already built and driven from code. The art drops straight in.
