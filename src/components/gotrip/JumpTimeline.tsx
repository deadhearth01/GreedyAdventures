'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * The signature "story of a jump" — a sticky scrollytelling section. The
 * skydiver vector + a vertical altitude rail stay pinned on the left while the
 * eight stages scroll past on the right; the active stage (and the diver's
 * descent) is driven by which step is centred in the viewport.
 */
// Six tight story beats — punchy, not a checklist. `note` is a friendly,
// reassuring aside (guidance / "we've got you") shown on the fitting steps.
const STAGES = [
  { k: 'Book', d: 'One message on WhatsApp. Your date is locked.', alt: 'Ground', note: 'Never jumped before? Perfect — no experience needed.' },
  { k: 'Board', d: 'Gear on, nerves buzzing — climbing to 13,000 ft.', alt: '↑ 13,000 ft', note: 'We handle the full safety brief and training. Just listen and breathe.' },
  { k: 'Exit', d: 'The door opens. You lean into nothing.', alt: '13,000 ft', note: 'A certified instructor is strapped to you the whole way. We lead the exit.' },
  { k: 'Freefall', d: '60 seconds. 120 mph. Pure sky.', alt: '11,000 → 5,000 ft', note: 'Your instructor controls everything — you just enjoy the ride.' },
  { k: 'Canopy', d: 'The chute blooms. Silence, and the coastline.', alt: '5,000 ft', note: 'The calm part — a smooth, steady glide, fully under control.' },
  { k: 'Land', d: 'Feet down. Grinning. Completely changed.', alt: '0 ft', note: 'We guide you in for a soft, gentle touchdown.' },
];

/** Reassurance mark — inline so it renders crisply at any weight. */
function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden focusable="false">
      <path d="M12 2.8 4.8 5.9v5.3c0 4.4 3 8.4 7.2 9.9 4.2-1.5 7.2-5.5 7.2-9.9V5.9L12 2.8Z" />
      <path d="m9.2 12.1 1.9 1.9 3.8-3.9" />
    </svg>
  );
}

export default function JumpTimeline() {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const diverRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setActive(STAGES.length - 1);
      setProgress(1);
      return;
    }
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        // Reference line = the pinned diver's vertical centre, so the active
        // label is always exactly the one level with the person.
        const diver = diverRef.current;
        const ref = diver
          ? diver.getBoundingClientRect().top + diver.getBoundingClientRect().height / 2
          : window.innerHeight / 2;

        const centers = stepRefs.current.map((el) =>
          el ? el.getBoundingClientRect().top + el.getBoundingClientRect().height / 2 : Infinity
        );

        // Nearest step to the reference line → active.
        let bestI = 0;
        let bestDist = Infinity;
        centers.forEach((c, i) => {
          const d = Math.abs(c - ref);
          if (d < bestDist) {
            bestDist = d;
            bestI = i;
          }
        });
        setActive(bestI);

        // Continuous progress as the steps pass the reference line.
        const first = centers[0];
        const last = centers[centers.length - 1];
        const p = last > first ? (ref - first) / (last - first) : 0;
        setProgress(Math.min(1, Math.max(0, p)));
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <section id="experience" className="ga-timeline layout-pt-lg layout-pb-lg">
      <div className="container">
        <div className="row justify-center text-center">
          <div className="col-auto">
            <div className="sectionTitle -md">
              <div className="text-14 fw-500 text-blue-1" style={{ letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                The jump · a story in six moves
              </div>
              <h2 className="sectionTitle__title mt-10">From the door to the ground.</h2>
            </div>
          </div>
        </div>

        <div className="row pt-50">
          {/* Sticky diver + altitude rail */}
          <div className="col-lg-5">
            <div className="ga-timeline__sticky">
              <div className="ga-timeline__stage" aria-hidden>
                <div className="ga-timeline__rail">
                  <div className="ga-timeline__railFill" style={{ height: `${progress * 100}%` }} />
                </div>
                <div
                  ref={diverRef}
                  className="ga-timeline__diver"
                  style={{ transform: `translateY(${progress * 40}px) rotate(${-4 + progress * 8}deg)` }}
                >
                  {/* Wind / air streaks rushing past as they fall */}
                  <div className="ga-air" aria-hidden>
                    {Array.from({ length: 7 }).map((_, i) => (
                      <span key={i} className="ga-air__line" />
                    ))}
                  </div>
                  <div className="ga-timeline__diverInner">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/introSVG/diver-freefall.svg" alt="Skydiver in freefall" />
                  </div>
                </div>
              </div>
              <div className="ga-timeline__readout">
                <div className="text-blue-1 fw-600" style={{ fontSize: 34, lineHeight: 1 }}>
                  {String(active + 1).padStart(2, '0')}
                  <span className="text-light-1" style={{ fontSize: 18 }}> / {String(STAGES.length).padStart(2, '0')}</span>
                </div>
                <div className="text-dark-1 fw-600 mt-10" style={{ fontSize: 22 }}>{STAGES[active].k}</div>
                <div className="text-light-1 tnum mt-5" style={{ letterSpacing: '0.08em' }}>{STAGES[active].alt}</div>
              </div>
            </div>
          </div>

          {/* Scrolling steps */}
          <div className="col-lg-6 offset-lg-1">
            <div className="ga-timeline__steps">
              {STAGES.map((s, i) => (
                <div
                  key={s.k}
                  data-index={i}
                  ref={(el) => {
                    stepRefs.current[i] = el;
                  }}
                  className={`ga-step ${i === active ? 'is-active' : ''} ${i < active ? 'is-past' : ''}`}
                >
                  <div className="ga-step__card">
                    <div className="ga-step__head">
                      <span className="ga-step__num">{String(i + 1).padStart(2, '0')}</span>
                      <h3 className="ga-step__title">{s.k}</h3>
                      <span className="ga-step__alt tnum">{s.alt}</span>
                    </div>
                    <p className="ga-step__text">{s.d}</p>
                    {s.note && (
                      <p className="ga-step__note">
                        <span className="ga-step__noteIcon" aria-hidden>
                          <ShieldIcon />
                        </span>
                        <span>{s.note}</span>
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
