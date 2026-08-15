"use client";

import { useEffect, useState } from "react";

/* -----------------------------------------------------------------------------
 * The sticky section nav.
 *
 * These pages are long by nature — someone deciding whether to jump out of an
 * aeroplane has a lot of questions. Length is not the problem; being lost in it
 * is. This gives the page a visible table of contents, so a reader can see what
 * is coming, skip to the part they care about, and tell how far through they
 * are.
 *
 * It highlights the section you are actually reading rather than the last one
 * you clicked, which is what makes it read as a position indicator instead of
 * a row of buttons.
 * -------------------------------------------------------------------------- */

const SectionNav = ({ sections = [] }) => {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    if (!sections.length) return;

    const nodes = sections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean);

    /* The top band of the viewport, under the sticky header. A section counts
       as current once its heading reaches that band — matching where a reader's
       eye actually is, rather than waiting for it to fill the screen. */
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-160px 0px -70% 0px", threshold: 0 }
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, [sections]);

  if (sections.length < 2) return null;

  return (
    <nav className="sectionNav" aria-label="Sections of this page">
      <div className="container">
        <ul className="sectionNav__list">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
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
