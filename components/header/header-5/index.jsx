
'use client'

import Link from "next/link";
import { useEffect, useState } from "react";

import { site } from "@/data/catalog";
import { headerActions } from "@/data/catalog/navigation";
import { resolveHref, isExternal } from "@/lib/whatsapp";
import useMediaQuery from "@/hooks/useMediaQuery";
import MainMenu from "../MainMenu";
import MobileMenu from "../MobileMenu";

/** The solid button on the right. Opens WhatsApp or a page, per the config. */
const PrimaryAction = () => {
  const { label, href } = headerActions.primary;
  const url = resolveHref(href);
  const className =
    "button h-50 px-30 fw-500 text-14 bg-white text-blue-1 ml-20 sm:ml-0";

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

  /* Desktop gets the full menu in the bar, so the hamburger has nothing to
     open and is not rendered at all — see hooks/useMediaQuery for why this is
     a mount decision rather than a CSS one. Until the query has been asked
     (server render, first paint) we assume small, which is the safe default:
     a header that briefly has a menu button is fine, one that briefly has no
     way to navigate is not. */
  const { matches: isDesktop, mounted } = useMediaQuery("(min-width: 1200px)");
  const showMenuButton = !mounted || !isDesktop;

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
      <header className={`header -type-5 ${navbar ? "-header-5-sticky" : ""}`}>
        <div className="header__container container">
          <div className="row justify-between items-center">
            <div className="col-auto mobile-col">
              <div className="d-flex items-center">
                {/* TWO MARKS, ONE SHOWN.
                    The template stacks a light and a dark logo and fades
                    between them; both slots used to hold the dark file, which
                    made the mechanism dead weight. It is needed now: every page
                    but the homepage opens with this bar floating on a
                    photograph, where the dark mark is unreadable.

                    `is-logo-dark` is on by default so the dark mark wins
                    everywhere — a scrolled bar, a white page, the open drawer.
                    header.scss undoes it in the one state that wants the light
                    one. Doing it this way round means a page that is not
                    immersive can never accidentally show a white logo on
                    white. */}
                <Link href="/" className="header-logo is-logo-dark mr-20">
                  <img src={site.brand.logo_light} alt={site.brand.name} />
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
                {/* This build has no accounts, so the template's Sign In and
                    Register buttons are replaced by the one action that
                    matters. Label and link come from data/catalog. */}
                {headerActions.primary.enabled && (
                  <div className="header__buttons d-flex items-center is-menu-opened-hide">
                    <PrimaryAction />
                  </div>
                )}

                {/* The menu button, on the right where a thumb reaches it —
                    it was on the far left, which on a phone is the hardest
                    corner of the screen to get to one-handed. */}
                {showMenuButton && (
                  <>
                    <button
                      className="header__menuToggle"
                      type="button"
                      data-bs-toggle="offcanvas"
                      aria-controls="mobile-sidebar_menu"
                      data-bs-target="#mobile-sidebar_menu"
                      aria-label="Open menu"
                    >
                      <i className="icon-menu" aria-hidden="true" />
                    </button>

                    <div
                      className="offcanvas offcanvas-end mobile_menu-contnet"
                      tabIndex="-1"
                      id="mobile-sidebar_menu"
                      aria-labelledby="offcanvasMenuLabel"
                      data-bs-scroll="true"
                    >
                      <MobileMenu />
                    </div>
                  </>
                )}
              </div>
            </div>
            {/* End col-auto */}
          </div>
          {/* End .row */}
        </div>
        {/* End header_container */}
      </header>
      {/* // End header */}
    </>
  );
};

export default Header1;
