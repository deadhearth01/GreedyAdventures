'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Box, Container, Grid, Button } from '@mui/material';
import { color, font } from '@/theme/tokens';
import { IMG } from '@/lib/images';
import Reveal from '@/components/ui/Reveal';
import SectionHead from './SectionHead';

const STEPS = [
  { k: 'Ground School', d: 'Theory, gear & safety.' },
  { k: 'Tandem', d: 'Your first taste, harnessed.' },
  { k: 'AFF', d: 'Levels 1–7, jumping solo.' },
  { k: 'Solo', d: 'Coached progression jumps.' },
  { k: 'A-License', d: 'A licensed skydiver.' },
];

/** Learn to Skydive — the progression roadmap, a key differentiator. */
export default function LearnRoadmap() {
  return (
    <Box id="learn" sx={{ background: color.paper, py: { xs: 8, md: 14 } }}>
      <Container>
        <Grid container spacing={{ xs: 5, md: 8 }} sx={{ alignItems: 'center' }}>
          <Grid size={{ xs: 12, md: 5 }}>
            <SectionHead eyebrow="LEARN TO SKYDIVE / USPA PATH" title={<>First jump to<br />licensed jumper.</>} />
            <Reveal delay={0.1}>
              <Box sx={{ color: color.slate, fontSize: '1.1rem', mb: 4, maxWidth: 460 }}>
                A structured, USPA-certified path — personally coached. Most students go from
                the ground school to their A-License in a single focused progression.
              </Box>
              <Button component={Link} href="/services/learn-skydiving" variant="contained" size="large">
                See the course
              </Button>
            </Reveal>
          </Grid>
          <Grid size={{ xs: 12, md: 7 }}>
            <Reveal delay={0.15}>
              <Box sx={{ position: 'relative', aspectRatio: '16 / 10', borderRadius: 4, overflow: 'hidden', mb: 4, border: `1px solid ${color.line}` }}>
                <Image src={IMG.learn} alt="AFF instructor and student in freefall" fill sizes="(max-width: 900px) 100vw, 55vw" style={{ objectFit: 'cover' }} />
              </Box>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
                {STEPS.map((s, i) => (
                  <Box key={s.k} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box sx={{ flex: 1, minWidth: 130, p: 2, borderRadius: 2.5, background: color.white, border: `1px solid ${color.line}` }}>
                      <Box className="hud" sx={{ color: color.blue, mb: 0.5 }}>{String(i + 1).padStart(2, '0')}</Box>
                      <Box sx={{ fontFamily: font.display, fontWeight: 800, textTransform: 'uppercase', fontSize: '1.05rem' }}>{s.k}</Box>
                      <Box sx={{ color: color.slate, fontSize: '0.82rem' }}>{s.d}</Box>
                    </Box>
                    {i < STEPS.length - 1 && <Box aria-hidden sx={{ color: color.blue, fontWeight: 800, display: { xs: 'none', lg: 'block' } }}>→</Box>}
                  </Box>
                ))}
              </Box>
            </Reveal>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
