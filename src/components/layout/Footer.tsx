import Link from 'next/link';

const COLUMNS = [
  {
    title: 'Experiences',
    links: [
      { name: 'Tandem Skydive', href: '/services/one-time-experience' },
      { name: 'AFF Course', href: '/services/learn-skydiving' },
      { name: 'Group Jumps', href: '/services/group' },
      { name: 'VIP Experience', href: '/services/one-time-experience' },
    ],
  },
  {
    title: 'Company',
    links: [
      { name: 'About Us', href: '/about' },
      { name: 'Destinations', href: '/#destinations' },
      { name: 'Gallery', href: '/gallery' },
      { name: 'Blog', href: '/blog' },
    ],
  },
  {
    title: 'Support',
    links: [
      { name: 'Contact', href: '/contact' },
      { name: 'Safety', href: '/services/learn-skydiving' },
      { name: 'Shop', href: '/shop' },
      { name: 'FAQs', href: '/contact' },
    ],
  },
];

/**
 * Social icons are inline SVG (not the template's icon font) so every glyph
 * renders at the right weight and none can fall back to a tofu box.
 */
const SOCIAL = [
  {
    label: 'Instagram',
    href: 'https://instagram.com/greedy_adventures',
    icon: (
      <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden focusable="false">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1.15" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/919535768554',
    icon: (
      <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden focusable="false">
        <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.74.46 3.44 1.32 4.94L2 22l5.36-1.4a9.84 9.84 0 0 0 4.68 1.19h.01c5.43 0 9.84-4.4 9.84-9.84 0-2.63-1.02-5.1-2.88-6.96A9.78 9.78 0 0 0 12.04 2Zm0 1.8c2.15 0 4.17.84 5.69 2.36a7.98 7.98 0 0 1 2.36 5.68c0 4.45-3.62 8.06-8.06 8.06a8.1 8.1 0 0 1-4.1-1.12l-.3-.17-3.05.8.81-2.98-.19-.31a8.03 8.03 0 0 1-1.23-4.28c0-4.45 3.62-8.04 8.07-8.04Zm-3.4 4.1c-.16 0-.42.06-.64.3-.22.24-.85.83-.85 2.02 0 1.2.87 2.35.99 2.51.12.16 1.7 2.72 4.2 3.71 2.08.82 2.5.66 2.96.62.45-.04 1.46-.6 1.67-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.46-.28-.24-.12-1.46-.72-1.68-.8-.23-.09-.39-.13-.55.12-.16.24-.63.8-.78.96-.14.16-.28.18-.52.06-.24-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.7-.14-.24-.02-.38.1-.5.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.34-.76-1.83-.2-.47-.4-.41-.55-.42h-.47Z" />
      </svg>
    ),
  },
];

/** Polished light footer built on gotrip conventions. */
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="ga-footer">
      <div className="container">
        {/* Top band: brand pitch + CTA */}
        <div className="ga-footer__top">
          <div>
            <div className="ga-footer__brand" translate="no">
              Greedy <span className="text-blue-1">Adventures</span>
            </div>
            <p className="mt-10" style={{ maxWidth: 420 }}>
              India&rsquo;s most trusted skydiving brand — tandem jumps, USPA courses and group
              adventures around the world.
            </p>
          </div>
          <div className="ga-footer__cta">
            <Link href="https://wa.me/919535768554" target="_blank" rel="noopener" className="button -md -blue-1 bg-blue-1 text-white">
              Book a Jump <span className="icon-arrow-top-right ml-10" />
            </Link>
            <div className="ga-footer__social">
              {SOCIAL.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener" aria-label={s.label} title={s.label}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="ga-footer__divider" />

        {/* Columns */}
        <div className="row y-gap-40 justify-between">
          <div className="col-xl-3 col-lg-4 col-sm-6">
            <h5 className="text-16 fw-500 mb-20">Get in touch</h5>
            <div className="text-14">Toll-free WhatsApp booking</div>
            <a href="https://wa.me/919535768554" target="_blank" rel="noopener" className="text-18 fw-500 text-blue-1 mt-5 d-block">
              +91 95357 68554
            </a>
            <div className="text-14 mt-20">Email</div>
            <a href="mailto:anubhav.agwl@gmail.com" className="text-18 fw-500 text-blue-1 mt-5 d-block">
              anubhav.agwl@gmail.com
            </a>
          </div>

          {COLUMNS.map((col) => (
            <div className="col-xl-2 col-lg-4 col-sm-6" key={col.title}>
              <h5 className="text-16 fw-500 mb-20">{col.title}</h5>
              <div className="d-flex y-gap-10 flex-column">
                {col.links.map((l) => (
                  <Link href={l.href} key={l.name} className="ga-footer__link">{l.name}</Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="ga-footer__bottom">
        <div className="container">
          <div className="row justify-between items-center y-gap-10">
            <div className="col-auto">
              <div className="text-14">© {year} Greedy Adventures. All rights reserved.</div>
            </div>
            <div className="col-auto">
              <div className="d-flex x-gap-20 text-14" style={{ gap: 20 }}>
                <Link href="/contact" className="ga-footer__link">Privacy</Link>
                <Link href="/contact" className="ga-footer__link">Terms</Link>
                <span style={{ opacity: 0.7 }}>Built by Avni Studio</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
