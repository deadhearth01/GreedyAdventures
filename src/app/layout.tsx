import type { Metadata, Viewport } from 'next';
import { Jost } from 'next/font/google';

// GoTrip template stylesheet + its slider/scroll libs (imported verbatim).
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-creative';
import 'aos/dist/aos.css';
import '@/styles/gotrip.scss';
import './globals.css';

import AosInit from '@/components/providers/AosInit';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

// GoTrip's single type family. Exposed as --font-primary for CSS + tokens.
const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-primary',
  display: 'swap',
});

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
  themeColor: '#3554d1',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jost.variable}>
      <body>
        <AosInit />
        <a href="#main" className="skip-link">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
