/* -----------------------------------------------------------------------------
 * The footer bar. Copyright holder, legal links and the language / currency
 * labels all come from data/catalog/site.js.
 *
 * The language label is still a label: there is no translation in this build,
 * so it is plain text rather than a button that does nothing.
 *
 * The currency one is real now. It used to sit here as a static "$ THB" beside
 * it, which is exactly where somebody looks for it — so rather than add a
 * second control somewhere else in the footer, the label became the switch.
 * -------------------------------------------------------------------------- */

import Link from "next/link";

import CurrencyTag from "@/components/common/CurrencyTag";
import { site } from "@/data/catalog";
import { headerActions } from "@/data/catalog/navigation";

const Copyright = () => (
  <div className="row justify-between items-center y-gap-10">
    <div className="col-auto">
      <div className="row x-gap-30 y-gap-10">
        <div className="col-auto">
          <div className="d-flex items-center">
            © {new Date().getFullYear()} {site.legal.copyright_holder}.{" "}
            {site.legal.copyright_suffix}
          </div>
        </div>

        <div className="col-auto">
          <div className="d-flex x-gap-15">
            {site.legal.links.map((link) => (
              <Link href={link.href} key={link.id}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>

    <div className="col-auto">
      <div className="d-flex items-center">
        {headerActions.show_language_picker && (
          <span className="d-flex items-center text-14 fw-500 text-white mr-20">
            <i className="icon-globe text-16 mr-10" />
            {site.display.language_label}
          </span>
        )}
        {/* The template had a dollar glyph in front of this. It was decoration
            when the control was a static "USD" label; next to a switcher
            reading "฿ THB" it is a second currency contradicting the first.
            The trigger carries the symbol of whatever is actually selected. */}
        <span className="d-flex items-center text-14 fw-500 text-white">
          <CurrencyTag className="formSelect--onDark" />
        </span>
      </div>
    </div>
  </div>
);

export default Copyright;
