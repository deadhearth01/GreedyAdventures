"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* -----------------------------------------------------------------------------
 * Smooth scrolling, and the one clock that drives it.
 *
 * Lenis replaces the browser's stepped wheel scrolling with an eased one. On
 * its own that is a taste decision, but here it is load-bearing: the trips
 * panel is animated against scroll position, and native wheel scrolling arrives
 * in ~100px jumps. Scrubbing an animation on those jumps looks like stuttering
 * no matter how well the animation itself is written. Lenis interpolates
 * between them, so the panel actually appears to be dragged by the scroll.
 *
 * WHY THE TICKER IS SHARED
 *
 * Lenis and GSAP both want their own requestAnimationFrame loop, and running
 * both means two loops on slightly different clocks — ScrollTrigger reading a
 * scroll position Lenis is midway through changing. That desync is what makes
 * scroll-driven layouts flicker. Handing Lenis GSAP's ticker gives one clock:
 * GSAP steps, Lenis updates, ScrollTrigger reads, all in that order, every
 * frame.
 *
 * REDUCED MOTION
 *
 * Someone who has asked their system for less motion has not asked for the page
 * to be undecorated — they have asked not to be moved around unexpectedly.
 * Hijacked scrolling is exactly that, so Lenis does not start at all and the
 * browser's own scrolling is left alone.
 * -------------------------------------------------------------------------- */

export default function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef(null);
  /* Whether the navigation about to happen is a Back/Forward, and where each
     route was left. The router does not tell us either, and the two cases want
     opposite things: a new page starts at the top, a Back returns to where you
     were. */
  const poppedRef = useRef(false);
  const positionsRef = useRef(new Map());
  const previousPathRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.05,
      // Eases out hard at the start and settles: a flick of the wheel moves a
      // long way immediately, which keeps it feeling responsive rather than
      // floaty. Floaty is the usual failure mode of smooth scroll.
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.6,
      // Touch devices already scroll smoothly and momentum-scroll natively.
      // Overriding that makes a phone feel worse, not better.
      smoothWheel: true,
      smoothTouch: false,
    });

    lenisRef.current = lenis;

    const onScroll = () => {
      ScrollTrigger.update();
      /* Remember where this route is, continuously. Restoring on Back cannot
         rely on reading the window afterwards: Lenis drives the window from its
         own position every frame, so by the time a route effect runs, whatever
         the browser restored has already been overwritten. Recording it while
         it is still true is the only reading that survives. */
      const path = previousPathRef.current;
      if (path) positionsRef.current.set(path, window.scrollY);
    };
    lenis.on("scroll", onScroll);

    /* WHILE A MODAL IS OPEN, LENIS STANDS DOWN.
       Lenis drives window scroll from its own loop, so `overflow: hidden` on
       the document does not stop it — the page keeps moving behind an open
       dialog while the reader is trying to scroll the dialog. `showModal()`
       does not lock the background either.

       The contract is one attribute on <html>, set by whatever opened the
       modal, rather than a context threaded through every component that
       might want one. See components/booking/BookingDialog. */
    const syncLock = () => {
      if (document.documentElement.hasAttribute("data-scroll-locked")) lenis.stop();
      else lenis.start();
    };
    syncLock();
    const lockWatcher = new MutationObserver(syncLock);
    lockWatcher.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-scroll-locked"],
    });

    const raf = (time) => lenis.raf(time * 1000); // GSAP ticks in seconds
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Anchor links, which stop working the moment scrolling is intercepted —
    // the detail pages' section nav depends on these.
    const onPopState = () => {
      poppedRef.current = true;
    };
    window.addEventListener("popstate", onPopState);

    const onAnchorClick = (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest?.('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href || href === "#") return;

      /* getElementById, not querySelector.
         An href is a URL fragment; a querySelector argument is a CSS selector,
         and the two are not the same language. `#2-start-with-aff` is a
         perfectly legal fragment and an illegal selector — an id selector
         cannot begin with a digit unescaped — so querySelector threw a
         SyntaxError and took the whole click handler down with it. The blog
         articles derive their heading ids from the heading text, and a heading
         that starts with a number is ordinary editorial writing.

         decodeURIComponent because a heading with a non-ASCII character is
         percent-encoded in the href and is not in the id. */
      let id = href.slice(1);
      try {
        id = decodeURIComponent(id);
      } catch {
        /* A malformed escape sequence — use the raw fragment. */
      }
      const target = document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      const headerHeight = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 90;
      // Lenis already includes CSS scroll-margin; only supply the missing gap.
      const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      lenis.scrollTo(target, { offset: -Math.max(0, headerHeight + 24 - margin) });
    };
    document.addEventListener("click", onAnchorClick);

    return () => {
      lockWatcher.disconnect();
      window.removeEventListener("popstate", onPopState);
      document.removeEventListener("click", onAnchorClick);
      gsap.ticker.remove(raf);
      lenis.off("scroll", onScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  /* Every route change replaces the page under ScrollTrigger's cached
     measurements, and moves the window out from under Lenis. Both need
     resetting, and the two kinds of navigation want opposite things.
     
     WHY READING window.scrollY IS NOT ENOUGH
     
     Lenis keeps its own scroll position and drives the window from it every
     frame. That means it does not merely disagree with the router — it
     overrules it. Next scrolls to the top on a new page, Lenis's loop writes
     its old position back on the next frame, and the new page opens wherever
     the reader had got to on the previous one. Clicking "All adventures" from
     halfway down the homepage landed in the footer of /adventures.
     
     Reading window.scrollY back does not help either, because by the time it
     is read it is Lenis's number rather than the router's.
     
     So the intent has to be stated rather than inferred. A push starts at the
     top; a Back or Forward hands control to whatever the browser restored. */
  useEffect(() => {
    // Set before the frame so the scroll handler starts recording against the
    // new route immediately rather than crediting it to the old one.
    if (previousPathRef.current === null) previousPathRef.current = pathname;

    const frame = requestAnimationFrame(() => {
      const lenis = lenisRef.current;

      // Where this route should open: its remembered position on a Back,
      // the top on anything else.
      const target = poppedRef.current
        ? positionsRef.current.get(pathname) ?? 0
        : 0;

      if (lenis) {
        lenis.resize();
        // Both, so the two cannot disagree on the first frame.
        lenis.scrollTo(target, { immediate: true, force: true });
        window.scrollTo(0, target);
      } else {
        // Reduced motion, so no Lenis and nothing fighting the router.
        window.scrollTo(0, target);
      }

      poppedRef.current = false;
      previousPathRef.current = pathname;
      ScrollTrigger.refresh();
    });

    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}
