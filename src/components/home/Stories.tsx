'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Box, Container, Grid, Button } from '@mui/material';
import { color, font } from '@/theme/tokens';
import { IMG } from '@/lib/images';
import Reveal from '@/components/ui/Reveal';
import SectionHead from './SectionHead';

const STORIES = [
  { img: IMG.gallery[0], cat: 'Guide', title: 'Your first skydive: what actually happens', read: '6 min', href: '/blog' },
  { img: IMG.gallery[3], cat: 'Costs', title: 'What skydiving really costs in 2026', read: '4 min', href: '/blog' },
  { img: IMG.gallery[6], cat: 'Safety', title: 'Weight, weather & the rules nobody explains', read: '5 min', href: '/blog' },
];

/** Latest Stories — a lean magazine strip, one lead + two. */
export default function Stories() {
  return (
    <Box id="stories" sx={{ background: color.white, py: { xs: 8, md: 14 } }}>
      <Container>
        <Grid container spacing={2} sx={{ alignItems: 'flex-end', mb: { xs: 4, md: 6 } }}>
          <Grid size={{ xs: 12, md: 8 }}>
            <SectionHead eyebrow="FIELD NOTES / LATEST STORIES" title="Read before you jump." />
          </Grid>
          <Grid size={{ xs: 12, md: 4 }} sx={{ textAlign: { md: 'right' }, mb: { md: 6 } }}>
            <Button component={Link} href="/blog" variant="outlined" sx={{ borderColor: color.ink800, color: color.ink800, '&:hover': { borderColor: color.blue, color: color.blue } }}>
              All stories
            </Button>
          </Grid>
        </Grid>
        <Grid container spacing={3}>
          {STORIES.map((s, i) => (
            <Grid key={s.title} size={{ xs: 12, md: 4 }}>
              <Reveal delay={i * 0.08}>
                <Box component={Link} href={s.href} sx={{ display: 'block', '&:hover .ga-story-img': { transform: 'scale(1.05)' } }}>
                  <Box sx={{ position: 'relative', aspectRatio: '16 / 10', borderRadius: 3, overflow: 'hidden', mb: 2 }}>
                    <Image src={s.img} alt={s.title} fill sizes="(max-width: 900px) 100vw, 33vw" className="ga-story-img" style={{ objectFit: 'cover', transition: 'transform .6s cubic-bezier(.22,1,.36,1)' }} />
                  </Box>
                  <Box className="hud" sx={{ color: color.blue, mb: 1 }}>{s.cat} · {s.read}</Box>
                  <Box sx={{ fontFamily: font.display, fontWeight: 700, textTransform: 'uppercase', fontSize: '1.35rem', lineHeight: 1.05, color: color.ink800 }}>
                    {s.title}
                  </Box>
                </Box>
              </Reveal>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
