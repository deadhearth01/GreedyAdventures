"use client";

import { useEffect } from "react";

/* -----------------------------------------------------------------------------
 * PUBLISH THE HEADER'S REAL HEIGHT AS --header-h
 *
 * Three things on this site have to sit exactly below the fixed header: the
 * detail pages' section nav, the listing search, and the anchor offsets that
 * stop a heading landing behind the bar when you jump to it.
 *
 * All three used a hardcoded number, and the number was wrong. It was 90px, and
 * the header is 84px on a phone — so the section nav stuck 14px UNDER the bar,
 * overlapping it, which is the tab strip sitting on top of "Book a Jump" in the
 * client's screenshot. I then replaced one guess with another (84px), which
 * happens to be right on the devices I could measure and is not a fact about
 * every device: the bar's height moves with the font, the wordmark, the
 * viewport width and the user's text-size setting.
 *
 * A guess is the wrong shape of solution for something that is measurable. This
 * measures it and writes it to the document, so every consumer of --header-h is
 * correct by construction, on any device, at any text size, after any reflow.
 *
 * ResizeObserver rather than a resize listener: the bar changes height when it
 * goes sticky and when the wordmark wraps, neither of which is a window resize.
 * -------------------------------------------------------------------------- */

const HeaderHeight = () => {
  useEffect(() => {
    const header = document.querySelector("header.header");
    if (!header) return;

    const publish = () => {
      const height = Math.round(header.getBoundingClientRect().height);
      /* A collapsed measurement — mid-transition, or before layout — would
         push every sticky element to the top of the screen. Ignore it and keep
         the last good value. */
      if (height > 0) {
        document.documentElement.style.setProperty("--header-h", `${height}px`);
      }
    };

    publish();

    const observer = new ResizeObserver(publish);
    observer.observe(header);

    /* The sticky class changes the bar's padding on some breakpoints, and that
       is a scroll event rather than a resize. */
    window.addEventListener("scroll", publish, { passive: true });
    window.addEventListener("orientationchange", publish);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", publish);
      window.removeEventListener("orientationchange", publish);
    };
  }, []);

  return null;
};

export default HeaderHeight;
