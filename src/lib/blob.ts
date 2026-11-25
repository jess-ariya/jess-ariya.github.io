// An ink blob: a closed, smooth outline whose radius wobbles with time. Shared by the server
// render (the resting shape, so the page has ink without JS) and the live animation in scripts/ink.ts.
export function blobPath(cx: number, cy: number, r: number, t = 0, seed = 1, amp = 0.07, sx = 1, sy = 1): string {
  const n = 7;
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const k = 1 + amp * (Math.sin(t * 0.9 + seed * 1.7 + i * 2.1) * 0.6 + Math.sin(t * 1.6 + seed + i * 1.3) * 0.4);
    pts.push([cx + Math.cos(a) * r * k * sx, cy + Math.sin(a) * r * k * sy]);
  }
  const f = (v: number) => v.toFixed(1);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return `${d}Z`;
}
