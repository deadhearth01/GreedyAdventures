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

/* Long enough to register as a piece of film rather than a flash, short enough
   that nobody waits for the page. */
const HOLD_MS = 2400;

const HeroReel = ({ poster }) => {
  const wrapper = useRef(null);
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    const node = wrapper.current;
    if (!node) return;

    const desktop = window.matchMedia("(min-width: 1200px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!desktop || reduced) {
      setIntroDone(true);
      return;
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
    const timer = setTimeout(() => {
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
    }, HOLD_MS);

    return () => {
      clearTimeout(timer);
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
