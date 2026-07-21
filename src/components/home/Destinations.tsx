'use client';

import Image from 'next/image';
import { Box, Container, Grid } from '@mui/material';
import { color, font, gradient } from '@/theme/tokens';
import { IMG } from '@/lib/images';
import Reveal from '@/components/ui/Reveal';
import SectionHead from './SectionHead';

const DEST = [
  { img: IMG.destThailand, name: 'Thailand', alt: '13,000 ft', temp: '31°C', from: '9,500 THB', wide: true },
  { img: IMG.destDubai, name: 'Dubai', alt: '13,000 ft', temp: '34°C', from: 'On request' },
  { img: IMG.destNepal, name: 'Nepal', alt: '11,500 ft', temp: '18°C', from: 'On request' },
  { img: IMG.destRussia, name: 'Russia', alt: '13,000 ft', temp: '12°C', from: 'On request' },
  { img: IMG.destAustralia, name: 'Australia', alt: '14,000 ft', temp: '26°C', from: 'On request', wide: true },
];

/** Featured drop zones — depth cards with altitude / weather / price. */
export default function Destinations() {
  return (
    <Box id="destinations" sx={{ background: gradient.sky, py: { xs: 8, md: 14 } }}>
      <Container>
        <SectionHead eyebrow="FEATURED DROP ZONES / WHERE WE FLY" title={<>Jump the world&rsquo;s<br />best skies.</>} />
        <Grid container spacing={3}>
          {DEST.map((d, i) => (
            <Grid key={d.name} size={{ xs: 12, sm: 6, md: d.wide ? 8 : 4 }}>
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
                  <Box sx={{ position: 'absolute', left: 0, right: 0, bottom: 0, p: { xs: 2.5, md: 3 }, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 2 }}>
                    <Box>
                      <Box sx={{ fontFamily: font.display, fontWeight: 800, textTransform: 'uppercase', fontSize: { xs: '1.8rem', md: '2.4rem' }, lineHeight: 1 }}>
                        {d.name}
                      </Box>
                      <Box className="hud tnum" sx={{ color: color.blue300, mt: 0.5 }}>
                        ⌖ {d.alt} · {d.temp}
                      </Box>
                    </Box>
                    <Box sx={{ textAlign: 'right' }}>
                      <Box className="hud" sx={{ color: 'rgba(255,255,255,0.6)' }}>FROM</Box>
                      <Box className="tnum" sx={{ fontFamily: font.display, fontWeight: 700, fontSize: '1.2rem' }}>{d.from}</Box>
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
