import Link from "next/link";

import HandIcon from "@/components/icons/HandIcon";

/* -----------------------------------------------------------------------------
 * THE PROGRESSION — the block that makes four adventure pages four pages.
 *
 * Everything else on an adventure page is the same shape with different
 * content: a hero, some prose, some cards. This is the one block whose
 * *structure* is the argument. Skydiving goes tandem → AFF → A-Licence →
 * everything after; scuba goes try-dive → Open Water → deeper; snowboarding is
 * a day, then three days, then the mountain. Read the four side by side and
 * they are plainly four different sports, which is the thing the old filtered
 * listing could never say.
 *
 * Each step is a place someone can stop, and the copy says so. A ladder that
 * implies you have failed unless you reach the top is the wrong shape for an
 * activity most people try once and enjoy exactly that much.
 *
 * The connecting line is drawn with a border on the marker column rather than a
 * pseudo-element per row, so it cannot fall out of step with the content when
 * a step is added or removed in the database.
 * -------------------------------------------------------------------------- */

const AdventurePath = ({ heading, intro, steps = [] }) => {
  if (steps.length === 0) return null;

  return (
    <section className="layout-pt-md layout-pb-md">
      <div className="container">
        <div className="row justify-center text-center">
          <div className="col-lg-8">
            <div className="sectionTitle -md">
              <h2 className="sectionTitle__title">{heading}</h2>
              {intro && (
                <p className="sectionTitle__text mt-5 sm:mt-0">{intro}</p>
              )}
            </div>
          </div>
        </div>

        <ol className="adventurePath pt-50">
          {steps.map((step, i) => (
            <li className="adventurePath__step" key={step.id}>
              <div className="adventurePath__marker" aria-hidden="true">
                <span className="adventurePath__number">{i + 1}</span>
              </div>

              <div className="adventurePath__body">
                <HandIcon
                  name={step.icon}
                  size={34}
                  className="adventurePath__icon"
                />
                <h3 className="adventurePath__title">{step.title}</h3>
                <p className="adventurePath__text">{step.body}</p>

                {step.link_href && step.link_label && (
                  <Link href={step.link_href} className="adventurePath__link">
                    {step.link_label}
                    <span className="icon-arrow-top-right ml-10" />
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default AdventurePath;
