"use client";

/* -----------------------------------------------------------------------------
 * The table of contents in the rail beside an article.
 *
 * A ten-thousand-word guide with no map is a page you scroll rather than read.
 * This is the rail every long-form site the client sent as reference has: the
 * article's own sections, in order, with the one you are reading marked.
 *
 * WHY AN OBSERVER RATHER THAN A SCROLL HANDLER. The active section is "the last
 * heading that has passed the top of the reading area", which a scroll handler
 * can only answer by measuring every heading on every frame. An
 * IntersectionObserver is told once and then only speaks when the answer
 * changes; the rootMargin is what defines the reading area.
 *
 * -45% at the bottom means a heading counts as current once it is in the top
 * 55% of the window, so the highlight moves as a section reaches the place you
 * are actually reading rather than when it touches the very bottom edge.
 * -------------------------------------------------------------------------- */

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

/**
 * WHICH HEADINGS MAKE THE LIST.
 *
 * Normally the h2s: the guides run to twenty-odd headings once their h3s are
 * counted, and a contents list that long stops being a map and becomes the
 * article again — the AFF guide alone would list nine consecutive "Category"
 * sub-headings.
 *
 * But the level an article uses for its sections is an editorial habit, not a
 * rule. Two of the seven articles in the catalogue open with a single h2 and
 * then use h3 for every section after it, so an h2-only list left those pages
 * with no contents at all while their neighbours had one. When there are fewer
 * than three h2s, the h3s are the sections and the list is built from
 * everything.
 *
 * Either way the ids come from lib/article and are on every heading, so a link
 * to a sub-section from anywhere else on the site still lands.
 */
const sectionsOf = (headings) => {
  const tops = headings.filter((heading) => heading.level === 2);
  return tops.length >= 3 ? tops : headings;
};

const ArticleToc = ({ headings: all = [] }) => {
  /* Memoised because both effects below take it as a dependency. `sectionsOf`
     returns a new array on every render, so without this the layout effect
     re-ran, set state, re-rendered, and re-ran — React stopped it at the
     update-depth limit. */
  const headings = useMemo(() => sectionsOf(all), [all]);
  const listRef = useRef(null);
  /* Where the marker is and how tall it is, in pixels down the list. Held in
     state rather than written straight to the DOM so React owns the element
     and the transition runs off a style change like any other. */
  const [marker, setMarker] = useState(null);

  const [activeId, setActiveId] = useState(headings[0]?.id || null);
  /* Ordered set of the ids currently inside the reading band. Kept in a ref
     rather than state because it changes on every observer callback and only
     the derived "which one is current" needs to re-render. */
  const inView = useRef(new Set());

  useEffect(() => {
    if (headings.length === 0) return;
    const nodes = headings
      .map((h) => document.getElementById(h.id))
      .filter(Boolean);
    if (nodes.length === 0) return;

    const order = headings.map((h) => h.id);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) inView.current.add(entry.target.id);
          else inView.current.delete(entry.target.id);
        }

        /* The first heading in document order that is currently in the band.
           When none is — between two long sections — the highlight stays where
           it was, which is the honest answer: you are still inside the section
           whose heading scrolled off the top. */
        const current = order.find((id) => inView.current.has(id));
        if (current) setActiveId(current);
      },
      { rootMargin: "-96px 0px -45% 0px", threshold: 0 }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [headings]);

  /* THE MARKER SLIDES; IT DOES NOT JUMP.
     It used to be a left border on whichever item was active, so the indicator
     vanished from one line and reappeared on another with nothing in between.
     One element that moves is the same information and reads as a position in
     the article rather than as a flicker.

     useLayoutEffect, not useEffect: this measures a box and writes a transform
     from it, and doing that after paint is a visible frame with the marker in
     the wrong place. Measured against the list rather than the page so the
     numbers stay right wherever the rail has been scrolled to. */
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list || !activeId) return;
    const item = list.querySelector(`[data-toc-id="${CSS.escape(activeId)}"]`);
    if (!item) return;
    const next = { top: item.offsetTop, height: item.offsetHeight };
    /* Skip the write when nothing moved. A layout effect that always sets
       state is a render loop waiting for a dependency to become unstable. */
    setMarker((current) =>
      current && current.top === next.top && current.height === next.height
        ? current
        : next
    );
  }, [activeId, headings]);

  if (headings.length < 3) return null;

  return (
    <nav className="articleToc" aria-label="On this page">
      <h2 className="articleRail__label">On this page</h2>
      <ol className="articleToc__list" ref={listRef}>
        {/* Hidden until the first measurement, so it does not animate in from
            the top of the list on load. */}
        <span
          className="articleToc__marker"
          aria-hidden="true"
          style={
            marker
              ? {
                  transform: `translateY(${marker.top}px)`,
                  height: `${marker.height}px`,
                  opacity: 1,
                }
              : undefined
          }
        />

        {headings.map((heading) => (
          <li
            key={heading.id}
            data-toc-id={heading.id}
            className={`articleToc__item ${
              heading.level === 3 ? "articleToc__item--sub" : ""
            } ${heading.id === activeId ? "is-active" : ""}`}
          >
            <a href={`#${heading.id}`} className="articleToc__link">
              {heading.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default ArticleToc;
