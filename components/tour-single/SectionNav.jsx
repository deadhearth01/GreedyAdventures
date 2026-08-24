"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/* -----------------------------------------------------------------------------
 * The sticky section nav.
 *
 * These pages are long by nature — someone deciding whether to jump out of an
 * aeroplane has a lot of questions. Length is not the problem; being lost in it
 * is. This gives the page a visible table of contents, so a reader can see what
 * is coming, skip to the part they care about, and tell how far through they
 * are.
 *
 * WHAT WAS WRONG WITH IT, AND THE ONE CAUSE BEHIND ALL OF IT
 *
 * Every offset in here was a hardcoded pixel guess, and each one was wrong in
 * its own way:
 *
 *   · Clicking a tab used a bare `href="#id"` and relied on a `scroll-margin-top`
 *     of 120px set in the stylesheet. The header is 84 and this bar is about 50,
 *     so the heading you asked for landed underneath the bar you clicked.
 *
 *   · The observer's `rootMargin` was "-160px", another guess at the same
 *     distance. When it does not match where the bar actually is, the highlight
 *     changes at the wrong moment — the "not showing proper status" report.
 *
 *   · The strip scrolls horizontally on a phone, and nothing ever scrolled the
 *     active tab into view. On a five-item nav the last two are off-screen, so
 *     the reader is told which section they are in by an indicator they cannot
 *     see.
 *
 * All three are the same mistake: writing down a number that the layout already
 * knows. Everything below measures instead — the header from --header-h, which
 * is published by a ResizeObserver in components/common/HeaderHeight, and this
 * bar from itself.
 * -------------------------------------------------------------------------- */

const SectionNav = ({ sections = [] }) => {
  const [active, setActive] = useState(sections[0]?.id);
  const navRef = useRef(null);
  const listRef = useRef(null);
  /* Set while a click-scroll is in flight. The observer would otherwise fight
     it: passing through four sections on the way to the fifth lights each one
     up in turn, and the tab you pressed is the last to win. */
  const clickLock = useRef(0);

  /** Header plus this bar — the distance anything must clear to be readable. */
  const offset = useCallback(() => {
    const header =
      parseInt(
        getComputedStyle(document.documentElement).getPropertyValue("--header-h"),
        10
      ) || 84;
    const nav = navRef.current?.getBoundingClientRect().height || 0;
    return header + nav;
  }, []);

  /* --- the highlight ------------------------------------------------------ */
  useEffect(() => {
    if (!sections.length) return;

    const nodes = sections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean);
    if (!nodes.length) return;

    let observer;

    const build = () => {
      observer?.disconnect();
      /* A section is current once its heading clears the bar. Measured, so it
         changes exactly when the heading appears rather than a guessed number
         of pixels early or late. */
      const top = Math.round(offset() + 8);
      observer = new IntersectionObserver(
        (entries) => {
          if (Date.now() < clickLock.current) return;
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          if (visible[0]) setActive(visible[0].target.id);
        },
        { rootMargin: `-${top}px 0px -65% 0px`, threshold: 0 }
      );
      nodes.forEach((n) => observer.observe(n));
    };

    build();
    window.addEventListener("resize", build);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", build);
    };
  }, [sections, offset]);

  /* --- keep the active tab in view ---------------------------------------- */
  useEffect(() => {
    const list = listRef.current;
    if (!list || !active) return;

    const current = list.querySelector(`[data-section="${active}"]`);
    if (!current) return;

    /* Only when it is actually out of view. Calling this unconditionally makes
       the strip twitch on every section change even when nothing needed to
       move. */
    const listBox = list.getBoundingClientRect();
    const itemBox = current.getBoundingClientRect();
    const out = itemBox.left < listBox.left + 8 || itemBox.right > listBox.right - 8;
    if (!out) return;

    list.scrollTo({
      /* Centres the active tab, so there is always visible evidence of what
         comes before and after it. */
      left:
        current.offsetLeft - list.clientWidth / 2 + current.offsetWidth / 2,
      behavior: "smooth",
    });
  }, [active]);

  /* --- clicking a tab ----------------------------------------------------- */
  const onClick = (event, id) => {
    const target = document.getElementById(id);
    if (!target) return; // let the browser follow the href

    event.preventDefault();

    /* The highlight moves immediately rather than after the scroll settles —
       the press should be acknowledged at once, and the lock stops the observer
       overwriting it with each section passed on the way. */
    setActive(id);
    clickLock.current = Date.now() + 900;

    const y =
      target.getBoundingClientRect().top + window.scrollY - offset() - 12;

    window.scrollTo({
      top: Math.max(0, y),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });

    /* The hash still belongs in the URL — it is what makes the position
       shareable and the back button work — but set after the scroll starts so
       the browser does not jump to its own idea of where the anchor is. */
    if (window.history?.replaceState) {
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  if (sections.length < 2) return null;

  return (
    <nav className="sectionNav" ref={navRef} aria-label="Sections of this page">
      <div className="container">
        <ul className="sectionNav__list" ref={listRef}>
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                data-section={section.id}
                onClick={(event) => onClick(event, section.id)}
                className={`sectionNav__link ${
                  active === section.id ? "is-active" : ""
                }`}
                aria-current={active === section.id ? "true" : undefined}
              >
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default SectionNav;
