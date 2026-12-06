/** 임시(_tmp) 잔물결 군락 낚시터 배경. BG_RIPPLE 마스터 에셋 승인 전 개발용. */
export const LAYOUT = { horizon: 250, feetY: 492, neirX: 30, bobberX: 246, bobberY: 372 };

const B4 = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]].map((r) => r.map((v) => v / 16));

function bands(x: CanvasRenderingContext2D, y0: number, y1: number, cols: string[], W: number) {
  const n = cols.length;
  for (let y = y0; y < y1; y++) {
    const t = ((y - y0) / (y1 - y0)) * (n - 1), i = Math.floor(t), f = t - i;
    for (let xx = 0; xx < W; xx++) {
      let k = i;
      if (f > 0.72) k = i + 1; else if (f > 0.28 && f > B4[y % 4][xx % 4] * 0.44 + 0.28) k = i + 1;
      x.fillStyle = cols[Math.min(k, n - 1)]; x.fillRect(xx, y, 1, 1);
    }
  }
}

export function drawFishingBg(W: number, H: number): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d')!;
  const { horizon: hz, feetY } = LAYOUT;
  bands(x, 0, hz, ['#6cc4e0', '#86d2e8', '#a0ddee', '#bae8f2', '#d4f2f2', '#eaf8f0'], W);
  // 해무리
  x.fillStyle = 'rgba(255,250,220,.55)'; for (let r = 22; r > 10; r -= 4) { x.beginPath(); x.arc(280, 70, r, 0, 7); x.fill(); }
  x.fillStyle = '#fffbe8'; x.beginPath(); x.arc(280, 70, 9, 0, 7); x.fill();
  // 구름
  const cloud = (cx: number, cy: number, w: number) => { x.fillStyle = '#ffffff'; x.fillRect(cx, cy, w, 4); x.fillRect(cx + 4, cy - 3, w - 10, 3); x.fillRect(cx + 10, cy - 5, w - 24, 2); x.fillStyle = '#cfe8f0'; x.fillRect(cx + 2, cy + 4, w - 4, 1); };
  cloud(30, 60, 60); cloud(150, 110, 44); cloud(250, 150, 70);
  // 먼 부유 환초와 수면 위 거대 수초
  x.fillStyle = '#6aa8a8';
  for (let i = 0; i < W; i++) { const h = Math.max(0, Math.round(6 * Math.sin(i * 0.05) + 3 * Math.sin(i * 0.17 + 1)) - 2); if (h > 0 && (i < 110 || i > 200)) x.fillRect(i, hz - h, 1, h); }
  x.fillStyle = '#4f8f88';
  for (let k = 0; k < 7; k++) { const px = 290 + k * 9, h = 18 + ((k * 7) % 11); x.fillRect(px, hz - h, 2, h); x.fillRect(px - 3, hz - h, 8, 2); x.fillRect(px - 2, hz - h - 2, 6, 2); }
  // 바다
  bands(x, hz, H, ['#59bccc', '#43a8c0', '#3392b0', '#287c9e', '#1f668a', '#185274', '#13405e'], W);
  x.fillStyle = '#e8fbff'; x.fillRect(0, hz, W, 1);
  // 부유 암초 거점 (네이르가 서는 곳)
  x.fillStyle = '#3a4a58';
  for (let i = 0; i < 130; i++) { const top = feetY + Math.round(2 * Math.sin(i * 0.2)) + (i > 110 ? (i - 110) : 0); x.fillRect(i, top, 1, 40 - Math.max(0, i - 100)); }
  x.fillStyle = '#5a6e7a'; for (let i = 0; i < 112; i++) x.fillRect(i, feetY + Math.round(2 * Math.sin(i * 0.2)), 1, 2);
  x.fillStyle = '#7a909a'; for (let i = 2; i < 100; i += 3) x.fillRect(i, feetY + Math.round(2 * Math.sin(i * 0.2)), 1, 1);
  // 암초 위 해초·산호
  const weed = (bx: number, h: number, col: string) => { x.fillStyle = col; for (let j = 0; j < h; j++) x.fillRect(bx + Math.round(Math.sin(j * 0.4) * 1.5), feetY - j, 1, 1); };
  weed(6, 14, '#4f9a5a'); weed(10, 10, '#6ab870'); weed(96, 12, '#4f9a5a'); weed(100, 8, '#6ab870');
  x.fillStyle = '#ff9ab0'; x.fillRect(84, feetY - 4, 2, 4); x.fillRect(82, feetY - 6, 2, 3); x.fillRect(87, feetY - 7, 2, 4);
  // 물에 비친 암초 그림자
  x.fillStyle = 'rgba(10,30,50,.35)'; x.fillRect(0, feetY + 40, 120, 30);
  return c;
}
