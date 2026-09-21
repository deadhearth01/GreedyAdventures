import { site } from "@/data/catalog";
import { footerBlocks } from "@/data/catalog/navigation";

import AppButton from "./AppButton";
import ContactInfo from "./ContactInfo";
import Copyright from "./Copyright";
import FooterContent from "./FooterContent";
import CurrencySwitcher from "../../common/CurrencySwitcher";
import Social from "../../common/social/Social";
import Subscribe from "./Subscribe";

const index = () => {
  return (
    <footer className="footer -type-2 bg-blue-1 text-white footer-blue_custom">
      <div className="container">
        <div className="pt-60 pb-60">
          <div className="row y-gap-40 justify-between xl:justify-start">
            <div className="col-xl-4 col-lg-6">
              <img src={site.brand.logo_light} alt={site.brand.name} />
              <div className="row y-gap-30 justify-between pt-30">
                <ContactInfo />
              </div>
              {/* End .row */}

              <div className="row x-gap-20 y-gap-15 pt-60">
                <div className="col-12">
                  <h5 className="text-16 fw-500">{footerBlocks.contact_heading}</h5>
                </div>
                {/* End .col */}

                <AppButton />
              </div>
              {/* End .row */}

              <div className="mt-60">
                <h5 className="text-16 fw-500 mb-10">{footerBlocks.social_heading}</h5>
                <div className="d-flex x-gap-20 items-center">
                  <Social />
                </div>
              </div>

              {/* The global version of the control that sits beside each
                  price. Same state, same provider — changing it here changes
                  every price on the site. */}
              <div className="mt-40">
                <CurrencySwitcher />
              </div>
            </div>
            {/* End .col */}

            <div className="col-lg-6">
              <div className="row y-gap-30">
                {footerBlocks.newsletter_enabled && (
                  <div className="col-12">
                    <h5 className="text-16 fw-500 mb-15">
                      {footerBlocks.newsletter_heading}
                    </h5>
                    <Subscribe />
                  </div>
                )}
                {/* The newsletter form has nowhere to submit to without a
                    backend, so it stays off until a form service is wired up.
                    The switch is footerBlocks.newsletter_enabled. */}

                <FooterContent />
              </div>
              {/* End .row */}
            </div>
            {/* End .col */}
          </div>
          {/* End .row */}
        </div>
        {/* End footer top */}

        <div className="py-20 border-top-white-15">
          <Copyright />
        </div>
        {/* End footer-copyright */}
      </div>
      {/* End container */}
    </footer>
  );
};

export default index;
