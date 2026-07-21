'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Box, Container, Grid, Button } from '@mui/material';
import { color, font } from '@/theme/tokens';
import PageHero from './PageHero';
import Reveal from './Reveal';

export type Block = { hud: string; title: string; body: string; href?: string };

/**
 * Branded page scaffold used across inner pages while their full content is
 * built out milestone by milestone. Presentable, not blank.
 */
export default function Scaffold({
  eyebrow,
  title,
  lead,
  blocks = [],
  note,
  image,
  imageAlt,
  heroImage,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  blocks?: Block[];
  note?: string;
  image?: string;
  imageAlt?: string;
  heroImage?: string;
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} lead={lead} image={heroImage} />
      <Box sx={{ py: { xs: 8, md: 12 }, background: color.paper }}>
        <Container>
          {image && (
            <Reveal sx={{ mb: 6 }}>
              <Box sx={{ borderRadius: 4, overflow: 'hidden', border: `1px solid ${color.line}`, background: color.white, boxShadow: '0 40px 80px -50px rgba(10,14,39,0.3)' }}>
                <Image src={image} alt={imageAlt ?? title} width={1536} height={1024} style={{ width: '100%', height: 'auto', display: 'block' }} />
              </Box>
            </Reveal>
          )}
          {blocks.length > 0 && (
            <Grid container spacing={3}>
              {blocks.map((b, i) => (
                <Grid key={b.title} size={{ xs: 12, md: 6, lg: 4 }}>
                  <Reveal delay={i * 0.05}>
                    <Box
                      component={b.href ? Link : 'div'}
                      href={b.href as string}
                      sx={{
                        display: 'block',
                        height: '100%',
                        p: 3.5,
                        borderRadius: 3,
                        background: color.white,
                        border: `1px solid ${color.line}`,
                        transition: 'transform .3s cubic-bezier(.22,1,.36,1), border-color .3s ease',
                        ...(b.href && { '&:hover': { transform: 'translateY(-6px)', borderColor: color.blue } }),
                      }}
                    >
                      <Box className="hud" sx={{ color: color.blue, mb: 2 }}>{b.hud}</Box>
                      <Box sx={{ fontFamily: font.display, fontWeight: 700, fontSize: '1.35rem', mb: 1 }}>{b.title}</Box>
                      <Box sx={{ color: color.slate, fontSize: '0.98rem' }}>{b.body}</Box>
                      {b.href && <Box sx={{ color: color.blue, fontWeight: 700, mt: 2, fontSize: '0.9rem' }}>Explore →</Box>}
                    </Box>
                  </Reveal>
                </Grid>
              ))}
            </Grid>
          )}

          <Reveal sx={{ mt: blocks.length ? 8 : 0 }}>
            <Box sx={{ p: { xs: 3, md: 5 }, borderRadius: 3, border: `1px dashed ${color.blue}`, background: color.mist }}>
              <Box className="hud" sx={{ color: color.blue, mb: 1 }}>BUILD STATUS · SCAFFOLD</Box>
              <Box sx={{ color: color.ink800, fontSize: '1rem', maxWidth: 720 }}>
                {note ??
                  'This page is scaffolded with brand structure and ready for content. Copy, media (via CDN) and product data land here as development progresses.'}
              </Box>
              <Button component={Link} href="/contact" variant="contained" sx={{ mt: 3 }}>
                Enquire on WhatsApp
              </Button>
            </Box>
          </Reveal>
        </Container>
      </Box>
    </>
  );
}
