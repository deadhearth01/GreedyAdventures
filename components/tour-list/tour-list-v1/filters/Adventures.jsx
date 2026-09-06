"use client";

/* -----------------------------------------------------------------------------
 * The adventure filter — skydiving, paragliding, diving, snowboarding.
 *
 * /book is the one page that mixes all four sports in a single list, and until
 * now the only way to narrow it to one of them was the category list: nineteen
 * entries, of which you had to know that "Tandem Skydiving", "AFF", "A-Licence",
 * "Boogie" and "Coach Jump" are all the same sport. This is the question people
 * actually arrive with.
 *
 * IT RENDERS ITS OWN HEADING, and nothing at all when the list it is filtering
 * only holds one adventure. /learn/skydiving-a1 and a country page with a
 * single sport would otherwise show a filter group with one checkbox in it,
 * which is a control that can only ever be a no-op or an empty result.
 *
 * The icon is the adventure's own mark — the same one the header menu and the
 * trip cards use — because four sports in a list of words all beginning with
 * "Tandem" is exactly the case a picture answers faster than the label does.
 * -------------------------------------------------------------------------- */

import HandIcon from "@/components/icons/HandIcon";
import { useTourFilters } from "../FilterContext";
import FilterGroup from "./FilterGroup";

const Adventures = () => {
  const { tours, adventureNames, toggleAdventure } = useTourFilters();

  /* Built from the list this page is actually filtering, not from the full
     catalogue, so the counts are real and an adventure with nothing bookable
     in this list never appears. */
  const options = [];
  for (const tour of tours) {
    const adventure = tour.adventure;
    if (!adventure?.name) continue;
    const found = options.find((o) => o.name === adventure.name);
    if (found) found.count += 1;
    else options.push({ name: adventure.name, icon: adventure.icon, count: 1 });
  }
  options.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  if (options.length < 2) return null;

  return (
    <FilterGroup title="Adventure">
      <div className="sidebar-checkbox">
        {options.map(({ name, icon, count }) => (
          <div
            className="row y-gap-10 items-center justify-between"
            key={name}
          >
            <div className="col-auto">
              <label className="form-checkbox d-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={adventureNames.includes(name)}
                  onChange={() => toggleAdventure(name)}
                />
                <div className="form-checkbox__mark">
                  <div className="form-checkbox__icon icon-check" />
                </div>
                {/* A fixed-width box around the mark, not margins on the SVG
                    itself. These icons have different aspect ratios — the
                    diving mask is nearly twice as wide as the parachute — so
                    letting them size the gap put every label at a different
                    left edge. */}
                {icon && (
                  <span className="filterGroup__mark">
                    <HandIcon name={icon} size={20} />
                  </span>
                )}
                <div className="text-15">{name}</div>
              </label>
            </div>
            <div className="col-auto">
              <div className="text-15 text-light-1">{count}</div>
            </div>
          </div>
        ))}
      </div>
    </FilterGroup>
  );
};

export default Adventures;
