'use client';

import Image from 'next/image';
import { Box, Container, Button, Stack } from '@mui/material';
import { color, font } from '@/theme/tokens';
import { IMG } from '@/lib/images';
import Reveal from '@/components/ui/Reveal';

/** Final cinematic CTA — the emotional close. */
export default function FinalCta() {
  return (
    <Box sx={{ position: 'relative', color: color.white, py: { xs: 14, md: 22 }, overflow: 'hidden', textAlign: 'center' }}>
      <Image src={IMG.cta} alt="" fill sizes="100vw" style={{ objectFit: 'cover' }} />
      <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(6,8,24,0.55), rgba(6,8,24,0.78))' }} />
      <Container sx={{ position: 'relative' }}>
        <Reveal>
          <Box sx={{ fontFamily: font.mono, letterSpacing: '0.24em', fontSize: 13, color: color.blue300, mb: 3 }}>
            THE SKY IS WAITING
          </Box>
          <Box component="h2" className="ga-display" sx={{ fontSize: { xs: '3rem', md: '6rem' }, m: 0, mb: 2, color: color.white }}>
            Fear lasts seconds.<br />Pride lasts forever.
          </Box>
          <Box sx={{ maxWidth: 520, mx: 'auto', mb: 5, fontSize: '1.15rem', color: 'rgba(255,255,255,0.85)' }}>
            Your greatest story begins at 13,000&nbsp;feet. Message us — we&rsquo;ll take it from there.
          </Box>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ justifyContent: 'center' }}>
            <Button component="a" href="https://wa.me/919535768554" target="_blank" rel="noopener" variant="contained" size="large" sx={{ background: color.white, color: color.blue, '&:hover': { background: color.mist } }}>
              Book Your Jump
            </Button>
            <Button component="a" href="/services/learn-skydiving" variant="outlined" size="large" sx={{ borderColor: 'rgba(255,255,255,0.6)', color: color.white, '&:hover': { borderColor: color.white, background: 'rgba(255,255,255,0.1)' } }}>
              Learn to Skydive
            </Button>
          </Stack>
        </Reveal>
      </Container>
    </Box>
  );
}
