import type { Metadata } from 'next';
import Scaffold from '@/components/ui/Scaffold';

export const metadata: Metadata = { title: 'Shop' };

export default function ShopPage() {
  return (
    <Scaffold
      eyebrow="GEAR STORE / SKYDIVING KIT"
      title="Gear up for the drop."
      lead="Rigs, canopies, altimeters, helmets and jumpsuits — the kit serious jumpers actually buy. Inspired by the ChutingStar model."
      blocks={[
        { hud: 'IN STOCK', title: 'Skydiving Kit', body: 'Browse rigs, canopies, altimeters, helmets and jumpsuits.', href: '/shop/skydiving-kit' },
      ]}
      note="The shop starts as a curated catalogue. Currency conversion is a planned feature so international jumpers see local pricing."
    />
  );
}
