'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Scroll progress as a fixed BOTTOM bar, themed as an altitude "descent" from
 * 13,000 ft (top of page) to 0 (bottom). Blue fill on a thin track, with a live
 * FT readout. Hidden for reduced-motion users.
 */
export default function AltitudeMeter() {
  const [p, setP] = useState(0);
  const [enabled, setEnabled] = useState(false);
  const raf = useRef(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setEnabled(true);
    const onScroll = () => {
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setP(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  if (!enabled) return null;
  const alt = Math.round((13000 * (1 - p)) / 100) * 100;

  return (
    <div
      aria-hidden
      style={{
        position: 'fixed',
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 1100,
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '0 16px 0 0',
        pointerEvents: 'none',
      }}
    >
      <div style={{ position: 'relative', flexGrow: 1, height: 4, background: 'rgba(5,16,54,0.10)' }}>
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            height: '100%',
            width: `${p * 100}%`,
            background: 'var(--color-blue-1, #3554d1)',
            transition: 'width .1s linear',
          }}
        />
      </div>
      <div
        className="tnum"
        style={{
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: '0.1em',
          color: 'var(--color-blue-1, #3554d1)',
          whiteSpace: 'nowrap',
          padding: '4px 0',
        }}
      >
        {alt.toLocaleString()} FT
      </div>
    </div>
  );
}
