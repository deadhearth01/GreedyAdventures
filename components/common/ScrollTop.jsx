"use client";

import { useEffect, useRef, useState } from "react";

import HandIcon from "@/components/icons/HandIcon";

/* -----------------------------------------------------------------------------
 * Back to top, with a dial showing how far down the page you are.
 *
 * The button was already there; the ring around it is new. On pages this long —
 * a product page runs seven sections — a scrollbar is the only thing telling
 * anyone how much is left, and on a Mac it is hidden until you move. The ring
 * gives that back in the corner people already look at for the way out.
 *
 * WHY THE RING IS DRAWN THE WAY IT IS
 *
 * `pathLength="1"` renames the circle's own circumference to 1, so the dash
 * offset is just `1 - progress`. Without it the maths depends on the radius,
 * and every change to the button's size silently breaks the fill.
 *
 * The progress is written straight to the SVG attribute rather than held in
 * React state. Scroll fires far more often than React should re-render, and a
 * setState per scroll event on a page with a video and a scrubbed animation is
 * exactly the kind of thing that turns a smooth page choppy.
 * -------------------------------------------------------------------------- */

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [atEnd, setAtEnd] = useState(false);
  const ring = useRef(null);
  const button = useRef(null);

  /* This used to force window.scrollTo(0, 0) on every route change, which is
     the wrong tool twice over: it fought Lenis, which keeps its own scroll
     position, and it broke Back — the browser restores your place and this
     immediately threw it away. Scroll position across navigations belongs to
     the router and to SmoothScroll, which re-syncs Lenis to whatever the
     window actually did. This component only reports position now. */

  useEffect(() => {
    let frame = 0;
    let idle = 0;

    const update = () => {
      frame = 0;
      const scrolled = window.scrollY;
      const total =
        document.documentElement.scrollHeight - window.innerHeight;

      // A page shorter than the viewport has nothing to be a fraction of.
      const progress = total > 0 ? Math.min(1, Math.max(0, scrolled / total)) : 0;

      if (ring.current) {
        ring.current.style.strokeDashoffset = String(1 - progress);
      }
      setIsVisible(scrolled > 500);
      /* A shade under 1. The last pixel of a page is often unreachable —
         sub-pixel layout, a sticky footer, the address bar on a phone — and a
         canopy that never lands because of a rounding error is worse than one
         that lands slightly early. */
      setAtEnd(progress > 0.995);
    };

    /* The canopy only moves while the page is moving. A parachute under a
       steady descent sways; one sitting still does not, and a permanent
       animation in the corner of the screen is a distraction rather than a
       detail. The class goes on at the first scroll event and comes off a
       moment after the last one. */
    const markScrolling = () => {
      button.current?.classList.add("is-scrolling");
      clearTimeout(idle);
      idle = setTimeout(() => {
        button.current?.classList.remove("is-scrolling");
      }, 180);
    };

    /* Coalesced to one write per frame. Scroll events arrive in bursts and
       there is no point computing a ring position twice before it paints. */
    const onScroll = () => {
      markScrolling();
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      clearTimeout(idle);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      ref={button}
      type="button"
      className={`scrollTop ${isVisible ? "is-visible" : ""} ${atEnd ? "is-complete" : ""}`}
      onClick={scrollToTop}
      aria-label="Back to top"
      /* Hidden from assistive tech and from the tab order until it is on
         screen — a button nobody can see should not be reachable. */
      tabIndex={isVisible ? 0 : -1}
      aria-hidden={!isVisible}
    >
      <svg className="scrollTop__ring" viewBox="0 0 44 44" aria-hidden="true">
        <circle className="scrollTop__track" cx="22" cy="22" r="20" pathLength="1" />
        <circle
          ref={ring}
          className="scrollTop__progress"
          cx="22"
          cy="22"
          r="20"
          pathLength="1"
        />
      </svg>
      {/* A canopy on the way down, an arrow once the ring is full.
          The parachute is the descent — it sways while the page moves and it
          is the thing this site actually sells. But at the bottom the descent
          is over and the only thing left to do is go back up, so the mark
          becomes the instruction. */}
      {atEnd ? (
        <i className="icon-arrow-top-right scrollTop__arrow" aria-hidden="true" />
      ) : (
        <HandIcon name="parachute" size={22} className="scrollTop__canopy" />
      )}
    </button>
  );
}
