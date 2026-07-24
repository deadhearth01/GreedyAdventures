/**
 * Greedy Adventures — design tokens, now mirrored EXACTLY from the GoTrip
 * travel template (docs/…/gotrip). Light theme, Jost type, 4px corners,
 * icomoon icons. This is the single source of truth for the reskin.
 *
 * Gotrip SCSS origin: public/sass/abstracts/_variables.scss
 */

export const color = {
  white: '#ffffff',
  black: '#000000',
  border: '#dddddd',

  // Dark navy ramp — headings / dark surfaces (gotrip dark-1..4)
  dark: '#051036', // dark-1 — primary text
  dark2: '#0d2857',
  dark3: '#13357b',
  dark4: '#163c8c',

  // Muted body text + light surfaces
  lightText: '#697488', // light-1 — body copy
  light2: '#f5f5f5', // light-2 — section fill
  light3: '#fbfcff', // light-3 — page paper

  // Primary blue + tint (gotrip blue-1 / blue-2)
  blue: '#3554d1',
  blueTint: '#e5f0fd',

  // Accents
  yellow: '#f8d448', // yellow-1
  yellowBright: '#ffc700', // yellow-3
  yellowSoft: '#fff8dd', // yellow-4
  green: '#008009',
  greenSoft: '#ebfcea',
  red: '#f1416c',
  redSoft: '#fff5f8',
  brown: '#923e01',
  purple: '#7e53f9',

  // Convenience aliases so older references keep compiling
  ink: '#051036',
  ink800: '#051036',
  ink700: '#0d2857',
  paper: '#ffffff',
  mist: '#e5f0fd',
  slate: '#697488',
  blue900: '#051036',
  blue700: '#13357b',
  blue500: '#3554d1',
  blue300: '#7c93ff',
  blue100: '#e5f0fd',
  coral: '#f1416c',
  crimson: '#923e01',
  crimsonDark: '#6e1419',
  line: '#dddddd',
} as const;

export const gradient = {
  // Light airy sky — page fills stay bright per gotrip.
  sky: `linear-gradient(180deg, ${color.white} 0%, ${color.light3} 100%)`,
  // Brand band for CTAs.
  brand: `linear-gradient(120deg, ${color.blue} 0%, ${color.dark3} 100%)`,
} as const;

export const font = {
  // Gotrip uses a single geometric sans — Jost — everywhere.
  display: 'var(--font-primary), "Jost", system-ui, sans-serif',
  body: 'var(--font-primary), "Jost", system-ui, sans-serif',
  mono: 'var(--font-primary), "Jost", system-ui, sans-serif',
} as const;

// Gotrip corners are a flat 4px on buttons, cards and images.
export const radius = { sm: '4px', md: '4px', lg: '8px', pill: '999px' } as const;

export const motion = {
  // easeOutQuart — gotrip's signature easing.
  ease: [0.25, 1, 0.5, 1] as [number, number, number, number],
  fast: 0.3,
  base: 0.5,
  slow: 0.8,
} as const;
