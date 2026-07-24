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
              <a href="https://instagram.com/greedy_adventures" target="_blank" rel="noopener" aria-label="Instagram">
                <span className="icon-instagram" />
              </a>
              <a href="https://wa.me/919535768554" target="_blank" rel="noopener" aria-label="WhatsApp">
                <span className="icon-email" />
              </a>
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
