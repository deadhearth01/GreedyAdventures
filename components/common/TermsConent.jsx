/* -----------------------------------------------------------------------------
 * The terms page.
 *
 * This was four tabs of lorem ipsum straight from the template — "Lorem Ipsum
 * is simply dummy text of the printing and typesetting industry" sitting on a
 * live page under the heading "Your Agreement".
 *
 * The wording now comes from data/catalog/pages.js, so it can be edited without
 * touching this file. It is a plain-language summary of how the business
 * actually operates, and it has not been through a lawyer — see the note beside
 * it in pages.js.
 * -------------------------------------------------------------------------- */

import { terms } from "@/data/catalog/pages";

const TermsContent = () => {
  const sections = terms.blocks.find((b) => b.type === "prose")?.sections ?? [];

  return (
    <div className="row y-gap-30">
      <div className="col-lg-3">
        <div className="px-30 py-30 rounded-4 border-light">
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

export default TermsContent;
