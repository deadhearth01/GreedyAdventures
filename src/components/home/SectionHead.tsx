'use client';

import { Box } from '@mui/material';
import { color, font } from '@/theme/tokens';
import Reveal from '@/components/ui/Reveal';

/**
 * Gotrip sectionTitle: a small blue eyebrow over a Jost weight-600 navy title,
 * with an optional muted subtitle. No uppercase display face, no condensed type.
 */
export default function SectionHead({
  eyebrow,
  title,
  text,
  align = 'left',
  invert = false,
  max = 760,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  text?: React.ReactNode;
  align?: 'left' | 'center';
  invert?: boolean;
  max?: number;
}) {
  return (
    <Reveal>
      <Box sx={{ textAlign: align, mb: { xs: 4, md: 6 } }}>
        {eyebrow && (
          <Box
            sx={{
              fontFamily: font.body,
              fontWeight: 500,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              fontSize: 14,
              color: invert ? color.blue300 : color.blue,
              mb: 1.5,
            }}
          >
            {eyebrow}
          </Box>
        )}
        <Box
          component="h2"
          className="sectionTitle__title"
          sx={{
            fontFamily: font.display,
            fontWeight: 600,
            lineHeight: 1.2,
            fontSize: { xs: '1.9rem', md: '2.5rem' },
            m: 0,
            mx: align === 'center' ? 'auto' : 0,
            maxWidth: max,
            color: invert ? color.white : color.dark,
          }}
        >
          {title}
        </Box>
        {text && (
          <Box
            sx={{
              mt: 1.5,
              mx: align === 'center' ? 'auto' : 0,
              maxWidth: max,
              fontSize: 16,
              lineHeight: 1.7,
              color: invert ? 'rgba(255,255,255,0.75)' : color.lightText,
            }}
          >
            {text}
          </Box>
        )}
      </Box>
    </Reveal>
  );
}
