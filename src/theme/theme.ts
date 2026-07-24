'use client';

import { createTheme } from '@mui/material/styles';
import { color, font } from './tokens';

/**
 * MUI theme mirrored to the GoTrip template: light surfaces, Jost type,
 * navy #051036 text, blue #3554d1 primary, flat 4px corners, fill-on-hover
 * buttons (padding 14×30 / 19×30, weight 500, 15px).
 */
const theme = createTheme({
  cssVariables: true,
  palette: {
    mode: 'light',
    primary: { main: color.blue, dark: color.dark3, light: color.blue300, contrastText: color.white },
    secondary: { main: color.yellowBright, contrastText: color.dark },
    background: { default: color.white, paper: color.white },
    text: { primary: color.dark, secondary: color.lightText },
    divider: color.border,
  },
  shape: { borderRadius: 4 },
  typography: {
    fontFamily: font.body,
    // Gotrip headings: Jost, weight 600, line-height 1.45 (tightened for display).
    h1: { fontFamily: font.display, fontWeight: 600, lineHeight: 1.1, letterSpacing: '-0.01em' },
    h2: { fontFamily: font.display, fontWeight: 600, lineHeight: 1.2 },
    h3: { fontFamily: font.display, fontWeight: 600, lineHeight: 1.25 },
    h4: { fontFamily: font.display, fontWeight: 600, lineHeight: 1.3 },
    h5: { fontFamily: font.display, fontWeight: 600 },
    h6: { fontFamily: font.display, fontWeight: 600 },
    button: { fontWeight: 500, letterSpacing: 0, textTransform: 'none' },
    overline: { fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase' },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 4,
          fontSize: 15,
          fontWeight: 500,
          lineHeight: 1.2,
          textTransform: 'none',
          padding: '14px 30px',
          transition: 'all 0.3s cubic-bezier(0.25,1,0.5,1)',
        },
        sizeLarge: { padding: '19px 30px' },
        outlined: { borderWidth: 1, '&:hover': { borderWidth: 1 } },
      },
      variants: [
        {
          props: { variant: 'contained', color: 'primary' },
          style: { background: color.blue, color: color.white, '&:hover': { background: color.dark3 } },
        },
      ],
    },
    MuiAppBar: {
      defaultProps: { elevation: 0, color: 'transparent' },
    },
    MuiContainer: {
      defaultProps: { maxWidth: 'xl' },
    },
    MuiPaper: {
      styleOverrides: { rounded: { borderRadius: 4 } },
    },
  },
});

export default theme;
