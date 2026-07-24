'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/**
 * GoTrip home_1 main menu markup (nav.menu > ul.menu__nav > li.menu-item-has-children
 * > a + ul.subnav). Desktop dropdowns are pure-CSS hover (header.scss); links are
 * Greedy Adventures' own. `style` sets the text colour class (e.g. "text-white").
 */
const MENU = [
  {
    label: 'Experience',
    href: '/services/one-time-experience',
    sub: [
      { name: 'Tandem Skydive', href: '/services/one-time-experience' },
      { name: 'VIP Package', href: '/services/one-time-experience' },
      { name: 'Group Jumps', href: '/services/group' },
      { name: 'Corporate', href: '/services/group' },
    ],
  },
  {
    label: 'Learn',
    href: '/services/learn-skydiving',
    sub: [
      { name: 'AFF Course', href: '/services/learn-skydiving' },
      { name: 'USPA A-License', href: '/services/learn-skydiving' },
      { name: 'Coaching', href: '/services/learn-skydiving' },
    ],
  },
  { label: 'Destinations', href: '/#destinations' },
  { label: 'Gallery', href: '/gallery' },
  {
    label: 'Shop',
    href: '/shop',
    sub: [
      { name: 'Skydiving Kit', href: '/shop/skydiving-kit' },
      { name: 'Rental Gear', href: '/shop' },
      { name: 'Buying Guides', href: '/blog' },
    ],
  },
  { label: 'About', href: '/about' },
];

export default function MainMenu({ style = '' }: { style?: string }) {
  const pathname = usePathname();
  return (
    <nav className="menu js-navList">
      <ul className={`menu__nav ${style} -is-active`}>
        {MENU.map((item) =>
          item.sub ? (
            <li key={item.label} className="menu-item-has-children">
              <a href={item.href}>
                <span className="mr-10">{item.label}</span>
                <i className="icon icon-chevron-sm-down" />
              </a>
              <ul className="subnav">
                {item.sub.map((s) => (
                  <li key={s.name} className={pathname === s.href ? 'current' : ''}>
                    <Link href={s.href}>{s.name}</Link>
                  </li>
                ))}
              </ul>
            </li>
          ) : (
            <li key={item.label} className={pathname === item.href ? 'current' : ''}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          )
        )}
      </ul>
    </nav>
  );
}
