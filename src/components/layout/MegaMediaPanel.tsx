'use client';

import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { Box } from '@mui/material';
import { color } from '@/theme/tokens';
import type { MegaMedia } from '@/lib/nav';

/**
 * Mega-menu media panel: shows the poster image immediately and, when a video
 * source is available and it can play, fades a muted looping clip over it.
 * If the .mp4 is missing (404) the video simply never plays — the poster stays.
 * Reduced-motion users always get the still.
 */
export default function MegaMediaPanel({ media, active }: { media: MegaMedia; active: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const v = videoRef.current;
    if (!v || reduce || !media.video) return;
    if (active) {
      v.currentTime = 0;
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [active, media.video, reduce]);

  return (
    <Box sx={{ position: 'relative', width: '100%', height: '100%', minHeight: 220, borderRadius: 3, overflow: 'hidden', background: color.ink }}>
      <Image src={media.poster} alt="" fill sizes="380px" style={{ objectFit: 'cover' }} />
      {media.video && !reduce && (
        <Box
          component="video"
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          onCanPlay={() => setReady(true)}
          sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: ready ? 1 : 0, transition: 'opacity .4s ease' }}
        >
          <source src={media.video} type="video/mp4" />
        </Box>
      )}
      <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 55%, rgba(6,8,24,0.75) 100%)' }} />
      <Box className="hud" sx={{ position: 'absolute', left: 16, bottom: 14, color: color.white }}>
        ▶ {media.caption}
      </Box>
    </Box>
  );
}
