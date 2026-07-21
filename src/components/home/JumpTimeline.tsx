'use client';

import { useRef, useEffect, useState } from 'react';
import { Box, Container } from '@mui/material';
import { color, font, gradient } from '@/theme/tokens';
import SectionHead from './SectionHead';

const STAGES = [
  { k: 'Book', d: 'Pick a date, we confirm on WhatsApp.' },
  { k: 'Board', d: 'Gear check, then climb to 13,000 ft.' },
  { k: 'Jump', d: 'The door opens. You commit.' },
  { k: 'Stabilize', d: 'Find the arch. Control the air.' },
  { k: 'Freefall', d: 'Sixty seconds at 120 mph.' },
  { k: 'Canopy', d: 'A silent glide over the coast.' },
  { k: 'Land', d: 'Feet down, heart still racing.' },
  { k: 'Celebrate', d: 'You just did the impossible.' },
];

/** The signature scroll story of a jump, illustrated with the brand vector. */
export default function JumpTimeline() {
  const railRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(1);
      return;
    }
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight;
        // 0 when the rail's top hits mid-viewport, 1 when its bottom does.
        const p = (vh * 0.6 - r.top) / r.height;
        setProgress(Math.min(1, Math.max(0, p)));
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const active = Math.min(STAGES.length - 1, Math.floor(progress * STAGES.length));

  return (
    <Box id="experience" sx={{ background: color.ink, color: color.white, py: { xs: 8, md: 14 }, overflow: 'hidden' }}>
      <Container>
        <SectionHead eyebrow="THE JUMP / A STORY IN EIGHT MOVES" invert title={<>From the door<br />to the ground.</>} />

        {/* Floating diver illustration (the client's vector art) */}
        <Box
          sx={{
            width: { xs: 150, md: 230 },
            mx: 'auto',
            mb: { xs: 4, md: 6 },
            animation: 'ga-drift 6s ease-in-out infinite',
            '@keyframes ga-drift': { '0%,100%': { transform: 'translateY(0) rotate(-2deg)' }, '50%': { transform: 'translateY(-14px) rotate(2deg)' } },
            '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/introSVG/diver-freefall.svg" alt="Skydiver in freefall" width={230} height={160} style={{ width: '100%', height: 'auto', display: 'block' }} />
        </Box>

        {/* The rail */}
        <Box ref={railRef} sx={{ position: 'relative', mt: 4 }}>
          {/* base + fill line */}
          <Box sx={{ position: 'absolute', left: 0, right: 0, top: 11, height: 2, background: 'rgba(255,255,255,0.14)' }} />
          <Box sx={{ position: 'absolute', left: 0, top: 11, height: 2, background: color.blue, width: `${(active / (STAGES.length - 1)) * 100}%`, transition: 'width .5s cubic-bezier(.22,1,.36,1)' }} />

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(4, 1fr)', md: `repeat(${STAGES.length}, 1fr)` }, gap: { xs: 4, md: 1 } }}>
            {STAGES.map((s, i) => {
              const on = i <= active;
              return (
                <Box key={s.k} sx={{ position: 'relative', pt: 3.5 }}>
                  <Box
                    aria-hidden
                    sx={{
                      position: 'absolute',
                      top: 4,
                      left: 0,
                      width: 16,
                      height: 16,
                      borderRadius: '50%',
                      background: on ? color.blue : color.ink,
                      border: `2px solid ${on ? color.blue : 'rgba(255,255,255,0.3)'}`,
                      transition: 'background-color .4s ease, border-color .4s ease, box-shadow .4s ease',
                      boxShadow: i === active ? `0 0 0 6px rgba(26,66,240,0.25)` : 'none',
                    }}
                  />
                  <Box className="hud" sx={{ color: on ? color.blue300 : 'rgba(255,255,255,0.4)', mb: 0.5, transition: 'color .4s' }}>
                    {String(i + 1).padStart(2, '0')}
                  </Box>
                  <Box sx={{ fontFamily: font.display, fontWeight: 800, textTransform: 'uppercase', fontSize: '1.3rem', color: on ? color.white : 'rgba(255,255,255,0.45)', transition: 'color .4s' }}>
                    {s.k}
                  </Box>
                  <Box sx={{ fontSize: '0.86rem', color: on ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.3)', mt: 0.5, transition: 'color .4s' }}>
                    {s.d}
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
