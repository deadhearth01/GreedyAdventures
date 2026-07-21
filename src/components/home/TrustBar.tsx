'use client';

import { Box, Container, Grid } from '@mui/material';
import { color, font } from '@/theme/tokens';
import Reveal from '@/components/ui/Reveal';

const STATS = [
  { n: '100%', l: 'Safety record' },
  { n: '600+', l: 'Jumps logged' },
  { n: '100+', l: 'Students guided' },
  { n: '4.9★', l: 'Average rating' },
];

/** Minimal, Apple-like floating trust bar directly below the hero. */
export default function TrustBar() {
  return (
    <Box sx={{ background: color.white, position: 'relative', zIndex: 3 }}>
      <Container sx={{ mt: { xs: -5, md: -7 } }}>
        <Reveal>
          <Box
            sx={{
              background: color.white,
              border: `1px solid ${color.line}`,
              borderRadius: 4,
              boxShadow: '0 30px 60px -40px rgba(10,14,39,0.4)',
              py: { xs: 3, md: 4 },
              px: { xs: 2, md: 4 },
            }}
          >
            <Grid container>
              {STATS.map((s, i) => (
                <Grid
                  key={s.l}
                  size={{ xs: 6, md: 3 }}
                  sx={{
                    textAlign: 'center',
                    borderRight: { md: i < STATS.length - 1 ? `1px solid ${color.line}` : 'none' },
                    borderBottom: { xs: i < 2 ? `1px solid ${color.line}` : 'none', md: 'none' },
                    py: { xs: 2, md: 0 },
                  }}
                >
                  <Box className="tnum" sx={{ fontFamily: font.display, fontWeight: 800, fontSize: { xs: '2.4rem', md: '3.2rem' }, lineHeight: 1, color: color.ink800 }}>
                    {s.n}
                  </Box>
                  <Box sx={{ fontFamily: font.mono, fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: color.slate, mt: 1 }}>
                    {s.l}
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Reveal>
      </Container>
    </Box>
  );
}
