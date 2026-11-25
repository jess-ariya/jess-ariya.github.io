// Animates every ink blob on the page from one loop. Blobs breathe slowly, swell when their host is
// hovered, focused or (on touch screens) crossing the middle of the screen, lean towards the pointer
// when asked to, part around it on a plate, and slosh a little harder while you scroll fast.
// Reduced motion: the blobs keep the resting shape the server drew.
import { blobPath } from '../lib/blob';

type Blob = {
  path: SVGPathElement; svg: SVGSVGElement; host: Element | null; plate: boolean; follow: boolean;
  cx: number; cy: number; r: number; rOn: number; seed: number; sx: number; sy: number; margin: number;
  x: number; y: number; tx: number; ty: number; rr: number; tr: number; a: number; ta: number;
};

const REST = 0.07, ON = 0.16;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const touch = matchMedia('(hover: none)');
const num = (el: Element, k: string, d = 0) => Number(el.getAttribute(`data-${k}`) ?? d);

function make(path: SVGPathElement, svg: SVGSVGElement, src: Element, plate: boolean): Blob {
  const cx = num(src, 'cx'), cy = num(src, 'cy'), r = num(src, 'r');
  return {
    path, svg, plate, host: svg.closest('[data-ink-host]'), follow: src.hasAttribute('data-follow'),
    cx, cy, r, rOn: num(src, 'r-on', r), seed: num(src, 'seed', 1), sx: num(src, 'sx', 1), sy: num(src, 'sy', 1), margin: num(src, 'margin', r),
    x: cx, y: cy, tx: cx, ty: cy, rr: r, tr: r, a: REST, ta: REST,
  };
}

const blobs: Blob[] = [];
document.querySelectorAll<SVGSVGElement>('svg[data-ink]').forEach((svg) => {
  const path = svg.querySelector('path');
  if (path) blobs.push(make(path, svg, svg, false));
});
document.querySelectorAll<SVGSVGElement>('svg[data-ink-plate]').forEach((svg) => {
  svg.querySelectorAll<SVGPathElement>('path[data-cx]').forEach((path) => blobs.push(make(path, svg, path, true)));
});

const local = (svg: SVGSVGElement, e: PointerEvent) => {
  const box = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal;
  return { x: ((e.clientX - box.left) * vb.width) / box.width, y: ((e.clientY - box.top) * vb.height) / box.height, w: vb.width, h: vb.height };
};
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

function activate(b: Blob, on: boolean, e?: PointerEvent) {
  b.tr = on ? b.rOn : b.r;
  b.ta = on ? ON : REST;
  if (!on || !e) { b.tx = b.cx; b.ty = b.cy; return; }
  const p = local(b.svg, e);
  if (b.plate) {
    // Ink on a plate drifts away from the pointer, then settles back.
    const dx = b.cx - p.x, dy = b.cy - p.y, d = Math.hypot(dx, dy) || 1, push = (Math.max(0, 170 - d) / 170) * 56;
    b.tx = b.cx + (dx / d) * push; b.ty = b.cy + (dy / d) * push;
    b.tr = b.r; b.ta = REST + 0.03;
  } else if (b.follow) {
    b.tx = clamp(p.x, b.margin, p.w - b.margin);
    b.ty = clamp(p.y, b.margin, p.h - b.margin);
  }
}

const hosts = new Map<Element, Blob[]>();
blobs.forEach((b) => { if (b.host) hosts.set(b.host, [...(hosts.get(b.host) ?? []), b]); });
hosts.forEach((list, host) => {
  host.addEventListener('pointermove', (e) => { if ((e as PointerEvent).pointerType === 'mouse' || list[0].plate) list.forEach((b) => activate(b, true, e as PointerEvent)); });
  host.addEventListener('pointerleave', (e) => { if ((e as PointerEvent).pointerType === 'mouse' || list[0].plate) list.forEach((b) => activate(b, false)); });
  host.addEventListener('focusin', () => list.forEach((b) => activate(b, true)));
  host.addEventListener('focusout', () => list.forEach((b) => activate(b, false)));
});

// Touch screens have no hover: the row crossing the middle of the screen takes focus instead.
const focusHosts = [...hosts.keys()].filter((h) => h.hasAttribute('data-ink-focus'));
let focused: Element | null = null;
function pickFocus() {
  if (!touch.matches) { if (focused) { focused.classList.remove('is-focus'); hosts.get(focused)!.forEach((b) => activate(b, false)); focused = null; } return; }
  const mid = innerHeight / 2;
  let best: Element | null = null, bestD = 150;
  for (const h of focusHosts) {
    const box = h.getBoundingClientRect(), d = Math.abs(box.top + box.height / 2 - mid);
    if (d < bestD) { bestD = d; best = h; }
  }
  if (best === focused) return;
  if (focused) { focused.classList.remove('is-focus'); hosts.get(focused)!.forEach((b) => activate(b, false)); }
  focused = best;
  if (focused) { focused.classList.add('is-focus'); hosts.get(focused)!.forEach((b) => activate(b, true)); }
}

// Only animate blobs that are on screen.
const visible = new Set<SVGSVGElement>();
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => (en.isIntersecting ? visible.add(en.target as SVGSVGElement) : visible.delete(en.target as SVGSVGElement)));
  wake();
}, { rootMargin: '80px' });
new Set(blobs.map((b) => b.svg)).forEach((svg) => io.observe(svg));

let t = 0, last = 0, running = false, slosh = 0, lastY = scrollY, lastScroll = performance.now();
addEventListener('scroll', () => {
  const now = performance.now(), dt = Math.max(16, now - lastScroll);
  slosh = Math.max(slosh, Math.min(0.1, (Math.abs(scrollY - lastY) / dt) * 0.03));
  lastY = scrollY; lastScroll = now;
  pickFocus();
}, { passive: true });

function frame(now: number) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now; t += dt;
  slosh *= Math.exp(-dt * 2.5);
  const e = Math.min(1, dt * 7);
  for (const b of blobs) {
    b.x += (b.tx - b.x) * e; b.y += (b.ty - b.y) * e; b.rr += (b.tr - b.rr) * e; b.a += (b.ta - b.a) * e;
    if (visible.has(b.svg)) b.path.setAttribute('d', blobPath(b.x, b.y, b.rr, t, b.seed, b.a + slosh, b.sx, b.sy));
  }
  if (visible.size && !document.hidden) requestAnimationFrame(frame);
  else running = false;
}
function wake() {
  if (reduce || running || !visible.size) return;
  running = true;
  last = performance.now();
  requestAnimationFrame(frame);
}
document.addEventListener('visibilitychange', wake);
pickFocus();
