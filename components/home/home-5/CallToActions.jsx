/* -----------------------------------------------------------------------------
 * The closing call to action at the bottom of the homepage.
 * Headings and both buttons come from data/catalog/homepage.js → closingCta.
 * -------------------------------------------------------------------------- */

import Link from "next/link";

import HandIcon from "@/components/icons/HandIcon";
import { closingCta } from "@/data/catalog/homepage";
import { resolveHref, isExternal } from "@/lib/whatsapp";

const ActionButton = ({ cta, className }) => {
  if (!cta?.label) return null;

  const href = resolveHref(cta.href);
  const content = (
    <>
      {cta.label}
      <i className="icon-arrow-top-right ml-10" />
    </>
  );

  return isExternal(href) ? (
    <a href={href} target="_blank" rel="noopener" className={className}>
      {content}
    </a>
  ) : (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
};

const CallToActions = () => {
  if (closingCta.enabled === false) return null;

  return (
    <section className="layout-pt-md layout-pb-lg closingCta">
      <div className="container">
        <div className="row y-gap-20 justify-between items-end">
          <div className="col-auto">
            <div className="sectionTitle -md">
              <h2 className="sectionTitle__title -centred">
                {/* Every other band on this page opens with a mark; the closing
                    one was the last without. A message bubble because the whole
                    band is one thing — start a conversation on WhatsApp. */}
                <HandIcon
                  name="message"
                  size={30}
                  className="sectionTitle__icon"
                />
                <span>{closingCta.title}</span>
              </h2>
              <p className="text-dark-1 sectionTitle__text mt-5 sm:mt-0">
                {closingCta.subtitle}
              </p>
            </div>
          </div>

          <div className="col-auto">
            <div className="row x-gap-20 y-gap-20">
              <div className="col-auto">
                <ActionButton
                  cta={closingCta.primary_cta}
                  className="button px-40 h-60 -white bg-blue-1 text-white"
                />
              </div>
              <div className="col-auto">
                <ActionButton
                  cta={closingCta.secondary_cta}
                  className="button px-40 h-60 -outline-blue-1 text-blue-1"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToActions;
