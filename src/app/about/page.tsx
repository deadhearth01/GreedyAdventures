import type { Metadata } from 'next';
import Scaffold from '@/components/ui/Scaffold';

export const metadata: Metadata = { title: 'About Us' };

export default function AboutPage() {
  return (
    <Scaffold
      eyebrow="WHO WE ARE / GREEDY ADVENTURES"
      title="We chase altitude for a living."
      lead="Greedy Adventures is an extreme-adventure brand built by jumpers, for people who want the sky — safely, seriously, and without the sales pitch."
      image="/img/plane-side.png"
      imageAlt="The Greedy Adventures jump plane — white with crimson livery, jump door open"
      blocks={[
        { hud: 'MISSION', title: 'Thrill, engineered', body: 'We balance adrenaline with rigorous safety standards so first-timers and licensed jumpers both trust the experience.' },
        { hud: 'STANDARDS', title: 'Certified operators', body: 'We only work with vetted dropzones, USPA-aligned instructors and maintained equipment.' },
        { hud: 'HORIZON', title: 'Beyond skydiving', body: 'Skydiving is first. Scuba, bungee, paragliding, expeditions and more follow as the brand expands.' },
      ]}
    />
  );
}
