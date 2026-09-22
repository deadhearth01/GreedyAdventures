import Link from "next/link";

import { site } from "@/data/catalog";
import { headerActions } from "@/data/catalog/navigation";
import Social from "../../common/social/Social";

const Copyright = () => {
  return (
    <div className="row justify-between items-center y-gap-10">
      <div className="col-auto">
        <div className="row x-gap-30 y-gap-10">
          <div className="col-auto">
            <div className="d-flex items-center">
              © {new Date().getFullYear()} {site.legal.copyright_holder}.{" "}
              {site.legal.copyright_suffix}
            </div>
          </div>
          {/* End .col */}

          <div className="col-auto">
            <div className="d-flex x-gap-15">
              {site.legal.links.map((link) => (
                <Link href={link.href} key={link.id}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          {/* End .col */}
        </div>
        {/* End .row */}
      </div>
      {/* End .col */}

      <div className="col-auto">
        <div className="row y-gap-10 items-center">
          <div className="col-auto">
            <div className="d-flex items-center">
              {headerActions.show_language_picker && (
                <span className="d-flex items-center text-14 fw-500 text-dark-1 mr-20">
                  <i className="icon-globe text-16 mr-10" />
                  {site.display.language_label}
                </span>
              )}
              {/* No dollar glyph in front of the switcher — it contradicts
                  whatever currency is actually selected. See footer-4. */}
              <span className="d-flex items-center text-14 fw-500 text-dark-1">
                {site.display.currency_label}
              </span>
            </div>
          </div>
          {/* End .col */}

          <div className="col-auto">
            <div className="d-flex x-gap-20 items-center">
              <Social />
            </div>
          </div>
          {/* End .col */}
        </div>
      </div>
      {/* End .col */}
    </div>
  );
};

export default Copyright;
