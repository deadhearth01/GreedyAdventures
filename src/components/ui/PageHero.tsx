'use client';

import Image from 'next/image';
import { Box, Container } from '@mui/material';
import { color, font, gradient } from '@/theme/tokens';
import Reveal from './Reveal';

/**
 * Shared inner-page hero. With `image`: full-bleed photo, white condensed
 * display type. Without: airy light gradient, ink type.
 */
export default function PageHero({
  eyebrow,
  title,
  lead,
  image,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  image?: string;
}) {
  const onPhoto = Boolean(image);
  return (
    <Box
      sx={{
        position: 'relative',
        pt: { xs: 16, md: 20 },
        pb: { xs: 7, md: 10 },
        background: onPhoto ? color.ink : gradient.sky,
        color: onPhoto ? color.white : color.ink800,
        overflow: 'hidden',
      }}
    >
      {image && (
        <>
          <Image src={image} alt="" fill sizes="100vw" priority style={{ objectFit: 'cover', objectPosition: 'center 35%' }} />
          <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(100deg, rgba(6,8,24,0.72) 0%, rgba(6,8,24,0.35) 55%, rgba(6,8,24,0.15) 100%)' }} />
        </>
      )}
      <Container sx={{ position: 'relative' }}>
        <Reveal>
          <Box sx={{ fontFamily: font.mono, letterSpacing: '0.2em', fontSize: 13, color: onPhoto ? color.blue100 : color.blue, mb: 2 }}>
            {eyebrow}
          </Box>
          <Box
            component="h1"
            sx={{
              fontFamily: font.display,
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.01em',
              fontSize: { xs: '3.2rem', md: '5.4rem' },
              lineHeight: 0.92,
              m: 0,
              maxWidth: 1000,
            }}
          >
            {title}
          </Box>
          {lead && (
            <Box sx={{ mt: 3, maxWidth: 640, fontSize: { xs: '1.05rem', md: '1.18rem' }, color: onPhoto ? 'rgba(255,255,255,0.88)' : color.slate, fontWeight: 500 }}>
              {lead}
            </Box>
          )}
        </Reveal>
      </Container>
    </Box>
  );
}
