'use client';

import Link from 'next/link';
import { Box, Container, Stack, Grid } from '@mui/material';
import { NAV } from '@/lib/nav';
import { color, font } from '@/theme/tokens';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <Box component="footer" sx={{ background: color.ink, color: color.mist, pt: 10, pb: 5 }}>
      <Container>
        <Grid container spacing={6}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Box sx={{ fontFamily: font.display, fontWeight: 800, textTransform: 'uppercase', fontSize: '2.6rem', lineHeight: 0.95, mb: 2 }}>
              Skydive.<br />Pack. Repeat.
            </Box>
            <Box className="hud" sx={{ color: color.blue300 }}>
              GREEDY ADVENTURES · INDIA&apos;S MOST TRUSTED SKYDIVING BRAND
            </Box>
          </Grid>
          <Grid size={{ xs: 6, md: 4 }}>
            <Box className="hud" sx={{ color: color.slate, mb: 2 }}>NAVIGATE</Box>
            <Stack spacing={1.2}>
              {NAV.map((n) => (
                <Box key={n.href} component={Link} href={n.href} sx={{ opacity: 0.85, '&:hover': { opacity: 1, color: color.blue300 } }}>
                  {n.label}
                </Box>
              ))}
            </Stack>
          </Grid>
          <Grid size={{ xs: 6, md: 3 }}>
            <Box className="hud" sx={{ color: color.slate, mb: 2 }}>REACH US</Box>
            <Stack spacing={1.2} sx={{ opacity: 0.85 }}>
              <Box component="a" href="https://wa.me/919535768554" target="_blank" rel="noopener">WhatsApp +91 95357 68554</Box>
              <Box component="a" href="https://instagram.com/greedy_adventures" target="_blank" rel="noopener">@greedy_adventures</Box>
              <Box component="a" href="mailto:anubhav.agwl@gmail.com">anubhav.agwl@gmail.com</Box>
              <Box component={Link} href="/contact">Enquiry form</Box>
            </Stack>
          </Grid>
        </Grid>
        <Box sx={{ mt: 8, pt: 3, borderTop: `1px solid rgba(255,255,255,0.08)`, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
          <Box sx={{ opacity: 0.5, fontSize: '0.85rem' }}>© {year} Greedy Adventures. All rights reserved.</Box>
          <Box className="hud" sx={{ color: color.slate }}>BUILT BY AVNI STUDIO</Box>
        </Box>
      </Container>
    </Box>
  );
}
