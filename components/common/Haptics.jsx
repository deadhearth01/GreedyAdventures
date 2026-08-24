"use client";

import { useEffect } from "react";
import { useWebHaptics } from "web-haptics/react";

/* -----------------------------------------------------------------------------
 * TOUCH FEEDBACK, SITE-WIDE
 *
 * A phone that answers a tap with a small physical tick feels considerably more
 * responsive than one that does not, and the difference is largest on exactly
 * the things this site is made of: cards, carousel arrows, filter chips. There
 * is no visual state change when you tap a card — the page navigates a moment
 * later — so without this the tap has no acknowledgement at all.
 *
 * WHY ONE DELEGATED LISTENER RATHER THAN A HOOK IN EVERY COMPONENT
 *
 * The alternative is importing a hook into forty components and remembering to
 * call it on every handler, which is forty chances to forget and forty diffs to
 * review. One listener on the document, matching by selector, covers everything
 * that already exists and everything added later — including the template's own
 * components, which nobody is going to go back and annotate.
 *
 * WEIGHT IS CHOSEN BY WHAT THE CONTROL DOES
 *
 *   selection  a chip, a tab, a dot, a sort option — a small discrete change
 *   light      an arrow, a close, a clear — a nudge, the commonest tap
 *   medium     a card or a primary button — you are going somewhere
 *   success    a form that accepted what you typed
 *   error      a form that did not
 *
 * Anything the device cannot do is a no-op: `isSupported` is false on most
 * desktops and on iOS Safari, where the Vibration API is not implemented. That
 * is why nothing here has a visual fallback — there is nothing to fall back to,
 * and a device without a motor loses a nicety, not a feature.
 * -------------------------------------------------------------------------- */

/* WHAT COUNTS AS TAPPABLE
   Broad on purpose. The first version listed component classes, which meant a
   plain <a> in a paragraph, a <summary>, a checkbox in the filter sidebar and
   any button the template renders without a `.button` class all felt dead while
   the ones beside them did not — worse than no feedback, because it reads as
   half-broken rather than absent.

   Anything a person can press gets an answer now. Weight is still chosen by
   what the control does; the fallback for "interactive but unrecognised" is a
   light tick rather than nothing. */
const WEIGHTS = [
  ["selection", [
    ".sectionHead__arrow",
    ".swiper-pagination-bullet",
    ".dropdown-menu button",
    ".blogFilters__pill",
    ".sidebar label",
    ".sidebar input",
    "input[type='checkbox']",
    "input[type='radio']",
    "label",
    ".termsNav__link",
    ".legalNav__sibling",
    "summary",
    "[role='tab']",
  ]],
  ["medium", [
    ".button",
    ".tourCard",
    ".citiesCard",
    ".tourTypeCard",
    ".blogCard",
    ".postCard",
    ".igReel",
    ".listingResult",
    ".gearCard",
    "a[href^='https://wa.me']",
    "a[href^='tel:']",
    "a[href^='mailto:']",
    "button[type='submit']",
  ]],
  /* Everything else that can be pressed. Last, so the specific rules above win
     — a carousel arrow is also a <button> and should feel like an arrow. */
  ["light", [
    "a[href]",
    "button",
    "[role='button']",
    "[data-bs-toggle]",
    "[data-bs-dismiss]",
    ".ps-menu-button",
    ".slick_arrow",
    ".scrollTop",
    "input[type='search']",
    "select",
  ]],
];

const Haptics = () => {
  const { trigger } = useWebHaptics();

  useEffect(() => {
    /* NOT gated on `isSupported` at mount.
       The library resolves it once, from `typeof navigator.vibrate`, and a
       false there used to make this whole effect return early — so the
       listener was never attached at all. Attaching it regardless costs one
       passive listener; `trigger` is a no-op where there is no motor, which is
       the correct behaviour anyway. */
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    /* A mouse has no hand to talk to. `hover: none` is the query that means
       "this device has no pointer", which is the honest test — rather than
       inspecting pointerType per event and guessing. */
    const touchOnly = window.matchMedia("(hover: none), (pointer: coarse)");

    const onPointerDown = (event) => {
      if (!touchOnly.matches) return;

      const target = event.target;
      if (!(target instanceof Element)) return;

      if (target.closest("[disabled], [aria-disabled='true']")) return;

      for (const [weight, selectors] of WEIGHTS) {
        if (selectors.some((selector) => target.closest(selector))) {
          trigger(weight);
          return;
        }
      }
    };

    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [trigger]);

  return null;
};

export default Haptics;
