import type { Metadata } from 'next';
import Scaffold from '@/components/ui/Scaffold';

export const metadata: Metadata = { title: 'Blog' };

export default function BlogPage() {
  return (
    <Scaffold
      eyebrow="RESOURCES / FIELD NOTES"
      title="The skydiving field guide."
      lead="Guides, cost breakdowns and safety explainers to get you from curious to confident."
      blocks={[
        { hud: 'GUIDE', title: 'First-Time Skydiving Guide', body: 'Everything to expect before, during and after your first jump.' },
        { hud: 'COSTS', title: 'What Skydiving Costs', body: 'A transparent breakdown of tandem, AFF and license pricing.' },
        { hud: 'SAFETY', title: 'Safety & Requirements', body: 'Weight limits, weather, medical notes and gear checks explained.' },
      ]}
      note="Blog posts are authored in local markdown and rendered here — the content system migrates cleanly to a CMS later. Old-site content will be migrated for SEO."
    />
  );
}
