
'use client'

import Link from "next/link";
import { useEffect, useState } from "react";
import MainMenu from "../MainMenu";
import CurrenctyMegaMenu from "../CurrenctyMegaMenu";
import LanguageMegaMenu from "../LanguageMegaMenu";

import MobileMenu from "../MobileMenu";

import { site } from "@/data/catalog";
import { headerActions } from "@/data/catalog/navigation";
import { resolveHref, isExternal } from "@/lib/whatsapp";

/** The solid button on the right. Opens WhatsApp or a page, per the config. */
const PrimaryAction = () => {
  const { label, href } = headerActions.primary;
  const url = resolveHref(href);
  const className =
    "button px-30 fw-400 text-14 -blue-1 bg-blue-1 h-50 text-white";

  return isExternal(url) ? (
    <a href={url} target="_blank" rel="noopener" className={className}>
      {label}
    </a>
  ) : (
    <Link href={url} className={className}>
      {label}
    </Link>
  );
};

const Header1 = () => {
  const [navbar, setNavbar] = useState(false);

  const changeBackground = () => {
    if (window.scrollY >= 10) {
      setNavbar(true);
    } else {
      setNavbar(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", changeBackground);
    return () => {
      window.removeEventListener("scroll", changeBackground);
    };
  }, []);

  return (
    <>
      <header className={`header bg-white ${navbar ? "is-sticky" : ""}`}>
        <div className="header__container px-30 sm:px-20">
          <div className="row justify-between items-center">
            <div className="col-auto">
              <div className="d-flex items-center">
                <Link href="/" className="header-logo mr-20">
                  <img src={site.brand.logo_dark} alt={site.brand.name} />
                  <img src={site.brand.logo_dark} alt="" aria-hidden />
                </Link>
                {/* End logo */}

                <div className="header-menu">
                  <div className="header-menu__content">
                    <MainMenu style="text-dark-1" />
                  </div>
                </div>
                {/* End header-menu */}
              </div>
              {/* End d-flex */}
            </div>
            {/* End col */}

            <div className="col-auto">
              <div className="d-flex items-center">
                {/* The template's currency and language pickers. There is no
                    conversion or translation in this build, so both are off by
                    default — see headerActions in data/catalog/navigation.js. */}
                {(headerActions.show_currency_picker ||
                  headerActions.show_language_picker) && (
                  <div className="row x-gap-20 items-center xxl:d-none">
                    {headerActions.show_currency_picker && (
                      <CurrenctyMegaMenu textClass="text-dark-1" />
                    )}
                    {headerActions.show_currency_picker &&
                      headerActions.show_language_picker && (
                        <div className="col-auto">
                          <div className="w-1 h-20 bg-white-20" />
                        </div>
                      )}
                    {headerActions.show_language_picker && (
                      <LanguageMegaMenu textClass="text-dark-1" />
                    )}
                  </div>
                )}

                {/* Start btn-group */}
                <div className="d-flex items-center ml-20 is-menu-opened-hide md:d-none">
                  {/* No accounts in this build, so Sign In / Register is
                      replaced by the booking action. */}
                  {headerActions.primary.enabled && <PrimaryAction />}
                  <Link
                    href="/become-expert"
                    className="button px-30 fw-400 text-14 -outline-blue-1 h-50 text-blue-1 ml-20"
                  >
                    Become an Instructor
                  </Link>
                </div>
                {/* End btn-group */}

                {/* Start mobile menu icon */}
                <div className="d-none xl:d-flex x-gap-20 items-center pl-30 text-dark-1">
                  <div>
                    <button
                      className="d-flex items-center icon-menu text-inherit text-20"
                      data-bs-toggle="offcanvas"
                      aria-controls="mobile-sidebar_menu"
                      data-bs-target="#mobile-sidebar_menu"
                    />

                    <div
                      className="offcanvas offcanvas-start  mobile_menu-contnet"
                      tabIndex="-1"
                      id="mobile-sidebar_menu"
                      aria-labelledby="offcanvasMenuLabel"
                      data-bs-scroll="true"
                    >
                      <MobileMenu />
                      {/* End MobileMenu */}
                    </div>
                  </div>
                </div>
                {/* End mobile menu icon */}
              </div>
            </div>
            {/* End col-auto */}
          </div>
          {/* End .row */}
        </div>
        {/* End header_container */}
      </header>
    </>
  );
};

export default Header1;
