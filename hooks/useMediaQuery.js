"use client";

import { useEffect, useState } from "react";

/* -----------------------------------------------------------------------------
 * Ask the browser a media query and re-render when the answer changes.
 *
 * WHAT THIS IS AND IS NOT FOR
 *
 * Hiding things at a breakpoint is CSS's job, and it stays CSS's job here: the
 * header's rules decide what is on screen at what width. CSS knows the answer
 * before the first paint, where JS cannot — a JS-only check renders the wrong
 * thing on the server, then corrects itself, and the reader sees the header
 * flicker on every load.
 *
 * What this is for is the case CSS cannot cover: not *rendering* something at
 * all. The mobile menu is a whole offcanvas panel with every link in the site
 * inside it. `display: none` still builds it, still puts it in the accessibility
 * tree, still ships it in the HTML. On a desktop, where it can never be opened,
 * it is better not to exist.
 *
 * `mounted` is what keeps that safe. It starts false so the server and the
 * first client render agree, and only after mounting does the real answer
 * arrive — so this can never cause a hydration mismatch.
 * -------------------------------------------------------------------------- */

export default function useMediaQuery(query) {
  const [matches, setMatches] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const list = window.matchMedia(query);
    const onChange = (event) => setMatches(event.matches);

    setMatches(list.matches);
    setMounted(true);

    list.addEventListener("change", onChange);
    return () => list.removeEventListener("change", onChange);
  }, [query]);

  return { matches, mounted };
}
