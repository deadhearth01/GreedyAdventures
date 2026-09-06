"use client";

import { useEffect, useRef, useState } from "react";

/* -----------------------------------------------------------------------------
 * Arrows for a plain CSS scroll row.
 *
 * The carousels on this page are Swipers and their arrows come free. The shop
 * strip and the guides are Bootstrap grids that become a scroll-snap row on a
 * phone (see .mobileScroller) — no Swiper, so nothing to hand a `navigation`
 * option to.
 *
 * Rewriting them as Swipers to get two buttons would mean a client component
 * and a second scroll implementation for a gesture the browser already does
 * natively, better, with momentum. This scrolls the row instead: one card per
 * press, worked out from the first child's real width so it stays correct when
 * the card size changes.
 *
 * The buttons disable themselves at each end, because two arrows that are
 * always live tell you the row continues when it does not.
 * -------------------------------------------------------------------------- */

/**
 * @param {boolean} props.always  show the arrows at every width.
 *
 * The default is phone-only, because the two rows this was written for — the
 * shop strip and the guides — are a plain Bootstrap grid above 992px and only
 * become a scroll-snap row below it (see .mobileScroller). Arrows next to a
 * static grid are two buttons that scroll nothing. The trips rail is a real
 * scroller at every width, so it passes `always`.
 */
const ScrollerNav = ({ targetId, always = false }) => {
  const [state, setState] = useState({ atStart: true, atEnd: false });
  const raf = useRef(0);

  const row = () => document.getElementById(targetId);

  const sync = () => {
    const el = row();
    if (!el) return;
    /* 2px of slack: sub-pixel layout means scrollLeft rarely lands exactly on
       the maximum, so an exact comparison leaves the last arrow live forever. */
    setState({
      atStart: el.scrollLeft <= 2,
      atEnd: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
    });
  };

  useEffect(() => {
    const el = row();
    if (!el) return;

    const onScroll = () => {
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(sync);
    };

    sync();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf.current);
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetId]);

  const step = (direction) => {
    const el = row();
    if (!el) return;
    const card = el.firstElementChild;
    /* The gap belongs to the step: scrolling by the card alone leaves the next
       one short of the edge by exactly one gap, and it compounds. */
    const gap = parseFloat(getComputedStyle(el).columnGap || "0") || 0;
    const by = (card?.getBoundingClientRect().width || el.clientWidth * 0.8) + gap;
    el.scrollBy({ left: by * direction, behavior: "smooth" });
  };

  return (
    <div
      className={
        always ? "sectionHead__nav sectionHead__nav--always" : "sectionHead__nav"
      }
    >
      <button
        type="button"
        className="sectionHead__arrow"
        aria-label="Previous"
        aria-controls={targetId}
        disabled={state.atStart}
        onClick={() => step(-1)}
      >
        <i className="icon icon-arrow-left" />
      </button>
      <button
        type="button"
        className="sectionHead__arrow"
        aria-label="Next"
        aria-controls={targetId}
        disabled={state.atEnd}
        onClick={() => step(1)}
      >
        <i className="icon icon-arrow-right" />
      </button>
    </div>
  );
};

export default ScrollerNav;
