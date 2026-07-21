'use client';

import { useEffect, useRef, useState } from 'react';
import { Box } from '@mui/material';
import { color, font } from '@/theme/tokens';

/**
 * Interactive altitude meter tied to scroll progress — a fixed side rail that
 * "descends" from 13,000 ft at the top of the page to 0 at the bottom.
 * Desktop only; hidden for reduced-motion users.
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
    <Box
      aria-hidden
      sx={{
        position: 'fixed',
        right: 24,
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 1100,
        display: { xs: 'none', lg: 'flex' },
        flexDirection: 'column',
        alignItems: 'center',
        gap: 1.5,
        pointerEvents: 'none',
        mixBlendMode: 'difference',
        color: '#fff',
      }}
    >
      <Box sx={{ fontFamily: font.mono, fontSize: 10, letterSpacing: '0.14em' }}>ALT</Box>
      <Box sx={{ position: 'relative', width: 3, height: 180, background: 'rgba(255,255,255,0.3)', borderRadius: 3 }}>
        <Box sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: `${p * 100}%`, background: '#fff', borderRadius: 3 }} />
        <Box sx={{ position: 'absolute', left: '50%', top: `${p * 100}%`, transform: 'translate(-50%, -50%)', width: 9, height: 9, borderRadius: '50%', background: '#fff' }} />
      </Box>
      <Box className="tnum" sx={{ fontFamily: font.mono, fontSize: 11, letterSpacing: '0.06em', writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
        {alt.toLocaleString()} FT
      </Box>
    </Box>
  );
}
