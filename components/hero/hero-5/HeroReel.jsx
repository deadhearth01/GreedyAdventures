"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Flip } from "gsap/Flip";

import HandIcon from "@/components/icons/HandIcon";

gsap.registerPlugin(Flip);

/* -----------------------------------------------------------------------------
 * The hero film, and the way it arrives.
 *
 * It opens covering the whole screen, holds for a beat, then settles into the
 * panel on the right of the hero where a photograph used to be.
 *
 * WHY FLIP RATHER THAN ANIMATING THE BOX
 *
 * The two states are not variations of one layout — one is `position: fixed`
 * across the viewport, the other is a block in the page grid. Interpolating
 * between them by hand means hard-coding the destination's size and position,
 * which is wrong the moment the hero reflows, the font loads, or the window is
 * a size nobody tested.
 *
 * Flip measures both states from the real DOM instead. The element is put in
 * its final position, measured, and animated back from where it was — so the
 * destination is always wherever the layout actually puts it.
 *
 * WHAT HAPPENS IF THIS NEVER RUNS
 *
 * The markup renders in the settled state and the fullscreen class is added by
 * this component. Without JS, or with reduced motion, the reader gets the film
 * in its panel and no intro — which is the finished design, not a broken one.
 *
 * MOBILE
 *
 * There is no side panel to settle into on a phone; the film stays as the
 * section's background the whole way through, sitting behind a scrim so the
 * headline and buttons keep their contrast. So the intro is a desktop-only
 * move, and on mobile the element simply never gets the fullscreen class.
 * -------------------------------------------------------------------------- */

/* The intro waits for the hero's own assets, not for a stopwatch — see
   waitForHeroAssets. These two bound that wait at both ends.

   MIN: below about a second an intro that appears and leaves reads as a glitch,
   so a fast connection still gets a beat rather than a flicker.
   MAX: a ceiling, so a stalled video or a dead CDN can never hold the page
   hostage. Past this the intro leaves regardless and the film catches up. */
const MIN_MS = 1400;
const MAX_MS = 6000;

/* -----------------------------------------------------------------------------
 * What the loading screen is actually waiting for.
 *
 * Everything the hero needs to paint correctly the moment the intro lifts: the
 * film itself, its poster, and the pattern behind the copy. If any of them are
 * still arriving when the curtain goes up, the reader watches the hero assemble
 * itself — which is precisely what the intro is there to avoid.
 *
 * Each wait resolves rather than rejects on failure. A missing pattern should
 * cost the hero its pattern, not leave the loading screen up forever.
 * -------------------------------------------------------------------------- */
function waitForHeroAssets(root) {
  const waits = [];

  const video = root.querySelector("video");
  if (video) {
    waits.push(
      new Promise((resolve) => {
        // readyState 3 is HAVE_FUTURE_DATA: enough decoded to start playing
        // without stalling on the next frame. Waiting for the whole file would
        // mean waiting for two megabytes nobody needs yet.
        if (video.readyState >= 3) return resolve();
        const done = () => {
          video.removeEventListener("canplay", done);
          video.removeEventListener("error", done);
          resolve();
        };
        video.addEventListener("canplay", done);
        video.addEventListener("error", done);
        video.load?.();
      })
    );
  }

  /* Images, and not only the hero's.
     The loading screen used to wait for the masthead alone, so it lifted onto a
     finished hero above a page that was still assembling itself — which is the
     same problem it exists to solve, moved one screen down. It waits for
     everything above the fold now: the hero plus whatever the first screen and
     a bit actually contains.

     NOT the whole document. Most of this page is lazy-loaded by design — the
     card photographs three screens down are deliberately not fetched yet, and
     waiting for them would hold the curtain on images the reader cannot see and
     the browser has not even requested.

     `decode()` resolves once the bitmap is ready to paint, which is later — and
     more useful — than `load`. */
  const fold = window.innerHeight * 1.25;
  const inView = (element) => {
    const box = element.getBoundingClientRect();
    return box.top < fold && box.bottom > -1 && box.width > 0;
  };

  const section = root.closest(".masthead");
  const images = new Set(section ? section.querySelectorAll("img") : []);
  document.querySelectorAll("img").forEach((image) => {
    /* A lazy image that has not started loading is not something to wait for —
       asking would defeat the attribute. */
    if (inView(image) && image.loading !== "lazy") images.add(image);
  });

  images.forEach((image) => {
    waits.push(
      image.complete && image.naturalWidth > 0
        ? image.decode?.().catch(() => {}) ?? Promise.resolve()
        : new Promise((resolve) => {
            image.addEventListener("load", resolve, { once: true });
            image.addEventListener("error", resolve, { once: true });
          })
    );
  });

  // Web fonts, so the headline does not re-flow out from under the intro.
  if (document.fonts?.ready) waits.push(document.fonts.ready);

  return Promise.all(waits);
}

const HeroReel = ({ poster }) => {
  const wrapper = useRef(null);
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    const node = wrapper.current;
    if (!node) return;

    const desktop = window.matchMedia("(min-width: 1200px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ONCE PER VISIT, NOT ONCE PER PAGE VIEW
       There was no guard at all, so the intro ran its 1400ms minimum hold every
       single time the homepage was opened — including coming back to it from
       /book, which is the most common navigation on the site. A first-time
       flourish that fires on the fourth visit of one session is not a flourish,
       it is a delay.

       sessionStorage rather than a cookie, deliberately. A cookie would persist
       across sessions, which means a returning reader never sees the film
       again; and it would be a cookie, which would make the line on /privacy
       saying this site sets none of its own untrue. Per-session keeps the
       brand moment for people arriving fresh and stops it being a toll on
       every page view after that. It is also not sent with any request, so it
       costs nothing on the wire.

       In a private window or with storage blocked this throws — in which case
       the intro simply plays, which is the old behaviour. */
    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem("ga:intro") === "1";
    } catch {
      alreadySeen = false;
    }

    if (!desktop || reduced || alreadySeen) {
      setIntroDone(true);
      return;
    }

    try {
      window.sessionStorage.setItem("ga:intro", "1");
    } catch {
      /* Storage unavailable. The intro plays every time, as it did before. */
    }

    /* Sitting over the whole page, the intro covers the header and the hero
       copy. Locking scroll for its duration avoids the reader scrolling behind
       a curtain they cannot see past — and it is released the moment the film
       starts moving, not when it finishes. */
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    node.classList.add("is-intro");

    /* The slot this lives in sits at z-index -2 so the hero copy reads over it.
       That is a stacking context, and a fixed child cannot climb out of one —
       without lifting the slot itself, the "fullscreen" film would render
       behind the page. Raised for the duration and put back after. */
    const slot = node.parentElement;
    slot?.classList.add("is-intro-host");

    let flip;
    let cancelled = false;

    const settle = () => {
      if (cancelled) return;
      // Measure the fullscreen state, drop to the settled one, animate back.
      const state = Flip.getState(node);
      node.classList.remove("is-intro");
      document.body.style.overflow = previousOverflow;

      flip = Flip.from(state, {
        duration: 1.25,
        ease: "power3.inOut",
        absolute: true,
        onComplete: () => {
          // Only drop the slot back down once the film has finished travelling,
          // or it would disappear behind the page mid-move.
          slot?.classList.remove("is-intro-host");
          setIntroDone(true);
        },
      });

      /* The pattern behind the copy drifts in as the film pulls away.
         It is hidden underneath the full-screen film, so this is the first
         moment anyone sees it — arriving fully formed makes the left and right
         halves look unrelated, as though two things loaded at different times.
         Moving it on the same beat, in the opposite direction, reads as one
         piece opening out. Slightly slower than the film so it settles last. */
      const pattern = document.querySelector(".masthead.-type-5 .masthead__bg");
      if (pattern) {
        gsap.fromTo(
          pattern,
          { opacity: 0, xPercent: -6, scale: 1.06 },
          {
            opacity: 1,
            xPercent: 0,
            scale: 1,
            duration: 1.5,
            ease: "power3.out",
          }
        );
      }
    };

    /* Whichever finishes last: the assets, or the minimum beat. And a hard
       ceiling over both, so nothing can strand the page behind the curtain. */
    const ready = Promise.all([
      waitForHeroAssets(node),
      new Promise((resolve) => setTimeout(resolve, MIN_MS)),
    ]);
    const ceiling = new Promise((resolve) => setTimeout(resolve, MAX_MS));
    Promise.race([ready, ceiling]).then(settle);

    return () => {
      cancelled = true;
      flip?.kill();
      document.body.style.overflow = previousOverflow;
      node.classList.remove("is-intro");
      slot?.classList.remove("is-intro-host");
    };
  }, []);

  return (
    <div
      ref={wrapper}
      className={`heroReel ${introDone ? "is-settled" : ""}`}
      aria-hidden="true"
    >
      <video
        className="heroReel__video"
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        /* This one plays on load rather than on scroll, so it is on the
           critical path — the poster paints immediately and the file follows. */
        preload="auto"
      >
        {/* THREE CUTS, AND THE PORTRAIT ONE IS THE POINT
            A phone hero is portrait — roughly 414x896. Covering that from the
            landscape 720x406 cut meant the browser scaled the film until its
            height fitted: 2.2x up, and the reader saw about a quarter of the
            frame's width. That was the blur.

            hero-reel-portrait.mp4 is the same edit cropped to 9:16 before it
            ever reaches the browser, so the same box needs 1.24x and shows 82%
            of the frame. Ordered narrowest-first, because a <source> list takes
            the first media query that matches. */}
        <source
          src="/video/hero-reel-portrait.mp4"
          type="video/mp4"
          media="(max-width: 767px) and (orientation: portrait)"
        />
        <source src="/video/hero-reel.mp4" type="video/mp4" media="(min-width: 768px)" />
        <source src="/video/hero-reel-720.mp4" type="video/mp4" />
      </video>

      {/* Only over the film when it is behind the copy. Once it has settled
          into its own panel there is nothing to protect and the scrim fades. */}
      <div className="heroReel__scrim" />

      {/* Says what the full-screen film is.
          Without it, a page that opens on twelve seconds of looping footage
          reads as something that has failed to finish loading — people wait
          for it rather than realising it is the site. One line and a spinner
          turns the same pause into a deliberate moment, and it leaves with the
          film when the film moves. */}
      <div className="heroReel__intro">
        <HandIcon name="spinner" size={26} className="heroReel__introIcon" />
        <p className="heroReel__introText">Your adventure is loading…</p>
      </div>
    </div>
  );
};

export default HeroReel;
