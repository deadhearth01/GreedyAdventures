import type { Metadata } from 'next';
import Scaffold from '@/components/ui/Scaffold';
import { IMG } from '@/lib/images';

export const metadata: Metadata = { title: 'Group Adventures' };

export default function GroupPage() {
  return (
    <Scaffold
      eyebrow="GROUP ADVENTURES / WAITLIST"
      title="Bring the whole crew."
      lead="Curated departures, adventure camps and multi-day experiences for friends, teams and companies. Coming soon — join the waitlist."
      heroImage={IMG.destThailand}
      blocks={[
        { hud: 'CAMPS', title: 'Adventure Camps', body: 'Multi-day skydiving camps with coaching, community and downtime.' },
        { hud: 'CORPORATE', title: 'Team Departures', body: 'Private group jumps and offsites built around your team.' },
        { hud: 'CUSTOM', title: 'Build Your Trip', body: 'Tell us the crew size and dates — we plan the rest.' },
      ]}
      note="Group availability, dates, seats and pricing are never faked. Until real departures are live, this page runs as a waitlist / enquiry flow."
    />
  );
}
