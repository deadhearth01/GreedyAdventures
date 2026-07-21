'use client';

import { useState } from 'react';
import { Box, Container, Grid, TextField, MenuItem, Button, Stack } from '@mui/material';
import { color, font } from '@/theme/tokens';
import PageHero from '@/components/ui/PageHero';
import Reveal from '@/components/ui/Reveal';

// Greedy Adventures WhatsApp (from greedyadventures.com).
const WHATSAPP_NUMBER = '919535768554';

const INTERESTS = ['Tandem / One-time experience', 'Learn to skydive (Course)', 'Group adventure', 'Skydiving kit', 'Something else'];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', interest: INTERESTS[0], date: '', people: '', message: '' });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const toWhatsApp = () => {
    const msg =
      `Hi Greedy Adventures, I am interested in ${form.interest}. ` +
      `My name is ${form.name || '[name]'}. ` +
      `Preferred date: ${form.date || '[date]'}. ` +
      `Number of people: ${form.people || '[count]'}. ` +
      (form.message ? `${form.message}. ` : '') +
      `Please share details.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <>
      <PageHero
        eyebrow="CONTACT / JUMP RUN OPEN"
        title="Talk to a jumpmaster."
        lead="Tell us what you want to jump into. We reply on WhatsApp, usually within the hour."
      />
      <Box sx={{ py: { xs: 8, md: 12 }, background: color.paper }}>
        <Container>
          <Grid container spacing={6}>
            <Grid size={{ xs: 12, md: 7 }}>
              <Reveal>
                <Stack spacing={2.5} component="form" onSubmit={(e) => { e.preventDefault(); toWhatsApp(); }}>
                  <TextField label="Name" value={form.name} onChange={set('name')} required fullWidth />
                  <TextField label="Phone / WhatsApp" value={form.phone} onChange={set('phone')} required fullWidth />
                  <TextField label="I'm interested in" value={form.interest} onChange={set('interest')} select fullWidth>
                    {INTERESTS.map((i) => <MenuItem key={i} value={i}>{i}</MenuItem>)}
                  </TextField>
                  <Grid container spacing={2}>
                    <Grid size={6}><TextField label="Preferred date" type="date" value={form.date} onChange={set('date')} fullWidth slotProps={{ inputLabel: { shrink: true } }} /></Grid>
                    <Grid size={6}><TextField label="People" type="number" value={form.people} onChange={set('people')} fullWidth /></Grid>
                  </Grid>
                  <TextField label="Message" value={form.message} onChange={set('message')} multiline rows={3} fullWidth />
                  <Button type="submit" variant="contained" size="large">Send on WhatsApp</Button>
                </Stack>
              </Reveal>
            </Grid>
            <Grid size={{ xs: 12, md: 5 }}>
              <Reveal delay={0.1}>
                <Box sx={{ p: 4, borderRadius: 3, background: color.ink, color: color.mist, height: '100%' }}>
                  <Box className="hud" sx={{ color: color.blue300, mb: 2 }}>DIRECT LINES</Box>
                  <Stack spacing={2.5}>
                    <Box>
                      <Box sx={{ fontFamily: font.display, fontWeight: 700, fontSize: '1.1rem', textTransform: 'uppercase' }}>WhatsApp</Box>
                      <Box sx={{ opacity: 0.75 }}>+91 95357 68554 — fastest reply.</Box>
                    </Box>
                    <Box>
                      <Box sx={{ fontFamily: font.display, fontWeight: 700, fontSize: '1.1rem', textTransform: 'uppercase' }}>Email</Box>
                      <Box sx={{ opacity: 0.75 }}>anubhav.agwl@gmail.com</Box>
                    </Box>
                    <Box>
                      <Box sx={{ fontFamily: font.display, fontWeight: 700, fontSize: '1.1rem', textTransform: 'uppercase' }}>Instagram</Box>
                      <Box sx={{ opacity: 0.75 }}>@greedy_adventures — 100K followers</Box>
                    </Box>
                  </Stack>
                </Box>
              </Reveal>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  );
}
