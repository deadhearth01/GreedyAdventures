#!/usr/bin/env node
/**
 * Regenerate the rigged intro SVGs from the client's traced source art.
 * Run when the source art in public/introSVG/ changes:
 *     node scripts/rig-intro-svgs.mjs
 *
 * Source (client-provided): image.svg (empty plane), image (1).svg (standing
 * diver in door), image (2).svg (seated diver in door), image (3).svg (freefall).
 * Outputs: rigged-*.svg (data-part tagged), diver-freefall.svg (cropped),
 * src/components/intro/introMeta.json (pivots/anchors/crop).
 *
 * Original rig of the client's traced SVGs for animation:
 * - parse every <path>, compute a numeric bbox (absolute coords, no arcs),
 * - classify into parts (prop / wing / diver / airframe / bg) by color+region,
 * - emit tagged copies (data-part on each path, z-order untouched),
 * - emit an extracted freefall-diver svg (diver paths only, tight viewBox),
 * - emit meta JSON (pivots, anchors) for the intro component,
 * - emit debug HTMLs that tint each part for visual verification.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const DIR = '/Volumes/SSD_1TB/clients/greedy-adventure/dev/public/introSVG';
const OUT_META = '/Volumes/SSD_1TB/clients/greedy-adventure/dev/src/components/intro/introMeta.json';

function parse(file) {
  const text = readFileSync(join(DIR, file), 'utf8');
  const head = text.match(/<svg[^>]*>/)[0];
  const viewBox = head.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);
  const defs = (text.match(/<defs>[\s\S]*?<\/defs>/) || [''])[0];
  const paths = [];
  const re = /<path\b([^>]*?)\/>/g;
  let m;
  while ((m = re.exec(text))) {
    const attrs = m[1];
    const fill = (attrs.match(/fill="([^"]+)"/) || [])[1] || '#000';
    const d = (attrs.match(/d="([^"]+)"/) || [])[1] || '';
    const transform = (attrs.match(/transform="([^"]+)"/) || [])[1] || null;
    let scale = 1;
    if (transform) {
      const s = transform.match(/scale\(([\d.]+)/);
      if (s) scale = parseFloat(s[1]);
    }
    const nums = d.match(/-?\d+\.?\d*(?:e-?\d+)?/g)?.map(Number) ?? [];
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (let i = 0; i + 1 < nums.length; i += 2) {
      const x = nums[i] * scale, y = nums[i + 1] * scale;
      if (x < x0) x0 = x; if (x > x1) x1 = x;
      if (y < y0) y0 = y; if (y > y1) y1 = y;
    }
    paths.push({ fill, d, transform, x0, y0, x1, y1, w: x1 - x0, h: y1 - y0, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, area: (x1 - x0) * (y1 - y0) });
  }
  return { text, head, viewBox, defs, paths };
}

function lum(hex) {
  if (!hex.startsWith('#')) return 1; // gradients/url() -> treat light
  let h = hex.slice(1);
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  const r = parseInt(h.slice(0, 2), 16) / 255, g = parseInt(h.slice(2, 4), 16) / 255, b = parseInt(h.slice(4, 6), 16) / 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function isRed(hex) {
  if (!hex.startsWith('#')) return false;
  const h = hex.slice(1);
  const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  return r > 90 && r > g * 1.8 && r > b * 1.8;
}

function emit(file, outName, classify, extraCss = '', dropBg = false) {
  const { head, viewBox, defs, paths: allPaths } = parse(file);
  const canvasArea = viewBox[2] * viewBox[3];
  const paths = dropBg
    ? allPaths.filter((p) => !(lum(p.fill) >= 0.9 && p.area >= canvasArea * 0.95))
    : allPaths;
  const tagged = paths.map((p, i) => {
    const part = classify(p, i, viewBox);
    const t = p.transform ? ` transform="${p.transform}"` : '';
    return `<path data-part="${part}" fill="${p.fill}"${t} d="${p.d}"/>`;
  });
  const svg = `${head}${defs}${tagged.join('')}</svg>`;
  writeFileSync(join(DIR, outName), svg);
  const dbg = `<!doctype html><style>body{margin:0;background:#eee}svg{width:100%;height:auto}
  [data-part="prop"]{fill:#00c853!important}[data-part="wing"]{fill:#2962ff!important}
  [data-part="diver"]{fill:#ff6d00!important}[data-part="bg"]{fill:#f8bbd0!important}${extraCss}</style>${svg}`;
  writeFileSync(join(DIR, 'debug-' + outName.replace('.svg', '.html')), dbg);
  return { viewBox, paths };
}

// ---------- door arts (1536×1024): seated + standing ----------
const DOOR = { x0: 735, y0: 330, x1: 985, y1: 645 }; // door region incl. diver
const doorClassify = (p) => {
  const dark = lum(p.fill) < 0.32;
  // prop: dark, at the nose (right edge)
  if (dark && p.cx > 1360 && p.cy > 380 && p.cy < 640 && p.w < 260) return 'prop';
  // diver: dark or bright-red, inside the door region, not livery-wide
  const inDoor = p.cx > DOOR.x0 && p.cx < DOOR.x1 && p.cy > DOOR.y0 && p.cy < DOOR.y1;
  if (inDoor && (dark || isRed(p.fill)) && p.w < 240 && p.h < 340) return 'diver';
  // wing: big light slab, upper-middle
  if (lum(p.fill) > 0.55 && p.cy < 330 && p.w > 380 && p.h < 180 && p.cx > 350 && p.cx < 1250) return 'wing';
  return 'air';
};
const seated = emit('image (2).svg', 'rigged-seated.svg', doorClassify, '', true);
const standing = emit('image (1).svg', 'rigged-standing.svg', doorClassify, '', true);

// ---------- empty plane (1774×887) ----------
const emptyClassify = (p) => {
  const dark = lum(p.fill) < 0.32;
  if (dark && p.cx > 1530 && p.cy > 250 && p.cy < 560 && p.w < 300) return 'prop';
  if (lum(p.fill) > 0.55 && p.cy < 300 && p.w > 430 && p.h < 170 && p.cx > 400 && p.cx < 1450) return 'wing';
  return 'air';
};
const empty = emit('image.svg', 'rigged-empty.svg', emptyClassify, '', true);

// ---------- freefall diver (1526×1024, coords pre-scaled by 1.20755) ----------
const ffClassify = (p, i, vb) => {
  const L = lum(p.fill);
  const huge = p.area > vb[2] * vb[3] * 0.18;
  if (huge || (L > 0.8 && p.area > 20000)) return 'bg'; // sky + clouds
  if (p.y1 > vb[3] * 0.82 && p.w > 400) return 'bg'; // terrain slivers
  if (p.x0 < 6 || p.y0 < 6 || p.x1 > vb[2] - 6) return 'bg'; // edge-touching
  return 'diver';
};
const ff = emit('image (3).svg', 'rigged-freefall.svg', ffClassify);
// tight bbox of freefall diver
let dx0 = 1e9, dy0 = 1e9, dx1 = -1e9, dy1 = -1e9;
ff.paths.forEach((p) => {
  if (ffClassify(p, 0, ff.viewBox) === 'diver') {
    dx0 = Math.min(dx0, p.x0); dy0 = Math.min(dy0, p.y0);
    dx1 = Math.max(dx1, p.x1); dy1 = Math.max(dy1, p.y1);
  }
});

// prop pivot = centroid of prop paths (seated art)
function partCenter(info, part, cls) {
  let x = 0, y = 0, n = 0;
  info.paths.forEach((p) => { if (cls(p, 0, info.viewBox) === part) { x += p.cx; y += p.cy; n++; } });
  return n ? { x: +(x / n).toFixed(1), y: +(y / n).toFixed(1), n } : null;
}

const meta = {
  door: {
    viewBox: seated.viewBox,
    prop: partCenter(seated, 'prop', doorClassify),
    wing: partCenter(seated, 'wing', doorClassify),
    diver: partCenter(seated, 'diver', doorClassify),
    diverStanding: partCenter(standing, 'diver', doorClassify),
  },
  empty: {
    viewBox: empty.viewBox,
    prop: partCenter(empty, 'prop', emptyClassify),
    wing: partCenter(empty, 'wing', emptyClassify),
  },
  freefall: { viewBox: ff.viewBox, diverBox: { x0: +dx0.toFixed(1), y0: +dy0.toFixed(1), x1: +dx1.toFixed(1), y1: +dy1.toFixed(1) } },
};
// standalone tight-cropped freefall diver
{
  const pad = 24;
  const vbx = dx0 - pad, vby = dy0 - pad, vbw = dx1 - dx0 + pad * 2, vbh = dy1 - dy0 + pad * 2;
  const inner = ff.paths
    .filter((p) => ffClassify(p, 0, ff.viewBox) === 'diver')
    .map((p) => `<path fill="${p.fill}"${p.transform ? ` transform=\"${p.transform}\"` : ''} d="${p.d}"/>`) 
    .join('');
  writeFileSync(join(DIR, 'diver-freefall.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vbx.toFixed(0)} ${vby.toFixed(0)} ${vbw.toFixed(0)} ${vbh.toFixed(0)}">${inner}</svg>`);
  meta.freefall.crop = { x: +vbx.toFixed(0), y: +vby.toFixed(0), w: +vbw.toFixed(0), h: +vbh.toFixed(0) };
}
writeFileSync(OUT_META, JSON.stringify(meta, null, 2));
console.log(JSON.stringify(meta, null, 2));
