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

/* Ordered: the first match wins, so the specific things are listed before the
   general ones. A carousel arrow is also a `.button`, and it should feel like
   an arrow. */
const WEIGHTS = [
  ["selection", [
    ".sectionHead__arrow",
    ".swiper-pagination-bullet",
    ".dropdown-menu button",
    ".blogFilters__pill",
    ".sidebar input[type='checkbox']",
    ".sidebar label",
    ".termsNav__link",
    ".legalNav__sibling",
  ]],
  ["light", [
    ".slick_arrow",
    ".listingSearch__clear",
    ".js-country-prev", ".js-country-next",
    ".js-tour-prev_active", ".js-tour-next_active",
    ".js-course-prev", ".js-course-next",
    ".js-tour-type-prev", ".js-tour-type-next",
    "[data-bs-dismiss]",
    ".header__menuToggle",
    ".ps-menu-button",
    ".accordion__button",
    ".reviewCard--interactive",
    ".scrollTop",
  ]],
  ["medium", [
    ".button",
    ".tourCard",
    ".citiesCard",
    ".tourTypeCard",
    ".blogCard",
    ".igReel",
    ".postCard",
    "a[href^='https://wa.me']",
    "a[href^='tel:']",
    "a[href^='mailto:']",
  ]],
];

const Haptics = () => {
  const { trigger, isSupported } = useWebHaptics();

  useEffect(() => {
    if (!isSupported) return;

    /* Someone who has asked the system to reduce motion has usually asked for
       less of everything physical. Respecting it here costs nothing. */
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    /* pointerdown, not click: the tick should land when the finger goes down,
       which is when the person expects the response. On click it arrives after
       the browser has resolved the tap and reads as lag. */
    const onPointerDown = (event) => {
      if (event.pointerType === "mouse") return;

      const target = event.target;
      if (!(target instanceof Element)) return;

      /* Nothing for a disabled control — it did not do anything, and telling
         the hand otherwise is a small lie. */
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
  }, [isSupported, trigger]);

  return null;
};

export default Haptics;
