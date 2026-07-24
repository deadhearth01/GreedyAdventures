'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

const LINKS = [
  { label: 'Experience', href: '/services/one-time-experience' },
  { label: 'Learn', href: '/services/learn-skydiving' },
  { label: 'Destinations', href: '/#destinations' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Shop', href: '/shop' },
  { label: 'About', href: '/about' },
];

/**
 * GoTrip-style header (header -type-5). Transparent white-on-hero at the top,
 * turning to a solid sticky white bar once scrolled.
 */
export default function Header() {
  const [sticky, setSticky] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY >= 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const tone = sticky ? 'text-dark-1' : 'text-white';

  return (
    <header
      className={`header -type-5 ${sticky ? '-header-5-sticky' : ''}`}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: 'background .3s ease, box-shadow .3s ease',
        background: sticky ? '#fff' : 'transparent',
        boxShadow: sticky ? '0 6px 20px rgba(5,16,54,0.08)' : 'none',
      }}
    >
      <div className="header__container container">
        <div className="row justify-between items-center py-15">
          <div className="col-auto">
            <div className="d-flex items-center">
              <Link href="/" className={`${tone}`} aria-label="Greedy Adventures — home" style={{ lineHeight: 1 }}>
                <span style={{ fontSize: 22, fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase' }} translate="no">
                  Greedy
                </span>
                <span className="text-blue-1" style={{ fontSize: 22, fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase' }} translate="no">
                  {' '}Adventures
                </span>
              </Link>

              <nav aria-label="Primary" className="d-none xl:d-flex" style={{ marginLeft: 36, gap: 24, display: 'flex' }}>
                {LINKS.map((l) => (
                  <Link key={l.label} href={l.href} className={tone} style={{ fontWeight: 500, fontSize: 15 }}>
                    {l.label}
                  </Link>
                ))}
              </nav>
            </div>
          </div>

          <div className="col-auto">
            <div className="d-flex items-center" style={{ gap: 12 }}>
              <Link
                href="https://wa.me/919535768554"
                target="_blank"
                rel="noopener"
                className="button -md -blue-1 bg-blue-1 text-white d-none xl:d-block"
              >
                Book a Jump
              </Link>
              <button
                aria-label="Toggle menu"
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
                className={`xl:d-none ${tone}`}
                style={{ background: 'transparent', border: 0, fontSize: 22, cursor: 'pointer' }}
              >
                <span className="icon-menu" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile panel */}
      {open && (
        <div style={{ background: '#fff', borderTop: '1px solid #eee', padding: '16px 20px' }} className="xl:d-none">
          <nav aria-label="Mobile" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {LINKS.map((l) => (
              <Link key={l.label} href={l.href} onClick={() => setOpen(false)} className="text-dark-1" style={{ padding: '10px 0', fontWeight: 500, fontSize: 16 }}>
                {l.label}
              </Link>
            ))}
            <Link href="https://wa.me/919535768554" target="_blank" rel="noopener" onClick={() => setOpen(false)} className="button -md -blue-1 bg-blue-1 text-white mt-10">
              Book a Jump
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
