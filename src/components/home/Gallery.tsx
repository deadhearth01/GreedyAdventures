'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Box, Container, Button } from '@mui/material';
import { color } from '@/theme/tokens';
import { IMG } from '@/lib/images';
import Reveal from '@/components/ui/Reveal';
import SectionHead from './SectionHead';

/**
 * Bento spans. `dense` auto-flow fills the holes that mixed spans would leave.
 * Row-spans are only applied at md+ (mobile stays a clean 2-col grid) so the
 * layout never mis-places on small screens.
 */
const SPANS = [
  { col: 2, row: 2 }, // large lead
  { col: 1, row: 1 },
  { col: 1, row: 1 },
  { col: 1, row: 2 }, // tall
  { col: 2, row: 1 }, // wide
  { col: 1, row: 1 },
  { col: 1, row: 1 },
  { col: 1, row: 1 },
];

/** Gallery — a floating bento collage of the client's real jump photos. */
export default function Gallery() {
  return (
    <Box id="gallery" sx={{ background: color.paper, py: { xs: 8, md: 14 } }}>
      <Container>
        <SectionHead eyebrow="GALLERY / FROM THE SKY" title="Proof it&rsquo;s worth it." />
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
            gridAutoRows: { xs: 150, md: 190 },
            gridAutoFlow: 'dense',
            gap: 2,
          }}
        >
          {IMG.gallery.map((src, i) => {
            const s = SPANS[i] ?? { col: 1, row: 1 };
            return (
              <Reveal
                key={src}
                delay={(i % 4) * 0.05}
                sx={{
                  // Mobile: wide items keep 2 cols, everything is 1 row tall.
                  gridColumn: { xs: `span ${Math.min(s.col, 2)}`, md: `span ${s.col}` },
                  gridRow: { xs: 'span 1', md: `span ${s.row}` },
                  minHeight: 0,
                }}
              >
                <Box
                  sx={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    borderRadius: 3,
                    overflow: 'hidden',
                    '&:hover img': { transform: 'scale(1.08)' },
                  }}
                >
                  <Image
                    src={src}
                    alt={`Greedy Adventures skydiving moment ${i + 1}`}
                    fill
                    sizes="(max-width: 900px) 50vw, 25vw"
                    style={{ objectFit: 'cover', transition: 'transform .6s cubic-bezier(.22,1,.36,1)' }}
                  />
                </Box>
              </Reveal>
            );
          })}
        </Box>
        <Reveal sx={{ mt: 4, textAlign: 'center' }}>
          <Button component={Link} href="/gallery" variant="outlined" size="large" sx={{ borderColor: color.ink800, color: color.ink800, '&:hover': { borderColor: color.blue, color: color.blue } }}>
            View full gallery
          </Button>
        </Reveal>
      </Container>
    </Box>
  );
}
