import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/big-shoulders';
import '@fontsource-variable/manrope';
import '@fontsource/space-mono/400.css';
import '@fontsource/space-mono/700.css';
import './globals.css';

import ThemeRegistry from '@/theme/ThemeRegistry';
import SmoothScroll from '@/components/providers/SmoothScroll';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: {
    default: 'Greedy Adventures — Skydiving & Extreme Experiences',
    template: '%s · Greedy Adventures',
  },
  description:
    'Premium skydiving experiences, certification courses, and group adventures. Jump first, question gravity later.',
  metadataBase: new URL('https://greedyadventures.com'),
};

export const viewport: Viewport = {
  themeColor: '#1a42f0',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeRegistry>
          <a href="#main" className="skip-link">Skip to content</a>
          <SmoothScroll />
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </ThemeRegistry>
      </body>
    </html>
  );
}
