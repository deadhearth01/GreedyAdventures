import HandIcon from "@/components/icons/HandIcon";
import { pointIcon } from "@/lib/pointIcon";

/* -----------------------------------------------------------------------------
 * What you get, and what you don't.
 *
 * These two lists used to print twice on every page — once here as "What's
 * Included" and again lower down as "Inclusions" and "Exclusions" inside the
 * important-information block. Same array, same words, a screen apart. That
 * repetition was most of what made these pages feel long.
 *
 * Side by side is deliberate. Included and excluded are the same question asked
 * two ways, and a reader comparing them wants to see both at once rather than
 * scroll between them. The excluded column is muted rather than red: these are
 * things to plan for, not warnings.
 * -------------------------------------------------------------------------- */

const IncludedList = ({ included = [], excluded = [], note }) => {
  if (!included.length && !excluded.length) return null;

  return (
    <>
      <div className="row x-gap-40 y-gap-30">
        {included.length > 0 && (
          <div className="col-md-6">
            {/* THE MARKS ARE FROM THE SAME HAND AS THE ARTWORK.
                These were the template's icon font — a geometric tick and a
                geometric ✕ — sitting in a page whose every other mark is drawn
                by hand. At 10px nobody consciously notices the mismatch; what
                they notice is that the page does not quite hold together. */}
            <h4 className="subHead">
              <HandIcon
                name="solidCheck"
                size={24}
                className="subHead__icon subHead__icon--green"
              />
              <span>In the price</span>
            </h4>
            <ul className="factList factList--tree">
              {included.map((item) => (
                <li className="factList__row" key={item}>
                  {/* The mark says what the line is about — see lib/pointIcon.
                      A tick when nothing matches, which is what every line had
                      before this, so an unmatched sentence loses nothing. */}
                  <span className="factList__mark">
                    <HandIcon
                      name={pointIcon(item) || "solidCheck"}
                      size={pointIcon(item) ? 24 : 14}
                      className={pointIcon(item) ? undefined : "factList__tick"}
                    />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {excluded.length > 0 && (
          <div className="col-md-6">
            <h4 className="subHead">
              <HandIcon
                name="solidCross"
                size={24}
                className="subHead__icon subHead__icon--muted"
              />
              <span>Not included</span>
            </h4>
            <ul className="factList factList--tree factList--muted">
              {excluded.map((item) => (
                <li className="factList__row" key={item}>
                  {/* Same marks as the column beside it, greyed by
                      `factList--muted`. Using a different icon set here would
                      say the two lists are about different things; they are
                      about the same things, on opposite sides of the price. */}
                  <span className="factList__mark">
                    <HandIcon
                      name={pointIcon(item) || "solidCross"}
                      size={pointIcon(item) ? 24 : 14}
                      className={
                        pointIcon(item) ? undefined : "factList__cross"
                      }
                    />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* The price note — usually the official-vs-our-price line. It belongs
          with the money, not buried at the bottom of the page. */}
      {note && (
        <div className="calloutNote mt-30">
          <HandIcon name="note" size={24} className="calloutNote__icon" />
          <span>{note}</span>
        </div>
      )}
    </>
  );
};

export default IncludedList;
