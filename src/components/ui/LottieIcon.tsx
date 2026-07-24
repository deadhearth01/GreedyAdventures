'use client';

import { useEffect, useRef } from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import type { DotLottie } from '@lottiefiles/dotlottie-react';

/**
 * Renders one of the client's animated (.lottie) icons from
 * /public/animated-icons/<name>-animated-icon.lottie.
 *
 * Plays only on hover: it listens on the nearest `[data-lottie-hover]` ancestor
 * (the whole card), so hovering anywhere on the card animates the icon.
 * `blendWhite` multiplies away a baked-in white background (e.g. the compass).
 */
export default function LottieIcon({
  name,
  size = 96,
  blendWhite = false,
  className = '',
}: {
  name: string;
  size?: number;
  blendWhite?: boolean;
  className?: string;
}) {
  const dl = useRef<DotLottie | null>(null);
  const wrap = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const target = (el.closest('[data-lottie-hover]') as HTMLElement) ?? el;
    // Replay from the start on hover; between hovers the icon rests on its
    // completed (visible) frame — see setLoop(false) below.
    const play = () => {
      dl.current?.setFrame(0);
      dl.current?.play();
    };
    target.addEventListener('mouseenter', play);
    return () => {
      target.removeEventListener('mouseenter', play);
    };
  }, []);

  return (
    <div
      ref={wrap}
      className={className}
      style={{
        width: size,
        height: size,
        margin: '0 auto',
        filter: 'saturate(1.15) contrast(1.05)',
        mixBlendMode: blendWhite ? 'multiply' : 'normal',
      }}
      aria-hidden
    >
      <DotLottieReact
        src={`/animated-icons/${name}-animated-icon.lottie`}
        loop={false}
        autoplay
        dotLottieRefCallback={(instance) => {
          dl.current = instance;
        }}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
}
