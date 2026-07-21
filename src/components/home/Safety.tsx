'use client';

import { Box, Container, Grid } from '@mui/material';
import { color, font } from '@/theme/tokens';
import Reveal from '@/components/ui/Reveal';
import SectionHead from './SectionHead';

const ITEMS = [
  { k: 'USPA Certified', d: 'Instruction to United States Parachute Association standards.' },
  { k: 'AAD Fitted', d: 'Automatic Activation Device on every rig, as a backup to you.' },
  { k: 'Reserve Parachute', d: 'A second, independently packed canopy on every jump.' },
  { k: 'Vetted Drop Zones', d: 'We only fly with maintained aircraft and audited operators.' },
  { k: 'Experienced Instructors', d: '600+ jumps of judgement flying with you, every time.' },
  { k: '100% Safety Record', d: 'Every jumper home, every time — and we intend to keep it.' },
];

/** Safety — answering the one question everyone has. */
export default function Safety() {
  return (
    <Box id="safety" sx={{ background: color.white, py: { xs: 8, md: 14 } }}>
      <Container>
        <SectionHead
          eyebrow="SAFETY / IS IT SAFE?"
          align="center"
          title={<>Built to bring you<br />back down.</>}
        />
        <Grid container spacing={3}>
          {ITEMS.map((it, i) => (
            <Grid key={it.k} size={{ xs: 12, sm: 6, md: 4 }}>
              <Reveal delay={i * 0.05}>
                <Box sx={{ height: '100%', p: 3.5, borderRadius: 3, background: color.paper, border: `1px solid ${color.line}`, borderTop: `3px solid ${color.blue}` }}>
                  <Box sx={{ fontFamily: font.display, fontWeight: 800, textTransform: 'uppercase', fontSize: '1.3rem', mb: 1 }}>{it.k}</Box>
                  <Box sx={{ color: color.slate, fontSize: '0.95rem' }}>{it.d}</Box>
                </Box>
              </Reveal>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
