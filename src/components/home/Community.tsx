'use client';

import Image from 'next/image';
import { Box, Container, Grid } from '@mui/material';
import { color, font } from '@/theme/tokens';
import { IMG } from '@/lib/images';
import Reveal from '@/components/ui/Reveal';

const VOICES = [
  { q: 'I was terrified at the door and grinning by the time I landed. Anubhav made me feel safe the whole way.', a: 'Priya · First tandem' },
  { q: 'Did my AFF here and never looked back. Best decision of my life — now I’m licensed.', a: 'Rohan · A-License' },
  { q: 'The most professional, most human skydiving crew in India. Full stop.', a: 'Meera · Group jump' },
];

/** Community — people over statistics. */
export default function Community() {
  return (
    <Box sx={{ position: 'relative', color: color.white, py: { xs: 10, md: 16 }, overflow: 'hidden' }}>
      <Image src={IMG.community} alt="" fill sizes="100vw" style={{ objectFit: 'cover' }} />
      <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(6,8,24,0.82), rgba(6,8,24,0.78))' }} />
      <Container sx={{ position: 'relative' }}>
        <Reveal>
          <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 7 } }}>
            <Box sx={{ fontFamily: font.mono, letterSpacing: '0.2em', fontSize: 13, color: color.blue300, mb: 2 }}>THE COMMUNITY</Box>
            <Box component="h2" className="ga-display" sx={{ fontSize: { xs: '2.4rem', md: '4rem' }, m: 0, color: color.white }}>
              Join India&rsquo;s skydiving family.
            </Box>
          </Box>
        </Reveal>
        <Grid container spacing={3}>
          {VOICES.map((v, i) => (
            <Grid key={v.a} size={{ xs: 12, md: 4 }}>
              <Reveal delay={i * 0.08}>
                <Box sx={{ height: '100%', p: 4, borderRadius: 3, background: 'rgba(255,255,255,0.06)', border: `1px solid rgba(255,255,255,0.12)`, backdropFilter: 'blur(6px)' }}>
                  <Box aria-hidden sx={{ fontFamily: font.display, fontSize: '3rem', lineHeight: 0.6, color: color.blue300 }}>“</Box>
                  <Box sx={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.9)', mt: 1, mb: 3 }}>{v.q}</Box>
                  <Box className="hud" sx={{ color: color.blue300 }}>{v.a}</Box>
                </Box>
              </Reveal>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
