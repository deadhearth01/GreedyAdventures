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
 * -------------------------------------------------------------------------- */

import { useId, useState } from "react";

const FilterGroup = ({ title, children, defaultOpen = true, className = "" }) => {
  const [open, setOpen] = useState(defaultOpen);
  /* useId, not a slug of the title. The sidebar is rendered twice on every
     listing page — once in the sticky desktop column and once inside the
     offcanvas panel a phone slides up — so a title-derived id would put two
     elements with id="filterGroup-other" on the page, and `aria-controls` would
     resolve to whichever came first for both of them. */
  const bodyId = useId();

  return (
    <div className={`sidebar__item filterGroup ${className}`}>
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

      {/* `hidden` rather than unmounting: a group you closed and reopened would
          otherwise lose the state of anything inside it — CollapsibleList's own
          "show all 19 categories" being the obvious one. */}
      <div id={bodyId} className="filterGroup__body" hidden={!open}>
        {children}
      </div>
    </div>
  );
};

export default FilterGroup;
