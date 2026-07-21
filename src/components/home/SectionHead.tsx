'use client';

import { Box } from '@mui/material';
import { color, font } from '@/theme/tokens';
import Reveal from '@/components/ui/Reveal';

/** Consistent section header: mono eyebrow + condensed display h2. */
export default function SectionHead({
  eyebrow,
  title,
  align = 'left',
  invert = false,
  max = 760,
}: {
  eyebrow: string;
  title: React.ReactNode;
  align?: 'left' | 'center';
  invert?: boolean;
  max?: number;
}) {
  return (
    <Reveal>
      <Box sx={{ textAlign: align, mb: { xs: 4, md: 6 } }}>
        <Box sx={{ fontFamily: font.mono, letterSpacing: '0.2em', fontSize: 13, color: invert ? color.blue300 : color.blue, mb: 2 }}>
          {eyebrow}
        </Box>
        <Box
          component="h2"
          className="ga-display"
          sx={{
            fontSize: { xs: '2.4rem', md: '3.8rem' },
            m: 0,
            mx: align === 'center' ? 'auto' : 0,
            maxWidth: max,
            color: invert ? color.white : color.ink800,
          }}
        >
          {title}
        </Box>
      </Box>
    </Reveal>
  );
}
