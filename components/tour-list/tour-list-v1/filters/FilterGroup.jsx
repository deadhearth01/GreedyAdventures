"use client";

/* -----------------------------------------------------------------------------
 * One collapsible group in the filter sidebar.
 *
 * The panel holds six groups and, fully open, runs well past the height of the
 * window — so changing a price after picking a category meant scrolling the
 * sidebar, on a page that is already scrolling its results. Collapsing a group
 * you are done with is the fix, and it is the behaviour every filter panel this
 * client sent as a reference already has.
 *
 * THE HEADING IS A BUTTON, not an <h5> with a click handler. That is what gives
 * it keyboard focus, Enter and Space, and a name announced with its state; the
 * heading level is kept by wrapping it, so the sidebar still reads as six
 * headings to a screen reader rather than six buttons.
 *
 * ONE GLYPH FOR BOTH STATES. `icon-chevron-right` rotated 90° rather than
 * swapping to a down chevron: the two glyphs in this icon font are not the same
 * shape at the same optical weight, so swapping them made the arrow jump size
 * as it turned. A rotation also animates, which is what tells you the two
 * states are the same control.
 *
 * IT GROWS AND SHRINKS RATHER THAN SNAPPING. The body used to be `hidden`,
 * which is instant: the sidebar below it jumped by a few hundred pixels and
 * you had to re-find your place. This is the Accordion expand from
 * transitions.dev — `grid-template-rows: 0fr → 1fr` on a wrapper whose inner
 * element clips its overflow. No JavaScript height measurement, so it is
 * correct whatever the group contains and does not need re-measuring when a
 * "show all 19 categories" link doubles the list.
 * -------------------------------------------------------------------------- */

import { useId, useState } from "react";

const FilterGroup = ({ title, children, defaultOpen = true, className = "" }) => {
  const [open, setOpen] = useState(defaultOpen);
  /* useId, not a slug of the title. The sidebar is rendered twice on every
     listing page — once in the sticky desktop column and once inside the
     offcanvas panel a phone slides up — so a title-derived id would put two
     elements with id="filterGroup-other" on the page, and `aria-controls`
     would resolve to whichever came first for both of them. */
  const bodyId = useId();

  return (
    <div className={`sidebar__item filterGroup ${className}`} data-open={open}>
      <h5 className="filterGroup__heading">
        <button
          type="button"
          className="filterGroup__toggle"
          aria-expanded={open}
          aria-controls={bodyId}
          onClick={() => setOpen((wasOpen) => !wasOpen)}
        >
          <span>{title}</span>
          <i
            className="icon icon-chevron-right filterGroup__chevron"
            aria-hidden="true"
          />
        </button>
      </h5>

      {/* Always rendered, never `hidden`: a group you closed and reopened would
          otherwise lose the state of anything inside it — CollapsibleList's own
          "show all 19 categories" being the obvious one — and a collapsed
          height cannot be animated from `display: none`.
          `inert` is what keeps a closed group out of the tab order and away
          from a screen reader now that it is still in the layout. */}
      <div id={bodyId} className="filterGroup__body" inert={!open || undefined}>
        <div className="filterGroup__bodyInner">{children}</div>
      </div>
    </div>
  );
};

export default FilterGroup;
