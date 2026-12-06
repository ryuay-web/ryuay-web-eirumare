/**
 * 임시(_tmp) 생물 도트 생성기. 마스터 에셋 승인 전 개발용이며 완성 그래픽이 아니다 (ART_BIBLE.md 6절).
 * 출력: 4프레임 캔버스. 좌상단 광원, 선택적 외곽선.
 */
type C = [number, number, number, number];
type Pal = Record<string, C>;
type Art = Record<string, any>;

function hx(h: string): C {
  h = h.replace('#', '');
  const n = parseInt(h.slice(0, 6), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255, h.length === 8 ? parseInt(h.slice(6, 8), 16) : 255];
}
const mix = (a: C, b: C, t: number): C => [0, 1, 2, 3].map((i) => Math.round(a[i] + (b[i] - a[i]) * t)) as C;
const shade = (c: C, f: number): C => (f < 0 ? mix(c, [14, 10, 28, c[3]], -f) : mix(c, [255, 255, 255, c[3]], f));
const WHITE: C = [255, 255, 255, 255];
function hash(x: number, y: number, s = 0) {
  let h = (x * 374761393 + y * 668265263 + s * 982451653) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
function hsl(h: number, s: number, l: number): C {
  h = (((h % 360) + 360) % 360) / 360;
  const f = (n: number) => { const k = (n + h * 12) % 12, a = s * Math.min(l, 1 - l); return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))); };
  return [f(0), f(8), f(4), 255];
}

class Grid {
  d: (C | null)[];
  constructor(public w: number, public h: number) { this.d = new Array(w * h).fill(null); }
  set(x: number, y: number, c: C | null) { x = Math.round(x); y = Math.round(y); if (!c || x < 0 || y < 0 || x >= this.w || y >= this.h) return; this.d[y * this.w + x] = c; }
  get(x: number, y: number) { return x < 0 || y < 0 || x >= this.w || y >= this.h ? null : this.d[y * this.w + x]; }
  ell(cx: number, cy: number, rx: number, ry: number, f: (x: number, y: number) => C) {
    for (let y = Math.floor(-ry); y <= Math.ceil(ry); y++) for (let x = Math.floor(-rx); x <= Math.ceil(rx); x++) if ((x * x) / (rx * rx) + (y * y) / (ry * ry) <= 1.02) this.set(cx + x, cy + y, f(x, y));
  }
  line(x0: number, y0: number, x1: number, y1: number, c: C) {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) + 1;
    for (let i = 0; i <= n; i++) this.set(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n, c);
  }
  poly(pts: number[][], f: (x: number, y: number) => C) {
    const ys = pts.map((p) => p[1]);
    for (let y = Math.floor(Math.min(...ys)); y <= Math.ceil(Math.max(...ys)); y++) {
      const xs: number[] = [];
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i], b = pts[(i + 1) % pts.length];
        if ((a[1] <= y + 0.5 && b[1] > y + 0.5) || (b[1] <= y + 0.5 && a[1] > y + 0.5)) xs.push(a[0] + ((y + 0.5 - a[1]) / (b[1] - a[1])) * (b[0] - a[0]));
      }
      xs.sort((p, q) => p - q);
      for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) this.set(x, y, f(x, y));
    }
  }
}

function bodyCol(a: Art, P: Pal, t: number, v: number, x: number, y: number): C {
  let c = v < -0.42 ? P.back : v > 0.5 ? P.belly : P.body;
  if (Math.abs(v + 0.42) < 0.1 && (x + y) % 2) c = P.body;
  if (Math.abs(v - 0.5) < 0.1 && (x + y) % 2) c = P.body;
  if (v > -0.72 && v < -0.5 && t > 0.45 && t < 0.8 && x % 2 === 0) c = shade(c, 0.22);
  switch (a.pat) {
    case 'bands': for (const b of a.bands) { const d = Math.abs(t - b); if (d < 0.06) c = P.pat; else if (d < 0.095 && P.pat2) c = P.pat2; } break;
    case 'spots': if (Math.abs(v) < 0.85 && hash(x, y, 3) < 0.18) c = P.pat; break;
    case 'blotch': if (v < 0.55 && hash(x >> 1, y >> 1, 5) < 0.3) c = P.pat; break;
    case 'stars': if (hash(x, y, 7) < 0.11) c = hash(x, y, 9) < 0.55 ? P.pat : P.pat2; break;
    case 'nebula': if (hash(x >> 1, y >> 1, 4) < 0.25) c = mix(c, P.pat2, 0.5); if (hash(x, y, 7) < 0.08) c = P.pat; break;
    case 'glass': c = [c[0], c[1], c[2], 150]; if (Math.abs(v) < 0.14 && t > 0.06 && t < 0.82) c = P.pat; else if (x % 3 === 0 && Math.abs(v) < 0.62 && t > 0.15 && t < 0.72) c = [...P.pat2.slice(0, 3), 190] as C; break;
    case 'rainbow': c = hsl(x * 16 + y * 7, 0.5, v > 0.45 ? 0.82 : v < -0.45 ? 0.62 : 0.72); break;
    case 'clouds': if (v < 0.3 && v > -0.6 && hash(x >> 2, y >> 1, 2) < 0.3) c = P.pat; break;
  }
  return c;
}

const GEN: Record<string, (a: Art, P: Pal, ph: number, g: Grid, cx: number, cy: number, f: number) => void> = {};
GEN.fish = (a, P, ph, g, cx, cy, f) => {
  const L = a.L, H = a.H, tl = Math.round(L * (a.tailR || 0.26)), bl = L - tl, bx0 = Math.round(cx - L / 2 + tl), sw = Math.sin(ph), cb = Math.cos(ph);
  const top: number[] = [], bot: number[] = [], ycs: number[] = [];
  for (let i = 0; i < bl; i++) {
    const t = i / (bl - 1), x = bx0 + i;
    const p = t < 0.55 ? 0.36 + 0.64 * Math.sin((t / 0.55) * Math.PI / 2) : Math.pow(Math.max(0, 1 - ((t - 0.55) / 0.45) ** 2), a.nose || 0.55);
    const yc = cy + Math.round(sw * 0.9 * (1 - t) ** 2), ht = Math.max(0.5, H * p * (a.topK || 1)), hb = Math.max(0.5, H * p * (a.botK || 0.9));
    const y0 = Math.round(yc - ht), y1 = Math.round(yc + hb); top[i] = y0; bot[i] = y1; ycs[i] = yc;
    for (let y = y0; y <= y1; y++) { const v = y < yc ? -(yc - y) / Math.max(1, ht) : (y - yc) / Math.max(1, hb); g.set(x, y, bodyCol(a, P, t, v, x, y)); }
  }
  const jh = Math.max(1, H * 0.36);
  for (let j = 1; j <= tl; j++) {
    const s = j / tl, x = bx0 - j, yc = cy + Math.round(sw * 0.9) + Math.round(sw * 1.7 * s * s);
    let hh = a.tail === 'fork' ? jh * 0.6 + s * H * 1.05 : a.tail === 'fan' ? jh * 0.7 + s * H * 1.25 : a.tail === 'veil' ? jh * 0.7 + Math.sin(Math.min(1, s * 1.1) * Math.PI * 0.8) * H * 1.25 : jh * 0.7 + Math.sin(s * Math.PI * 0.88) * H * 0.8;
    hh *= 0.8 + 0.2 * Math.abs(cb);
    for (let y = Math.round(yc - hh); y <= Math.round(yc + hh); y++) {
      const dv = Math.abs(y - yc) / (hh + 0.01);
      if (a.tail === 'fork' && s > 0.4 && dv < (s - 0.4) * 1.7) continue;
      let c = P.tail || P.fin;
      if ((y - cy + j) % 3 === 0 && s > 0.2) c = shade(c, -0.15);
      g.set(x, y, c);
    }
  }
  const D: Record<string, number[]> = { small: [0.45, 0.62, 2], long: [0.22, 0.82, 2.6], tall: [0.3, 0.7, H * 0.95] };
  const dd = a.dorsal ? D[a.dorsal] : null;
  if (dd) for (let i = 0; i < bl; i++) {
    const t = i / (bl - 1); if (t < dd[0] || t > dd[1]) continue;
    const u = (t - dd[0]) / (dd[1] - dd[0]);
    const h = Math.round(a.dorsal === 'long' ? dd[2] * Math.min(1, u / 0.15) * (1 - 0.35 * u) : dd[2] * Math.sin(u * Math.PI) * (a.dorsal === 'tall' ? 1 - 0.4 * u : 1));
    for (let k = 1; k <= h; k++) g.set(bx0 + i, top[i] - k, P.fin2 || P.fin);
  }
  for (let i = 0; i < bl; i++) { const t = i / (bl - 1); if (t < 0.1 || t > 0.3) continue; const h = Math.round((H > 4 ? 2.2 : 1.4) * Math.sin(((t - 0.1) / 0.2) * Math.PI)); for (let k = 1; k <= h; k++) g.set(bx0 + i, bot[i] + k, P.fin); }
  { const i = Math.round(bl * 0.68), y = Math.round(ycs[i] + (bot[i] - ycs[i]) * 0.25); for (let k = 0; k < 3; k++) g.set(bx0 + i - k - 1, y + Math.round(k * (f % 2 ? 0.6 : 0.3)), shade(P.fin, -0.1)); }
  const ie = Math.min(bl - 2, Math.round(bl * 0.83)), ex = bx0 + ie, ey = Math.round(top[ie] + (bot[ie] - top[ie]) * 0.36);
  if (H >= 5) { g.set(ex, ey - 1, WHITE); g.set(ex + 1, ey - 1, WHITE); g.set(ex, ey, WHITE); g.set(ex + 1, ey, P.eye); } else g.set(ex, ey, P.eye);
  if (a.whisk) { const nx = bx0 + bl, ny = Math.round(cy + H * 0.22), wc = shade(P.body, -0.45); for (let k = 0; k < a.whisk; k++) g.set(nx + k, ny + Math.round(k * 0.5) + (f % 2 && k > 2 ? 1 : 0), wc); }
};
GEN.eel = (a, P, ph, g, cx, cy) => {
  const L = a.L, H = a.H, x0 = Math.round(cx - L / 2); let hx_ = 0, hy = 0, ht = 0;
  for (let i = 0; i < L; i++) {
    const t = i / (L - 1), x = x0 + i, off = Math.round(Math.sin(ph + t * 5.5) * (a.wave || 1.6) * (1 - t * 0.75));
    const p = t < 0.2 ? 0.25 + (0.75 * t) / 0.2 : t > 0.9 ? Math.sqrt(Math.max(0, 1 - ((t - 0.9) / 0.1) ** 2)) * 0.9 + 0.1 : 1;
    const yc = cy + off, hh = Math.max(0.5, H * p), y0 = Math.round(yc - hh), y1 = Math.round(yc + hh * 0.9);
    for (let y = y0; y <= y1; y++) { const v = y < yc ? -(yc - y) / Math.max(1, hh) : (y - yc) / Math.max(1, hh * 0.9); g.set(x, y, bodyCol(a, P, t, v, x, y)); }
    if (a.fins && t > 0.12 && t < 0.85 && i % 2) { g.set(x, y0 - 1, P.fin); if (i % 4 === 1) g.set(x, y0 - 2, P.crown || P.fin); }
    if (i === Math.round(L * 0.93)) { hx_ = x; hy = Math.round(yc - hh * 0.35); ht = y0; }
  }
  g.set(hx_, hy, P.eye);
  if (a.crown) for (let k = 0; k < 4; k++) g.set(hx_ - 1 - k, ht - 1 - (k % 2), P.crown);
};
GEN.jelly = (a, P, ph, g, cx, cy) => {
  const R = a.R || 7, pu = 1 + 0.12 * Math.sin(ph), rx = R * pu, ry = (R * 0.78) / pu, by = cy - 3;
  for (let k = 0; k < 5; k++) { const bx = cx + (k - 2) * rx * 0.38, len = 8 + (k % 2) * 4; for (let j = 1; j <= len; j++) g.set(bx + Math.round(Math.sin(ph + j * 0.6 + k) * 1.3), by + j, j % 3 ? P.fin : P.pat); }
  for (let y = -Math.ceil(ry); y <= 0; y++) for (let x = -Math.ceil(rx); x <= Math.ceil(rx); x++) {
    const e = (x * x) / (rx * rx) + (y * y) / (ry * ry); if (e > 1.02) continue;
    let c = e > 0.7 ? P.back : y < -ry * 0.55 ? shade(P.body, 0.15) : P.body;
    if (hash(x + 20, y + 20, 11) < 0.1 && e < 0.7) c = P.pat;
    g.set(cx + x, by + y, c);
  }
};
GEN.seahorse = (a, P, ph, g, cx, cy, f) => {
  const M = ['.....dd.......', '....dbbd......', '...dbbbbddddd.', '...dbebbbbbbbd', '...dbbbbddddd.', '....dbbd......', '...dbbbd......', '..fdbbbbd.....', '.ffdbbllbd....', '.ffdbbbllbd...', '..fdbbbbllbd..', '..fdbbbbllbd..', '...dbbbbllbd..', '...dbbbblld...', '....dbbbbd....', '.....dbbbd....', '......dbbd....', '......dbd.....', '.....dbd......', '....dbd..dd...', '....dbd.dbd...', '....dbbbbd....', '.....dddd.....'];
  const Cm: Record<string, C> = { d: P.back, b: P.body, l: P.belly, e: P.eye, f: P.fin };
  M.forEach((r, y) => [...r].forEach((ch, x) => { if (ch === '.') return; let xx = x; if (ch === 'f' && f % 2 && y % 2) xx -= 1; g.set(cx - 7 + xx, cy - 11 + y, Cm[ch]); }));
};
GEN.puffer = (a, P, ph, g, cx, cy, f) => {
  const R = (a.R || 7) + (f === 2 ? 0.6 : 0);
  for (let j = 1; j <= 4; j++) { const h = 1 + Math.round(j * 0.6); for (let y = -h; y <= h; y++) g.set(cx - R - j + 1, cy + y + Math.round(Math.sin(ph) * j * 0.3), P.fin); }
  g.ell(cx, cy, R, R * 0.9, (x, y) => { const v = y / (R * 0.9); let c = bodyCol({ pat: 'spots' }, P, (x + R) / (2 * R), v, x + 40, y + 40); if (v > 0.35) c = P.belly; return c; });
  g.set(cx + R - 3, cy - 3, WHITE); g.set(cx + R - 2, cy - 3, WHITE); g.set(cx + R - 3, cy - 2, WHITE); g.set(cx + R - 2, cy - 2, P.eye);
};
GEN.angler = (a, P, ph, g, cx, cy) => {
  GEN.puffer({ R: a.R }, P, ph, g, cx, cy, 0);
  for (let k = 0; k < 6; k++) g.set(cx + a.R - 2 + k * 0.6, cy - a.R - k, P.fin);
  g.ell(cx + a.R + 2, cy - a.R - 6, 1.5, 1.5, () => P.pat);
  for (let k = -3; k <= 3; k++) g.set(cx + a.R, cy + 1 + Math.abs(k) * 0.3, k % 2 ? WHITE : P.back);
};
GEN.octo = (a, P, ph, g, cx, cy) => {
  const my = cy - 5;
  for (let k = 0; k < 6; k++) { const bx = cx - 5 + k * 2; for (let j = 1; j <= 9; j++) { const x = bx + Math.round(Math.sin(ph + j * 0.55 + k * 1.1) * 1.5 + (k - 2.5) * j * 0.28); g.set(x, cy + j, j % 3 === 0 ? P.fin : P.body); if (j < 5) g.set(x + 1, cy + j, P.back); } }
  g.ell(cx, my, 6, 6.4, (x, y) => (y < -3 ? shade(P.body, 0.12) : y > 3 ? P.back : hash(x + 30, y + 30, 13) < 0.14 ? P.pat : P.body));
  g.set(cx + 3, my + 2, WHITE); g.set(cx + 4, my + 2, P.eye);
};
GEN.squid = (a, P, ph, g, cx, cy) => {
  g.ell(cx + 2, cy, 8, 3.2, (x, y) => (y < -1 ? P.back : y > 1 ? P.belly : hash(x + 9, y, 3) < 0.15 ? P.pat : P.body));
  for (const s of [-1, 1]) for (let k = 0; k < 4; k++) g.set(cx + 9 - k, cy + s * (3 + Math.round(Math.sin(ph) * 0.6) + (k < 2 ? 1 : 0)), P.fin);
  for (let k = 0; k < 5; k++) for (let j = 1; j <= 7; j++) g.set(cx - 6 - j, cy - 2 + k + Math.round(Math.sin(ph + j * 0.6 + k) * 0.8), j % 2 ? P.body : P.back);
  g.set(cx - 4, cy - 1, WHITE); g.set(cx - 5, cy - 1, P.eye);
};
GEN.ray = (a, P, ph, g, cx, cy) => {
  const R = a.R, fl = Math.round(Math.sin(ph) * 3);
  const nose = [cx + R * 0.75, cy], far = [cx - R * 0.15, cy - R * 0.62 + fl], tail = [cx - R * 0.6, cy], near = [cx - R * 0.15, cy + R * 0.62 - fl];
  g.line(tail[0], tail[1], tail[0] - R * 0.75, tail[1] + Math.round(Math.sin(ph + 1) * 2), shade(P.back, -0.1));
  g.poly([nose, far, tail], (x, y) => (Math.abs(y - far[1]) < 2 ? P.pat : P.back));
  g.poly([nose, tail, near], (x, y) => (Math.abs(y - near[1]) < 2 ? P.fin : y <= cy + 1 && x > cx ? shade(P.body, 0.15) : P.body));
  g.set(nose[0] - 3, cy - 1, P.eye);
};
GEN.crust = (a, P, ph, g, cx, cy, f) => {
  const long = !!a.long, shrimp = !!a.shrimp, rx = long ? 10 : shrimp ? 7 : 7, ry = shrimp ? 2.5 : 4;
  for (let k = 0; k < 4; k++) for (let j = 1; j <= 3; j++) g.set(cx - 4 + k * 3 + (f % 2 && k % 2 ? 1 : 0), cy + ry + j - 1, shade(P.fin, -0.2));
  g.ell(cx, cy, rx, ry, (x, y) => { let c = y < -ry * 0.4 ? P.back : y > ry * 0.4 ? P.belly : P.body; if ((long || shrimp) && (x + 20) % 3 === 0) c = shade(c, -0.15); return c; });
  if (!shrimp) for (const s of [0]) { g.ell(cx + rx + 3, cy - 2 + s, 2.5, 1.6, () => P.body); g.set(cx + rx + 5, cy - 3, P.fin); }
  if (shrimp) for (let j = 1; j <= 4; j++) g.set(cx - rx - j, cy + Math.round(j * 0.3), j > 2 ? P.pat : P.body);
  if (a.pal?.pat && !long && !shrimp) g.ell(cx - 1, cy - ry - 2, 4, 2.5, (x, y) => (y < 0 ? P.pat : shade(P.pat, -0.2)));
  for (let j = 0; j < (long ? 10 : 6); j++) g.set(cx + rx + j, cy - 2 - j * 0.5, shade(P.fin, -0.1));
  g.set(cx + rx - 1, cy - ry + 1, P.eye);
};
GEN.slug = (a, P, ph, g, cx, cy, f) => {
  for (let i = -8; i <= 8; i++) { const h = Math.round(2.5 * Math.sqrt(1 - (i / 9) ** 2)); for (let y = -h; y <= 1; y++) g.set(cx + i, cy + y, y < -1 ? P.back : y > 0 ? P.belly : P.body); }
  for (let k = -5; k <= 5; k += 2) { const h = 3 + ((k + f) % 3 === 0 ? 1 : 0); for (let j = 1; j <= h; j++) g.set(cx + k + (j > 2 ? 1 : 0), cy - 2 - j, j === h ? P.fin : P.back); }
  g.set(cx + 8, cy - 3, P.fin); g.set(cx + 9, cy - 4, P.fin); g.set(cx + 6, cy - 4, P.fin);
};
GEN.turtle = (a, P, ph, g, cx, cy, f) => {
  for (const s of [-1, 1]) for (let j = 0; j < 7; j++) g.set(cx + 3 - j * 0.6, cy + s * (5 + j * 0.4) + Math.round(Math.sin(ph) * s * (j / 3)), P.fin);
  g.ell(cx, cy, 11, 6.5, (x, y) => { let c = y < -2 ? P.back : P.body; if (((x + 30) % 5 === 0 || (y + 30) % 4 === 0) && y < 3) c = shade(c, -0.2); if (y < -4 && hash(x, y, 5) < 0.4) c = P.pat; return c; });
  g.ell(cx + 13, cy - 1, 3.5, 2.6, () => P.fin); g.set(cx + 15, cy - 2, P.eye);
  for (let j = 0; j < 4; j++) g.set(cx - 11 - j, cy + 1, P.fin);
};
GEN.anemone = (a, P, ph, g, cx, cy) => {
  g.ell(cx, cy + 5, 6, 4, (x, y) => (y < 0 ? P.body : P.back));
  for (let k = -5; k <= 5; k++) { const len = 6 + ((k + 7) % 3); for (let j = 1; j <= len; j++) g.set(cx + k + Math.round(Math.sin(ph + j * 0.5 + k) * (j / len) * 1.6), cy + 2 - j, j === len ? P.pat : j > len - 2 ? P.fin : P.belly); }
};
GEN.urchin = (a, P, ph, g, cx, cy) => {
  for (let k = 0; k < 18; k++) { const an = (k / 18) * Math.PI * 2, len = 9 + (k % 2) * 2; for (let j = 4; j <= len; j++) g.set(cx + Math.cos(an) * j, cy + Math.sin(an) * j * 0.85, j === len ? P.fin : P.back); }
  g.ell(cx, cy, 5, 4.5, (x, y) => (x + y < -3 ? P.belly : x + y > 3 ? P.back : P.body));
};
GEN.star = (a, P, ph, g, cx, cy, f) => {
  const pts: number[][] = [];
  for (let k = 0; k < 10; k++) { const an = -Math.PI / 2 + (k / 10) * Math.PI * 2, r = k % 2 ? 3.5 : 10; pts.push([cx + Math.cos(an) * r, cy + Math.sin(an) * r]); }
  g.poly(pts, (x, y) => (x + y < cx + cy - 3 ? P.belly : hash(x, y, 2) < 0.15 ? P.pat : P.body));
  for (let k = 0; k < 5; k++) { if (k !== f % 5) continue; const an = -Math.PI / 2 + (k / 5) * Math.PI * 2; g.set(cx + Math.cos(an) * 9, cy + Math.sin(an) * 9, P.fin); }
};
GEN.shell = (a, P, ph, g, cx, cy) => {
  g.ell(cx, cy, 9, 8.5, (x, y) => { const an = Math.atan2(y, x), r = Math.hypot(x, y); let c = (Math.floor(an * 2 + r * 0.6) % 2) ? P.body : P.belly; if (y < -5) c = shade(c, 0.1); if (Math.floor(r) % 3 === 0 && x < 0) c = P.pat; return c; });
  for (let k = 0; k < 6; k++) for (let j = 1; j <= 4; j++) g.set(cx + 9 + j, cy + 1 + k - 2 + Math.round(Math.sin(ph + k + j) * 0.6), P.fin);
  g.set(cx + 8, cy - 2, P.eye);
};
GEN.eye = (a, P, ph, g, cx, cy, f) => {
  g.ell(cx, cy, 11, 9, (x, y) => (y < -4 ? P.back : y > 5 ? P.back : P.body));
  for (let k = -4; k <= 4; k++) for (let j = 1; j <= 5; j++) g.set(cx + k * 2 + Math.round(Math.sin(ph + j + k) * 0.8), cy + 8 + j, P.fin);
  const lid = f === 3 ? 1 : 3;
  g.ell(cx + 1, cy, 6, lid, (x, y) => (Math.hypot(x, y * 2) < 2.5 ? P.pat : x * x + y * y < 6 ? [20, 10, 30, 255] : [230, 220, 240, 255]));
};

export interface TmpSprite { frames: HTMLCanvasElement[]; w: number; h: number; glow: string | null }

export function makeTmpSprite(art: Art): TmpSprite {
  const P: Pal = {};
  for (const k in art.pal) P[k] = hx(art.pal[k]);
  P.eye = [20, 16, 32, 255];
  const olBase = art.ol ? hx(art.ol) : shade(P.back || P.body, -0.65);
  const ol: C = [olBase[0], olBase[1], olBase[2], 255];
  const GW = 96, GH = 72, grids: Grid[] = [];
  for (let f = 0; f < 4; f++) {
    const g = new Grid(GW, GH);
    (GEN[art.shape] || GEN.fish)(art, P, (f * Math.PI) / 2, g, 48, 36, f);
    const add: number[] = [];
    for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) if (!g.d[y * GW + x] && (g.get(x - 1, y) || g.get(x + 1, y) || g.get(x, y - 1) || g.get(x, y + 1))) add.push(y * GW + x);
    add.forEach((i) => (g.d[i] = ol));
    grids.push(g);
  }
  let x0 = GW, y0 = GH, x1 = 0, y1 = 0;
  for (const g of grids) for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) if (g.d[y * GW + x]) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const w = x1 - x0 + 1, h = y1 - y0 + 1;
  const frames = grids.map((g) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const cx = c.getContext('2d')!, id = cx.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const p = g.d[(y + y0) * GW + x + x0]; if (p) id.data.set(p, (y * w + x) * 4); }
    cx.putImageData(id, 0, 0);
    return c;
  });
  return { frames, w, h, glow: art.glow ?? null };
}
