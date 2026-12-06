/** 임시(_tmp) 네이르 도트 — 32×48 프레임. CHR_NEIR 마스터 에셋 승인 전 개발용. */
export type Pose = 'idle' | 'cast1' | 'cast2' | 'reel' | 'bite';
export interface NeirFrame { canvas: HTMLCanvasElement; handX: number; handY: number }

const P = {
  hair: '#5fb8c0', hairD: '#3a8a98', skin: '#f2d2b6', skinD: '#d8aa90', eye: '#1a2a48',
  coat: '#1f3a6a', coatD: '#16294e', coatL: '#2f5a90', trim: '#4fc8d8', pants: '#2a2f48', pantsD: '#1e2238', boot: '#5a4038', bootD: '#3e2a26',
  mark: '#9ff4ff', shell: '#f4e8d8', glass: '#a8e8ff', ol: '#0e1428',
};
const HANDS: Record<Pose, [number, number]> = { idle: [22, 33], cast1: [18, 25], cast2: [23, 28], reel: [21, 31], bite: [22, 32] };

export function makeNeir(pose: Pose): NeirFrame {
  const W = 32, H = 48, c = document.createElement('canvas');
  c.width = W; c.height = H;
  const x = c.getContext('2d')!;
  const r = (col: string, a: number, b: number, w: number, h: number) => { x.fillStyle = col; x.fillRect(a, b, w, h); };
  const lean = pose === 'cast1' || pose === 'reel' ? -1 : pose === 'cast2' ? 1 : 0;
  // 다리·부츠
  r(P.pantsD, 12, 36, 3, 8); r(P.pants, 16, 36, 3, 8); r(P.bootD, 11, 43, 5, 3); r(P.boot, 16, 43, 5, 3);
  // 외투 (뒤쪽 팔 포함)
  r(P.coatD, 10 + lean, 25, 2, 9);
  r(P.coat, 11 + lean, 23, 9, 14); r(P.coatD, 11 + lean, 23, 2, 14); r(P.coatL, 18 + lean, 24, 1, 10);
  r(P.trim, 11 + lean, 36, 9, 1); r(P.trim, 15 + lean, 23, 1, 13);
  r(P.shell, 13 + lean, 33, 1, 1); r(P.glass, 17 + lean, 33, 1, 1); // 허리 조개·유리구슬
  // 머리
  r(P.skin, 13 + lean, 13, 7, 9); r(P.skinD, 13 + lean, 19, 2, 3);
  r(P.eye, 18 + lean, 16, 1, 2); r(P.mark, 16 + lean, 21, 2, 1); // 눈, 목의 결문
  r(P.hair, 12 + lean, 10, 9, 4); r(P.hair, 12 + lean, 13, 3, 7); r(P.hairD, 12 + lean, 16, 2, 5); r(P.hair, 19 + lean, 12, 2, 2);
  r(P.hair, 10 + lean, 12, 2, 2); r(P.hairD, 9 + lean, 14, 2, 2); // 물결 모양 비대칭 머리끝
  r(P.skinD, 20 + lean, 15, 1, 2); // 얇은 귀
  // 앞팔
  const [hx, hy] = HANDS[pose];
  const sx = 17 + lean, sy = 25;
  for (let i = 0; i <= 8; i++) { const t = i / 8; r(P.coatL, Math.round(sx + (hx - 1 - sx) * t), Math.round(sy + (hy - sy) * t), 2, 2); }
  r(P.skin, hx - 1, hy - 1, 3, 3); r(P.mark, hx - 1, hy + 1, 1, 1);
  // 외곽선 (선택적: 위·왼쪽은 덜 어둡게)
  const id = x.getImageData(0, 0, W, H), d = id.data, a = (i: number) => d[i * 4 + 3] > 0;
  const add: [number, boolean][] = [];
  for (let yy = 0; yy < H; yy++) for (let xx = 0; xx < W; xx++) {
    const i = yy * W + xx; if (a(i)) continue;
    const L = xx > 0 && a(i - 1), R = xx < W - 1 && a(i + 1), U = yy > 0 && a(i - W), D = yy < H - 1 && a(i + W);
    if (L || R || U || D) add.push([i, (R || D) && !L && !U]);
  }
  for (const [i, lit] of add) { const v = lit ? [42, 62, 104] : [14, 20, 40]; d.set([...v, 255], i * 4); }
  x.putImageData(id, 0, 0);
  return { canvas: c, handX: hx + 0.5, handY: hy };
}
