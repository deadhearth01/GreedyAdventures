/* -----------------------------------------------------------------------------
 * The footer bar. Copyright holder, legal links and the language / currency
 * labels all come from data/catalog/site.js.
 *
 * The language and currency buttons are labels, not controls — there is no
 * translation or currency conversion in this build — so they are rendered as
 * plain text rather than as buttons that do nothing when clicked.
 * -------------------------------------------------------------------------- */

import Link from "next/link";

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
        <span className="d-flex items-center text-14 fw-500 text-white">
          <i className="icon-usd text-16 mr-10" />
          {site.display.currency_label}
        </span>
      </div>
    </div>
  </div>
);

export default Copyright;
