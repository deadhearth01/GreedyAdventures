"use client";

/* -----------------------------------------------------------------------------
 * The FAQ accordion.
 *
 * It now renders whatever questions it is handed. Previously it held five
 * hardcoded tandem-jump questions and ignored its props, so every product page
 * — tandem, AFF course, Himalayan trip — showed the same five.
 *
 * Each product carries its own `faqs_json`. Where a page has none, it can pass
 * the site-wide list from data/catalog/faqs.js instead.
 *
 * `group` keeps the collapse ids unique when two accordions share a page.
 * -------------------------------------------------------------------------- */

import { generalFaqs } from "@/data/catalog/faqs";

const Faq = ({ faqs = generalFaqs, group = "faq" }) => {
  if (!faqs?.length) return null;

  return (
    <>
      {faqs.map((item, index) => {
        const targetId = `${group}_${index + 1}`;
        // Both shapes are supported: the products use question/answer, the
        // template's own data used title/content.
        const question = item.question || item.title;
        const answer = item.answer || item.content;

        return (
          <div className="col-12" key={question || index}>
            <div className="accordion__item px-20 py-20 border-light rounded-4">
              <div
                className="accordion__button d-flex items-center"
                data-bs-toggle="collapse"
                data-bs-target={`#${targetId}`}
              >
                <div className="accordion__icon size-40 flex-center bg-light-2 rounded-full mr-20">
                  <i className="icon-plus" />
                  <i className="icon-minus" />
                </div>
                <div className="button text-dark-1 text-start">{question}</div>
              </div>

              <div
                className="accordion-collapse collapse"
                id={targetId}
                data-bs-parent={`#${group}`}
              >
                <div className="pt-15 pl-60">
                  <p className="text-15">{answer}</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
};

export default Faq;
