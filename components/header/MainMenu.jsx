"use client";

/* -----------------------------------------------------------------------------
 * The header menu.
 *
 * Every item comes from data/catalog/navigation.js. The dropdowns under "Learn"
 * and "Book" are generated from the catalog, so adding an adventure or opening
 * a new country puts it in the menu with no code change.
 *
 * This replaces the template's Home / Categories / Blog / Pages / Dashboard
 * mega-menu, which pointed at hotel, flight and cruise pages this site does not
 * have.
 * -------------------------------------------------------------------------- */

import Link from "next/link";
import { usePathname } from "next/navigation";

import { mainMenu } from "@/data/catalog/navigation";
import { getMainMenu } from "@/lib/catalog";

const menu = getMainMenu(mainMenu);

/** A menu item is current if the page sits on it or underneath it. */
function isCurrent(href, pathname) {
  if (!href || href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

const MainMenu = ({ style = "" }) => {
  const pathname = usePathname() || "/";

  return (
    <nav className="menu js-navList">
      <ul className={`menu__nav ${style} -is-active`}>
        {menu.map((item) => {
          const active =
            isCurrent(item.href, pathname) ||
            item.children.some((child) => isCurrent(child.href, pathname));

          if (!item.children.length) {
            return (
              <li key={item.id} className={active ? "current" : ""}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            );
          }

          return (
            <li
              key={item.id}
              className={`${active ? "current " : ""}menu-item-has-children`}
            >
              {/* The parent is a real link, not a dead "#", so the section is
                  reachable on touch devices where hover does nothing. */}
              <Link href={item.href}>
                <span className="mr-10">{item.label}</span>
                <i className="icon icon-chevron-sm-down" />
              </Link>

              <ul className="subnav">
                {item.children.map((child) => (
                  <li
                    key={child.id}
                    className={isCurrent(child.href, pathname) ? "current" : ""}
                  >
                    <Link href={child.href}>
                      {child.label}
                      {child.coming_soon && (
                        <span className="text-12 text-light-1 ml-10">Soon</span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default MainMenu;
