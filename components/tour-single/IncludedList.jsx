import HandIcon from "@/components/icons/HandIcon";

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
            <h4 className="text-16 fw-500 mb-15">In the price</h4>
            <ul className="factList">
              {included.map((item) => (
                <li className="factList__row" key={item}>
                  <i className="icon-check text-10 factList__tick" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {excluded.length > 0 && (
          <div className="col-md-6">
            <h4 className="text-16 fw-500 mb-15">Not included</h4>
            <ul className="factList factList--muted">
              {excluded.map((item) => (
                <li className="factList__row" key={item}>
                  <i className="icon-close text-10 factList__cross" />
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
          <HandIcon name="note" size={20} className="calloutNote__icon" />
          <span>{note}</span>
        </div>
      )}
    </>
  );
};

export default IncludedList;
