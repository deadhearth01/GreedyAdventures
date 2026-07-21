import type { Metadata } from 'next';
import Scaffold from '@/components/ui/Scaffold';

export const metadata: Metadata = { title: 'Gallery' };

export default function GalleryPage() {
  return (
    <Scaffold
      eyebrow="MEDIA / FROM THE SKY"
      title="Proof it's worth it."
      lead="Real jumps, real people, real altitude. A gallery of freefall, canopy and dropzone moments."
      note="The gallery renders optimized media from a CDN (Cloudinary preferred), with a lightbox. Real imagery replaces all placeholders as assets are uploaded."
    />
  );
}
