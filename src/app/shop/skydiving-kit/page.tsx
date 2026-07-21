import type { Metadata } from 'next';
import Scaffold from '@/components/ui/Scaffold';

export const metadata: Metadata = { title: 'Skydiving Kit' };

export default function KitPage() {
  return (
    <Scaffold
      eyebrow="CATALOGUE / SKYDIVING KIT"
      title="Everything from exit to landing."
      lead="A curated catalogue of skydiving equipment, organized by category — the ChutingStar reference, rebuilt for Greedy Adventures."
      blocks={[
        { hud: 'CONTAINERS', title: 'Rigs & Harnesses', body: 'Complete container systems and harness assemblies.' },
        { hud: 'CANOPIES', title: 'Main & Reserve Canopies', body: 'Mains, reserves and accessories for every wing loading.' },
        { hud: 'ALTIMETERS', title: 'Altimeters & AADs', body: 'Analog, digital and audible altimeters plus AAD units.' },
        { hud: 'HELMETS', title: 'Helmets', body: 'Full-face and open-face helmets with camera mounts.' },
        { hud: 'SUITS', title: 'Jumpsuits', body: 'Freefly, belly and camera suits in stock sizes.' },
        { hud: 'EXTRAS', title: 'Goggles & Gloves', body: 'The small kit that makes a big difference up there.' },
      ]}
      note="Catalogue data is markdown-driven for MVP. Checkout / payments and multi-currency pricing are future phases, not part of the MVP scope."
    />
  );
}
