'use client';

import { Box, Container, Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import { color, font } from '@/theme/tokens';
import Reveal from '@/components/ui/Reveal';
import SectionHead from './SectionHead';

const FAQS = [
  { q: 'Is skydiving safe?', a: 'Every tandem uses USPA-standard gear with a reserve parachute and an Automatic Activation Device, flown by an instructor with 600+ jumps. It’s an extreme sport, but it’s a rigorously managed one — and our record is 100%.' },
  { q: 'What’s the minimum age?', a: 'Tandem jumpers are typically 18+. Under-18s need a parent or guardian’s consent where the drop zone allows it — ask us and we’ll confirm for your location.' },
  { q: 'Is there a weight limit?', a: 'Most tandems have a limit around 100 kg, subject to height-to-weight ratio and the drop zone’s rules. Tell us your details and we’ll confirm before you book.' },
  { q: 'What if the weather is bad?', a: 'Skydiving is weather-dependent — wind, cloud and rain can delay jumps. If we can’t fly safely, we reschedule you at no extra cost. Safety always wins over schedule.' },
  { q: 'Do I need experience?', a: 'None at all for a tandem. You get a full briefing, you’re harnessed to a licensed instructor, and they handle everything technical. You just enjoy the sky.' },
  { q: 'How do I book?', a: 'Message us on WhatsApp. We’ll confirm your date, package and any details, and answer every question before you commit.' },
];

/** FAQ — the questions everyone asks, as an accessible accordion. */
export default function Faq() {
  return (
    <Box id="faq" sx={{ background: color.paper, py: { xs: 8, md: 14 } }}>
      <Container maxWidth="md">
        <SectionHead eyebrow="FAQ / BEFORE YOU JUMP" align="center" title="Everything you’re wondering." />
        <Reveal>
          <Box>
            {FAQS.map((f) => (
              <Accordion
                key={f.q}
                disableGutters
                elevation={0}
                sx={{
                  background: 'transparent',
                  borderBottom: `1px solid ${color.line}`,
                  '&:before': { display: 'none' },
                }}
              >
                <AccordionSummary
                  expandIcon={<Box aria-hidden="true" sx={{ fontSize: 22, color: color.blue, lineHeight: 1 }}>+</Box>}
                  sx={{ px: 0, py: 1, '& .MuiAccordionSummary-content': { my: 1.5 } }}
                >
                  <Box sx={{ fontFamily: font.display, fontWeight: 700, textTransform: 'uppercase', fontSize: { xs: '1.1rem', md: '1.35rem' }, color: color.ink800 }}>
                    {f.q}
                  </Box>
                </AccordionSummary>
                <AccordionDetails sx={{ px: 0, pb: 2.5 }}>
                  <Box sx={{ color: color.slate, fontSize: '1rem', maxWidth: 640 }}>{f.a}</Box>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
        </Reveal>
      </Container>
    </Box>
  );
}
