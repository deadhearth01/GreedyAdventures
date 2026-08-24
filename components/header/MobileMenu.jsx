"use client";

/* -----------------------------------------------------------------------------
 * The mobile drawer.
 *
 * Reads the same data/catalog/navigation.js as the desktop menu, so the two can
 * never drift apart. The template version had its own hardcoded copy of the
 * menu plus a 400-line nested category tree for hotels and flights.
 * -------------------------------------------------------------------------- */

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Sidebar, Menu, MenuItem, SubMenu } from "react-pro-sidebar";

import { site } from "@/data/catalog";
import { mainMenu, footerBlocks } from "@/data/catalog/navigation";
import { getMainMenu } from "@/lib/catalog";
import { waLink } from "@/lib/whatsapp";

import Social from "../common/social/Social";
import ContactInfo from "./ContactInfo";

const menu = getMainMenu(mainMenu);

const isCurrent = (href, pathname) => {
  if (!href || href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
};

const MobileMenu = () => {
  const pathname = usePathname() || "/";
  const router = useRouter();

  return (
    <>
      <div className="pro-header d-flex align-items-center justify-between border-bottom-light">
        <Link href="/">
          <img src={site.brand.logo_dark} alt={site.brand.name} />
        </Link>

        <div className="fix-icon" data-bs-dismiss="offcanvas" aria-label="Close">
          <i className="icon icon-close" />
        </div>
      </div>
      {/* End pro-header */}

      <Sidebar width="400" backgroundColor="#fff">
        <Menu>
          {menu.map((item) =>
            item.children.length ? (
              <SubMenu
                key={item.id}
                label={item.label}
                /* The parent's OWN href counts too, not just its children's.
                   /book is the "Book" item's own page — no child matches it —
                   so a reader on /book opened the drawer and saw nothing
                   marked, on the one page where the menu should be able to say
                   where they are. This is the same test the desktop menu makes;
                   the two had quietly diverged. */
                className={
                  isCurrent(item.href, pathname) ||
                  item.children.some((child) => isCurrent(child.href, pathname))
                    ? "menu-active"
                    : ""
                }
              >
                {/* The section's own page, above its children — otherwise
                    "Learn" and "Book" are unreachable on a phone. */}
                <MenuItem
                  onClick={() => router.push(item.href)}
                  className={isCurrent(item.href, pathname) ? "menu-active-link" : ""}
                >
                  All {item.label.toLowerCase()}
                </MenuItem>

                {item.children.map((child) => (
                  <MenuItem
                    key={child.id}
                    onClick={() => router.push(child.href)}
                    className={isCurrent(child.href, pathname) ? "menu-active-link" : ""}
                  >
                    {child.label}
                    {child.coming_soon ? " · Soon" : ""}
                  </MenuItem>
                ))}
              </SubMenu>
            ) : (
              <MenuItem
                key={item.id}
                onClick={() => router.push(item.href)}
                className={isCurrent(item.href, pathname) ? "menu-active-link" : ""}
              >
                {item.label}
              </MenuItem>
            )
          )}
        </Menu>
      </Sidebar>

      <div className="mobile-footer px-20 py-5 border-top-light" />

      <div className="pro-footer">
        <ContactInfo />

        <div className="mt-10">
          <h5 className="text-16 fw-500 mb-10">{footerBlocks.social_heading}</h5>
          <div className="d-flex x-gap-20 items-center">
            <Social />
          </div>
        </div>

        <div className="mt-20">
          <a
            className="button -dark-1 px-30 fw-400 text-14 bg-blue-1 h-50 text-white"
            href={waLink()}
            target="_blank"
            rel="noopener"
          >
            {site.booking.primary_cta_label}
          </a>
        </div>
      </div>
      {/* End pro-footer */}
    </>
  );
};

export default MobileMenu;
