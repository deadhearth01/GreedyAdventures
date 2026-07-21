'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Box, Container, Grid } from '@mui/material';
import { color, font } from '@/theme/tokens';
import { IMG } from '@/lib/images';
import Reveal from '@/components/ui/Reveal';
import SectionHead from './SectionHead';

const CARDS = [
  { img: IMG.advExperience, k: 'Experience', d: 'Tandem & first-jump experiences from 13,000 ft. No experience needed.', href: '/services/one-time-experience', hud: 'FROM 9,500 THB' },
  { img: IMG.advLearn, k: 'Learn', d: 'AFF & USPA A-License. Go from passenger to licensed jumper.', href: '/services/learn-skydiving', hud: 'USPA CERTIFIED' },
  { img: IMG.advPrivate, k: 'Private', d: 'Groups, corporate departures & custom adventure camps.', href: '/services/group', hud: 'BY REQUEST' },
];

/** Choose Your Adventure — three tall, cinematic cards. */
export default function ChooseAdventure() {
  return (
    <Box sx={{ background: color.white, py: { xs: 8, md: 14 } }}>
      <Container>
        <SectionHead eyebrow="CHOOSE YOUR ADVENTURE / 03 PATHS" title="Three ways to meet the sky." />
        <Grid container spacing={3}>
          {CARDS.map((c, i) => (
            <Grid key={c.k} size={{ xs: 12, md: 4 }}>
              <Reveal delay={i * 0.08}>
                <Box
                  component={Link}
                  href={c.href}
                  sx={{
                    position: 'relative',
                    display: 'block',
                    aspectRatio: '3 / 4',
                    borderRadius: 4,
                    overflow: 'hidden',
                    color: color.white,
                    '&:hover .ga-adv-img': { transform: 'scale(1.07)' },
                    '&:hover .ga-adv-cta': { gap: '14px' },
                  }}
                >
                  <Image src={c.img} alt={`${c.k} — Greedy Adventures skydiving`} fill sizes="(max-width: 900px) 100vw, 33vw" className="ga-adv-img" style={{ objectFit: 'cover', transition: 'transform .6s cubic-bezier(.22,1,.36,1)' }} />
                  <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(6,8,24,0.15) 0%, rgba(6,8,24,0.15) 40%, rgba(6,8,24,0.85) 100%)' }} />
                  <Box sx={{ position: 'absolute', inset: 0, p: { xs: 3, md: 4 }, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                    <Box className="hud" sx={{ color: color.blue300, mb: 1.5 }}>{c.hud}</Box>
                    <Box sx={{ fontFamily: font.display, fontWeight: 800, textTransform: 'uppercase', fontSize: { xs: '2.4rem', md: '2.8rem' }, lineHeight: 0.95 }}>
                      {c.k}
                    </Box>
                    <Box sx={{ fontSize: '0.98rem', color: 'rgba(255,255,255,0.85)', mt: 1, maxWidth: 300 }}>{c.d}</Box>
                    <Box className="ga-adv-cta" sx={{ display: 'inline-flex', alignItems: 'center', gap: '8px', mt: 2.5, fontFamily: font.mono, fontSize: 13, letterSpacing: '0.1em', textTransform: 'uppercase', transition: 'gap .3s ease' }}>
                      Explore <span aria-hidden>→</span>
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
