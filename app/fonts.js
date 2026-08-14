/* =============================================================================
 * TYPEFACES
 * =============================================================================
 * Loaded through next/font, which downloads them at build time and serves them
 * from our own domain. That removes the render-blocking request to Google's CDN
 * the site used to make, and removes the flash of fallback text on every load.
 *
 * All three are chosen for soft shapes — rounded bowls, open terminals, low
 * stroke contrast. The sharp grotesques (Inter, Instrument Sans) are crisper
 * but read cold, which is wrong for a brand selling a first skydive.
 *
 *   display — Plus Jakarta Sans, for headings. Soft geometric, warm at large
 *             sizes. Replaces Jost, which was the main reason the site read as
 *             a template.
 *   body    — DM Sans, for everything else. Rounder and friendlier than Inter
 *             while staying legible at 14px.
 *   serif   — Lora, used sparingly on editorial pages. A soft, rounded serif —
 *             the "classic" half of the brief. It must never appear in the UI.
 *
 * Each exposes a CSS variable, wired up in public/sass/abstracts/_variables.scss.
 * ========================================================================== */

import { Plus_Jakarta_Sans, DM_Sans, Lora } from "next/font/google";

export const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

export const body = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-body",
  display: "swap",
});

export const serif = Lora({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

/** Put on <html> so every variable is available everywhere. */
export const fontVariables = `${display.variable} ${body.variable} ${serif.variable}`;
