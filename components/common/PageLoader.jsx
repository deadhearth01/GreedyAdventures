"use client";

import { useEffect, useRef, useState } from "react";

import { site } from "@/data/catalog";

/* -----------------------------------------------------------------------------
 * THE OPENING SCREEN
 *
 * A brand mark over white while the first view is still assembling, then out of
 * the way.
 *
 * THE THING TO GET RIGHT
 *
 * A preloader is, by construction, a delay. Every millisecond it is up is a
 * millisecond the reader is not looking at the page, and the naive version —
 * hide it on `window.load` — waits for every image on the document including
 * the ones eight screens down. On a listing page with thirty cards that is
 * seconds of white screen protecting the reader from a page that was ready
 * almost immediately. That is not a loading screen, it is a tax.
 *
 * So this one is bounded from both ends:
 *
 *   IT LEAVES AS SOON AS THE FIRST VIEW IS REAL. `window.load` is the signal,
 *   but the hero — the one image the opening actually depends on — is watched
 *   directly, and whichever happens first wins. A decoded hero means the thing
 *   the reader came to see is on the glass.
 *
 *   IT LEAVES ANYWAY AT 900ms. A hero on a slow connection must not hold the
 *   page hostage; the picture can arrive into a page the reader is already
 *   reading. This is a cap, not a duration — a warm cache clears it in about
 *   50ms and it is never seen at all.
 *
 * IT MUST NEVER BE ABLE TO STICK
 *
 * An overlay that depends on JavaScript to leave is an overlay that covers the
 * whole site the day the bundle fails. The CSS carries its own fade-out on a
 * three-second timer with `animation-fill-mode: forwards`, so the screen clears
 * itself with no JavaScript at all. Everything here only makes it leave sooner.
 *
 * FIRST LOAD ONLY
 *
 * This is mounted in the root layout, which persists across App Router
 * navigations, so the component never remounts and never runs again. Route
 * changes are client-side and already instant; flashing a loading screen over
 * one would invent a wait that does not exist.
 *
 * WHAT IT IS NOT
 *
 * It does not gate the content. The page is fully rendered in the HTML
 * underneath — this is a layer on top, so crawlers, readers with JavaScript
 * off, and anyone who lands mid-fade all get the real document.
 * -------------------------------------------------------------------------- */

/* Long enough to cover a real first paint, short enough that nobody
   experiences it as waiting. Past about a second an overlay stops reading as
   "loading" and starts reading as "broken". */
const MAX_MS = 900;

const PageLoader = () => {
  const [done, setDone] = useState(false);
  const timers = useRef([]);

  useEffect(() => {
    /* Already loaded — a bfcache restore, or hydration that lost the race with
       the network. Nothing to wait for. */
    if (document.readyState === "complete") {
      setDone(true);
      return;
    }

    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      setDone(true);
    };

    /* The hero, watched directly. `decode()` resolves when the pixels are ready
       to paint rather than when the bytes have arrived, which is the moment
       that actually matters — an image that has downloaded but not decoded
       still paints nothing. `complete` covers the case where it was already
       cached before this effect ran. */
    const hero = document.querySelector(
      ".heroBanner__plateImg, .listingHero__image, .hero__media img, .listingHero__tile img"
    );
    if (hero) {
      if (hero.complete) finish();
      else hero.decode?.().then(finish).catch(finish);
    }

    window.addEventListener("load", finish, { once: true });
    timers.current.push(setTimeout(finish, MAX_MS));

    return () => {
      window.removeEventListener("load", finish);
      timers.current.forEach(clearTimeout);
    };
  }, []);

  return (
    <div
      className={`pageLoader${done ? " -done" : ""}`}
      /* Decorative. A screen reader should be reading the document, which is
         already underneath this, not announcing a spinner. */
      aria-hidden="true"
    >
      <div className="pageLoader__mark">
        {/* THE WORDMARK IS DRAWN HERE RATHER THAN LOADED FROM /img/general.
            That file sets both lines at `x="0"` inside a 120-unit viewBox, and
            the run of glyphs is narrower than 120 — partly by design, and
            partly because Jost is not loaded as a webfont here, so the fallback
            renders at a different width than the box was measured for. The
            <img> box therefore centres correctly while the ink inside it sits
            left of centre, which is exactly what "not centered to the loading
            bar" describes: the logo and the bar are both centred and they still
            do not line up with each other.

            `text-anchor="middle"` centres the glyphs themselves, so it is right
            in whatever font actually resolves. Inline also means the opening
            screen does not wait on a network request to draw the one thing it
            exists to draw. */}
        <svg
          className="pageLoader__logo"
          viewBox="0 0 120 42"
          role="img"
          aria-label={site.brand.name}
        >
          <text
            x="60"
            y="21"
            textAnchor="middle"
            fill="currentColor"
            fontSize="15.5"
            fontWeight="700"
            letterSpacing="0.34"
          >
            GREEDY
          </text>
          <text
            x="60"
            y="33.6"
            textAnchor="middle"
            fill="currentColor"
            fontSize="6.7"
            fontWeight="500"
            letterSpacing="2.18"
            opacity="0.85"
          >
            ADVENTURES
          </text>
        </svg>
        <span className="pageLoader__bar" />
      </div>
    </div>
  );
};

export default PageLoader;
