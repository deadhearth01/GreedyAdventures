'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import gsap from 'gsap';
import { color, font } from '@/theme/tokens';
import meta from './introMeta.json';

/**
 * Intro v4 — the client's own traced vector art, rigged and animated.
 *
 * Art states (all client-provided, path-tagged by scripts/rig):
 *   rigged-seated.svg    diver seated in the open door (flight in)
 *   rigged-standing.svg  diver standing in the door, arm raised (the wave)
 *   rigged-empty.svg     empty aircraft (after the jump)
 *   diver-freefall.svg   detailed freefall diver (the drop)
 *
 * Choreography (s):
 *   0.0–1.9  plane in from the right — exponential-drag arrival, prop spinning,
 *            gentle aerodynamic pitch/bob (the "wing ride")
 *   1.9–2.2  diver stands up in the door (seated → standing crossfade)
 *   2.2–2.9  wave (micro-sway of the standing figure)
 *   2.9      JUMP — plane art swaps to empty; freefall diver exits ballistic
 *   2.9–5.4  linear-drag freefall, damped righting, camera follow, speed lines
 *   5.4–6.6  the white screen slides DOWN with the fall, revealing the hero
 *
 * Physics: exact closed forms, no canned easing on physical motion.
 */

const D = 6.6;
const T_STAND = 1.9;
const T_JUMP = 2.9;
const T_SLIDE = 5.4;

const G = 900;
const VT = 1500;
const V0 = 80;
const K_ARRIVE = 2.2;
const V_PLANE = 430; // plane's forward speed carried through the jump (px/s)
const A_THRUST = 520;

const START_ALT = 13000;
const END_ALT = 4200;

const DESIGN_W = 1440;
const DESIGN_H = 900;

const PW = 1060; // plane sprite width (door arts, 1536×1024)
const PH = Math.round((PW / 1536) * 1024);
const XC = DESIGN_W / 2;
const PLANE_CY = 385;
const X0 = DESIGN_W + PW * 0.72;

// Door anchor as a fraction of the (unflipped) door art.
const DOOR_FX = (meta.door.diver?.x ?? 866) / 1536;
const DOOR_FY = (meta.door.diver?.y ?? 528) / 1024;

function fallY(tau: number) {
  const e = Math.exp((-G * tau) / VT);
  return VT * tau + ((VT * (V0 - VT)) / G) * (1 - e);
}
function fallV(tau: number) {
  const e = Math.exp((-G * tau) / VT);
  return VT + (V0 - VT) * e;
}
const FALL_TOTAL = fallY(D - T_JUMP);

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (x: number) => {
  const t = clamp01(x);
  return t * t * (3 - 2 * t);
};

const SKY = ['#ffffff', '#f2f6ff', '#e2eaff', '#cfdcff'];
function skyAt(f: number) {
  const seg = clamp01(f) * (SKY.length - 1);
  const i = Math.min(SKY.length - 2, Math.floor(seg));
  const t = seg - i;
  const hex = (c: string, o: number) => parseInt(c.slice(o, o + 2), 16);
  const ch = (o: number) => Math.round(lerp(hex(SKY[i], o), hex(SKY[i + 1], o), t));
  return `rgb(${ch(1)},${ch(3)},${ch(5)})`;
}

type ArtRefs = {
  propSeated: SVGPathElement[];
  propStanding: SVGPathElement[];
  propEmpty: SVGPathElement[];
  diverStanding: SVGPathElement[];
};

export default function Intro() {
  const [show, setShow] = useState(false);
  const [mounted, setMounted] = useState(true);
  const [art, setArt] = useState<{ seated: string; standing: string; empty: string; diver: string } | null>(null);
  const doneRef = useRef(false);

  const overlayRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<HTMLDivElement>(null);
  const planeWrapRef = useRef<HTMLDivElement>(null);
  const seatedRef = useRef<HTMLDivElement>(null);
  const standingRef = useRef<HTMLDivElement>(null);
  const emptyRef = useRef<HTMLDivElement>(null);
  const ffRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<SVGGElement>(null);
  const altRef = useRef<HTMLSpanElement>(null);
  const partsRef = useRef<ArtRefs | null>(null);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    sessionStorage.setItem('ga-intro-seen', '1');
    document.body.style.overflow = '';
    setMounted(false);
  }, []);

  // Guards + art fetch.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const debugAt = new URLSearchParams(window.location.search).get('introAt');
    const seen = sessionStorage.getItem('ga-intro-seen');
    if (reduce || (seen && !debugAt)) {
      setMounted(false);
      return;
    }
    let alive = true;
    Promise.all(
      ['rigged-seated.svg', 'rigged-standing.svg', 'rigged-empty.svg', 'diver-freefall.svg'].map((f) =>
        fetch(`/introSVG/${f}`).then((r) => r.text())
      )
    ).then(([seated, standing, empty, diver]) => {
      if (!alive) return;
      // Defensive sanitize (first-party static art, but strip active content
      // anyway: scripts, foreignObject, event handlers, javascript: URLs),
      // then make inner svgs fill their containers.
      const fit = (s: string) =>
        s
          .replace(/<script[\s\S]*?<\/script>/gi, '')
          .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, '')
          .replace(/\son\w+="[^"]*"/gi, '')
          .replace(/(href|xlink:href)="javascript:[^"]*"/gi, '')
          .replace('<svg ', '<svg preserveAspectRatio="xMidYMid meet" style="position:absolute;inset:0;width:100%;height:100%" ');
      setArt({ seated: fit(seated), standing: fit(standing), empty: fit(empty), diver: fit(diver) });
      setShow(true);
      document.body.style.overflow = 'hidden';
    });
    return () => {
      alive = false;
      document.body.style.overflow = '';
    };
  }, []);

  // Fit design box to viewport.
  useEffect(() => {
    if (!show) return;
    const fit = () => {
      if (!stageRef.current) return;
      const s = Math.max(window.innerWidth / DESIGN_W, window.innerHeight / DESIGN_H);
      stageRef.current.style.transform = `translate(-50%, -50%) scale(${s})`;
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [show]);

  // Collect part paths once art is in the DOM.
  useEffect(() => {
    if (!show || !art) return;
    const q = (root: HTMLElement | null, part: string) =>
      root ? (Array.from(root.querySelectorAll(`[data-part="${part}"]`)) as SVGPathElement[]) : [];
    partsRef.current = {
      propSeated: q(seatedRef.current, 'prop'),
      propStanding: q(standingRef.current, 'prop'),
      propEmpty: q(emptyRef.current, 'prop'),
      diverStanding: q(standingRef.current, 'diver'),
    };
  }, [show, art]);

  // Master clock + physics.
  useEffect(() => {
    if (!show || !art) return;
    const clock = { t: 0 };
    const debugAt = new URLSearchParams(window.location.search).get('introAt');

    const DOOR_OFF_X = (0.5 - DOOR_FX) * PW; // container is x-flipped
    const DOOR_OFF_Y = (DOOR_FY - 0.5) * PH;
    const DIVER_HOLD_Y = 640; // let the diver free-fall further before the camera locks
    const doorProp = meta.door.prop ?? { x: 1418, y: 486 };
    const emptyProp = meta.empty.prop ?? { x: 1530, y: 432 };

    const render = () => {
      const t = clock.t;
      const jumpTau = Math.max(0, t - T_JUMP);
      const y = jumpTau > 0 ? fallY(jumpTau) : 0;
      const v = jumpTau > 0 ? fallV(jumpTau) : 0;

      const diverAbsY = PLANE_CY + DOOR_OFF_Y + 30 + y;
      const diverScreenY = Math.min(diverAbsY, DIVER_HOLD_Y);
      const worldUp = Math.max(0, diverAbsY - DIVER_HOLD_Y);

      // ---- Plane: drag arrival → hold → exit carrying its forward speed.
      const exitTau = Math.max(0, t - T_JUMP);
      const px = XC + (X0 - XC) * Math.exp(-K_ARRIVE * t) - (V_PLANE * exitTau + 0.5 * A_THRUST * exitTau * exitTau);
      const bob = Math.sin(t * 1.9) * 7;
      const pitch = Math.sin(t * 1.35) * 0.9; // the wing riding the air
      if (planeWrapRef.current) {
        planeWrapRef.current.style.transform = `translate(${px - PW / 2}px, ${PLANE_CY + bob - worldUp - PH / 2}px) rotate(${pitch}deg) scaleX(-1)`;
      }

      // ---- Prop spin (2D side-on): fast squash around the hub + jitter.
      const parts = partsRef.current;
      if (parts) {
        const spin = 0.1 + 0.9 * Math.abs(Math.sin(t * 42));
        const jit = Math.sin(t * 84) * 4;
        const tf = (piv: { x: number; y: number }) =>
          `translate(${piv.x} ${piv.y}) scale(1 ${spin}) rotate(${jit}) translate(${-piv.x} ${-piv.y})`;
        const dtf = tf(doorProp);
        parts.propSeated.forEach((p) => p.setAttribute('transform', dtf));
        parts.propStanding.forEach((p) => p.setAttribute('transform', dtf));
        const etf = tf(emptyProp);
        parts.propEmpty.forEach((p) => p.setAttribute('transform', etf));

        // ---- Wave: micro-sway of the standing figure (art has the arm up).
        const waving = t > T_STAND + 0.25 && t < T_JUMP;
        const wob = waving ? Math.sin((t - T_STAND) * 9) * 2.2 : 0;
        const wtf = `translate(${meta.door.diverStanding?.x ?? 828} ${(meta.door.diverStanding?.y ?? 504) + 120}) rotate(${wob}) translate(${-(meta.door.diverStanding?.x ?? 828)} ${-((meta.door.diverStanding?.y ?? 504) + 120)})`;
        parts.diverStanding.forEach((p) => p.setAttribute('transform', wtf));
      }

      // ---- Door-state crossfades.
      const stand = smooth((t - T_STAND) / 0.25);
      const gone = smooth(jumpTau / 0.12); // seated/standing → empty at the jump
      const ffIn = smooth((jumpTau - 0.08) / 0.18); // freefall diver fades in just after clearing the sill
      if (seatedRef.current) seatedRef.current.style.opacity = String(1 - stand);
      if (standingRef.current) standingRef.current.style.opacity = String(stand * (1 - gone));
      if (emptyRef.current) emptyRef.current.style.opacity = String(gone);

      // ---- Freefall diver: ballistic exit with drag-braked forward carry.
      if (ffRef.current) {
        if (jumpTau <= 0) {
          ffRef.current.style.opacity = '0';
        } else {
          const carry = 130 * (1 - Math.exp(-jumpTau * 1.35));
          const dx = XC + DOOR_OFF_X - carry * 0.4 - lerp(0, 60, smooth(jumpTau / 2.2));
          // Damped aerodynamic righting into the art's stable belly pose.
          const rot = -64 * Math.exp(-2.5 * jumpTau) + 7 * Math.exp(-1.3 * jumpTau) * Math.sin(7.2 * jumpTau);
          const w = lerp(150, 430, smooth(y / FALL_TOTAL)); // camera approach
          const h = (w / (meta.freefall.crop?.w ?? 952)) * (meta.freefall.crop?.h ?? 662);
          ffRef.current.style.opacity = String(ffIn);
          ffRef.current.style.width = `${w}px`;
          ffRef.current.style.height = `${h}px`;
          ffRef.current.style.transform = `translate(${dx - w / 2}px, ${diverScreenY - h / 2}px) rotate(${rot}deg) scaleX(-1)`;
        }
      }

      // ---- Speed lines ∝ real velocity.
      if (linesRef.current) {
        const strength = clamp01(v / VT);
        linesRef.current.setAttribute('opacity', String(strength * 0.45));
        Array.from(linesRef.current.children).forEach((line, i) => {
          const speed = 1.2 + (i % 4) * 0.24;
          const yy = ((((-worldUp * speed + i * 173) % 1160) + 1160) % 1160) - 230;
          (line as SVGElement).setAttribute('transform', `translate(0, ${yy})`);
        });
      }

      // ---- Cinematic push-in, sky, HUD.
      if (zoomRef.current) zoomRef.current.style.transform = `scale(${1 + 0.08 * clamp01(y / FALL_TOTAL)})`;
      if (stageRef.current) stageRef.current.style.background = skyAt(y / FALL_TOTAL);
      if (altRef.current) {
        const alt = Math.round((START_ALT - (START_ALT - END_ALT) * clamp01(y / FALL_TOTAL)) / 10) * 10;
        altRef.current.textContent = alt.toLocaleString();
      }

      // ---- Ending: the whole screen slides DOWN, revealing the hero.
      const slide = smooth((t - T_SLIDE) / (D - T_SLIDE));
      if (overlayRef.current) {
        overlayRef.current.style.transform = `translateY(${slide * 104}vh)`;
      }
      if (slide >= 0.999) finish();
    };

    if (debugAt) {
      clock.t = clamp01(Math.min(0.99, parseFloat(debugAt) || 0)) * D;
      render();
      return;
    }
    const tween = gsap.to(clock, { t: D, duration: D, ease: 'none', onUpdate: render });
    return () => {
      tween.kill();
    };
  }, [show, art, finish]);

  if (!mounted || !show || !art) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden
      style={{ position: 'fixed', inset: 0, zIndex: 2000, overflow: 'hidden', background: '#ffffff', willChange: 'transform' }}
    >
      <div
        ref={stageRef}
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: DESIGN_W,
          height: DESIGN_H,
          transform: 'translate(-50%, -50%)',
          background: '#ffffff',
          overflow: 'hidden',
        }}
      >
        <div ref={zoomRef} style={{ position: 'absolute', inset: 0, transformOrigin: '50% 58%' }}>
          {/* Speed lines behind the aircraft */}
          <svg viewBox={`0 0 ${DESIGN_W} ${DESIGN_H}`} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
            <g ref={linesRef} opacity="0" stroke="#b9c8f2" strokeWidth="2.5" strokeLinecap="round">
              {[120, 300, 470, 640, 830, 1010, 1180, 1330].map((x, i) => (
                <line key={x} x1={x} y1={0} x2={x + 10} y2={120 + (i % 3) * 70} />
              ))}
            </g>
          </svg>

          {/* Aircraft — three door states stacked, x-flipped to fly leftward */}
          <div
            ref={planeWrapRef}
            style={{ position: 'absolute', left: 0, top: 0, width: PW, height: PH, willChange: 'transform', transformOrigin: '50% 50%' }}
          >
            <div ref={seatedRef} style={{ position: 'absolute', inset: 0 }} dangerouslySetInnerHTML={{ __html: art.seated }} />
            <div ref={standingRef} style={{ position: 'absolute', inset: 0, opacity: 0 }} dangerouslySetInnerHTML={{ __html: art.standing }} />
            {/* Empty art has different framing — nudged to align airframes */}
            <div ref={emptyRef} style={{ position: 'absolute', left: '-2.5%', top: '11%', width: '105%', height: '78%', opacity: 0 }} dangerouslySetInnerHTML={{ __html: art.empty }} />
          </div>

          {/* Freefall diver — the client's detailed art */}
          <div ref={ffRef} style={{ position: 'absolute', left: 0, top: 0, opacity: 0, willChange: 'transform' }} dangerouslySetInnerHTML={{ __html: art.diver }} />
        </div>
      </div>

      {/* HUD */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', color: color.ink800 }}>
        <div style={{ position: 'absolute', top: 28, left: 28, fontFamily: font.mono, fontSize: 12, letterSpacing: '0.18em', opacity: 0.7 }}>
          GREEDY ADVENTURES · JUMP RUN
        </div>
        <div style={{ position: 'absolute', bottom: 76, left: 28, fontFamily: font.mono, letterSpacing: '0.12em' }}>
          <div style={{ fontSize: 11, opacity: 0.6 }}>ALTITUDE</div>
          <div style={{ fontSize: 30, fontWeight: 700 }}>
            <span ref={altRef}>13,000</span>
            <span style={{ fontSize: 14, marginLeft: 6, opacity: 0.6 }}>FT</span>
          </div>
        </div>
      </div>

      <button
        onClick={finish}
        style={{
          position: 'absolute',
          bottom: 30,
          right: 28,
          zIndex: 2100,
          fontFamily: font.mono,
          fontSize: 12,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: color.ink800,
          background: 'rgba(255,255,255,0.7)',
          border: `1px solid ${color.line}`,
          borderRadius: 999,
          padding: '10px 18px',
          cursor: 'pointer',
        }}
      >
        Skip intro →
      </button>
    </div>
  );
}
