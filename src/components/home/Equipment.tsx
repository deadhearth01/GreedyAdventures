'use client';

import Link from 'next/link';
import { Box, Container, Grid, Button } from '@mui/material';
import { color, font } from '@/theme/tokens';
import Reveal from '@/components/ui/Reveal';
import SectionHead from './SectionHead';

const GEAR = [
  { k: 'Helmet', d: 'Full-face protection with camera mounts.' },
  { k: 'Altimeter', d: 'Know your height, always.' },
  { k: 'Rig', d: 'Container, main & reserve as one system.' },
  { k: 'Suit', d: 'Freefly & belly suits, brand black + red.' },
  { k: 'Goggles', d: 'Clear vision at 120 mph.' },
];

/** Built for the Sky — equipment as lifestyle, not e-commerce. */
export default function Equipment() {
  return (
    <Box id="shop" sx={{ background: color.ink, color: color.white, py: { xs: 8, md: 14 } }}>
      <Container>
        <Grid container spacing={2} sx={{ alignItems: 'flex-end', mb: { xs: 4, md: 6 } }}>
          <Grid size={{ xs: 12, md: 8 }}>
            <Box sx={{ fontFamily: font.mono, letterSpacing: '0.2em', fontSize: 13, color: color.blue300, mb: 2 }}>THE STORE / GEAR</Box>
            <Box component="h2" className="ga-display" sx={{ fontSize: { xs: '2.4rem', md: '3.8rem' }, m: 0, color: color.white }}>Built for the sky.</Box>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }} sx={{ textAlign: { md: 'right' } }}>
            <Button component={Link} href="/shop/skydiving-kit" variant="outlined" sx={{ borderColor: 'rgba(255,255,255,0.5)', color: color.white, '&:hover': { borderColor: color.white, background: 'rgba(255,255,255,0.08)' } }}>
              Explore Equipment
            </Button>
          </Grid>
        </Grid>
        <Grid container spacing={2}>
          {GEAR.map((g, i) => (
            <Grid key={g.k} size={{ xs: 6, sm: 4, md: 2.4 }}>
              <Reveal delay={i * 0.05}>
                <Box
                  component={Link}
                  href="/shop/skydiving-kit"
                  sx={{
                    display: 'block',
                    height: '100%',
                    p: 3,
                    borderRadius: 3,
                    background: 'rgba(255,255,255,0.04)',
                    border: `1px solid rgba(255,255,255,0.1)`,
                    color: color.white,
                    transition: 'transform .3s cubic-bezier(.22,1,.36,1), background-color .3s ease, border-color .3s ease',
                    '&:hover': { background: 'rgba(255,255,255,0.08)', borderColor: color.blue300, transform: 'translateY(-4px)' },
                  }}
                >
                  <Box className="hud" sx={{ color: color.blue300, mb: 4 }}>{String(i + 1).padStart(2, '0')}</Box>
                  <Box sx={{ fontFamily: font.display, fontWeight: 800, textTransform: 'uppercase', fontSize: '1.25rem' }}>{g.k}</Box>
                  <Box sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', mt: 0.5 }}>{g.d}</Box>
                </Box>
              </Reveal>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
