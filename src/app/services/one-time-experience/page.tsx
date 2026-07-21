import type { Metadata } from 'next';
import Scaffold from '@/components/ui/Scaffold';
import { IMG } from '@/lib/images';

export const metadata: Metadata = { title: 'Tandem Skydiving' };

export default function OneTimePage() {
  return (
    <Scaffold
      eyebrow="TANDEM SKYDIVING / SEA VIEW · THAILAND"
      title="Your first 60 seconds of sky."
      lead="No experience needed. Strap in with a certified tandem master, take a 15-minute sightseeing flight to 13,000 ft, and freefall over the coastline."
      heroImage={IMG.advExperience}
      blocks={[
        { hud: 'ECO · 9,500 THB', title: 'ECO Package', body: '13,000 ft jump, 15-minute scenic flight, 60-second freefall and your jump certificate.' },
        { hud: 'DELUXE · 12,500 THB', title: 'Deluxe Package', body: 'Everything in ECO plus handycam video of your jump, filmed by your instructor.' },
        { hud: 'VIP · 14,000 THB', title: 'VIP Package', body: 'A dedicated camera flyer, professionally edited video and a full photo set.' },
      ]}
      note="Booking runs through WhatsApp today — message us and we confirm your slot, date and pickup details within the hour."
    />
  );
}
