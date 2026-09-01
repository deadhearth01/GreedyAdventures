"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { bestWidth, widthsFor } from "@/lib/heroWidths";

/* -----------------------------------------------------------------------------
 * WARMING THE CACHE ONCE THE PAGE IS DONE WITH THE NETWORK
 *
 * Every page here is statically generated, so the second visit to any route is
 * already fast — but only if the browser has the route's payload and its hero
 * image. This pulls both in the background after the current page has finished,
 * so the *first* click a reader makes is instant rather than the second.
 *
 * WHAT IT COSTS, AND WHY THAT IS ACCEPTABLE HERE
 *
 * Prefetching is a bet: bytes spent on something the reader may never open. It
 * is a good bet on this site and a bad one in general, and the difference is
 * the shape of the catalogue. There are eleven routes worth warming, they are
 * the entire top-level navigation, and the payloads are small because the pages
 * are static. Someone who lands on the homepage and opens nothing has cost us
 * a few hundred kilobytes of idle-time transfer; someone who opens anything at
 * all — which is most people — gets it with no wait.
 *
 * WHAT KEEPS IT HONEST
 *
 *   It never competes with the current page. Everything runs behind
 *   `requestIdleCallback` after `load`, so the page the reader is actually
 *   looking at has finished with the network first. Nothing here is on the
 *   critical path of anything.
 *
 *   It respects a metered connection. `saveData` and the 2g/3g effective types
 *   both switch it off completely. Prefetching eleven routes onto someone's
 *   capped mobile plan to save them a wait they may never have is not a
 *   trade-off we get to make on their behalf.
 *
 *   It is spread out. One route per idle callback rather than eleven parallel
 *   requests, which would saturate the connection of exactly the reader who can
 *   least afford it.
 *
 *   It runs once per session, from the root layout, which does not remount on
 *   navigation.
 *
 * ROUTES GO THROUGH THE ROUTER, IMAGES DO NOT
 *
 * `router.prefetch` puts a route in Next's own client cache, which is what a
 * <Link> click reads — a plain fetch of the same URL would fill the HTTP cache
 * and the router would still do its own request. Images are the opposite: they
 * are ordinary HTTP, so a low-priority fetch is exactly right and the browser
 * cache is where they need to land. The hero files carry a month-long
 * `Cache-Control` from next.config, so once warmed they stay warm.
 * -------------------------------------------------------------------------- */

/* The top-level navigation, in the order someone is likely to want it. Detail
   pages are left out deliberately: there are ninety of them, and Next already
   prefetches any <Link> that scrolls into view, which covers the cards a reader
   is actually looking at far more precisely than a list here could. */
const ROUTES = [
  "/",
  "/book",
  "/learn",
  "/adventure-trips",
  "/adventures",
  "/shop",
  "/blog",
  "/about",
  "/contact",
  "/adventures/skydiving-a1",
  "/adventures/paragliding-a2",
  "/adventures/scuba-diving-a3",
  "/adventures/snowboarding-a4",
];

/* The hero of each of those, which is the largest thing the page will ask for
   and the one that decides how fast it feels. Extensionless — the width suffix
   and the format are chosen below. */
const HEROES = [
  "/img/adventures/book-hero",
  "/img/adventures/learn-hero",
  "/img/adventures/trips-hero",
  "/img/shop/hero",
  "/img/blog/hero",
  "/img/client/about-hero",
  "/img/client/first-chat",
  "/img/adventures/skydiving-hero",
  "/img/adventures/paragliding-hero",
  "/img/adventures/scuba-diving-hero",
  "/img/adventures/snowboarding-hero",
];

/** Runs `job` on each item, one per idle slice, so nothing arrives in a burst. */
const drip = (items, job) => {
  const idle =
    window.requestIdleCallback || ((fn) => setTimeout(() => fn({ timeRemaining: () => 8 }), 220));
  let i = 0;
  const step = (deadline) => {
    /* Take as many as the slice allows, but always at least one, or a busy main
       thread means the queue never moves at all. */
    do {
      job(items[i++]);
    } while (i < items.length && deadline.timeRemaining && deadline.timeRemaining() > 6);

    if (i < items.length) idle(step);
  };
  idle(step);
};

const CacheWarmer = () => {
  const router = useRouter();

  useEffect(() => {
    const conn = navigator.connection;
    /* Metered or slow: do nothing at all. */
    if (conn?.saveData) return;
    if (conn && /^(slow-)?2g$|^3g$/.test(conn.effectiveType || "")) return;

    let cancelled = false;

    const start = () => {
      if (cancelled) return;

      drip(ROUTES, (href) => {
        if (!cancelled) router.prefetch(href);
      });

      /* The width this device would actually pick, so the warm copy is the one
         the srcset ends up asking for rather than a second file nobody uses.

         Resolved per hero, not once for all of them, and resolved by
         lib/heroWidths — which knows that the client's own photographs are
         narrower than the commissioned artwork and so have no 1800 variant.
         This was a single number computed here, and the result was a 404 on
         about-hero-1800.webp and first-chat-1800.webp from every page on the
         site: two requests that could never succeed, on every single load. Two
         copies of the width list, one of them wrong. */
      const need = window.innerWidth * (window.devicePixelRatio || 1);

      drip(HEROES, (base) => {
        if (cancelled) return;
        const width = bestWidth(need, widthsFor(base));
        const url = width ? `${base}-${width}.webp` : `${base}.webp`;
        /* `fetch` rather than `new Image()`: an Image starts a decode as well
           as a download, and decoding eleven photographs nobody is looking at
           is main-thread work for no benefit. The bytes are what we want in
           the cache; the decode can happen when the page that needs it does. */
        fetch(url, { priority: "low", mode: "no-cors" }).catch(() => {});
      });
    };

    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", start);
    };
  }, [router]);

  return null;
};

export default CacheWarmer;
