'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  Container,
  IconButton,
  Drawer,
  Stack,
  Divider,
  Grid,
} from '@mui/material';
import { NAV } from '@/lib/nav';
import { color, font } from '@/theme/tokens';
import MegaMediaPanel from './MegaMediaPanel';

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [openMega, setOpenMega] = React.useState<string | null>(null);
  const [drawer, setDrawer] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const onDarkHero = pathname === '/';
  const solid = scrolled || openMega !== null || !onDarkHero;
  const chrome = solid ? color.ink : color.white;

  return (
    <AppBar
      component="header"
      position="fixed"
      sx={{
        transition: 'background .35s ease, border-color .35s ease, color .35s ease',
        background: solid ? 'rgba(255,255,255,0.86)' : 'transparent',
        backdropFilter: solid ? 'saturate(180%) blur(14px)' : 'none',
        borderBottom: solid ? `1px solid ${color.line}` : '1px solid transparent',
        color: chrome,
      }}
      onMouseLeave={() => setOpenMega(null)}
    >
      <Container>
        <Toolbar disableGutters sx={{ minHeight: { xs: 64, md: 78 }, gap: 2 }}>
          {/* Wordmark */}
          <Box component={Link} href="/" aria-label="Greedy Adventures — home" sx={{ mr: 4, display: 'block', lineHeight: 1 }}>
            <Box sx={{ fontFamily: font.display, fontWeight: 800, fontSize: '1.5rem', letterSpacing: '0.06em', textTransform: 'uppercase' }} translate="no">
              Greedy
            </Box>
            <Box sx={{ fontFamily: font.display, fontWeight: 600, fontSize: '0.78rem', letterSpacing: '0.42em', textTransform: 'uppercase', color: solid ? color.blue : color.blue100 }} translate="no">
              Adventures
            </Box>
          </Box>

          {/* Desktop nav */}
          <Stack component="nav" aria-label="Primary" direction="row" spacing={0.5} sx={{ display: { xs: 'none', lg: 'flex' }, flex: 1 }}>
            {NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <Box key={item.label} onMouseEnter={() => setOpenMega(item.links ? item.label : null)}>
                  <Button
                    component={Link}
                    href={item.href}
                    disableRipple
                    aria-expanded={item.links ? openMega === item.label : undefined}
                    sx={{
                      color: 'inherit',
                      textTransform: 'none',
                      fontWeight: 600,
                      letterSpacing: 0,
                      fontSize: '0.95rem',
                      whiteSpace: 'nowrap',
                      borderRadius: 0,
                      opacity: active ? 1 : 0.85,
                      borderBottom: active ? `2px solid ${color.blue}` : '2px solid transparent',
                      '&:hover': { opacity: 1, background: 'transparent' },
                    }}
                  >
                    {item.label}
                  </Button>
                </Box>
              );
            })}
          </Stack>

          <Button
            component="a"
            href="https://wa.me/919535768554"
            target="_blank"
            rel="noopener"
            variant="contained"
            sx={{ display: { xs: 'none', lg: 'inline-flex' }, ml: 'auto' }}
          >
            Book Jump
          </Button>

          <IconButton
            aria-label="Open menu"
            aria-expanded={drawer}
            onClick={() => setDrawer(true)}
            sx={{ display: { xs: 'inline-flex', lg: 'none' }, ml: 'auto', color: 'inherit' }}
          >
            <Box aria-hidden sx={{ width: 22 }}>
              <Box sx={{ height: 2, background: 'currentColor', mb: '5px' }} />
              <Box sx={{ height: 2, background: 'currentColor', mb: '5px' }} />
              <Box sx={{ height: 2, background: 'currentColor' }} />
            </Box>
          </IconButton>
        </Toolbar>
      </Container>

      {/* Mega menus */}
      {NAV.filter((n) => n.links).map((item) => {
        const open = openMega === item.label;
        return (
          <Box
            key={item.label}
            onMouseEnter={() => setOpenMega(item.label)}
            sx={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              background: color.white,
              color: color.ink,
              borderBottom: `1px solid ${color.line}`,
              boxShadow: open ? '0 30px 60px -30px rgba(10,14,39,0.35)' : 'none',
              overflow: 'hidden',
              maxHeight: open ? 380 : 0,
              opacity: open ? 1 : 0,
              transition: 'max-height .4s cubic-bezier(.22,1,.36,1), opacity .3s ease, box-shadow .3s ease',
              pointerEvents: open ? 'auto' : 'none',
            }}
          >
            <Container sx={{ py: 4 }}>
              <Grid container spacing={4} sx={{ alignItems: 'stretch' }}>
                <Grid size={{ xs: 12, md: 7 }}>
                  <Box className="hud" sx={{ color: color.slate, mb: 2.5 }}>
                    {item.label} / {String(item.links!.length).padStart(2, '0')} OPTIONS
                  </Box>
                  <Stack spacing={0.5}>
                    {item.links!.map((l) => (
                      <Box
                        key={l.label}
                        component={Link}
                        href={l.href}
                        onClick={() => setOpenMega(null)}
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          py: 1.5,
                          px: 2,
                          mx: -2,
                          borderRadius: 2,
                          fontFamily: font.display,
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          fontSize: '1.35rem',
                          color: color.ink800,
                          transition: 'background .2s, color .2s, padding .2s',
                          '&:hover': { background: color.paper, color: color.blue, pl: 3 },
                        }}
                      >
                        {l.label}
                        <Box aria-hidden sx={{ color: color.blue }}>→</Box>
                      </Box>
                    ))}
                  </Stack>
                </Grid>
                <Grid size={{ xs: 12, md: 5 }}>
                  {item.media && <MegaMediaPanel media={item.media} active={open} />}
                </Grid>
              </Grid>
            </Container>
          </Box>
        );
      })}

      {/* Mobile drawer */}
      <Drawer anchor="right" open={drawer} onClose={() => setDrawer(false)} slotProps={{ paper: { sx: { width: 320 } } }}>
        <Box sx={{ p: 3 }} role="navigation" aria-label="Mobile">
          <Box className="hud" sx={{ color: color.slate, mb: 2 }}>MENU</Box>
          <Stack spacing={0.5}>
            {NAV.map((item) => (
              <React.Fragment key={item.label}>
                <Box
                  component={Link}
                  href={item.href}
                  onClick={() => setDrawer(false)}
                  sx={{ py: 1.25, fontFamily: font.display, fontWeight: 800, textTransform: 'uppercase', fontSize: '1.25rem' }}
                >
                  {item.label}
                </Box>
                {item.links && (
                  <Stack sx={{ pl: 2, pb: 1 }} spacing={0.5}>
                    {item.links.map((l) => (
                      <Box key={l.label + l.href} component={Link} href={l.href} onClick={() => setDrawer(false)} sx={{ py: 0.5, color: color.slate, fontSize: '0.95rem' }}>
                        {l.label}
                      </Box>
                    ))}
                  </Stack>
                )}
              </React.Fragment>
            ))}
          </Stack>
          <Divider sx={{ my: 2 }} />
          <Button component="a" href="https://wa.me/919535768554" target="_blank" rel="noopener" variant="contained" fullWidth onClick={() => setDrawer(false)}>
            Book Jump
          </Button>
        </Box>
      </Drawer>
    </AppBar>
  );
}
