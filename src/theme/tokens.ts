/**
 * Greedy Adventures — brand design tokens.
 * Single source of truth for color, type, spacing and motion.
 * Mirrors the vault note: "02 Architecture / Brand System".
 */

export const color = {
  // Signature — electric royal blue (client-specified #1a42f0) and its ramp.
  blue900: '#0b1f8f',
  blue700: '#1230c4',
  blue: '#1a42f0', // primary brand
  blue500: '#3f63f4',
  blue300: '#7c93ff',
  blue100: '#c7d2ff',

  // Sky-ink — the deep, high-altitude near-black the intro descends into.
  ink: '#060818',
  ink800: '#0a0e27',
  ink700: '#12173a',

  // Cool whites — the intro "white screen" and light surfaces.
  white: '#ffffff',
  paper: '#f7f9ff',
  mist: '#eaf0ff',

  // Adrenaline — a single warm accent, used sparingly (harness/safety strap).
  coral: '#ff5a3c',

  // Livery — the deep aircraft crimson from the client's reference art.
  // Used for illustration/3D accents (plane stripes, suit piping), not for UI.
  crimson: '#8e1c22',
  crimsonDark: '#6e1419',

  // Neutrals / text
  slate: '#5b6480',
  line: 'rgba(10, 14, 39, 0.10)',
} as const;

export const gradient = {
  // Soft airy sky from the reference art — near-white into a pale blue.
  sky: `linear-gradient(180deg, ${color.white} 0%, ${color.paper} 40%, ${color.mist} 72%, #d7e2ff 100%)`,
  // Deep brand gradient kept for CTA bands.
  brand: `linear-gradient(120deg, ${color.blue} 0%, ${color.blue700} 100%)`,
} as const;

export const font = {
  // Tall condensed editorial display (Druk-style) — headlines in caps.
  display: 'var(--font-display), "Big Shoulders", system-ui, sans-serif',
  body: 'var(--font-body), Manrope, system-ui, sans-serif',
  mono: 'var(--font-mono), "Space Mono", ui-monospace, monospace',
} as const;

export const radius = { sm: '6px', md: '12px', lg: '20px', pill: '999px' } as const;

export const motion = {
  ease: [0.22, 1, 0.36, 1] as [number, number, number, number], // expo-out
  fast: 0.35,
  base: 0.6,
  slow: 1.1,
} as const;
