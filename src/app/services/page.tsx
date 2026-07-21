import type { Metadata } from 'next';
import Scaffold from '@/components/ui/Scaffold';
import { IMG } from '@/lib/images';

export const metadata: Metadata = { title: 'Services' };

export default function ServicesPage() {
  return (
    <Scaffold
      eyebrow="WHAT WE OFFER / 03 PROGRAMS"
      title="Every way into the sky."
      lead="From a single tandem jump to a full USPA license or a group expedition — pick the path that matches your intent."
      heroImage={IMG.destNepal}
      blocks={[
        { hud: 'FROM 9,500 THB', title: 'Tandem Skydiving', body: 'Sea-view tandem jumps from 13,000 ft — ECO, Deluxe and VIP packages.', href: '/services/one-time-experience' },
        { hud: 'SEATS · WAITLIST', title: 'Group Adventures', body: 'Curated departures and adventure camps for crews and companies.', href: '/services/group' },
        { hud: 'USPA CERTIFIED', title: 'Learn Skydiving', body: 'AFF and A-License paths from first jump to licensed jumper.', href: '/services/learn-skydiving' },
      ]}
    />
  );
}
