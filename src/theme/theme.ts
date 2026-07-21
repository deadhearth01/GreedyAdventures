'use client';

import { createTheme } from '@mui/material/styles';
import { color, font, radius } from './tokens';

/**
 * MUI theme hard-tuned to the Greedy Adventures brand so components never read
 * as stock Material UI. Buttons are square-ish, weighty, uppercase-tracked.
 */
const theme = createTheme({
  cssVariables: true,
  palette: {
    mode: 'light',
    primary: { main: color.blue, dark: color.blue700, light: color.blue500, contrastText: color.white },
    secondary: { main: color.coral, contrastText: color.white },
    background: { default: color.paper, paper: color.white },
    text: { primary: color.ink800, secondary: color.slate },
    divider: color.line,
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: font.body,
    // Big Shoulders is a tall condensed display face — uppercase, tracked open.
    h1: { fontFamily: font.display, fontWeight: 800, letterSpacing: '0.01em', lineHeight: 0.92, textTransform: 'uppercase' },
    h2: { fontFamily: font.display, fontWeight: 800, letterSpacing: '0.01em', lineHeight: 0.95, textTransform: 'uppercase' },
    h3: { fontFamily: font.display, fontWeight: 700, letterSpacing: '0.015em', textTransform: 'uppercase' },
    h4: { fontFamily: font.display, fontWeight: 700, letterSpacing: '0.015em', textTransform: 'uppercase' },
    h5: { fontFamily: font.display, fontWeight: 700, textTransform: 'uppercase' },
    h6: { fontFamily: font.display, fontWeight: 700, textTransform: 'uppercase' },
    button: { fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase' },
    overline: { fontFamily: font.mono, letterSpacing: '0.18em', fontWeight: 400 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: radius.pill, paddingInline: '1.6rem', paddingBlock: '0.75rem' },
        outlined: { borderWidth: 2, '&:hover': { borderWidth: 2 } },
      },
      variants: [
        {
          props: { variant: 'contained', color: 'primary' },
          style: { background: color.blue, '&:hover': { background: color.blue700 } },
        },
      ],
    },
    MuiAppBar: {
      defaultProps: { elevation: 0, color: 'transparent' },
    },
    MuiContainer: {
      defaultProps: { maxWidth: 'lg' },
    },
  },
});

export default theme;
