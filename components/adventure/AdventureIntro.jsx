import HandIcon from "@/components/icons/HandIcon";

/* -----------------------------------------------------------------------------
 * "What it actually is" — the opening block of an adventure page.
 *
 * Prose on the left, the facts as tiles on the right. The prose answers "what
 * is this like"; the tiles answer "am I eligible and how long does it take".
 * Those are two different questions and people arrive with both, so putting
 * them side by side means neither has to be read to reach the other.
 *
 * The tiles reuse `.factGrid` from the product detail pages rather than a
 * second grid of the same shape. The detail-page component derives its icons by
 * pattern-matching a string; here the icon is chosen per row in the database,
 * because "Depends on — wind and cloudbase" is not something a matcher would
 * ever get right.
 * -------------------------------------------------------------------------- */

const AdventureIntro = ({ heading, body, facts = [] }) => {
  /* Blank lines separate paragraphs, which is how the copy is written in the
     database — a single long string is far easier to edit there than an array
     of paragraph rows would be. */
  const paragraphs = (body || "").split(/\n\s*\n/).filter(Boolean);

  if (!heading && paragraphs.length === 0 && facts.length === 0) return null;

  return (
    <section className="layout-pt-lg layout-pb-md">
      <div className="container">
        <div className="row y-gap-40 justify-between">
          <div className="col-lg-6">
            {heading && <h2 className="pageTitle">{heading}</h2>}
            <div className="adventureProse mt-20">
              {paragraphs.map((text) => (
                <p key={text.slice(0, 40)}>{text}</p>
              ))}
            </div>
          </div>

          {facts.length > 0 && (
            <div className="col-lg-5">
              <div className="factGrid">
                {facts.map((fact) => (
                  <div className="factGrid__item" key={`${fact.label}-${fact.value}`}>
                    <HandIcon
                      name={fact.icon}
                      size={26}
                      className="factGrid__icon"
                    />
                    <div className="factGrid__text">
                      <div className="factGrid__label">{fact.label}</div>
                      <div className="factGrid__value">{fact.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AdventureIntro;
