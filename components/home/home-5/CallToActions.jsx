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
    <section className="layout-pt-md layout-pb-md closingCta">
      <div className="container">
        <div className="row y-gap-20 justify-between items-end">
          <div className="col-auto">
            <div className="sectionTitle -md">
              {/* NOT `-centred`.
                  That modifier centres the icon and the words inside the h2's
                  own box. This band is not a centred band — the row is
                  `justify-between`, so the heading block is left-aligned and
                  the buttons sit at the right. The heading was therefore
                  centring itself over a left-aligned paragraph: on a desktop it
                  floated ~90px right of the sentence beneath it, and on a phone,
                  where the two stack full width, the mismatch was the whole
                  block. The centred version of this treatment is the trust and
                  testimonial band, where the wrapper is `text-center` too. */}
              <h2 className="sectionTitle__title">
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
