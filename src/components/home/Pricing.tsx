'use client';

import Link from 'next/link';
import { Box, Container, Grid, Button, Stack } from '@mui/material';
import { color, font } from '@/theme/tokens';
import Reveal from '@/components/ui/Reveal';
import SectionHead from './SectionHead';

const PACKAGES = [
  { name: 'ECO', price: '9,500', tag: null, feats: ['13,000 ft jump altitude', '15-min sightseeing flight', '60-second freefall', 'Jump certificate'] },
  { name: 'Deluxe', price: '12,500', tag: 'Most popular', feats: ['Everything in ECO', 'Handycam video of your jump', 'Instructor-filmed moments', 'Same-day delivery'] },
  { name: 'VIP', price: '14,000', tag: null, feats: ['Everything in Deluxe', 'Dedicated camera flyer', 'Professionally edited video', 'Full photo set'] },
];

/** Pricing — luxury cards, shown after trust is built. */
export default function Pricing() {
  return (
    <Box id="pricing" sx={{ background: color.white, py: { xs: 8, md: 14 } }}>
      <Container>
        <SectionHead eyebrow="TANDEM PACKAGES / SEA VIEW · THAILAND" title="Pick your jump." />
        <Grid container spacing={3}>
          {PACKAGES.map((p, i) => (
            <Grid key={p.name} size={{ xs: 12, md: 4 }}>
              <Reveal delay={i * 0.08}>
                <Box
                  sx={{
                    position: 'relative',
                    height: '100%',
                    p: 4,
                    borderRadius: 4,
                    background: p.tag ? color.ink : color.paper,
                    color: p.tag ? color.white : color.ink800,
                    border: p.tag ? 'none' : `1px solid ${color.line}`,
                    boxShadow: p.tag ? '0 40px 70px -40px rgba(26,66,240,0.6)' : 'none',
                    transform: { md: p.tag ? 'translateY(-16px)' : 'none' },
                  }}
                >
                  {p.tag && (
                    <Box className="hud" sx={{ position: 'absolute', top: -12, left: 24, background: color.blue, color: color.white, px: 1.5, py: 0.5, borderRadius: 99 }}>
                      {p.tag}
                    </Box>
                  )}
                  <Box sx={{ fontFamily: font.display, fontWeight: 800, textTransform: 'uppercase', fontSize: '1.6rem', letterSpacing: '0.04em' }}>{p.name}</Box>
                  <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, my: 2 }}>
                    <Box className="tnum" sx={{ fontFamily: font.display, fontWeight: 800, fontSize: '3.6rem', lineHeight: 1, color: p.tag ? color.blue300 : color.blue }}>{p.price}</Box>
                    <Box className="hud" sx={{ color: p.tag ? 'rgba(255,255,255,0.6)' : color.slate }}>THB</Box>
                  </Box>
                  <Stack spacing={1.2} sx={{ mb: 3 }}>
                    {p.feats.map((f) => (
                      <Box key={f} sx={{ display: 'flex', gap: 1.2, color: p.tag ? 'rgba(255,255,255,0.85)' : color.slate, fontSize: '0.95rem' }}>
                        <Box aria-hidden sx={{ color: color.blue300, fontWeight: 800 }}>✓</Box> {f}
                      </Box>
                    ))}
                  </Stack>
                  <Button component={Link} href="/contact" variant={p.tag ? 'contained' : 'outlined'} fullWidth sx={p.tag ? { background: color.white, color: color.blue, '&:hover': { background: color.mist } } : undefined}>
                    Book {p.name}
                  </Button>
                </Box>
              </Reveal>
            </Grid>
          ))}
        </Grid>
        <Reveal delay={0.15}>
          <Box sx={{ mt: 5, textAlign: 'center', color: color.slate }}>
            Training paths:{' '}
            <Box component={Link} href="/services/learn-skydiving" sx={{ color: color.blue, fontWeight: 700 }}>AFF Course — 85,800&nbsp;THB</Box>{' '}·{' '}
            <Box component={Link} href="/services/learn-skydiving" sx={{ color: color.blue, fontWeight: 700 }}>USPA A-License — 155,800&nbsp;THB</Box>
          </Box>
        </Reveal>
      </Container>
    </Box>
  );
}
