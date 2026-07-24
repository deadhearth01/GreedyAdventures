'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import MainMenu from './MainMenu';

/**
 * GoTrip home_1 header: fixed + transparent over the hero, turning solid navy
 * (bg-dark-1 is-sticky) once scrolled. White wordmark + white MainMenu, with
 * Book-a-Jump / Contact CTAs and a mobile menu toggle.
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

  return (
    <header className={`header ${sticky ? 'bg-dark-1 is-sticky' : ''}`}>
      <div className="header__container px-30 sm:px-20">
        <div className="row justify-between items-center">
          <div className="col-auto">
            <div className="d-flex items-center">
              <Link href="/" className="header-logo mr-20 text-white" aria-label="Greedy Adventures — home" style={{ lineHeight: 1, display: 'inline-flex', flexDirection: 'column', gap: 3 }}>
                <span style={{ fontSize: 22, fontWeight: 800, letterSpacing: '0.02em', textTransform: 'uppercase', color: '#fff' }} translate="no">
                  Greedy
                </span>
                <span style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.42em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.82)' }} translate="no">
                  Adventures
                </span>
              </Link>

              <div className="header-menu">
                <div className="header-menu__content">
                  <MainMenu style="text-white" />
                </div>
              </div>
            </div>
          </div>

          <div className="col-auto">
            <div className="d-flex items-center">
              <div className="d-flex items-center is-menu-opened-hide md:d-none">
                <Link href="https://wa.me/919535768554" target="_blank" rel="noopener" className="button px-30 fw-400 text-14 -white bg-white h-50 text-dark-1">
                  Book a Jump
                </Link>
                <Link href="/contact" className="button px-30 fw-400 text-14 -outline-white h-50 text-white ml-20">
                  Contact
                </Link>
              </div>

              <div className="d-none xl:d-flex items-center pl-30 text-white">
                <button
                  aria-label="Toggle menu"
                  aria-expanded={open}
                  onClick={() => setOpen((v) => !v)}
                  className="d-flex items-center icon-menu text-inherit text-20"
                  style={{ background: 'transparent', border: 0, cursor: 'pointer' }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile panel */}
      {open && (
        <div className="xl:d-block d-none" style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: '#fff', borderTop: '1px solid #eee', padding: '16px 20px', boxShadow: '0 20px 40px rgba(5,16,54,0.12)' }}>
          <nav aria-label="Mobile" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {[
              { label: 'Experience', href: '/services/one-time-experience' },
              { label: 'Learn', href: '/services/learn-skydiving' },
              { label: 'Destinations', href: '/#destinations' },
              { label: 'Gallery', href: '/gallery' },
              { label: 'Shop', href: '/shop' },
              { label: 'About', href: '/about' },
            ].map((l) => (
              <Link key={l.label} href={l.href} onClick={() => setOpen(false)} className="text-dark-1" style={{ padding: '10px 0', fontWeight: 500, fontSize: 16 }}>
                {l.label}
              </Link>
            ))}
            <Link href="https://wa.me/919535768554" target="_blank" rel="noopener" onClick={() => setOpen(false)} className="button -md -dark-1 bg-dark-1 text-white mt-10">
              Book a Jump
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
