'use client';

import { useEffect } from 'react';
import AOS from 'aos';

/** Initialises GoTrip's scroll-reveal animations (data-aos attributes). */
export default function AosInit() {
  useEffect(() => {
    AOS.init({
      duration: 700,
      once: true,
      easing: 'ease-out-quart',
      offset: 60,
      disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    });
  }, []);
  return null;
}
