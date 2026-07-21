'use client';

import Image from 'next/image';
import { Box, Container, Grid, Stack } from '@mui/material';
import { color, font } from '@/theme/tokens';
import { IMG } from '@/lib/images';
import Reveal from '@/components/ui/Reveal';

const PILLARS = [
  { k: 'Founder', v: 'Anubhav — 600+ jumps, guiding every experience personally.' },
  { k: 'Mission', v: 'Bring skydiving to every Indian, safely and without the sales pitch.' },
  { k: 'Vision', v: 'A generation that meets the edge and comes back changed.' },
];

/** Why Greedy Adventures — founder story, image left / narrative right. */
export default function WhySection() {
  return (
    <Box id="about" sx={{ background: color.paper, py: { xs: 8, md: 14 } }}>
      <Container>
        <Grid container spacing={{ xs: 5, md: 8 }} sx={{ alignItems: 'center' }}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Reveal>
              <Box sx={{ position: 'relative', aspectRatio: '4 / 5', borderRadius: 4, overflow: 'hidden', border: `1px solid ${color.line}` }}>
                <Image src={IMG.founder} alt="Anubhav, founder of Greedy Adventures, on the dropzone" fill sizes="(max-width: 900px) 100vw, 40vw" style={{ objectFit: 'cover' }} />
                <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 55%, rgba(6,8,24,0.6) 100%)' }} />
                <Box className="hud" sx={{ position: 'absolute', left: 20, bottom: 18, color: color.white }}>
                  ANUBHAV · FOUNDER
                </Box>
              </Box>
            </Reveal>
          </Grid>
          <Grid size={{ xs: 12, md: 7 }}>
            <Reveal delay={0.1}>
              <Box sx={{ fontFamily: font.mono, letterSpacing: '0.2em', fontSize: 13, color: color.blue, mb: 2 }}>
                WHY GREEDY ADVENTURES
              </Box>
              <Box component="h2" className="ga-display" sx={{ fontSize: { xs: '2.4rem', md: '3.6rem' }, m: 0, mb: 3, color: color.ink800 }}>
                We don&rsquo;t sell skydives.<br />We create people who never<br />fear heights again.
              </Box>
              <Box sx={{ color: color.slate, fontSize: '1.1rem', maxWidth: 560, mb: 4 }}>
                Greedy Adventures is a personal mission, not a booking desk. Every jump is
                planned, briefed and guided by jumpers who&rsquo;ve been where you&rsquo;re standing —
                nervous at the door, and unstoppable after.
              </Box>
              <Stack spacing={2.5}>
                {PILLARS.map((p) => (
                  <Box key={p.k} sx={{ display: 'flex', gap: 2.5, alignItems: 'baseline' }}>
                    <Box sx={{ fontFamily: font.display, fontWeight: 800, textTransform: 'uppercase', fontSize: '1rem', color: color.blue, minWidth: 96 }}>
                      {p.k}
                    </Box>
                    <Box sx={{ color: color.ink800, fontSize: '1rem' }}>{p.v}</Box>
                  </Box>
                ))}
              </Stack>
            </Reveal>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
