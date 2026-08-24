import Link from "next/link";

/* -----------------------------------------------------------------------------
 * A legal page: a contents list and the sections it points at.
 *
 * This was `TermsConent.jsx` and it imported `terms` directly, so it could only
 * ever draw one page. There are three now — terms, privacy and cancellations —
 * and they are the same object with different words in it, so the sections come
 * in as a prop rather than being reached for.
 *
 * The sibling links at the top matter more than they look. All three of these
 * were one page until now, and someone who lands on the cancellation policy
 * from the footer is often looking for the privacy one. Making the other two
 * reachable without going back to the footer is the difference between three
 * pages and one page split into three.
 * -------------------------------------------------------------------------- */

const LegalContent = ({ sections = [], siblings = [], current }) => {
  if (sections.length === 0) return null;

  return (
    <div className="row y-gap-30">
      <div className="col-lg-3">
        <div className="legalNav">
          {siblings.length > 0 && (
            <div className="legalNav__siblings">
              {siblings.map((sibling) =>
                sibling.href === current ? (
                  <span
                    className="legalNav__sibling is-current"
                    key={sibling.href}
                    aria-current="page"
                  >
                    {sibling.label}
                  </span>
                ) : (
                  <Link
                    className="legalNav__sibling"
                    href={sibling.href}
                    key={sibling.href}
                  >
                    {sibling.label}
                  </Link>
                )
              )}
            </div>
          )}

          <div className="row y-gap-10">
            {sections.map((section) => (
              <div className="col-12" key={section.id}>
                {/* termsNav rather than a bare link: on a phone these were 20px
                    tall, which is half a thumb, and they sit 10px apart so a
                    near-miss hits the gap. The class gives them a real hit
                    area — see the touch-target block in components/blog.scss. */}
                <a href={`#terms-${section.id}`} className="text-15 termsNav__link">
                  {section.heading}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="col-lg-9">
        {sections.map((section, i) => (
          <div key={section.id} id={`terms-${section.id}`} className={i ? "mt-40" : ""}>
            <h2 className="text-22 fw-500">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p className="text-15 text-dark-1 mt-15" key={paragraph}>
                {paragraph}
              </p>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LegalContent;
