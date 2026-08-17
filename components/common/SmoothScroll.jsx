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

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    const raf = (time) => lenis.raf(time * 1000); // GSAP ticks in seconds
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Anchor links, which stop working the moment scrolling is intercepted —
    // the detail pages' section nav depends on these.
    const onAnchorClick = (event) => {
      const link = event.target.closest?.('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target, { offset: -140 });
    };
    document.addEventListener("click", onAnchorClick);

    return () => {
      document.removeEventListener("click", onAnchorClick);
      gsap.ticker.remove(raf);
      lenis.off("scroll", onScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  /* Every route change replaces the page under ScrollTrigger's cached
     measurements. Without this, triggers on the new page fire at the old
     page's offsets.
     
     It also has to re-sync Lenis, which is the cause of a bug worth spelling
     out: Lenis keeps its own idea of the scroll position and drives the window
     from it. When Next navigates — including a browser Back — the window is
     moved by something other than Lenis, so the two disagree. Lenis then
     "corrects" the page back to the position it still believes in, which is
     wherever the reader was on the page they just left. Opening an article
     from halfway down the blog index and pressing Back therefore landed you in
     the footer.
     
     Telling Lenis where the window actually is, immediately and without
     animating, makes the two agree again. */
  useEffect(() => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.resize();
      lenis.scrollTo(window.scrollY, { immediate: true, force: true });
    }
    ScrollTrigger.refresh();
  }, [pathname]);

  return null;
}
