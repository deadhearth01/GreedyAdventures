'use client';

import Image from 'next/image';
import { Box, Container, Button, Stack } from '@mui/material';
import { color, font } from '@/theme/tokens';
import { IMG } from '@/lib/images';
import Intro from '@/components/intro/Intro';
import Reveal from '@/components/ui/Reveal';
import AltitudeMeter from '@/components/home/AltitudeMeter';
import TrustBar from '@/components/home/TrustBar';
import WhySection from '@/components/home/WhySection';
import JumpTimeline from '@/components/home/JumpTimeline';
import ChooseAdventure from '@/components/home/ChooseAdventure';
import Destinations from '@/components/home/Destinations';
import Pricing from '@/components/home/Pricing';
import LearnRoadmap from '@/components/home/LearnRoadmap';
import Safety from '@/components/home/Safety';
import Equipment from '@/components/home/Equipment';
import Gallery from '@/components/home/Gallery';
import Community from '@/components/home/Community';
import Stories from '@/components/home/Stories';
import Faq from '@/components/home/Faq';
import FinalCta from '@/components/home/FinalCta';

/**
 * Home — a story-driven journey: Dream → Trust → Why → The Jump → Choose →
 * Destinations → Pricing → Learn → Safety → Equipment → Gallery → Community →
 * Stories → FAQ → Book. Structure per client brief.
 */
export default function Home() {
  return (
    <>
      <Intro />
      <AltitudeMeter />

      {/* 1 · HERO — sell the emotion first */}
      <Box component="section" aria-label="Introduction" sx={{ position: 'relative', minHeight: '100svh', display: 'flex', alignItems: 'center', overflow: 'hidden', background: color.ink }}>
        <Image src={IMG.hero} alt="Tandem skydiver grinning in freefall over the sea" fill priority sizes="100vw" style={{ objectFit: 'cover', objectPosition: '68% 28%' }} />
        <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(100deg, rgba(6,8,24,0.78) 0%, rgba(6,8,24,0.4) 48%, rgba(6,8,24,0.05) 80%)' }} />
        <Box sx={{ position: 'absolute', inset: 0, background: `linear-gradient(180deg, rgba(6,8,24,0.3) 0%, transparent 25%, transparent 78%, ${color.paper} 100%)` }} />

        <Container sx={{ position: 'relative', pt: { xs: 13, md: 8 }, pb: { xs: 20, md: 22 } }}>
          <Reveal>
            <Box sx={{ fontFamily: font.mono, letterSpacing: '0.22em', fontSize: { xs: 11, md: 13 }, color: color.blue100, mb: 3 }}>
              SKYDIVE · PACK · REPEAT — INDIA&rsquo;S MOST TRUSTED
            </Box>
          </Reveal>
          <Reveal delay={0.08}>
            <Box component="h1" className="ga-display" sx={{ fontSize: { xs: '3.4rem', sm: '5.5rem', md: '8rem' }, lineHeight: 0.86, m: 0, color: color.white, maxWidth: 1050 }}>
              Gravity isn&rsquo;t the limit.
              <Box component="span" sx={{ display: 'block', color: 'transparent', WebkitTextStroke: `2px ${color.white}` }}>
                It&rsquo;s the beginning.
              </Box>
            </Box>
          </Reveal>
          <Reveal delay={0.16}>
            <Box sx={{ mt: 3.5, maxWidth: 500, fontSize: { xs: '1.08rem', md: '1.22rem' }, color: 'rgba(255,255,255,0.9)', fontWeight: 500 }}>
              Your greatest story begins at 13,000&nbsp;feet. Tandem jumps, USPA courses and
              group adventures — guided by India&rsquo;s most trusted skydiver.
            </Box>
          </Reveal>
          <Reveal delay={0.24}>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 5 }}>
              <Button component="a" href="https://wa.me/919535768554" target="_blank" rel="noopener" variant="contained" size="large">
                Book a Jump
              </Button>
              <Button component="a" href="/services/learn-skydiving" variant="outlined" size="large" sx={{ borderColor: 'rgba(255,255,255,0.7)', color: color.white, '&:hover': { borderColor: color.white, background: 'rgba(255,255,255,0.1)' } }}>
                Learn to Skydive
              </Button>
            </Stack>
          </Reveal>
        </Container>

        <Box aria-hidden sx={{ position: 'absolute', bottom: 20, left: 0, right: 0, textAlign: 'center', fontFamily: font.mono, fontSize: 11, letterSpacing: '0.2em', color: color.slate }}>
          SCROLL TO DESCEND ↓
        </Box>
      </Box>

      <TrustBar />
      <WhySection />
      <JumpTimeline />
      <ChooseAdventure />
      <Destinations />
      <Pricing />
      <LearnRoadmap />
      <Safety />
      <Equipment />
      <Gallery />
      <Community />
      <Stories />
      <Faq />
      <FinalCta />
    </>
  );
}
