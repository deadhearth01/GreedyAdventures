import Link from 'next/link';

/** GoTrip default footer (-type-1): light, column layout, matched spacing. */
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

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer -type-1">
      <div className="container">
        <div className="pt-60 pb-60">
          <div className="row y-gap-40 justify-between xl:justify-start">
            <div className="col-xl-3 col-lg-4 col-sm-6">
              <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase' }} translate="no">
                Greedy <span className="text-blue-1">Adventures</span>
              </div>
              <div className="mt-30">
                <div className="text-14">Toll-free WhatsApp booking</div>
                <a href="https://wa.me/919535768554" target="_blank" rel="noopener" className="text-18 fw-500 text-blue-1 mt-5 d-block">
                  +91 95357 68554
                </a>
              </div>
              <div className="mt-30">
                <div className="text-14">Need help?</div>
                <a href="mailto:anubhav.agwl@gmail.com" className="text-18 fw-500 text-blue-1 mt-5 d-block">
                  anubhav.agwl@gmail.com
                </a>
              </div>
            </div>

            {COLUMNS.map((col) => (
              <div className="col-xl-2 col-lg-4 col-sm-6" key={col.title}>
                <h5 className="text-16 fw-500 mb-30">{col.title}</h5>
                <div className="d-flex y-gap-10 flex-column">
                  {col.links.map((l) => (
                    <Link href={l.href} key={l.name}>{l.name}</Link>
                  ))}
                </div>
              </div>
            ))}

            <div className="col-xl-2 col-lg-4 col-sm-6">
              <h5 className="text-16 fw-500 mb-30">Follow</h5>
              <div className="d-flex x-gap-20 items-center" style={{ gap: 18 }}>
                <a href="https://instagram.com/greedy_adventures" target="_blank" rel="noopener" aria-label="Instagram" className="text-dark-1 text-20">
                  <span className="icon-instagram" />
                </a>
                <a href="https://wa.me/919535768554" target="_blank" rel="noopener" aria-label="WhatsApp" className="text-dark-1 text-20">
                  <span className="icon-email" />
                </a>
              </div>
              <div className="mt-30">
                <Link href="https://wa.me/919535768554" target="_blank" rel="noopener" className="button -md -dark-1 bg-dark-1 text-white">
                  Book a Jump
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="py-20 border-top-light">
          <div className="row justify-between items-center y-gap-10">
            <div className="col-auto">
              <div className="text-14">© {year} Greedy Adventures. All rights reserved.</div>
            </div>
            <div className="col-auto">
              <div className="d-flex x-gap-15 text-14">
                <Link href="/contact">Privacy</Link>
                <Link href="/contact">Terms</Link>
                <span>Built by Avni Studio</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
