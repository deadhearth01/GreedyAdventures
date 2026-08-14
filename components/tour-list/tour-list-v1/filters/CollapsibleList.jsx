"use client";

import { useState } from "react";

/* -----------------------------------------------------------------------------
 * A filter group that shows its first few options and hides the rest behind a
 * "Show all" link.
 *
 * The catalogue has twenty-four categories. Listing every one made the filter
 * panel taller than the window, which is the thing that forced a scrollbar
 * inside it — two scrollbars on one page, where the wheel does different things
 * depending on which pixel the pointer is over.
 *
 * Shortening the panel is the better fix than scrolling it. It also matches how
 * people actually read a filter list: the top few options carry almost all the
 * traffic, and a long tail of one-result categories is noise until someone goes
 * looking for it.
 * -------------------------------------------------------------------------- */

const CollapsibleList = ({ children, limit = 7, label = "options" }) => {
  const [expanded, setExpanded] = useState(false);
  const items = Array.isArray(children) ? children.filter(Boolean) : [children];

  if (items.length <= limit) return <>{items}</>;

  return (
    <>
      {expanded ? items : items.slice(0, limit)}

      <button
        type="button"
        className="sidebar__showAll"
        onClick={() => setExpanded((open) => !open)}
        aria-expanded={expanded}
      >
        {expanded ? "Show less" : `Show all ${items.length} ${label}`}
      </button>
    </>
  );
};

export default CollapsibleList;
