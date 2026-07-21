'use client';

import Image from 'next/image';
import { Box, Container, Grid } from '@mui/material';
import { color, font, gradient } from '@/theme/tokens';
import { IMG } from '@/lib/images';
import Reveal from '@/components/ui/Reveal';
import SectionHead from './SectionHead';

// Row 1: Thailand (wide) + Dubai. Row 2: Nepal / Russia / Australia (equal thirds).
const DEST = [
  { img: IMG.destThailand, name: 'Thailand', span: 8 },
  { img: IMG.destDubai, name: 'Dubai', span: 4 },
  { img: IMG.destNepal, name: 'Nepal', span: 4 },
  { img: IMG.destRussia, name: 'Russia', span: 4 },
  { img: IMG.destAustralia, name: 'Australia', span: 4 },
];

/** Featured drop zones — name-only cards. */
export default function Destinations() {
  return (
    <Box id="destinations" sx={{ background: gradient.sky, py: { xs: 8, md: 14 } }}>
      <Container>
        <SectionHead eyebrow="FEATURED DROP ZONES / WHERE WE FLY" title={<>Jump the world&rsquo;s<br />best skies.</>} />
        <Grid container spacing={3}>
          {DEST.map((d, i) => (
            <Grid key={d.name} size={{ xs: 12, sm: 6, md: d.span }}>
              <Reveal delay={i * 0.06}>
                <Box
                  sx={{
                    position: 'relative',
                    display: 'block',
                    height: { xs: 240, md: 300 },
                    borderRadius: 4,
                    overflow: 'hidden',
                    color: color.white,
                    '&:hover .ga-dest-img': { transform: 'scale(1.06)' },
                  }}
                >
                  <Image src={d.img} alt={`${d.name} drop zone from altitude`} fill sizes="(max-width: 900px) 100vw, 50vw" className="ga-dest-img" style={{ objectFit: 'cover', transition: 'transform .6s cubic-bezier(.22,1,.36,1)' }} />
                  <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(6,8,24,0.05) 40%, rgba(6,8,24,0.8) 100%)' }} />
                  <Box sx={{ position: 'absolute', left: 0, right: 0, bottom: 0, p: { xs: 2.5, md: 3 } }}>
                    <Box sx={{ fontFamily: font.display, fontWeight: 800, textTransform: 'uppercase', fontSize: { xs: '1.8rem', md: '2.4rem' }, lineHeight: 1 }}>
                      {d.name}
                    </Box>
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
