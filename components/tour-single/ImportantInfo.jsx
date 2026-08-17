import HandIcon from "@/components/icons/HandIcon";

/* -----------------------------------------------------------------------------
 * Know before you go.
 *
 * This block used to print the inclusions and exclusions a second time, repeat
 * the snapshot facts a second time, and then close with a hardcoded list of
 * skydiving advice — "you cannot jump", "on the aircraft", "leave 24 hours
 * after diving" — which showed on the scuba and snowboard pages too.
 *
 * Meanwhile every product already carries its own `important_info_json`, with
 * real per-product headings, and none of it was ever rendered. So this now
 * renders that and nothing else. The content was always there; the component
 * was talking over it.
 *
 * Headings vary by product ("Not suitable for", "Before you book",
 * "Requirements"), so the icon and the tone are derived from the heading
 * rather than fixed per position.
 * -------------------------------------------------------------------------- */

/* Eligibility and exclusion headings get the caution mark and a warm panel.
   Everything else is neutral: most of this is preparation advice, and styling
   ordinary advice as a warning teaches people to ignore the real ones. */
const isCaution = (heading) =>
  /not suitable|cannot|restrictions|do not|avoid|warning/i.test(heading);

const iconFor = (heading) => {
  if (isCaution(heading)) return "caution";
  if (/requirement|need|bring|before you book/i.test(heading)) return "clipboard";
  if (/health|medical|fitness|age|weight/i.test(heading)) return "health";
  if (/weather|season|when/i.test(heading)) return "season";
  return "note";
};

const ImportantInfo = ({ tour, sectionTitle }) => {
  const sections = Object.entries(tour?.importantInfo || {}).filter(
    ([, items]) => Array.isArray(items) && items.length > 0
  );

  if (!sections.length) return null;

  return (
    <div className="row y-gap-30">
      {sections.map(([heading, items]) => (
        <div className="col-lg-6" key={heading}>
          <div className={`infoPanel ${isCaution(heading) ? "infoPanel--caution" : ""}`}>
            <div className="infoPanel__head">
              <HandIcon name={iconFor(heading)} size={26} className="infoPanel__icon" />
              {/* A panel whose heading repeats the section title above it just
                  says the same words twice, so it borrows the icon and drops
                  the text. */}
              <h4 className="text-16 fw-500">
                {heading.toLowerCase() === sectionTitle?.toLowerCase()
                  ? "The essentials"
                  : heading}
              </h4>
            </div>
            <ul className="factList mt-15">
              {items.map((item) => (
                <li className="factList__row" key={item}>
                  <span className="factList__dot" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ImportantInfo;
